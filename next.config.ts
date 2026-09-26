import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";
import { withSentryConfig } from "@sentry/nextjs/config";
import { missingLegalFields } from "./src/config/legal";
import { redirects } from "./src/config/redirects";

const missingLegal = missingLegalFields();
if (missingLegal.length > 0) {
  console.warn(
    `\n⚠ Legal registry incomplete (src/config/legal.ts): ${missingLegal.join(", ")}. These lines stay hidden on the legal notice until filled in.\n`,
  );
}

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

// Security headers on every route; the CSP is set per request by proxy.ts.
const securityHeaders = [
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
  { key: "X-Frame-Options", value: "DENY" },
];

const nextConfig: NextConfig = {
  async redirects() {
    return redirects;
  },
  async headers() {
    return [{ source: "/(.*)", headers: securityHeaders }];
  },
  // Files read from disk at request time (DrawPath traces, the OG card).
  outputFileTracingIncludes: {
    "/*": ["./public/brand/traces/**/*"],
    "/og/**/*": [
      "./src/app/fonts/og/**/*",
      "./public/brand/logos/logo-symbol-white.svg",
    ],
    "/[locale]/opengraph-image": [
      "./src/app/fonts/og/**/*",
      "./public/brand/logos/logo-symbol-white.svg",
    ],
  },
};

export default withSentryConfig(withNextIntl(nextConfig), {
  org: process.env.SENTRY_ORG,
  project: process.env.SENTRY_PROJECT,
  authToken: process.env.SENTRY_AUTH_TOKEN,
  silent: !process.env.CI,
  widenClientFileUpload: true,
  tunnelRoute: "/monitoring",
  reactComponentAnnotation: {
    enabled: true,
  },
});
