import { expect, test } from "@playwright/test";

const pages = [
  ["/expertise", "/fr/expertises"],
  ["/expertise/advise", "/fr/expertises/conseiller"],
  ["/expertise/build", "/fr/expertises/construire"],
  ["/expertise/operate", "/fr/expertises/operer"],
  ["/expertise/train", "/fr/expertises/former"],
  ["/expertise/invest", "/fr/expertises/investir"],
  ["/sovereignty", "/fr/souverainete"],
] as const;

test.beforeEach(async ({ context }) => {
  await context.addInitScript(() =>
    sessionStorage.setItem("dhc:preloaded", "1"),
  );
});

test.describe("expertise and sovereignty pages", () => {
  test.use({ extraHTTPHeaders: { "Accept-Language": "en" } });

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

test.describe("sticky side copy", () => {
  test.use({ viewport: { width: 1280, height: 800 } });

  test("the index follows the active practice", async ({ page }) => {
    await page.goto("/expertise/advise");
    const index = page.locator("#practices-title ~ ol button");
    await expect(index).toHaveCount(4);
    await page.evaluate(() => {
      const block = document.getElementById("practice-3")!;
      window.scrollTo(
        0,
        block.getBoundingClientRect().top + window.scrollY - 200,
      );
    });
    await expect(index.nth(2)).toHaveAttribute("aria-current", "true");
    await expect(index.nth(0)).not.toHaveAttribute("aria-current");
  });

  test("a click on the index scrolls to its block", async ({ page }) => {
    await page.goto("/expertise/build");
    // Hydrated: Lenis is running.
    await expect(page.locator("html")).toHaveClass(/\blenis\b/);
    // As a visitor would: in the section, with the scroll at rest.
    await page.evaluate(() =>
      document.getElementById("practices-title")!.scrollIntoView(),
    );
    await page.waitForTimeout(800);
    await page.locator("#practices-title ~ ol button").nth(3).click();
    await expect
      .poll(
        () =>
          page.evaluate(
            () =>
              document.getElementById("practice-4")!.getBoundingClientRect()
                .top,
          ),
        { timeout: 4000 },
      )
      .toBeLessThan(110);
    await expect(
      page.locator("#practices-title ~ ol button").nth(3),
    ).toHaveAttribute("aria-current", "true");
  });
});

test("the fifth practice leads back to the first", async ({ page }) => {
  await page.goto("/expertise/invest");
  await expect(page.locator("[data-next-link]")).toHaveAttribute(
    "href",
    /\/expertise\/advise$/,
  );
  await page.goto("/fr/expertises/investir");
  await expect(page.locator("[data-next-link]")).toHaveAttribute(
    "href",
    /\/fr\/expertises\/conseiller$/,
  );
});

test.describe("pins", () => {
  test("the hub and sovereignty pin one chapter on desktop", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    for (const path of ["/expertise", "/sovereignty"]) {
      await page.goto(path);
      await expect(page.locator(".pin-spacer"), path).toHaveCount(1);
    }
  });

  test.describe("under 768px", () => {
    test.use({ viewport: { width: 390, height: 844 } });

    for (const path of ["/expertise", "/sovereignty", "/expertise/operate"]) {
      test(`no pin and no horizontal scroll on ${path}`, async ({ page }) => {
        await page.goto(path);
        await page.waitForTimeout(400);
        await expect(page.locator(".pin-spacer")).toHaveCount(0);
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth - window.innerWidth,
        );
        expect(overflow).toBeLessThanOrEqual(0);
      });
    }
  });

  test.describe("reduced motion", () => {
    test.use({
      reducedMotion: "reduce",
      viewport: { width: 1280, height: 800 },
    });

    test("no pin, every legend and card visible", async ({ page }) => {
      await page.goto("/expertise");
      await expect(page.locator(".pin-spacer")).toHaveCount(0);
      for (const legend of await page.locator("[data-legend]").all()) {
        await expect(legend).toBeVisible();
      }
      await page.goto("/sovereignty");
      await expect(page.locator(".pin-spacer")).toHaveCount(0);
      await expect(page.locator("[data-process-map] h3")).toHaveCount(5);
    });
  });
});

test.describe("home LCP", () => {
  test.use({ viewport: { width: 1280, height: 800 } });

  test("is the server-rendered h1, under 1s, never hidden", async ({
    page,
  }) => {
    await page.addInitScript(() => {
      const w = window as unknown as {
        __lcp: { tag?: string; time: number }[];
        __hidden: number;
      };
      w.__lcp = [];
      w.__hidden = 0;
      new PerformanceObserver((list) =>
        list.getEntries().forEach((entry) =>
          w.__lcp.push({
            tag: (entry as PerformanceEntry & { element?: Element }).element
              ?.tagName,
            time: entry.startTime,
          }),
        ),
      ).observe({ type: "largest-contentful-paint", buffered: true });
      const sample = () => {
        const h1 = document.querySelector("h1");
        if (h1) {
          const style = getComputedStyle(h1);
          if (style.visibility !== "visible" || style.opacity !== "1")
            w.__hidden += 1;
        }
        if (performance.now() < 2500) requestAnimationFrame(sample);
      };
      requestAnimationFrame(sample);
    });
    await page.goto("/");
    await page.waitForTimeout(2600);
    const { lcp, hidden } = await page.evaluate(() => {
      const w = window as unknown as {
        __lcp: { tag?: string; time: number }[];
        __hidden: number;
      };
      return { lcp: w.__lcp.at(-1), hidden: w.__hidden };
    });
    expect(lcp?.tag).toBe("H1");
    expect(lcp?.time ?? Infinity).toBeLessThan(1000);
    expect(hidden).toBe(0);
  });
});
