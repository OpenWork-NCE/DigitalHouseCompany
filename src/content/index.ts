import type { Locale } from "@/i18n/routing";
import type { SiteContent } from "@/content/types";
import { en } from "@/content/en";
import { fr } from "@/content/fr";

const content: Record<Locale, SiteContent> = { en, fr };

export function getContent(locale: Locale): SiteContent {
  return content[locale];
}
