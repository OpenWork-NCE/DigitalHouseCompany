import { expect, test, type APIRequestContext } from "@playwright/test";
import { articleSlugs, productSlugs, workSlugs } from "../src/i18n/routing";
import { localizedPairs, localizedPaths } from "./paths";

test.use({ extraHTTPHeaders: { "Accept-Language": "en" } });

async function html(request: APIRequestContext, path: string) {
  const response = await request.get(path);
  expect(response.status(), path).toBe(200);
  return response.text();
}

function jsonLd(source: string) {
  return [
    ...source.matchAll(
      /<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g,
    ),
  ].map((match) => JSON.parse(match[1]) as Record<string, unknown>);
}

const decode = (value: string) =>
  value
    .replace(/&amp;/g, "&")
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&quot;/g, '"');

test.describe("redirects", () => {
  const rules: [string, string][] = [
    ["/expertises", "/fr/expertises"],
    ["/expertises/conseiller", "/fr/expertises/conseiller"],
    ["/secteurs", "/fr/secteurs"],
    ["/secteurs/sante", "/fr/secteurs/sante"],
    ["/produits", "/fr/produits"],
    ["/produits/jurisis", "/fr/produits/jurisis"],
    ["/souverainete", "/fr/souverainete"],
    ["/realisations", "/fr/realisations"],
    ...workSlugs.map(
      (slug) =>
        [`/realisations/${slug}`, `/fr/realisations/${slug}`] as [
          string,
          string,
        ],
    ),
    ["/realisations/projet-disparu", "/fr/realisations"],
    ["/ressources", "/fr/ressources"],
    ["/actualites", "/fr/ressources"],
    ["/actualites/lancement-nouveau-site", "/fr/ressources/nouveau-site"],
    ["/actualites/ia-generative-pme", "/fr/ressources/ia-generative-pme"],
    [
      "/actualites/cybersecurite-5-gestes",
      "/fr/ressources/cybersecurite-5-gestes",
    ],
    ["/actualites/jurisis-nouveautes", "/fr/ressources/jurisis-nouveautes"],
    ["/actualites/un-ancien-article", "/fr/ressources"],
    ["/a-propos", "/fr/a-propos"],
  ];

  test("every legacy French URL answers 308 to its new home", async ({
    request,
  }) => {
    for (const [source, target] of rules) {
      const response = await request.get(source, { maxRedirects: 0 });
      expect(response.status(), source).toBe(308);
      expect(
        new URL(response.headers().location, "http://x").pathname,
        source,
      ).toBe(target);
    }
  });

  test("English routes are not redirected", async ({ request }) => {
    for (const path of [
      "/expertise",
      "/industries",
      "/products",
      "/work",
      "/insights",
      "/about",
    ]) {
      const response = await request.get(path, { maxRedirects: 0 });
      expect(response.status(), path).toBe(200);
    }
  });

  test("the historical domain moves to dhcompany.pro, path kept", async ({
    request,
  }) => {
    for (const host of [
      "digitalhousecompany.com",
      "www.digitalhousecompany.com",
    ]) {
      const response = await request.get("/actualites/ia-generative-pme", {
        maxRedirects: 0,
        headers: { host },
      });
      expect(response.status(), host).toBe(308);
      expect(response.headers().location).toBe(
        "https://dhcompany.pro/actualites/ia-generative-pme",
      );
    }
  });
});

