import { expect, test, type Page } from "@playwright/test";

const pages = [
  ["/work", "/fr/realisations"],
  ["/work/les-ecuadors", "/fr/realisations/les-ecuadors"],
  ["/work/jurisis", "/fr/realisations/jurisis"],
  ["/work/hyla-shop", "/fr/realisations/hyla-shop"],
  ["/work/ecole-du-numerique", "/fr/realisations/ecole-du-numerique"],
  ["/work/black-history-month", "/fr/realisations/black-history-month"],
  ["/academy", "/fr/academy"],
  ["/about", "/fr/a-propos"],
  ["/insights", "/fr/ressources"],
  ["/insights/new-website", "/fr/ressources/nouveau-site"],
  ["/insights/generative-ai-smbs", "/fr/ressources/ia-generative-pme"],
  [
    "/insights/cybersecurity-five-habits",
    "/fr/ressources/cybersecurite-5-gestes",
  ],
  ["/insights/jurisis-updates", "/fr/ressources/jurisis-nouveautes"],
] as const;

const triggerCount = (page: Page) =>
  page.evaluate(() =>
    (
      window as Window & { __dhcTriggerCount?: () => number }
    ).__dhcTriggerCount?.(),
  );

async function jsonLd(page: Page) {
  const blocks = await page
    .locator('script[type="application/ld+json"]')
    .allTextContents();
  return blocks.map((text) => JSON.parse(text) as Record<string, unknown>);
}

test.beforeEach(async ({ context }) => {
  await context.addInitScript(() =>
    sessionStorage.setItem("dhc:preloaded", "1"),
  );
});

test.use({ extraHTTPHeaders: { "Accept-Language": "en" } });

test.describe("work, academy, about and insights pages", () => {
  test("answer 200 in both languages, localized slugs included", async ({
    playwright,
    baseURL,
  }) => {
    // One request per localized URL; a cold dev server compiles each route.
    test.setTimeout(180_000);
    for (const path of pages.flat()) {
      const context = await playwright.request.newContext({
        baseURL,
        extraHTTPHeaders: { "Accept-Language": "en" },
      });
      const response = await context.get(path, { maxRedirects: 0 });
      expect(response.status(), path).toBe(200);
      await context.dispose();
    }
  });

  for (const [en, fr] of pages) {
    test(`a single h1 on ${en} and ${fr}`, async ({ page }) => {
      for (const path of [en, fr]) {
        await page.goto(path);
        await expect(page.locator("h1"), path).toHaveCount(1);
      }
    });
  }

  test("the language switch keeps the article, with its French slug", async ({
    page,
  }) => {
    await page.goto("/insights/generative-ai-smbs");
    await expect(page.locator('a[hreflang="fr"]').first()).toHaveAttribute(
      "href",
      "/fr/ressources/ia-generative-pme",
    );
  });
});

test.describe("filters", () => {
  test.use({ viewport: { width: 1280, height: 800 } });

  test("/work updates the URL and survives a reload", async ({ page }) => {
    await page.goto("/work");
    await expect(page.locator("html")).toHaveClass(/\blenis\b/);
    const cards = page.locator("[data-flip-grid] > li:not([hidden])");
    await expect(cards).toHaveCount(5);

    const smb = page.locator('[data-flip-filters] [data-filter="smb"]');
    await smb.click();
    await expect(page).toHaveURL(/[?&]sector=smb\b/);
    await expect(smb).toHaveAttribute("aria-pressed", "true");
    await expect(cards).toHaveCount(2);

    await page.reload();
    await expect(page).toHaveURL(/[?&]sector=smb\b/);
    await expect(cards).toHaveCount(2);
    await expect(
      page.locator('[data-flip-filters] [data-filter="smb"]'),
    ).toHaveAttribute("aria-pressed", "true");

    await page.locator('[data-flip-filters] [data-filter="all"]').click();
    await expect(page).not.toHaveURL(/sector=/);
    await expect(cards).toHaveCount(5);
  });

  test("/insights updates the URL and survives a reload", async ({ page }) => {
    await page.goto("/insights");
    await expect(page.locator("html")).toHaveClass(/\blenis\b/);
    const cards = page.locator("[data-flip-grid] > li:not([hidden])");
    const all = await cards.count();
    await page
      .locator('[data-flip-filters] [data-filter="product-updates"]')
      .click();
    await expect(page).toHaveURL(/[?&]category=product-updates\b/);
    await expect(cards).toHaveCount(1);
    await page.reload();
    await expect(cards).toHaveCount(1);
    expect(all).toBeGreaterThan(1);
  });
});

