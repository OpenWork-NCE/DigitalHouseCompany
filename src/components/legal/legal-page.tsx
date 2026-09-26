import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { StickySideCopy } from "@/components/expertise/sticky-side-copy";
import { ArticleBody } from "@/components/insights/article-body";
import { Eyebrow, navLabelOf, Section } from "@/components/layout/primitives";
import { Reveal } from "@/components/motion/reveal";
import { SplitReveal } from "@/components/motion/split-reveal";
import type { LocalePageProps } from "@/components/page/static-page";
import { getContent } from "@/content";
import type { LegalContent } from "@/content/types";
import { resolveLocale } from "@/i18n/locale";
import { formatDate } from "@/lib/content/articles";
import { buildMetadata } from "@/lib/seo";
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-json-ld";

const pathnames = {
  notice: "/legal-notice",
  privacy: "/privacy",
} as const;

/**
 * Legal notice and privacy policy: a plain hero (eyebrow, H1, last update),
 * a clickable table of contents that sticks on desktop and follows the
 * section in view, then the text in ArticleBody. No motion beyond the
 * title's SplitReveal and a Reveal per section.
 */
export function legalPage(kind: keyof LegalContent) {
  const pathname = pathnames[kind];

  async function generateMetadata({
    params,
  }: LocalePageProps): Promise<Metadata> {
    const locale = await resolveLocale(params);
    const doc = getContent(locale).legal[kind];
    return buildMetadata({
      locale,
      href: pathname,
      title: doc.title,
      description: doc.description,
    });
  }

  async function Page({ params }: LocalePageProps) {
    const locale = await resolveLocale(params);
    const t = await getTranslations({ locale, namespace: "Legal" });
    const tNav = await getTranslations({ locale, namespace: "PageNav" });
    const content = getContent(locale);
    const doc = content.legal[kind];

    return (
      <>
        <BreadcrumbJsonLd locale={locale} href={pathname} />
        <Section
          id="introduction"
          navLabel={tNav("intro")}
          spacing="none"
          className="py-(--hero-y)"
        >
          <Eyebrow>{content.pages[pathname].eyebrow}</Eyebrow>
          <SplitReveal
            as="h1"
            trigger="load"
            delay={0.2}
            className="mt-4.5 max-w-4xl type-display text-ink"
          >
            {doc.title}
          </SplitReveal>
          <p className="mt-4.5 type-small text-ink-muted">
            {t("updated")}{" "}
            <time dateTime={doc.updated}>
              {formatDate(doc.updated, locale)}
            </time>
          </p>
        </Section>

        <Section
          spacing="none"
          navLabel={navLabelOf(doc.title)}
          className="pb-(--section-y)"
        >
          <StickySideCopy
            title={t("onThisPage")}
            titleId="legal-toc-title"
            columns="reading"
            items={doc.sections.map((section) => ({
              id: section.id,
              title: section.title,
            }))}
          >
            {doc.sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                tabIndex={-1}
                data-side-block=""
                aria-labelledby={`${section.id}-title`}
                className="outline-none"
              >
                <Reveal>
                  <h2
                    id={`${section.id}-title`}
                    className="font-heading text-[clamp(1.5rem,1.3rem+0.8vw,1.875rem)] leading-tight font-bold tracking-tight text-ink"
                  >
                    {section.title}
                  </h2>
                  <div className="mt-4">
                    <ArticleBody blocks={section.blocks} />
                  </div>
                </Reveal>
              </section>
            ))}
          </StickySideCopy>
        </Section>
      </>
    );
  }

  return { generateMetadata, Page };
}
