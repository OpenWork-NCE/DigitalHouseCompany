import { expect, test } from "@playwright/test";
import { localizedPaths } from "./paths";

test.describe("routing", () => {
  // Browser language only matters on a first visit; pin it for determinism.
  test.use({ extraHTTPHeaders: { "Accept-Language": "en" } });

  test("every route answers 200 in both languages", async ({
    playwright,
    baseURL,
    request,
  }) => {
    // One request per localized URL; a cold dev server compiles each route.
    test.setTimeout(180_000);
    const paths = localizedPaths();
    expect(paths.length).toBeGreaterThan(60);
    for (const path of paths) {
      // Fresh context each time: a visit to /fr stores the locale cookie.
      const context = await playwright.request.newContext({
        baseURL,
        extraHTTPHeaders: { "Accept-Language": "en" },
      });
      const response = await context.get(path, { maxRedirects: 0 });
      expect(response.status(), path).toBe(200);
      await context.dispose();
    }
    expect((await request.get("/work/unknown")).status()).toBe(404);
    expect((await request.get("/fr/nulle-part")).status()).toBe(404);
  });

  test("a French browser is sent to /fr on its first visit", async ({
    request,
  }) => {
    const response = await request.get("/expertise", {
      headers: { "Accept-Language": "fr-FR,fr;q=0.9" },
      maxRedirects: 0,
    });
    expect(response.status()).toBe(307);
    expect(response.headers().location).toMatch(/\/fr\/expertises$/);
  });
});

test("pages expose hreflang alternates", async ({ page }) => {
  await page.goto("/fr/expertises/conseiller");
  await expect(
    page.locator('link[rel="alternate"][hreflang="en"]'),
  ).toHaveAttribute("href", /\/expertise\/advise$/);
  await expect(
    page.locator('link[rel="alternate"][hreflang="x-default"]'),
  ).toHaveAttribute("href", /\/expertise\/advise$/);
});

test.describe("with reduced motion", () => {
  test.use({ reducedMotion: "reduce" });

  test("the language switch keeps the equivalent page", async ({ page }) => {
    await page.goto("/products/jurisis");
    await page.getByRole("link", { name: "FR", exact: true }).first().click();
    await expect(page).toHaveURL(/\/fr\/produits\/jurisis$/);
    await page.getByRole("link", { name: "EN", exact: true }).first().click();
    await expect(page).toHaveURL(/\/products\/jurisis$/);
  });

  test("the chosen theme survives a reload", async ({ page }) => {
    await page.goto("/");
    const html = page.locator("html");
    const wasDark = (await html.getAttribute("class"))?.includes("dark");
    await page
      .getByRole("button", {
        name: wasDark ? "Switch to light mode" : "Switch to dark mode",
      })
      .click();
    const expected = wasDark ? /\blight\b/ : /\bdark\b/;
    await expect(html).toHaveClass(expected);
    await page.reload();
    await expect(html).toHaveClass(expected);
  });

  test("no preloader, custom cursor or Lenis", async ({ page }) => {
    await page.goto("/");
    await page.mouse.move(400, 300);
    const html = page.locator("html");
    await expect(html).not.toHaveAttribute("data-preload");
    await expect(html).not.toHaveAttribute("data-cursor-active");
    await expect(html).not.toHaveClass(/\blenis\b/);
    await expect(page.locator(".preloader")).toBeHidden();
  });
});

test("full motion mounts Lenis, the cursor and the first-visit preloader", async ({
  page,
}) => {
  await page.goto("/");
  const html = page.locator("html");
  await expect(page.locator(".preloader")).toBeVisible();
  await expect(html).toHaveClass(/\blenis\b/);
  await page.mouse.move(400, 300);
  await expect(html).toHaveAttribute("data-cursor-active", "");
  await expect(page.locator(".preloader")).toBeHidden({ timeout: 5000 });
  await page.reload();
  await expect(html).not.toHaveAttribute("data-preload");
});

test.describe("at 390px", () => {
  test.use({ viewport: { width: 390, height: 844 }, reducedMotion: "reduce" });

  for (const path of [
    "/",
    "/fr/expertises/conseiller",
    "/products/formia",
    "/contact",
    "/fr/nulle-part",
  ]) {
    test(`no horizontal scroll on ${path}`, async ({ page }) => {
      await page.goto(path);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth,
      );
      expect(overflow).toBeLessThanOrEqual(0);
    });
  }
});

test.describe("header fits every desktop width", () => {
  test.use({ reducedMotion: "reduce" });

  for (const width of [1024, 1152, 1280, 1366]) {
    for (const path of ["/", "/fr"]) {
      test(`${path} at ${width}px`, async ({ page }) => {
        await page.setViewportSize({ width, height: 800 });
        await page.goto(path);
        const overflow = await page.evaluate(() => {
          const row = document.querySelector("header .container-site");
          return row ? row.scrollWidth - row.clientWidth : -1;
        });
        expect(overflow).toBe(0);
      });
    }
  }
});
