import type { ArticleCopy } from "@/content/types";
import type { Locale } from "@/i18n/routing";

const WORDS_PER_MINUTE = 200;

/** Minutes to read the lead and body, rounded up. */
export function readingMinutes(article: ArticleCopy) {
  const text = [
    article.lead,
    ...article.blocks.flatMap((block) =>
      block.type === "list" ? block.items : [block.text],
    ),
  ].join(" ");
  const words = text.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / WORDS_PER_MINUTE));
}

const dateLocales: Record<Locale, string> = { en: "en-GB", fr: "fr-BE" };

/** An ISO date in the locale's long form: "1 October 2026", "1 octobre 2026". */
export function formatDate(iso: string, locale: Locale) {
  return new Intl.DateTimeFormat(dateLocales[locale], {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(`${iso}T00:00:00Z`));
}
