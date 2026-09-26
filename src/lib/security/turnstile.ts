import { env } from "@/lib/env";

const testSiteKey = "1x00000000000000000000AA";
const testSecretKey = "1x0000000000000000000000000000000AA";

export function turnstileSiteKey() {
  return (
    env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ??
    (process.env.NODE_ENV === "production" ? undefined : testSiteKey)
  );
}

export async function verifyTurnstile(token: string, ip: string | null) {
  const secret =
    env.TURNSTILE_SECRET_KEY ??
    (process.env.NODE_ENV === "production" ? undefined : testSecretKey);

  if (!secret) {
    return { success: false, reason: "unconfigured" as const };
  }

  if (!token) {
    return { success: false, reason: "missing" as const };
  }

  const body = new URLSearchParams({
    secret,
    response: token,
  });

  if (ip) {
    body.set("remoteip", ip);
  }

  const response = await fetch(
    "https://challenges.cloudflare.com/turnstile/v0/siteverify",
    {
      method: "POST",
      headers: { "content-type": "application/x-www-form-urlencoded" },
      body,
    },
  );

  if (!response.ok) {
    return { success: false, reason: "unreachable" as const };
  }

  const result = (await response.json()) as { success?: boolean };
  return result.success
    ? { success: true as const }
    : { success: false as const, reason: "rejected" as const };
}
