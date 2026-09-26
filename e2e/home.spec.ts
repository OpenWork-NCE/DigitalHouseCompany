import { expect, test, type Page } from "@playwright/test";

const SCENE_UNITS = 6.8;

test.beforeEach(async ({ context }) => {
  await context.addInitScript(() =>
    sessionStorage.setItem("dhc:preloaded", "1"),
  );
});

/** Scrolls to a scene time, measured on the pinned section's own runway. */
async function toUnit(page: Page, unit: number) {
  await page.evaluate(
    ([unit, total]) => {
      const spacer =
        document.querySelector("[data-home-scene]")!.parentElement!;
      const start = spacer.getBoundingClientRect().top + window.scrollY;
      const distance = spacer.offsetHeight - window.innerHeight;
      window.scrollTo(0, start + (unit / total) * distance);
    },
    [unit, SCENE_UNITS] as const,
  );
  await page.waitForTimeout(120);
}

const opacities = (page: Page, selector: string) =>
  page.$$eval(selector, (nodes) =>
    nodes.map((node) => Number(getComputedStyle(node).opacity)),
  );

for (const viewport of [
  { width: 1280, height: 800 },
  { width: 390, height: 844 },
]) {
  test.describe(`scene at ${viewport.width}px`, () => {
    test.use({ viewport });

    test("never shows two method cards at 0.6 or more", async ({ page }) => {
      await page.goto("/");
      await page.waitForSelector(".pin-spacer");
      for (let unit = 2.7; unit <= SCENE_UNITS; unit += 0.05) {
        await toUnit(page, unit);
        const visible = (await opacities(page, "[data-morph-card]")).filter(
          (value) => value >= 0.6,
        );
        expect(
          visible.length,
          `at unit ${unit.toFixed(2)}`,
        ).toBeLessThanOrEqual(1);
      }
    });

    test("the figures cross-fade with the leaving CTAs, no empty beat", async ({
      page,
    }) => {
      await page.goto("/");
      await page.waitForSelector(".pin-spacer");
      let overlap = false;
      for (let unit = 0.4; unit <= 0.8 && !overlap; unit += 0.02) {
        await toUnit(page, unit);
        const [proof] = await opacities(page, "[data-proof]");
        const [cta] = await opacities(page, "[data-hero-cta]");
        overlap = proof > 0.05 && cta > 0.05;
      }
      expect(overlap).toBe(true);
    });

    test("scrolling back to the top restores the hero", async ({ page }) => {
      await page.goto("/");
      await page.waitForSelector(".pin-spacer");
      await toUnit(page, 5);
      await toUnit(page, 0);
      await page.waitForTimeout(300);
      for (const selector of [
        "[data-hero-copy]",
        "[data-hero-cta]",
        "[data-hero-marquee]",
      ]) {
        expect((await opacities(page, selector))[0], selector).toBeGreaterThan(
          0.99,
        );
      }
      expect(Math.max(...(await opacities(page, "[data-morph-card]")))).toBe(0);
    });

    test("no horizontal scroll", async ({ page }) => {
      await page.goto("/");
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth,
      );
      expect(overflow).toBeLessThanOrEqual(0);
    });
  });
}

test("the home page has a single h1", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("h1")).toHaveCount(1);
  await page.goto("/fr");
  await expect(page.locator("h1")).toHaveCount(1);
});

test.describe("reduced motion", () => {
  test.use({ reducedMotion: "reduce" });

  test("no pin, and every part of the scene is visible", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator(".pin-spacer")).toHaveCount(0);
    for (const selector of [
      "h1",
      "[data-proof]",
      "h2[data-plunge]",
      "[data-morph-card]",
    ]) {
      const locator = page.locator(selector);
      const count = await locator.count();
      for (let index = 0; index < count; index += 1) {
        await expect(locator.nth(index)).toBeVisible();
        const opacity = await locator
          .nth(index)
          .evaluate((node) => Number(getComputedStyle(node).opacity));
        expect(opacity, `${selector} #${index}`).toBe(1);
      }
    }
    // Final figures, not counters at zero.
    await expect(page.locator("[data-proof-value]").first()).toHaveText("600+");
  });
});

