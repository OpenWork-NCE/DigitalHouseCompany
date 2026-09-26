import "server-only";

import { getTranslations } from "next-intl/server";
import { render, toPlainText } from "react-email";
import { Resend } from "resend";
import { siteConfig } from "@/config/site";
import { getContent } from "@/content";
import { ContactConfirmationEmail } from "@/emails/contact-confirmation";
import { ContactInternalEmail } from "@/emails/contact-internal";
import type { ContactData } from "@/features/contact/schema";
import { env } from "@/lib/env";
import { emailAssets } from "@/lib/brand/assets";

type Delivery = { ok: true } | { ok: false; code: "unavailable" | "failed" };

async function renderBoth(node: React.ReactElement) {
  const html = await render(node);
  return { html, text: toPlainText(html) };
}

/**
 * Two messages: the request to CONTACT_TO_EMAIL (reply-to: the visitor),
 * and a confirmation to the visitor in their language. Nothing is stored
 * anywhere else, and nothing personal is logged.
 */
export async function sendContactEmails(data: ContactData): Promise<Delivery> {
  if (!env.RESEND_API_KEY || !env.CONTACT_FROM_EMAIL) {
    return { ok: false, code: "unavailable" };
  }

  const t = await getTranslations({
    locale: data.locale,
    namespace: "Contact",
  });
  const tEn = await getTranslations({ locale: "en", namespace: "Contact" });
  const logoUrl = new URL(emailAssets.logo.src, siteConfig.url).toString();
  const product = data.product
    ? getContent("en").products[data.product].title
    : undefined;

  const internal = await renderBoth(
    ContactInternalEmail({
      subject: t("email.internalSubject", {
        topic: t(`topics.${data.topic}`),
        name: data.name,
        company: data.company,
      }),
      logoUrl,
      fields: [
        { label: tEn("fields.name"), value: data.name },
        { label: tEn("fields.email"), value: data.email },
        { label: tEn("fields.company"), value: data.company },
        ...(data.phone ? [{ label: "Phone", value: data.phone }] : []),
        { label: "Topic", value: tEn(`topics.${data.topic}`) },
        ...(product ? [{ label: tEn("fields.product"), value: product }] : []),
        { label: "Language", value: data.locale.toUpperCase() },
        ...(data.page ? [{ label: "Page", value: data.page }] : []),
      ],
      message: data.message,
    }),
  );

  const copy = {
    subject: t("email.subject"),
    hello: t("email.hello", { name: data.name }),
    thanks: t("email.thanks"),
    copyIntro: t("email.copyIntro"),
    signature: t("email.signature"),
  };
  const confirmation = await renderBoth(
    ContactConfirmationEmail({
      lang: data.locale,
      logoUrl,
      copy,
      message: data.message,
    }),
  );

  const resend = new Resend(env.RESEND_API_KEY);
  const sent = await resend.batch.send([
    {
      from: env.CONTACT_FROM_EMAIL,
      to: env.CONTACT_TO_EMAIL,
      replyTo: data.email,
      subject: t("email.internalSubject", {
        topic: t(`topics.${data.topic}`),
        name: data.name,
        company: data.company,
      }),
      html: internal.html,
      text: internal.text,
    },
    {
      from: env.CONTACT_FROM_EMAIL,
      to: data.email,
      subject: copy.subject,
      html: confirmation.html,
      text: confirmation.text,
    },
  ]);

  return sent.error ? { ok: false, code: "failed" } : { ok: true };
}