test.describe("security headers", () => {
  test("are set on pages, with a nonce CSP", async ({ request }) => {
    for (const path of ["/", "/fr/contact", "/products/jurisis"]) {
      const response = await request.get(path);
      const headers = response.headers();
      expect(headers["strict-transport-security"], path).toBe(
        "max-age=63072000; includeSubDomains; preload",
      );
      expect(headers["x-content-type-options"]).toBe("nosniff");
      expect(headers["referrer-policy"]).toBe(
        "strict-origin-when-cross-origin",
      );
      expect(headers["permissions-policy"]).toBe(
        "camera=(), microphone=(), geolocation=()",
      );
      expect(headers["x-frame-options"]).toBe("DENY");
      const csp = headers["content-security-policy"];
      expect(csp, path).toContain("default-src 'self'");
      expect(csp).toContain("frame-ancestors 'none'");
      expect(csp).toContain("https://challenges.cloudflare.com");
      expect(csp).toContain("https://meet.brevo.com");
      const nonce = csp.match(/'nonce-([^']+)'/)?.[1];
      expect(nonce, path).toBeTruthy();
      // Next.js stamps its scripts with the same nonce.
      expect(await response.text()).toContain(`nonce="${nonce}"`);
    }
  });

  test("each request gets a fresh nonce", async ({ request }) => {
    const nonce = async () =>
      (await request.get("/"))
        .headers()
        ["content-security-policy"].match(/'nonce-([^']+)'/)?.[1];
    expect(await nonce()).not.toBe(await nonce());
  });
});

test.describe("sitemap and robots", () => {
  test("the sitemap lists every page in both languages", async ({
    request,
  }) => {
    const xml = await (await request.get("/sitemap.xml")).text();
    const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
      (match) => new URL(match[1]).pathname.replace(/\/$/, "") || "/",
    );
    const expected = localizedPaths().map(
      (path) => path.replace(/\/$/, "") || "/",
    );
    expect(urls.length).toBe(expected.length);
    for (const path of expected) expect(urls, path).toContain(path);
    expect(xml).toContain('hreflang="x-default"');
    // An article's lastmod is its publication date.
    expect(xml).toMatch(
      /<loc>[^<]*\/insights\/generative-ai-smbs<\/loc>\s*<xhtml:link[\s\S]*?<lastmod>2026-06-01/,
    );
  });

  test("robots allows everything but technical routes", async ({ request }) => {
    const text = await (await request.get("/robots.txt")).text();
    expect(text).toContain("Allow: /");
    expect(text).toContain("Disallow: /api/");
    expect(text).toContain("Disallow: /monitoring");
    expect(text).toMatch(/Sitemap: https?:\/\/[^\s]+\/sitemap\.xml/);
  });
});

test.describe("metadata", () => {
  test("titles, descriptions, canonical and alternates on every page", async ({
    request,
  }) => {
    test.setTimeout(240_000);
    const seen = {
      en: new Map<string, string>(),
      fr: new Map<string, string>(),
    };
    const descriptions = {
      en: new Map<string, string>(),
      fr: new Map<string, string>(),
    };
    // English first: a visit to /fr stores the French locale cookie.
    const pairs = localizedPairs();
    for (const path of [
      ...pairs.map(([en]) => en),
      ...pairs.map(([, fr]) => fr),
    ]) {
      const source = await html(request, path);
      const locale = path === "/fr" || path.startsWith("/fr/") ? "fr" : "en";
      const title = decode(source.match(/<title>([^<]*)<\/title>/)?.[1] ?? "");
      const description = decode(
        source.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? "",
      );
      expect(title.length, `${path} title "${title}"`).toBeGreaterThan(0);
      expect(title.length, `${path} title "${title}"`).toBeLessThanOrEqual(60);
      expect(description.length, `${path} description`).toBeGreaterThanOrEqual(
        110,
      );
      expect(description.length, `${path} description`).toBeLessThanOrEqual(
        160,
      );
      expect(
        seen[locale].get(title),
        `${path} duplicate title`,
      ).toBeUndefined();
      expect(
        descriptions[locale].get(description),
        `${path} duplicate description`,
      ).toBeUndefined();
      seen[locale].set(title, path);
      descriptions[locale].set(description, path);

      const canonical = source.match(
        /<link rel="canonical" href="([^"]+)"/,
      )?.[1];
      expect(canonical, path).toBeTruthy();
      expect(new URL(canonical!).pathname.replace(/\/$/, "") || "/", path).toBe(
        path.replace(/\/$/, "") || "/",
      );
      for (const lang of ["en", "fr", "x-default"]) {
        expect(source, `${path} hreflang ${lang}`).toContain(
          `hrefLang="${lang}"`,
        );
      }
      expect(source, `${path} og:image`).toMatch(
        /<meta property="og:image" content="[^"]+"/,
      );
    }
  });

  test("the 404 page is noindex", async ({ request }) => {
    const response = await request.get("/fr/nulle-part");
    expect(response.status()).toBe(404);
    expect(await response.text()).toMatch(
      /<meta name="robots" content="noindex/,
    );
  });

  test("Open Graph cards answer for every page type", async ({ request }) => {
    for (const path of [
      "/og/page/en/home",
      "/og/page/fr/contact",
      "/og/pole/en/advise",
      `/og/product/fr/${productSlugs[1]}`,
      "/og/industry/en/healthcare",
      `/og/article/fr/${articleSlugs[2]}`,
    ]) {
      const response = await request.get(path);
      expect(response.status(), path).toBe(200);
      expect(response.headers()["content-type"]).toContain("image/png");
    }
  });
});

