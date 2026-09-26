import { getTranslations } from "next-intl/server";
import { getContent } from "@/content";
import { articleEntries } from "@/content/registry";
import { formatDate } from "@/lib/content/articles";
import { ogParams, ogResponse, type OgRouteContext } from "@/lib/og-route";

export const dynamic = "force-static";

export function generateStaticParams() {
  return ogParams(articleEntries.map((entry) => entry.slug));
}

export function GET(_request: Request, context: OgRouteContext) {
  return ogResponse(context, async (locale, key) => {
    const entry = articleEntries.find((article) => article.slug === key);
    if (!entry) return null;
    const t = await getTranslations({ locale, namespace: "Insights" });
    return {
      eyebrow: `${t(`categories.${entry.category}`)} · ${formatDate(entry.date, locale)}`,
      title: getContent(locale).insights.articles[entry.slug].title,
    };
  });
}
