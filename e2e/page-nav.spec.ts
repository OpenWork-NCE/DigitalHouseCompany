import { expect, test, type Page } from "@playwright/test";

test.beforeEach(async ({ context }) => {
  await context.addInitScript(() =>
    sessionStorage.setItem("dhc:preloaded", "1"),
  );
});

const root = (page: Page) => page.locator("[data-page-nav]");
const button = (page: Page) => page.locator("[data-page-nav-button]");
const panel = (page: Page) => page.locator("[data-page-nav-panel]");
const rows = (page: Page) => panel(page).locator("ol [data-nav-item]");

async function ready(page: Page, path: string) {
  await page.goto(path);
  await expect(page.locator("html")).toHaveClass(/\blenis\b/);
  await page.waitForTimeout(600);
}

async function scrollTo(page: Page, y: number) {
  await page.evaluate((top) => window.scrollTo(0, top), y);
  await page.waitForTimeout(500);
}

/** Past the first screen, then the button is shown. */
async function reveal(page: Page) {
  await scrollTo(page, (page.viewportSize()?.height ?? 800) * 1.5);
  await expect(root(page)).toHaveAttribute("data-visible", "");
  await expect(button(page)).toBeVisible();
}

test.describe("back to top, fine pointer", () => {
  test.use({ viewport: { width: 1280, height: 800 } });

  test("shows where you are: contents, position and section", async ({
    page,
  }) => {
    await ready(page, "/about");
    await reveal(page);
    await expect(button(page)).toContainText(/0\d\s*\/\s*0\d/);
    await expect(button(page)).toHaveAttribute(
      "aria-label",
      /^Page contents, section \d+ of \d+: .+$/,
    );
    await expect(page.locator("[data-page-nav-top]")).toHaveAttribute(
      "aria-label",
      "Back to top",
    );
  });

  test("appears after one screen and hides again at the top", async ({
    page,
  }) => {
    await ready(page, "/expertise/advise");
    await expect(root(page)).not.toHaveAttribute("data-visible", "");
    await expect(button(page)).toBeHidden();
    await reveal(page);
    await scrollTo(page, 0);
    await expect(root(page)).not.toHaveAttribute("data-visible", "");
    await expect(button(page)).toBeHidden();
  });

  test("the panel opens on hover, stays while pointed, closes after", async ({
    page,
  }) => {
    await ready(page, "/expertise/advise");
    await reveal(page);
    await button(page).hover();
    await expect(button(page)).toHaveAttribute("aria-expanded", "true");
    await expect(panel(page)).toBeVisible();
    await expect(panel(page)).toHaveAttribute("aria-label", "Page navigation");
    await rows(page).first().hover();
    await page.waitForTimeout(400);
    await expect(button(page)).toHaveAttribute("aria-expanded", "true");
    await page.mouse.move(200, 200);
    await expect(button(page)).toHaveAttribute("aria-expanded", "false");
  });

  test("the panel opens on keyboard focus; arrows walk it; Escape closes it", async ({
    page,
  }) => {
    await ready(page, "/expertise/advise");
    // The button follows the footer in the tab order (the footer is only
    // painted near the end of the page).
    await scrollTo(page, 100_000);
    await expect(root(page)).toHaveAttribute("data-visible", "");
    // The footer ends on "Cookie settings".
    await page.locator("[data-consent-settings-link]").focus();
    await page.keyboard.press("Tab");
    await expect(button(page)).toBeFocused();
    await expect(button(page)).toHaveAttribute("aria-expanded", "true");

    const count = await panel(page).locator("[data-nav-item]").count();
    await page.keyboard.press("ArrowDown");
    await expect(rows(page).first()).toBeFocused();
    await page.keyboard.press("ArrowDown");
    await expect(rows(page).nth(1)).toBeFocused();
    await page.keyboard.press("ArrowUp");
    await expect(rows(page).first()).toBeFocused();
    await page.keyboard.press("ArrowUp");
    // Wraps to the last item, the "Back to top" line.
    await expect(
      panel(page)
        .locator("[data-nav-item]")
        .nth(count - 1),
    ).toBeFocused();

    await page.keyboard.press("Escape");
    await expect(button(page)).toHaveAttribute("aria-expanded", "false");
    await expect(button(page)).toBeFocused();
  });

  test("each line leads to its section and focuses its heading", async ({
    page,
  }) => {
    test.setTimeout(90_000);
    await ready(page, "/expertise/advise");
    await reveal(page);
    const targets = await rows(page).evaluateAll((links) =>
      links.map((link) => link.getAttribute("href")!.slice(1)),
    );
    expect(targets[0]).toBe("introduction");
    expect(targets.length).toBeGreaterThanOrEqual(3);
    for (const [index, id] of targets.entries()) {
      await reveal(page).catch(() => undefined);
      if (!(await button(page).isVisible())) await scrollTo(page, 1200);
      await button(page).hover();
      await expect(panel(page)).toBeVisible();
      await rows(page).nth(index).click();
      await page.waitForTimeout(1600);
      const state = await page.evaluate((sectionId) => {
        const section = document.getElementById(sectionId)!;
        const active = document.activeElement;
        return {
          focusedInside: Boolean(active && section.contains(active)),
          heading: active?.tagName,
          top: section.getBoundingClientRect().top,
        };
      }, id);
      expect(state.focusedInside, id).toBe(true);
      expect(["H1", "H2"], id).toContain(state.heading);
      // Below the header's height, never under it.
      expect(state.top, id).toBeGreaterThanOrEqual(-2);
      expect(state.top, id).toBeLessThanOrEqual(90);
    }
  });

  test("the active line follows the scroll", async ({ page }) => {
    await ready(page, "/about");
    await reveal(page);
    const ids = await rows(page).evaluateAll((links) =>
      links.map((link) => link.getAttribute("href")!.slice(1)),
    );
    for (const [index, id] of ids.entries()) {
      if (index === 0) continue;
      await page.evaluate((sectionId) => {
        const section = document.getElementById(sectionId)!;
        const top = section.getBoundingClientRect().top + window.scrollY;
        // Its top just above the 40% line: the section is active.
        window.scrollTo(0, top - window.innerHeight * 0.3);
      }, id);
      await page.waitForTimeout(400);
      await expect(rows(page).nth(index), id).toHaveAttribute(
        "aria-current",
        "location",
      );
    }
  });

  test("the button and Back to top return to the top", async ({ page }) => {
    await ready(page, "/about");
    await scrollTo(page, 2400);
    await page.locator("[data-page-nav-top]").click();
    await page.waitForTimeout(1600);
    expect(await page.evaluate(() => window.scrollY)).toBeLessThan(2);
    await reveal(page);
    await button(page).hover();
    await panel(page).getByRole("button", { name: "Back to top" }).click();
    await page.waitForTimeout(1600);
    expect(await page.evaluate(() => window.scrollY)).toBeLessThan(2);
    await expect(page.locator("#introduction h1")).toBeFocused();
  });

  test("the home scene is the introduction", async ({ page }) => {
    await ready(page, "/fr");
    await reveal(page);
    await button(page).hover();
    await expect(rows(page).first()).toHaveText(/01\s*Introduction/);
    await expect(panel(page)).toHaveAttribute(
      "aria-label",
      "Navigation dans la page",
    );
    await expect(panel(page).locator("p").first()).toHaveText("Sur cette page");
  });
});

test.describe("back to top, touch", () => {
  test.use({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true,
  });

  test("a first tap opens the sheet, a tap outside closes it", async ({
    page,
  }) => {
    await ready(page, "/academy");
    await reveal(page);
    await button(page).tap();
    await expect(button(page)).toHaveAttribute("aria-expanded", "true");
    await expect(panel(page)).toBeVisible();
    const height = await rows(page)
      .first()
      .evaluate((row) => row.getBoundingClientRect().height);
    expect(height).toBeGreaterThanOrEqual(48);
    await page.touchscreen.tap(40, 300);
    await expect(button(page)).toHaveAttribute("aria-expanded", "false");
  });

  test("is hidden while the mobile menu is open", async ({ page }) => {
    await ready(page, "/academy");
    await reveal(page);
    // Dispatched: a tap would first scroll the tucked-away header into view.
    await page
      .locator("header")
      .getByRole("button", { name: "Menu" })
      .dispatchEvent("click");
    await expect(page.getByRole("button", { name: "Close" })).toBeVisible();
    await expect(button(page)).toBeHidden();
    await page.getByRole("button", { name: "Close" }).tap();
    await expect(button(page)).toBeVisible();
  });
});
