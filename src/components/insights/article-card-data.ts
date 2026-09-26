import type { ComponentProps } from "react";
import type { ArticleCard } from "@/components/insights/article-card";
import type { ArticleEntry, SiteContent } from "@/content/types";
import type { Locale } from "@/i18n/routing";
import { articles } from "@/lib/brand/assets";
import { formatDate, readingMinutes } from "@/lib/content/articles";

type Labels = {
  categories: Record<ArticleEntry["category"], string>;
  minRead: string;
};

/** Props of an ArticleCard for a registry entry, in the given locale. */
export function articleCardData(
  entry: ArticleEntry,
  content: SiteContent,
  locale: Locale,
  labels: Labels,
): ComponentProps<typeof ArticleCard> {
  const copy = content.insights.articles[entry.slug];
  return {
    href: `/insights/${entry.slug}`,
    cover: articles[entry.cover],
    category: labels.categories[entry.category],
    date: formatDate(entry.date, locale),
    isoDate: entry.date,
    title: copy.title,
    lead: copy.lead,
    readingTime: `${readingMinutes(copy)} ${labels.minRead}`,
  };
}
