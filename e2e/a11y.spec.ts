import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { localizedPairs } from "./paths";

/*
 * axe on every page, both languages, both themes. Reduced motion lands every
 * reveal on its final state, so contrast is checked on what people read.
 * Third-party frames (Turnstile) and the Next.js dev overlay are out of scope.
 */
test.use({
  reducedMotion: "reduce",
  viewport: { width: 1280, height: 900 },
  extraHTTPHeaders: { "Accept-Language": "en" },
});

for (const theme of ["light", "dark"] as const) {
  test.describe(`axe, ${theme} theme`, () => {
    test.beforeEach(async ({ context }) => {
      await context.addInitScript((value) => {
        sessionStorage.setItem("dhc:preloaded", "1");
        localStorage.setItem("theme", value);
      }, theme);
    });

    for (const [en, fr] of localizedPairs()) {
      test(`${en} and ${fr}`, async ({ page }) => {
        test.setTimeout(90_000);
        for (const path of [en, fr]) {
          await page.goto(path);
          await expect(page.locator("html")).toHaveClass(
            theme === "dark" ? /\bdark\b/ : /^(?!.*\bdark\b)/,
          );
          const results = await new AxeBuilder({ page })
            .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
            .exclude("iframe")
            .exclude("nextjs-portal")
            .analyze();
          const blocking = results.violations
            .filter(
              (violation) =>
                violation.impact === "serious" ||
                violation.impact === "critical",
            )
            .map(
              (violation) =>
                `${violation.id} (${violation.impact}): ${violation.nodes
                  .slice(0, 3)
                  .map((node) => node.target.join(" "))
                  .join(" | ")}`,
            );
          expect(blocking, `${path} (${theme})`).toEqual([]);
        }
      });
    }
  });
}
