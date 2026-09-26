import "server-only";

import { hasLocale } from "next-intl";
import { routing, type Locale } from "@/i18n/routing";
import { renderOgCard } from "@/lib/og";

export type OgRouteContext = {
  params: Promise<{ locale: string; key: string }>;
};

/** Every locale for each key, for generateStaticParams. */
export function ogParams(keys: readonly string[]) {
  return routing.locales.flatMap((locale) =>
    keys.map((key) => ({ locale, key })),
  );
}

/** Resolves the card's copy, or answers 404 for an unknown locale or key. */
export async function ogResponse(
  context: OgRouteContext,
  resolve: (
    locale: Locale,
    key: string,
  ) =>
    | Promise<{ eyebrow: string; title: string } | null>
    | { eyebrow: string; title: string }
    | null,
) {
  const { locale, key } = await context.params;
  if (!hasLocale(routing.locales, locale)) {
    return new Response("Not found", { status: 404 });
  }
  const copy = await resolve(locale, key);
  if (!copy) return new Response("Not found", { status: 404 });
  return renderOgCard(copy);
}
