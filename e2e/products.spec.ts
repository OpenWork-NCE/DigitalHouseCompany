import { expect, test } from "@playwright/test";

const products = [
  ["/products", "/fr/produits"],
  ["/products/formia", "/fr/produits/formia"],
  ["/products/jurisis", "/fr/produits/jurisis"],
  ["/products/indibot", "/fr/produits/indibot"],
  ["/products/ia4africa", "/fr/produits/ia4africa"],
  ["/products/figmani", "/fr/produits/figmani"],
  ["/products/uxdesign-cm", "/fr/produits/uxdesign-cm"],
] as const;

const industries = [
  ["/industries", "/fr/secteurs"],
  ["/industries/healthcare", "/fr/secteurs/sante"],
  ["/industries/industry", "/fr/secteurs/industrie"],
  ["/industries/public-sector", "/fr/secteurs/secteur-public"],
  ["/industries/smb", "/fr/secteurs/pme-independants"],
  ["/industries/legal", "/fr/secteurs/droit"],
  ["/industries/education", "/fr/secteurs/education"],
  ["/industries/finance", "/fr/secteurs/finance"],
  ["/industries/communication", "/fr/secteurs/communication"],
] as const;

const pages = [...products, ...industries];
const saas = ["formia", "jurisis", "indibot"] as const;
const productPages = products.slice(1);

test.beforeEach(async ({ context }) => {
  await context.addInitScript(() =>
    sessionStorage.setItem("dhc:preloaded", "1"),
  );
});

test.use({ extraHTTPHeaders: { "Accept-Language": "en" } });

