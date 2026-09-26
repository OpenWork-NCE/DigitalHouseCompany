import { expect, test, type Page } from "@playwright/test";
import { localizedPairs } from "./paths";

test.use({ extraHTTPHeaders: { "Accept-Language": "en" } });

test.beforeEach(async ({ context }) => {
  await context.addInitScript(() =>
    sessionStorage.setItem("dhc:preloaded", "1"),
  );
});

const triggerCount = (page: Page) =>
  page.evaluate(() =>
    (
      window as Window & { __dhcTriggerCount?: () => number }
    ).__dhcTriggerCount?.(),
  );

async function settled(page: Page) {
  await expect(page.locator("html")).toHaveClass(/\blenis\b/);
  await expect(page.locator("html")).not.toHaveAttribute("data-curtain", {
    timeout: 6000,
  });
  await page.waitForTimeout(900);
}

async function clickFooterLink(page: Page, href: string) {
  await page.evaluate(() =>
    window.scrollTo(0, document.documentElement.scrollHeight),
  );
  await page.waitForTimeout(500);
  const link = page.locator(`footer a[href="${href}"]`).first();
  await link.scrollIntoViewIfNeeded();
  await link.click();
  await expect(page).toHaveURL(new RegExp(`${href.replace(/\//g, "\\/")}$`));
}

for (const width of [360, 390, 768]) {
  test.describe(`no horizontal scroll at ${width}px`, () => {
    test.use({ viewport: { width, height: 844 }, reducedMotion: "reduce" });

    for (const [en, fr] of localizedPairs()) {
      test(`${en} and ${fr}`, async ({ page }) => {
        for (const path of [en, fr]) {
          await page.goto(path);
          await page.waitForTimeout(200);
          const overflow = await page.evaluate(
            () => document.documentElement.scrollWidth - window.innerWidth,
          );
          expect(overflow, path).toBeLessThanOrEqual(0);
        }
      });
    }
  });
}

test("no ScrollTrigger outlives a 20-page journey", async ({ page }) => {
  test.setTimeout(300_000);
  await page.setViewportSize({ width: 1280, height: 800 });
  const journey = [
    "/expertise/advise",
    "/products/jurisis",
    "/work",
    "/academy",
    "/about",
    "/expertise/build",
    "/products/formia",
    "/insights",
    "/sovereignty",
    "/expertise/operate",
    "/products/indibot",
    "/contact",
    "/expertise/train",
    "/products/ia4africa",
    "/privacy",
    "/expertise/invest",
    "/products/figmani",
    "/legal-notice",
    "/products/uxdesign-cm",
    "/expertise/advise",
  ];

  // Reference: the count of each page on a direct load.
  const direct = new Map<string, number | undefined>();
  for (const path of new Set(journey)) {
    await page.goto(path);
    await settled(page);
    direct.set(path, await triggerCount(page));
  }

  await page.goto("/about");
  await settled(page);
  for (const path of journey) {
    await clickFooterLink(page, path);
    await settled(page);
    expect(await triggerCount(page), path).toBe(direct.get(path));
  }
});

test.describe("scrolling back to the top", () => {
  test.use({ viewport: { width: 1280, height: 800 } });

  for (const path of [
    "/expertise",
    "/expertise/build",
    "/sovereignty",
    "/products",
    "/products/indibot",
    "/industries/legal",
    "/work",
    "/work/hyla-shop",
    "/academy",
    "/about",
    "/insights",
    "/insights/jurisis-updates",
    "/contact",
  ]) {
    test(`leaves nothing hidden on ${path}`, async ({ page }) => {
      await page.goto(path);
      await settled(page);
      await page.evaluate(async () => {
        const step = window.innerHeight * 0.8;
        for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
          window.scrollTo(0, y);
          await new Promise((resolve) => setTimeout(resolve, 60));
        }
        window.scrollTo(0, 0);
      });
      await page.waitForTimeout(1800);
      const hidden = await page.evaluate(() => {
        const inView = (element: Element) => {
          const rect = element.getBoundingClientRect();
          return (
            rect.bottom > 0 &&
            rect.top < window.innerHeight * 0.8 &&
            rect.width > 0 &&
            rect.height > 0
          );
        };
        const targets = [
          ...document.querySelectorAll(
            '[data-animate="fade"], [data-reveal-group] > *, [data-split]',
          ),
        ].filter(inView);
        return targets
          .filter((element) => Number(getComputedStyle(element).opacity) < 0.99)
          .map((element) => element.outerHTML.slice(0, 80));
      });
      expect(hidden, path).toEqual([]);
    });
  }
});

test("page transitions hold forward, back and with the browser buttons", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/about");
  await settled(page);
  await clickFooterLink(page, "/academy");
  await settled(page);
  await expect(page.locator("h1")).toBeVisible();

  await page.goBack();
  await expect(page).toHaveURL(/\/about$/);
  await settled(page);
  await expect(page.locator("h1")).toBeVisible();

  await page.goForward();
  await expect(page).toHaveURL(/\/academy$/);
  await settled(page);
  await expect(page.locator("h1")).toBeVisible();

  await clickFooterLink(page, "/work");
  await settled(page);
  await expect(page.locator("h1")).toBeVisible();
});
