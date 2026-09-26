import { z } from "zod";
import { productSlugs, routing } from "@/i18n/routing";

// No JIT: zod would otherwise probe `new Function`, which the CSP forbids.
z.config({ jitless: true });

export const contactTopics = [
  "advise",
  "build",
  "operate",
  "train",
  "product-demo",
  "other",
] as const;

export type ContactTopic = (typeof contactTopics)[number];

/** ?topic= values, the practice slugs; invest has no topic of its own. */
export const topicParams = [
  "advise",
  "build",
  "operate",
  "train",
  "invest",
] as const;

export function topicFromParam(
  value: (typeof topicParams)[number] | null,
): ContactTopic | undefined {
  if (!value) return undefined;
  return value === "invest" ? "other" : value;
}

/**
 * One schema for the browser and the server action. Each error message is
 * a key of Contact.errors in messages/*.json.
 */
export const contactSchema = z
  .object({
    name: z.string().trim().min(1, "name").max(120, "name"),
    email: z.email("email").max(200, "email"),
    company: z.string().trim().min(1, "company").max(160, "company"),
    phone: z.string().trim().max(40).optional(),
    topic: z.enum(contactTopics, { error: "topic" }),
    product: z.enum(productSlugs).optional(),
    message: z.string().trim().min(20, "messageShort").max(3000, "messageLong"),
    consent: z.literal(true, { error: "consent" }),
    turnstileToken: z.string().min(1, "turnstile").max(4096),
    // Honeypot: invisible to people, filled by bots. Checked by the server.
    website: z.string().max(200).optional(),
    locale: z.enum(routing.locales),
    page: z.string().max(300).optional(),
  })
  // Runs even while other fields are invalid (`when`), so the product error
  // shows with the others.
  .refine((value) => value.topic !== "product-demo" || Boolean(value.product), {
    message: "product",
    path: ["product"],
    when: () => true,
  });

export type ContactInput = z.input<typeof contactSchema>;
export type ContactData = z.output<typeof contactSchema>;

export type ContactActionResult =
  | { ok: true }
  | {
      ok: false;
      code: "invalid" | "spam" | "unavailable" | "failed";
    };