test.describe("products and industries pages", () => {
  test("answer 200 in both languages", async ({ playwright, baseURL }) => {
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
});

test.describe("feature close-ups", () => {
  test.use({ viewport: { width: 1280, height: 800 } });

  // Roles that end hidden by design (the analysing bar, the typed draft...).
  const endHidden = ["analysing", "typed", "typing", "pending"];

  for (const slug of saas) {
    test(`${slug}: one window in the hero, one close-up per feature, each played on entry`, async ({
      page,
    }) => {
      await page.goto(`/products/${slug}`);
      await expect(page.locator("html")).toHaveClass(/\blenis\b/);
      await expect(page.locator("[data-product-stage]")).toHaveCount(1);
      const details = page.locator("[data-feature-detail]");
      await expect(details).toHaveCount(4);

      for (let index = 0; index < 4; index += 1) {
        const detail = details.nth(index);
        await detail.evaluate((node) =>
          window.scrollTo(
            0,
            node.getBoundingClientRect().top + window.scrollY - 200,
          ),
        );
        await page.waitForTimeout(3200);
        const hidden = await detail.evaluate(
          (node, skip) =>
            Array.from(node.querySelectorAll<HTMLElement>("[data-role]"))
              .filter((el) => !skip.includes(el.dataset.role ?? ""))
              .filter((el) => Number(getComputedStyle(el).opacity) < 0.99)
              .map((el) => el.dataset.role),
          endHidden,
        );
        expect(hidden, `${slug} close-up ${index + 1}`).toEqual([]);
      }
    });
  }
});

test("the side copy column is sticky on desktop", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/expertise/advise");
  const position = await page
    .locator("[data-sticky-column] > div")
    .evaluate((node) => getComputedStyle(node).position);
  expect(position).toBe("sticky");
});

test.describe("no sticky column", () => {
  test("under 1024px", async ({ page }) => {
    await page.setViewportSize({ width: 1000, height: 800 });
    for (const path of ["/expertise/build", "/expertise/advise"]) {
      await page.goto(path);
      const position = await page
        .locator("[data-sticky-column] > div")
        .evaluate((node) => getComputedStyle(node).position);
      expect(position, path).not.toBe("sticky");
    }
  });

  test.describe("under reduced motion", () => {
    test.use({
      reducedMotion: "reduce",
      viewport: { width: 1280, height: 800 },
    });

    test("the stage lands on its final state", async ({ page }) => {
      for (const path of ["/expertise/build"]) {
        await page.goto(path);
        const position = await page
          .locator("[data-sticky-column] > div")
          .evaluate((node) => getComputedStyle(node).position);
        expect(position, path).not.toBe("sticky");
      }
      await page.goto("/products/formia");
      for (const selector of [
        '[data-product-stage] [data-role="ready"]',
        '[data-feature-detail] [data-role="ready"]',
      ]) {
        await expect(page.locator(selector).first()).toHaveCSS("opacity", "1");
      }
    });
  });
});

test.describe("FAQ", () => {
  test("opens from the keyboard and exposes aria-expanded", async ({
    page,
  }) => {
    await page.goto("/products/indibot");
    const button = page.locator("[data-faq] button").first();
    await expect(button).toHaveAttribute("aria-expanded", "false");
    const panel = page.locator(
      `#${await button.getAttribute("aria-controls")}`,
    );
    await expect(panel).toBeHidden();
    await button.focus();
    await page.keyboard.press("Enter");
    await expect(button).toHaveAttribute("aria-expanded", "true");
    await expect(panel).toBeVisible();
    await page.keyboard.press("Space");
    await expect(button).toHaveAttribute("aria-expanded", "false");
    await expect(panel).toBeHidden();
  });

  test("every product page carries a valid FAQPage", async ({ page }) => {
    for (const [en, fr] of productPages) {
      for (const path of [en, fr]) {
        await page.goto(path);
        const blocks = await page
          .locator('script[type="application/ld+json"]')
          .allTextContents();
        const data = blocks.map(
          (text) => JSON.parse(text) as Record<string, unknown>,
        );
        const faq = data.find((entry) => entry["@type"] === "FAQPage");
        expect(faq, path).toBeTruthy();
        expect(faq?.["@context"]).toBe("https://schema.org");
        const questions = faq?.mainEntity as {
          "@type": string;
          name: string;
          acceptedAnswer: { "@type": string; text: string };
        }[];
        await expect(page.locator("[data-faq] button")).toHaveCount(
          questions.length,
        );
        for (const question of questions) {
          expect(question["@type"]).toBe("Question");
          expect(question.name.length).toBeGreaterThan(5);
          expect(question.acceptedAnswer["@type"]).toBe("Answer");
          expect(question.acceptedAnswer.text.length).toBeGreaterThan(10);
        }
        const isSaas = saas.some((slug) => path.endsWith(`/${slug}`));
        const app = data.find(
          (entry) => entry["@type"] === "SoftwareApplication",
        );
        expect(Boolean(app), path).toBe(isSaas);
        if (app) {
          expect(app).not.toHaveProperty("offers");
          expect(app).not.toHaveProperty("aggregateRating");
          expect(app.publisher).toMatchObject({
            name: "Digital House Company",
          });
        }
      }
    }
  });
});

test.describe("calls to action", () => {
  test("SaaS demos lead to /contact?product={slug}", async ({ page }) => {
    // English first: a visit to /fr stores the French locale cookie.
    for (const slug of saas) {
      await page.goto(`/products/${slug}`);
      const links = page.locator("[data-demo-link]");
      await expect(links).toHaveCount(2);
      for (const link of await links.all()) {
        await expect(link).toHaveAttribute("href", `/contact?product=${slug}`);
      }
    }
    for (const slug of saas) {
      await page.goto(`/fr/produits/${slug}`);
      await expect(page.locator("[data-demo-link]").first()).toHaveAttribute(
        "href",
        `/fr/contact?product=${slug}`,
      );
    }
  });

  test("external hub links open in a new tab", async ({ page }) => {
    for (const [slug, site] of [
      ["ia4africa", "https://ia4africa.org"],
      ["figmani", "https://figmani.be"],
    ] as const) {
      await page.goto(`/products/${slug}`);
      const links = page.locator("[data-external-link]");
      await expect(links).toHaveCount(2);
      for (const link of await links.all()) {
        await expect(link).toHaveAttribute("href", site);
        await expect(link).toHaveAttribute("target", "_blank");
        await expect(link).toHaveAttribute("rel", /\bnoopener\b/);
        await expect(link).toHaveAccessibleName(/opens in a new tab/i);
      }
    }
    // uxdesign.cm does not answer: its button leads to /contact.
    await page.goto("/products/uxdesign-cm");
    await expect(page.locator("[data-external-link]")).toHaveCount(0);
  });
});

test("the last product and the last industry lead back to the first", async ({
  page,
}) => {
  await page.goto("/products/uxdesign-cm");
  await expect(page.locator("[data-next-link]")).toHaveAttribute(
    "href",
    /\/products\/formia$/,
  );
  await page.goto("/fr/secteurs/communication");
  await expect(page.locator("[data-next-link]")).toHaveAttribute(
    "href",
    /\/fr\/secteurs\/sante$/,
  );
});

test("no ScrollTrigger outlives a move between products", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  const count = () =>
    page.evaluate(() =>
      (
        window as Window & { __dhcTriggerCount?: () => number }
      ).__dhcTriggerCount?.(),
    );

  await page.goto("/products/jurisis");
  await expect(page.locator("html")).toHaveClass(/\blenis\b/);
  await page.waitForTimeout(600);
  const direct = await count();
  expect(direct).toBeGreaterThan(0);

  await page.goto("/products/formia");
  await expect(page.locator("html")).toHaveClass(/\blenis\b/);
  await page.locator("[data-next-link]").scrollIntoViewIfNeeded();
  await page.locator("[data-next-link]").click();
  await expect(page).toHaveURL(/\/products\/jurisis$/);
  await expect(page.locator("html")).not.toHaveAttribute("data-curtain", {
    timeout: 5000,
  });
  await page.waitForTimeout(800);
  await expect.poll(count).toBe(direct);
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
