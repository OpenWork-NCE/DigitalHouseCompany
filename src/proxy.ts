import createMiddleware from "next-intl/middleware";
import { NextRequest } from "next/server";
import { routing } from "./i18n/routing";
import { contentSecurityPolicy, CSP_HEADER } from "./lib/security/csp";

const intl = createMiddleware(routing);

/**
 * next-intl routing plus a per-request CSP nonce. The nonce travels on the
 * request (x-nonce and the policy itself, which Next.js parses to stamp its
 * scripts) and the policy goes back on the response.
 */
export default function proxy(request: NextRequest) {
  const nonce = Buffer.from(crypto.randomUUID()).toString("base64");
  const policy = contentSecurityPolicy(nonce);

  const headers = new Headers(request.headers);
  headers.set("x-nonce", nonce);
  headers.set(CSP_HEADER, policy);

  const response = intl(new NextRequest(request, { headers }));
  response.headers.set(CSP_HEADER, policy);
  return response;
}

export const config = {
  matcher: ["/((?!api|_next|_vercel|monitoring|og/|.*\\..*).*)"],
};