test("the footer is revealed at the end, even after a jump", async ({
  page,
}) => {
  await page.goto("/");
  // The pin adds its runway on hydration; jump once it exists.
  await page.waitForSelector(".pin-spacer");
  const footer = page.locator("[data-site-footer]");
  await expect(footer).toHaveAttribute("data-offstage", "");
  await page.evaluate(() =>
    window.scrollTo(0, document.documentElement.scrollHeight),
  );
  await expect(footer).not.toHaveAttribute("data-offstage");
  await expect(footer.getByRole("link", { name: "Book a call" })).toBeVisible();
});

/*
 * Proofs. The scatter window (0.45 to 1.7 scene units) holds the five
 * entrances, a 1.0 hold and the exits, 3.72 scatter units in all: the hold
 * runs from about 0.91 to 1.24. Scene unit 1.08 is its middle.
 */
const PROOF_HOLD = 1.08;
const PROOF_VALUES = ["600+", "5", "2", "1,000+", "96%"];

const proofState = (page: Page) =>
  page.$$eval("[data-proof]", (cards) =>
    cards.map((card) => {
      const rect = card.getBoundingClientRect();
      return {
        opacity: Number(getComputedStyle(card).opacity),
        value: card.querySelector("[data-proof-value]")?.textContent ?? "",
        rect: [rect.left, rect.top, rect.right, rect.bottom],
        overflow: card.scrollHeight - card.clientHeight,
      };
    }),
  );

test.describe("proof counters", () => {
  test.use({ viewport: { width: 1440, height: 900 } });

  test("each counter lands on its value as its card reaches opacity 1", async ({
    page,
  }) => {
    await page.goto("/");
    await page.waitForSelector(".pin-spacer");
    // Forward, then back: the counting rewinds with the scroll.
    const units: number[] = [];
    for (let unit = 0.45; unit <= 1.7; unit += 0.02) units.push(unit);
    for (const unit of [...units, ...units.reverse()]) {
      await toUnit(page, unit);
      const cards = await proofState(page);
      cards.forEach((card, index) => {
        const at = `${unit.toFixed(2)} #${index}`;
        if (card.opacity >= 0.999) {
          expect(card.value, at).toBe(PROOF_VALUES[index]);
        }
        if (card.opacity >= 0.5) {
          expect(card.value, at).not.toMatch(/^0\D*$/);
        }
      });
    }
  });
});

for (const width of [1280, 1440, 1600, 1920]) {
  for (const height of [720, 800, 1080]) {
    test(`no proof card overlaps another at ${width}x${height}`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height });
      await page.goto("/");
      await page.waitForSelector(".pin-spacer");
      await toUnit(page, PROOF_HOLD);
      await page.waitForTimeout(200);
      const cards = await proofState(page);
      for (const [index, card] of cards.entries()) {
        // The figures sit inside the screen, under the header.
        expect(card.rect[1], `#${index} top`).toBeGreaterThanOrEqual(64);
        expect(card.rect[3], `#${index} bottom`).toBeLessThanOrEqual(height);
        expect(card.opacity, `#${index} held`).toBe(1);
        expect(card.value, `#${index} value`).toBe(PROOF_VALUES[index]);
        expect(card.overflow, `#${index} content fits`).toBeLessThanOrEqual(0);
      }
      for (let a = 0; a < cards.length; a += 1) {
        for (let b = a + 1; b < cards.length; b += 1) {
          const [al, at, ar, ab] = cards[a].rect;
          const [bl, bt, br, bb] = cards[b].rect;
          // Distance between the two rectangles along the axis that separates them.
          const gap = Math.max(bl - ar, al - br, bt - ab, at - bb);
          expect(gap, `cards ${a} and ${b}`).toBeGreaterThanOrEqual(8);
        }
      }
    });
  }
}

test.describe("hero stills", () => {
  test.use({ viewport: { width: 1440, height: 900 } });

  const activeSlide = (page: Page) =>
    page
      .locator("[data-matter-large] [data-matter-slide][data-active]")
      .getAttribute("data-matter-slide");

  test("turn in a cross-fade at the top, and hold once scrolled", async ({
    page,
  }) => {
    test.setTimeout(60_000);
    await page.goto("/");
    await page.waitForSelector(".pin-spacer");
    expect(await activeSlide(page)).toBe("0");
    await expect.poll(() => activeSlide(page), { timeout: 15_000 }).toBe("1");
    await toUnit(page, 1.6);
    await page.waitForTimeout(9000);
    expect(await activeSlide(page)).toBe("1");
  });

  test("hold on the first still under reduced motion", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    await page.waitForTimeout(9000);
    expect(await activeSlide(page)).toBe("0");
  });
});
