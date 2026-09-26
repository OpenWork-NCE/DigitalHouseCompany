"use server";

import * as Sentry from "@sentry/nextjs";
import { headers } from "next/headers";
import {
  contactSchema,
  type ContactActionResult,
} from "@/features/contact/schema";
import { contactSimulation } from "@/features/contact/simulation";
import { sendContactEmails } from "@/lib/email/resend";
import { verifyTurnstile } from "@/lib/security/turnstile";

/**
 * Revalidates with the same schema, rejects bots quietly (a filled
 * honeypot gets a neutral success), checks Turnstile, then sends both
 * emails. Only the outcome is reported to Sentry, never the form data.
 */
export async function submitContact(
  input: unknown,
): Promise<ContactActionResult> {
  return (await Sentry.withServerActionInstrumentation(
    "submitContact",
    { recordResponse: true },
    async (): Promise<ContactActionResult> => {
      const parsed = contactSchema.safeParse(input);
      if (!parsed.success) return { ok: false, code: "invalid" };
      const data = parsed.data;

      if (data.website) return { ok: true };

      const simulation = await contactSimulation();
      if (simulation) {
        return simulation === "success"
          ? { ok: true }
          : { ok: false, code: "failed" };
      }

      const headerStore = await headers();
      const verification = await verifyTurnstile(
        data.turnstileToken,
        headerStore.get("cf-connecting-ip") ??
          headerStore.get("x-forwarded-for")?.split(",")[0]?.trim() ??
          null,
      );
      if (!verification.success) {
        return verification.reason === "unconfigured"
          ? { ok: false, code: "unavailable" }
          : { ok: false, code: "spam" };
      }

      const delivery = await sendContactEmails(data);
      return delivery.ok ? { ok: true } : { ok: false, code: delivery.code };
    },
  )) as ContactActionResult;
}
