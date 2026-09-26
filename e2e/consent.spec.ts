import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

/*
 * Cookie consent, from a first visit: no choice on record (the config's
 * default consent cookie is cleared here).
 */
test.use({
  storageState: { cookies: [], origins: [] },
  viewport: { width: 1280, height: 800 },
});

test.beforeEach(async ({ context }) => {
  await context.addInitScript(() =>
    sessionStorage.setItem("dhc:preloaded", "1"),
  );
});

const banner = (page: Page) => page.locator("[data-consent-banner]");
const settings = (page: Page) => page.locator("[data-consent-settings]");

async function recorded(page: Page) {
  const cookie = (await page.context().cookies()).find(
    (entry) => entry.name === "dhc-consent",
  );
  return cookie
    ? (JSON.parse(decodeURIComponent(cookie.value)) as Record<string, unknown>)
    : null;
}

test("the banner asks on a first visit; refusing is as easy as accepting", async ({
  page,
}) => {
  await page.goto("/");
  await expect(banner(page)).toBeVisible();
  const refuse = page.locator("[data-consent-refuse]");
  const accept = page.locator("[data-consent-accept]");
  const [refuseBox, acceptBox] = await Promise.all([
    refuse.boundingBox(),
    accept.boundingBox(),
  ]);
  expect(refuseBox?.width).toBeCloseTo(acceptBox?.width ?? 0, 0);
  expect(refuseBox?.height).toBeCloseTo(acceptBox?.height ?? 0, 0);
  expect(await refuse.getAttribute("class")).toBe(
    await accept.getAttribute("class"),
  );
  expect(await recorded(page)).toBeNull();

  await refuse.click();
  await expect(banner(page)).toHaveCount(0);
  expect(await recorded(page)).toMatchObject({
    version: 1,
    analytics: false,
    external: false,
  });
  await page.reload();
  await expect(banner(page)).toHaveCount(0);
});

test("accepting all records both categories", async ({ page }) => {
  await page.goto("/fr");
  await expect(banner(page)).toContainText("Vos données, votre choix");
  await page.locator("[data-consent-accept]").click();
  expect(await recorded(page)).toMatchObject({
    analytics: true,
    external: true,
  });
});

test("customising: every switch starts off, the choice is saved as set", async ({
  page,
}) => {
  await page.goto("/");
  await page.locator("[data-consent-customise]").click();
  await expect(settings(page)).toBeVisible();
  const switches = settings(page).getByRole("switch");
  await expect(switches).toHaveCount(2);
  for (const control of await switches.all()) {
    await expect(control).toHaveAttribute("aria-checked", "false");
  }
  await settings(page)
    .getByRole("switch", { name: "Audience measurement" })
    .click();
  await page.locator("[data-consent-save]").click();
  await expect(settings(page)).toBeHidden();
  await expect(banner(page)).toHaveCount(0);
  expect(await recorded(page)).toMatchObject({
    analytics: true,
    external: false,
  });
});

test("the footer reopens the settings; Escape closes them and gives the focus back", async ({
  page,
}) => {
  await page.goto("/about");
  await page.locator("[data-consent-refuse]").click();
  await page.evaluate(() =>
    window.scrollTo(0, document.documentElement.scrollHeight),
  );
  const link = page.locator("[data-consent-settings-link]");
  await link.scrollIntoViewIfNeeded();
  await link.focus();
  await page.keyboard.press("Enter");
  await expect(settings(page)).toBeVisible();
  await expect(
    settings(page).getByRole("switch", { name: "External content" }),
  ).toHaveAttribute("aria-checked", "false");
  await page.keyboard.press("Escape");
  await expect(settings(page)).toBeHidden();
  await expect(link).toBeFocused();
});

test("with Global Privacy Control, the banner still asks and nothing optional is on", async ({
  page,
  context,
}) => {
  await context.addInitScript(() =>
    Object.defineProperty(navigator, "globalPrivacyControl", { value: true }),
  );
  await page.goto("/");
  await expect(banner(page)).toBeVisible();
  expect(await recorded(page)).toBeNull();
  await page.locator("[data-consent-customise]").click();
  await expect(settings(page).locator("[data-consent-gpc]")).toBeVisible();
  for (const control of await settings(page).getByRole("switch").all()) {
    await expect(control).toHaveAttribute("aria-checked", "false");
  }
  await page.locator("[data-consent-save]").click();
  expect(await recorded(page)).toMatchObject({
    analytics: false,
    external: false,
    gpc: true,
  });
});

test("the settings sit under the custom cursor, not in the top layer", async ({
  page,
}) => {
  await page.goto("/");
  await page.locator("[data-consent-customise]").click();
  await expect(settings(page)).toBeVisible();
  const [panel, cursor] = await page.evaluate(() => [
    Number(
      getComputedStyle(
        document.querySelector("[data-consent-settings]")!.parentElement!,
      ).zIndex,
    ),
    // The cursor mounts with a fine pointer only; its layer is z-110.
    Number(
      getComputedStyle(
        document.querySelector("[class*='group/cursor']") ?? document.body,
      ).zIndex,
    ) || 110,
  ]);
  expect(panel).toBeLessThan(cursor);
  // The page behind is inert while the settings are open.
  expect(
    await page.locator("main").evaluate((node) => (node as HTMLElement).inert),
  ).toBe(true);
});

test("a choice older than six months is asked again", async ({
  page,
  context,
  baseURL,
}) => {
  const old = new Date(Date.now() - 200 * 24 * 60 * 60 * 1000).toISOString();
  await context.addCookies([
    {
      name: "dhc-consent",
      value: encodeURIComponent(
        JSON.stringify({
          version: 1,
          date: old,
          analytics: true,
          external: true,
        }),
      ),
      url: baseURL,
    },
  ]);
  await page.goto("/");
  await expect(banner(page)).toBeVisible();
});

for (const theme of ["light", "dark"] as const) {
  test(`banner and settings pass axe, ${theme} theme`, async ({
    page,
    context,
  }) => {
    await context.addInitScript(
      (value) => localStorage.setItem("theme", value),
      theme,
    );
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    await expect(banner(page)).toBeVisible();
    const scan = async (include: string) => {
      const results = await new AxeBuilder({ page })
        .include(include)
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
        .analyze();
      return results.violations
        .filter((v) => v.impact === "serious" || v.impact === "critical")
        .map(
          (v) =>
            `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(" | ")}`,
        );
    };
    expect(await scan("[data-consent-banner]")).toEqual([]);
    await page.locator("[data-consent-customise]").click();
    await expect(settings(page)).toBeVisible();
    expect(await scan("[data-consent-settings]")).toEqual([]);
  });
}
