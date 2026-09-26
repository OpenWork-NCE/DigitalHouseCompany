import { defineConfig, devices } from "@playwright/test";

// Set PLAYWRIGHT_BASE_URL to test an already running server (e.g. pnpm start).
const externalBaseUrl = process.env.PLAYWRIGHT_BASE_URL;
const baseURL = externalBaseUrl ?? "http://localhost:3000";

// Every spec starts with a consent choice on record (all refused, dated
// now), so the banner never covers the page; e2e/consent.spec.ts clears it.
const consentCookie = {
  name: "dhc-consent",
  value: encodeURIComponent(
    JSON.stringify({
      version: 1,
      date: new Date().toISOString(),
      analytics: false,
      external: false,
    }),
  ),
  domain: new URL(baseURL).hostname,
  path: "/",
  expires: -1,
  httpOnly: false,
  secure: false,
  sameSite: "Lax" as const,
};

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 2 : 0,
  reporter: process.env.CI ? "github" : "list",
  use: {
    baseURL,
    storageState: { cookies: [consentCookie], origins: [] },
    locale: "en-GB",
    trace: "on-first-retry",
  },
  webServer: externalBaseUrl
    ? undefined
    : {
        // localhost, not 127.0.0.1: the next-intl proxy rewrites to
        // localhost, and a server bound to 127.0.0.1 alone answers that
        // rewrite with a 307 loop.
        command: "pnpm dev --port 3000",
        url: "http://localhost:3000",
        reuseExistingServer: !process.env.CI,
        timeout: 120_000,
      },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
  ],
});
