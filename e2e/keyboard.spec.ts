import { expect, test, type Page } from "@playwright/test";

/*
 * Keyboard walk-throughs: every stop shows a focus ring (on the element or
 * its ::before, for cards whose link covers them), menus open, trap and
 * close from the keyboard.
 */
test.use({
  extraHTTPHeaders: { "Accept-Language": "en" },
  reducedMotion: "reduce",
});

test.beforeEach(async ({ context }) => {
  await context.addInitScript(() =>
    sessionStorage.setItem("dhc:preloaded", "1"),
  );
});

async function focusRing(page: Page) {
  return page.evaluate(() => {
    const element = document.activeElement as HTMLElement | null;
    if (!element || element === document.body)
      return { ok: false, what: "body" };
    const ring = (style: CSSStyleDeclaration) =>
      (style.outlineStyle !== "none" && parseFloat(style.outlineWidth) > 0) ||
      (style.boxShadow !== "none" && style.boxShadow !== "");
    const ok =
      ring(getComputedStyle(element)) ||
      ring(getComputedStyle(element, "::before")) ||
      ring(getComputedStyle(element, "::after"));
    return {
      ok,
      what: `${element.tagName.toLowerCase()} ${element.getAttribute("href") ?? element.textContent?.trim().slice(0, 40) ?? ""}`,
    };
  });
}

async function walk(page: Page, stops: number) {
  const missing: string[] = [];
  for (let index = 0; index < stops; index++) {
    await page.keyboard.press("Tab");
    const { ok, what } = await focusRing(page);
    // Past the last stop focus leaves the document (body), and the Next.js
    // dev overlay button is not part of the site.
    if (what === "body" || what.startsWith("nextjs-portal")) continue;
    if (!ok) missing.push(what);
  }
  return missing;
}

for (const path of [
  "/",
  "/work",
  "/products/jurisis",
  "/contact",
  "/contact?topic=build",
]) {
  test(`every stop shows its focus on ${path}`, async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto(path);
    await expect(page.locator("html")).toHaveClass(/\bjs\b|data-js|/);
    await page.waitForTimeout(500);
    expect(await walk(page, 45), path).toEqual([]);
  });
}

test("the skip link leads to the content", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/");
  await page.keyboard.press("Tab");
  const skip = page.getByRole("link", { name: "Skip to content" });
  await expect(skip).toBeFocused();
  await expect(skip).toBeVisible();
  await page.keyboard.press("Enter");
  await expect(page.locator("#main-content")).toBeFocused();
});

test("a mega menu opens, is walked and closes from the keyboard", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/");
  const trigger = page
    .locator("header")
    .getByRole("button", { name: "Expertise" });
  await trigger.focus();
  await page.keyboard.press("Enter");
  await expect(trigger).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Tab");
  const inside = await page.evaluate(
    () => document.activeElement?.closest("[data-side]") !== null,
  );
  expect(inside).toBe(true);
  expect((await focusRing(page)).ok).toBe(true);
  await page.keyboard.press("Escape");
  await expect(trigger).toHaveAttribute("aria-expanded", "false");
  await expect(trigger).toBeFocused();
});

test("the mobile menu traps focus and gives it back", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const toggle = page.locator("header").getByRole("button", { name: "Menu" });
  await toggle.focus();
  await page.keyboard.press("Enter");
  await expect(toggle).toHaveAttribute("aria-expanded", "true");
  const panelId = await toggle.getAttribute("aria-controls");
  await expect(page.getByRole("button", { name: "Close" })).toBeFocused();
  for (let index = 0; index < 30; index++) {
    await page.keyboard.press("Tab");
    const within = await page.evaluate(
      (id) => Boolean(id && document.activeElement?.closest(`[id="${id}"]`)),
      panelId,
    );
    expect(within, `stop ${index}`).toBe(true);
  }
  await page.keyboard.press("Escape");
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await expect(toggle).toBeFocused();
});

test("the /work filters and cards work from the keyboard", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/work");
  const smb = page.locator('[data-flip-filters] [data-filter="smb"]');
  await smb.focus();
  await page.keyboard.press("Enter");
  await expect(smb).toHaveAttribute("aria-pressed", "true");
  const card = page.locator('[data-work-card="hyla-shop"] h3 a');
  await card.focus();
  expect((await focusRing(page)).ok).toBe(true);
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/work\/hyla-shop$/);
});
