import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { Fragment } from "react";
import type { Article, WithContext } from "schema-dts";
import { ArticleBody } from "@/components/insights/article-body";
import { ArticleCard } from "@/components/insights/article-card";
import { articleCardData } from "@/components/insights/article-card-data";
import { ReadingProgress } from "@/components/insights/reading-progress";
import { ShareLinks } from "@/components/insights/share-links";
import { Section } from "@/components/layout/primitives";
import { ClipReveal } from "@/components/motion/clip-reveal";
import { Reveal } from "@/components/motion/reveal";
import { SplitReveal } from "@/components/motion/split-reveal";
import { organizationId, StructuredData } from "@/components/seo/json-ld";
import { ThemedImage } from "@/components/ui/themed-image";
import { siteConfig } from "@/config/site";
import { getContent } from "@/content";
import { articleBySlug, articleEntries, company } from "@/content/registry";
import type { ArticleCategory } from "@/content/types";
import { resolveLocale } from "@/i18n/locale";
import { articleSlugs, type ArticleSlug } from "@/i18n/routing";
import { articles } from "@/lib/brand/assets";
import { formatDate, readingMinutes } from "@/lib/content/articles";
import { buildMetadata, localizedUrl } from "@/lib/seo";
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-json-ld";

type ArticlePageProps = {
  params: Promise<{ locale: string; slug: string }>;
};

export const dynamicParams = false;

// English slugs: the French URLs are rewritten to these (i18n/routing.ts).
export function generateStaticParams() {
  return articleSlugs.map((slug) => ({ slug }));
}

function isArticleSlug(slug: string): slug is ArticleSlug {
  return (articleSlugs as readonly string[]).includes(slug);
}

const categories: ArticleCategory[] = ["news", "guides", "product-updates"];

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const locale = await resolveLocale(params);
  if (!isArticleSlug(slug)) notFound();
  const copy = getContent(locale).insights.articles[slug];
  return buildMetadata({
    locale,
    href: `/insights/${slug}`,
    title: copy.title,
    description: copy.lead,
    type: "article",
  });
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const locale = await resolveLocale(params);
  if (!isArticleSlug(slug)) notFound();
  const t = await getTranslations({ locale, namespace: "Insights" });
  const tNav = await getTranslations({ locale, namespace: "PageNav" });
  const content = getContent(locale);
  const entry = articleBySlug(slug);
  const copy = content.insights.articles[slug];
  const cover = articles[entry.cover];
  const url = localizedUrl(locale, `/insights/${slug}`);
  const labels = {
    categories: Object.fromEntries(
      categories.map((category) => [category, t(`categories.${category}`)]),
    ) as Record<ArticleCategory, string>,
    minRead: t("minRead"),
  };
  // Two related articles: same category first, then the most recent.
  const related = articleEntries
    .filter((other) => other.slug !== slug)
    .sort(
      (a, b) =>
        Number(b.category === entry.category) -
        Number(a.category === entry.category),
    )
    .slice(0, 2);

  const article: WithContext<Article> = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: copy.title,
    description: copy.lead,
    datePublished: entry.date,
    inLanguage: locale,
    image: new URL(cover.light.src, siteConfig.url).toString(),
    mainEntityOfPage: url,
    author: {
      "@type": "Organization",
      "@id": organizationId,
      name: company.name,
    },
    publisher: {
      "@type": "Organization",
      "@id": organizationId,
      name: company.name,
    },
  };

  return (
    // Keyed by article: moving to another one remounts the page, so no
    // ScrollTrigger (reading progress included) outlives its markup.
    <Fragment key={slug}>
      <BreadcrumbJsonLd locale={locale} href={`/insights/${slug}`} />
      <StructuredData data={article} />
      <ReadingProgress target="#article-body" />

      <Section
        id="introduction"
        navLabel={tNav("intro")}
        spacing="none"
        className="py-(--hero-y)"
      >
        <div className="grid-site">
          <div className="col-span-12 lg:col-span-9 xl:col-span-8">
            <p className="flex flex-wrap items-center gap-x-3 gap-y-1 type-small text-ink-muted">
              <span className="font-medium text-accent-text">
                {labels.categories[entry.category]}
              </span>
              <span aria-hidden="true">·</span>
              <time dateTime={entry.date}>
                {formatDate(entry.date, locale)}
              </time>
              <span aria-hidden="true">·</span>
              <span>
                {readingMinutes(copy)} {t("minRead")}
              </span>
            </p>
            <SplitReveal
              as="h1"
              trigger="load"
              delay={0.2}
              className="mt-4.5 type-h1 text-ink"
            >
              {copy.title}
            </SplitReveal>
            <SplitReveal
              as="p"
              variant="words"
              trigger="load"
              delay={0.4}
              className="mt-4.5 type-lead"
            >
              {copy.lead}
            </SplitReveal>
          </div>
        </div>
        <ClipReveal
          trigger="load"
          className="mt-6 overflow-hidden rounded-lg border border-line"
        >
          <div className="relative aspect-16/9">
            <ThemedImage
              asset={cover}
              alt=""
              fill
              priority
              sizes="(min-width: 1440px) 1340px, 94vw"
              className="object-cover"
            />
          </div>
        </ClipReveal>
      </Section>

      <Section
        spacing="none"
        navLabel={tNav("article")}
        className="pb-(--section-y)"
      >
        <div className="grid-site gap-y-6">
          <div
            id="article-body"
            className="col-span-12 lg:col-span-9 xl:col-span-8"
          >
            <ArticleBody blocks={copy.blocks} />
          </div>
          <Reveal className="col-span-12 border-t border-line pt-6 lg:col-span-9 xl:col-span-8">
            <ShareLinks
              url={url}
              labels={{
                share: t("share"),
                linkedin: t("shareOnLinkedIn"),
                copyLink: t("copyLink"),
                linkCopied: t("linkCopied"),
              }}
            />
          </Reveal>
        </div>
      </Section>

      <Section
        tone="pale"
        aria-labelledby="related-insights-title"
        navLabel={t("related")}
      >
        <SplitReveal
          as="h2"
          id="related-insights-title"
          className="type-h2 text-ink"
        >
          {t("related")}
        </SplitReveal>
        <Reveal
          group
          as="ul"
          className="mt-5 grid gap-(--grid-gap) md:grid-cols-2"
        >
          {related.map((other) => (
            <li key={other.slug}>
              <ArticleCard
                {...articleCardData(other, content, locale, labels)}
              />
            </li>
          ))}
        </Reveal>
      </Section>
    </Fragment>
  );
}
