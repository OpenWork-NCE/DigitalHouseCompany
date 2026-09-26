import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { ArticleCard } from "@/components/insights/article-card";
import { articleCardData } from "@/components/insights/article-card-data";
import { Section } from "@/components/layout/primitives";
import { ClipReveal } from "@/components/motion/clip-reveal";
import { FlipGrid } from "@/components/motion/flip-grid";
import { DetailHero } from "@/components/page/detail-hero";
import type { LocalePageProps } from "@/components/page/static-page";
import { getContent } from "@/content";
import { articleEntries } from "@/content/registry";
import type { ArticleCategory } from "@/content/types";
import { resolveLocale } from "@/i18n/locale";
import { buildMetadata } from "@/lib/seo";
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-json-ld";

const categories: ArticleCategory[] = ["news", "guides", "product-updates"];

export async function generateMetadata({
  params,
}: LocalePageProps): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const content = getContent(locale);
  return buildMetadata({
    locale,
    href: "/insights",
    title: content.insights.hub.title,
    description: content.insights.hub.lead,
  });
}

export default async function InsightsPage({ params }: LocalePageProps) {
  const locale = await resolveLocale(params);
  const t = await getTranslations({ locale, namespace: "Insights" });
  const content = getContent(locale);
  const hub = content.insights.hub;
  const labels = {
    categories: Object.fromEntries(
      categories.map((category) => [category, t(`categories.${category}`)]),
    ) as Record<ArticleCategory, string>,
    minRead: t("minRead"),
  };
  // The most recent article leads; the grid holds the others.
  const [featured, ...rest] = articleEntries;
  const present = categories.filter((category) =>
    rest.some((entry) => entry.category === category),
  );

  return (
    <>
      <BreadcrumbJsonLd locale={locale} href={"/insights"} />
      <DetailHero eyebrow={hub.eyebrow} title={hub.title} lead={hub.lead} />

      {featured ? (
        <Section
          spacing="none"
          aria-label={t("featured")}
          navLabel={t("featured")}
          className="pb-(--section-y)"
        >
          <p className="type-eyebrow text-ink-2">{t("featured")}</p>
          <ClipReveal className="mt-4.5">
            <ArticleCard
              {...articleCardData(featured, content, locale, labels)}
              featured
              headingLevel="h2"
              linkLabel={t("readArticle")}
            />
          </ClipReveal>
        </Section>
      ) : null}

      <Section tone="pale" aria-label={hub.eyebrow} navLabel={hub.eyebrow}>
        <FlipGrid
          param="category"
          layout="articles"
          label={t("filterLabel")}
          allLabel={t("all")}
          filters={present.map((category) => ({
            value: category,
            label: labels.categories[category],
          }))}
          items={rest.map((entry) => ({
            id: entry.slug,
            group: entry.category,
            content: (
              <ArticleCard
                {...articleCardData(entry, content, locale, labels)}
              />
            ),
          }))}
        />
      </Section>
    </>
  );
}