test.describe("academy stack", () => {
  test.use({ viewport: { width: 1280, height: 800 } });

  test("no card ever drops below opacity 1", async ({ page }) => {
    await page.goto("/academy");
    await expect(page.locator("html")).toHaveClass(/\blenis\b/);
    const cards = page.locator("[data-stack-card]");
    await expect(cards).toHaveCount(6);
    const top = await cards
      .first()
      .evaluate((node) => node.getBoundingClientRect().top + window.scrollY);
    const bottom = await cards
      .last()
      .evaluate((node) => node.getBoundingClientRect().bottom + window.scrollY);
    let scaled = false;
    for (let y = top - 800; y <= bottom; y += 250) {
      await page.evaluate((to) => window.scrollTo(0, to), y);
      await page.waitForTimeout(80);
      const styles = await cards.evaluateAll((nodes) =>
        nodes.map((node) => {
          const style = getComputedStyle(node);
          return { opacity: style.opacity, transform: style.transform };
        }),
      );
      for (const style of styles) expect(style.opacity).toBe("1");
      if (styles.some((style) => style.transform !== "none")) scaled = true;
    }
    // The covered cards did recede.
    expect(scaled).toBe(true);
  });
});

test.describe("article", () => {
  test.use({ viewport: { width: 1280, height: 800 } });

  test("the reading bar reaches scaleX 1 at the end", async ({ page }) => {
    await page.goto("/insights/cybersecurity-five-habits");
    await expect(page.locator("html")).toHaveClass(/\blenis\b/);
    const bar = page.locator("[data-reading-progress]");
    await expect(bar).toHaveCount(1);
    const scale = () =>
      bar.evaluate((node) => new DOMMatrix(getComputedStyle(node).transform).a);
    expect(await scale()).toBeLessThan(0.05);
    await page.evaluate(() =>
      window.scrollTo(0, document.documentElement.scrollHeight),
    );
    await expect.poll(scale).toBeGreaterThan(0.999);
  });

  test("Copy link shows the toast", async ({ page, context }) => {
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    await page.goto("/insights/jurisis-updates");
    // Hydrated: Lenis is running, the button has its handler.
    await expect(page.locator("html")).toHaveClass(/\blenis\b/);
    await page.locator("[data-copy-link]").click();
    await expect(page.getByText("Link copied")).toBeVisible();
  });
});

test.describe("structured data", () => {
  test("case studies carry a valid CreativeWork", async ({ page }) => {
    for (const path of ["/work/jurisis", "/fr/realisations/hyla-shop"]) {
      await page.goto(path);
      const work = (await jsonLd(page)).find(
        (entry) => entry["@type"] === "CreativeWork",
      );
      expect(work, path).toBeTruthy();
      expect(work?.["@context"]).toBe("https://schema.org");
      expect(String(work?.name).length).toBeGreaterThan(3);
      expect(String(work?.description).length).toBeGreaterThan(20);
      expect(String(work?.image)).toMatch(/^https?:\/\/.+\/work\/.+\.webp$/);
      expect(work?.creator).toMatchObject({ name: "Digital House Company" });
    }
  });

  test("articles carry a valid Article", async ({ page }) => {
    for (const path of [
      "/insights/new-website",
      "/fr/ressources/cybersecurite-5-gestes",
    ]) {
      await page.goto(path);
      const article = (await jsonLd(page)).find(
        (entry) => entry["@type"] === "Article",
      );
      expect(article, path).toBeTruthy();
      expect(String(article?.headline).length).toBeGreaterThan(5);
      expect(String(article?.datePublished)).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(String(article?.image)).toMatch(
        /^https?:\/\/.+\/brand\/articles\//,
      );
      expect(article?.author).toMatchObject({ name: "Digital House Company" });
      expect(article?.publisher).toMatchObject({
        name: "Digital House Company",
      });
    }
  });
});

