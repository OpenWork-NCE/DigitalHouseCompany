import { getTranslations } from "next-intl/server";
import { ArticleCard } from "@/components/insights/article-card";
import { articleCardData } from "@/components/insights/article-card-data";
import { Section } from "@/components/layout/primitives";
import { Reveal } from "@/components/motion/reveal";
import { SectionIntro } from "@/components/page/shared";
import { ButtonLink } from "@/components/ui/button-link";
import { articleEntries } from "@/content/registry";
import type { ArticleCategory, SiteContent } from "@/content/types";
import type { Locale } from "@/i18n/routing";

const categories: ArticleCategory[] = ["news", "guides", "product-updates"];

/** The three most recent articles. */
export async function InsightsSection({
  content,
  locale,
}: {
  content: SiteContent;
  locale: Locale;
}) {
  const t = await getTranslations({ locale, namespace: "Insights" });
  const copy = content.insights.home;
  const labels = {
    categories: Object.fromEntries(
      categories.map((category) => [category, t(`categories.${category}`)]),
    ) as Record<ArticleCategory, string>,
    minRead: t("minRead"),
  };
  return (
    <Section
      id="insights"
      aria-labelledby="insights-title"
      navLabel={copy.eyebrow}
    >
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionIntro
          id="insights-title"
          eyebrow={copy.eyebrow}
          title={copy.title}
        />
        <ButtonLink href="/insights" variant="secondary" arrow>
          {copy.cta}
        </ButtonLink>
      </div>
      <Reveal
        group
        as="ul"
        className="mt-7 grid gap-(--grid-gap) md:grid-cols-2 lg:grid-cols-3"
      >
        {articleEntries.slice(0, 3).map((entry) => (
          <li key={entry.slug}>
            <ArticleCard {...articleCardData(entry, content, locale, labels)} />
          </li>
        ))}
      </Reveal>
    </Section>
  );
}
