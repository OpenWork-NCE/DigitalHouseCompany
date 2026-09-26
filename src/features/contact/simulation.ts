import "server-only";

import { cookies } from "next/headers";

export const SIMULATION_COOKIE = "dhc-contact-simulation";

/**
 * Development and end-to-end tests only: a cookie chooses the outcome of the
 * Turnstile check and of the Resend delivery, so the form can be exercised
 * without network access or real keys. Always null in a production build.
 */
export async function contactSimulation(): Promise<
  "success" | "failure" | null
> {
  if (process.env.NODE_ENV === "production") return null;
  const value = (await cookies()).get(SIMULATION_COOKIE)?.value;
  return value === "success" || value === "failure" ? value : null;
}