test("generated photos carry their caption everywhere", async ({ page }) => {
  for (const [path, caption] of [
    ["/", "AI-generated illustration"],
    ["/academy", "AI-generated illustration"],
    ["/about", "AI-generated illustration"],
  ] as const) {
    await page.goto(path);
    const photos = page.locator('img[src*="/brand/photos/"]');
    const count = await photos.count();
    expect(count, path).toBeGreaterThan(0);
    for (const photo of await photos.all()) {
      const text = await photo.evaluate(
        (node) =>
          node.closest("figure")?.querySelector("figcaption")?.textContent ??
          "",
      );
      expect(text, path).toContain(caption);
    }
  }
  await page.goto("/fr/a-propos");
  for (const photo of await page.locator('img[src*="/brand/photos/"]').all()) {
    const text = await photo.evaluate(
      (node) =>
        node.closest("figure")?.querySelector("figcaption")?.textContent ?? "",
    );
    expect(text).toContain("Illustration générée par IA");
  }
});

test.describe("reduced motion", () => {
  test.use({ reducedMotion: "reduce", viewport: { width: 1280, height: 800 } });

  test("no sticky and no scrub", async ({ page }) => {
    await page.goto("/academy");
    const cards = page.locator("[data-stack-card]");
    const positions = await cards.evaluateAll((nodes) =>
      nodes.map((node) => getComputedStyle(node).position),
    );
    expect(positions.every((position) => position !== "sticky")).toBe(true);
    await cards.nth(3).scrollIntoViewIfNeeded();
    await page.waitForTimeout(300);
    const transforms = await cards.evaluateAll((nodes) =>
      nodes.map((node) => getComputedStyle(node).transform),
    );
    expect(transforms.every((transform) => transform === "none")).toBe(true);
    await expect(page.locator(".pin-spacer")).toHaveCount(0);
  });
});

test.describe("no orphan ScrollTrigger", () => {
  test.use({ viewport: { width: 1280, height: 800 } });

  for (const [from, to, target] of [
    ["/work/les-ecuadors", "/work/jurisis", /\/work\/jurisis$/],
    [
      "/insights/generative-ai-smbs",
      "/insights/cybersecurity-five-habits",
      /\/insights\/cybersecurity-five-habits$/,
    ],
  ] as const) {
    test(`after moving from ${from} to ${to}`, async ({ page }) => {
      await page.goto(to);
      await expect(page.locator("html")).toHaveClass(/\blenis\b/);
      await page.waitForTimeout(600);
      const direct = await triggerCount(page);
      expect(direct).toBeGreaterThan(0);

      await page.goto(from);
      await expect(page.locator("html")).toHaveClass(/\blenis\b/);
      const link = from.startsWith("/work")
        ? page.locator("[data-next-link]")
        : page.locator(`[data-article-card] a[href$="${to}"]`).first();
      await link.scrollIntoViewIfNeeded();
      await link.click();
      await expect(page).toHaveURL(target);
      await expect(page.locator("html")).not.toHaveAttribute("data-curtain", {
        timeout: 5000,
      });
      await page.waitForTimeout(800);
      await expect.poll(() => triggerCount(page)).toBe(direct);
    });
  }
});

test("a case card opens its case study", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/work");
  await expect(page.locator("html")).toHaveClass(/\blenis\b/);
  await page.locator('[data-work-card="hyla-shop"] h3 a').click();
  await expect(page).toHaveURL(/\/work\/hyla-shop$/);
  await expect(page.locator("h1")).toContainText("E-commerce");
  await expect(page.locator("html")).not.toHaveAttribute("data-curtain", {
    timeout: 5000,
  });
});

test.describe("at 390px", () => {
  test.use({ viewport: { width: 390, height: 844 } });

  for (const [en, fr] of pages) {
    test(`no horizontal scroll on ${en}`, async ({ page }) => {
      for (const path of [en, fr]) {
        await page.goto(path);
        await page.waitForTimeout(300);
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth - window.innerWidth,
        );
        expect(overflow, path).toBeLessThanOrEqual(0);
      }
    });
  }
});
