/**
 * Content-Security-Policy, rebuilt per request with a fresh nonce (proxy.ts).
 * Next.js reads the nonce from this header and stamps its own scripts; the
 * layout stamps the boot and theme scripts. 'strict-dynamic' lets those
 * trusted scripts load what they need (Turnstile, Vercel Analytics).
 * style-src keeps 'unsafe-inline': React renders style attributes, and a
 * nonce there would disable it.
 */
const BREVO_ORIGINS = ["https://meet.brevo.com"];

function brevoOrigin() {
  try {
    const url = process.env.NEXT_PUBLIC_BREVO_MEETINGS_URL;
    return url ? new URL(url).origin : undefined;
  } catch {
    return undefined;
  }
}

export function contentSecurityPolicy(nonce: string) {
  const dev = process.env.NODE_ENV === "development";
  const frames = [
    "https://challenges.cloudflare.com",
    ...new Set([...BREVO_ORIGINS, brevoOrigin()].filter(Boolean)),
  ];
  const directives: Record<string, string[]> = {
    "default-src": ["'self'"],
    "script-src": [
      "'self'",
      `'nonce-${nonce}'`,
      "'strict-dynamic'",
      "https://challenges.cloudflare.com",
      ...(dev ? ["'unsafe-eval'"] : []),
    ],
    "style-src": ["'self'", "'unsafe-inline'"],
    "img-src": ["'self'", "data:", "blob:"],
    "font-src": ["'self'"],
    "connect-src": [
      "'self'",
      "https://challenges.cloudflare.com",
      "https://*.ingest.sentry.io",
      "https://*.ingest.de.sentry.io",
      ...(dev ? ["ws:"] : []),
    ],
    "frame-src": frames as string[],
    "worker-src": ["'self'", "blob:"],
    "object-src": ["'none'"],
    "base-uri": ["'self'"],
    "form-action": ["'self'"],
    "frame-ancestors": ["'none'"],
  };
  const policy = Object.entries(directives)
    .map(([name, values]) => `${name} ${values.join(" ")}`)
    .join("; ");
  return dev ? policy : `${policy}; upgrade-insecure-requests`;
}

/**
 * Enforced. To observe without blocking, use
 * "Content-Security-Policy-Report-Only" here.
 */
export const CSP_HEADER = "Content-Security-Policy";