test.describe("structured data", () => {
  test("the home page carries Organization and WebSite", async ({
    request,
  }) => {
    const data = jsonLd(await html(request, "/"));
    const organization = data.find(
      (entry) => entry["@type"] === "Organization",
    );
    expect(organization).toMatchObject({
      name: "Digital House Company",
      email: "hello@dhcompany.pro",
      sameAs: ["https://www.linkedin.com/company/digital-house-company"],
      address: { "@type": "PostalAddress", addressCountry: "BE" },
      contactPoint: {
        "@type": "ContactPoint",
        email: "hello@dhcompany.pro",
        availableLanguage: ["English", "French"],
      },
    });
    expect(data.find((entry) => entry["@type"] === "WebSite")).toBeTruthy();
    expect(
      data.find((entry) => entry["@type"] === "BreadcrumbList"),
    ).toBeUndefined();
  });

  test("every other page carries a valid BreadcrumbList", async ({
    request,
  }) => {
    test.setTimeout(240_000);
    // English first: a visit to /fr stores the French locale cookie.
    const pairs = localizedPairs();
    for (const group of [pairs.map(([en]) => en), pairs.map(([, fr]) => fr)]) {
      for (const path of group) {
        if (path === "/" || path === "/fr") continue;
        const data = jsonLd(await html(request, path));
        const trail = data.find(
          (entry) => entry["@type"] === "BreadcrumbList",
        ) as
          | {
              itemListElement: {
                position: number;
                name: string;
                item: string;
              }[];
            }
          | undefined;
        expect(trail, path).toBeTruthy();
        const items = trail!.itemListElement;
        expect(items.length, path).toBeGreaterThanOrEqual(2);
        items.forEach((item, index) => {
          expect(item.position).toBe(index + 1);
          expect(item.name.length).toBeGreaterThan(0);
          expect(item.item).toMatch(/^https?:\/\//);
        });
        expect(
          new URL(items.at(-1)!.item).pathname.replace(/\/$/, "") || "/",
          path,
        ).toBe(path);
      }
    }
  });

  test("each page type carries its own schema", async ({ request }) => {
    const expectations: [string, string][] = [
      ["/products/jurisis", "SoftwareApplication"],
      ["/products/jurisis", "FAQPage"],
      ["/products/figmani", "FAQPage"],
      ["/work/jurisis", "CreativeWork"],
      ["/insights/new-website", "Article"],
    ];
    for (const [path, type] of expectations) {
      const data = jsonLd(await html(request, path));
      expect(
        data.some((entry) => entry["@type"] === type),
        `${type} on ${path}`,
      ).toBe(true);
      for (const entry of data)
        expect(entry["@context"]).toBe("https://schema.org");
    }
  });
});
