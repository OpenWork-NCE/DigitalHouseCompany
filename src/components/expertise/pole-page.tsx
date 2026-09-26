import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Section } from "@/components/layout/primitives";
import { DetailHero } from "@/components/page/detail-hero";
import { FeatureCard } from "@/components/expertise/feature-card";
import { FormatsSection } from "@/components/expertise/formats-section";
import { PracticeBlock } from "@/components/expertise/practice-block";
import { StickySideCopy } from "@/components/expertise/sticky-side-copy";
import { cardStatic } from "@/components/page/shared";
import { RelatedProducts } from "@/components/product/related-products";
import { NextLink } from "@/components/page/next-link";
import { ButtonLink } from "@/components/ui/button-link";
import { ThemedImage } from "@/components/ui/themed-image";
import type { LocalePageProps } from "@/components/page/static-page";
import { getContent } from "@/content";
import { poles } from "@/content/registry";
import type { PoleId } from "@/content/types";
import { resolveLocale } from "@/i18n/locale";
import { academy, poleVisuals } from "@/lib/brand/assets";
import { buildMetadata } from "@/lib/seo";
import { cn, ordinal } from "@/lib/utils";
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-json-ld";

/**
 * The five practice pages share one template: hero, practices (sticky side
 * copy from three practices, two cards otherwise), engagement formats,
 * related products, a page-specific insert, then the next practice.
 */
export function polePage(id: PoleId) {
  const index = poles.findIndex((pole) => pole.id === id);
  const pole = poles[index];
  // The fifth practice loops back to the first.
  const next = poles[(index + 1) % poles.length];

  async function generateMetadata({
    params,
  }: LocalePageProps): Promise<Metadata> {
    const locale = await resolveLocale(params);
    const content = getContent(locale);
    return buildMetadata({
      locale,
      href: pole.href,
      title: content.poles[id].title,
      description: content.expertise.poles[id].lead,
    });
  }

  async function Page({ params }: LocalePageProps) {
    const locale = await resolveLocale(params);
    const t = await getTranslations({ locale, namespace: "Expertise" });
    const tHeader = await getTranslations({ locale, namespace: "Header" });
    const content = getContent(locale);
    const page = content.expertise.poles[id];
    const name = content.poles[id].title;
    const eyebrow = `${ordinal(index + 1)} ${name}`;
    const blockId = (i: number) => `practice-${i + 1}`;

    const blocks = page.practices.map((practice, i) => (
      <PracticeBlock
        key={practice.title}
        id={blockId(i)}
        index={i}
        practice={practice}
        productCopy={content.products}
      />
    ));

    return (
      <>
        <BreadcrumbJsonLd locale={locale} href={pole.href} />
        <DetailHero
          eyebrow={eyebrow}
          title={page.title}
          lead={page.lead}
          cta={tHeader("bookCall")}
          visual={poleVisuals[pole.visual]}
        />

        <Section aria-labelledby="practices-title" navLabel={t("practices")}>
          {page.practices.length >= 3 ? (
            <StickySideCopy
              title={t("practices")}
              titleId="practices-title"
              items={page.practices.map((practice, i) => ({
                id: blockId(i),
                title: practice.title,
              }))}
            >
              {blocks}
            </StickySideCopy>
          ) : (
            <>
              <h2 id="practices-title" className="type-eyebrow text-ink-2">
                {t("practices")}
              </h2>
              <div className="mt-4 grid gap-(--grid-gap) lg:grid-cols-2">
                {page.practices.map((practice, i) => (
                  <div
                    key={practice.title}
                    className={cn(cardStatic, "p-5 md:p-7.5")}
                  >
                    <PracticeBlock
                      id={blockId(i)}
                      index={i}
                      practice={practice}
                      productCopy={content.products}
                    />
                  </div>
                ))}
              </div>
            </>
          )}
        </Section>

        <FormatsSection
          eyebrow={eyebrow}
          title={t("formats")}
          formats={page.formats}
        />

        {page.related.length > 0 ? (
          <RelatedProducts
            title={t("related")}
            slugs={page.related}
            productCopy={content.products}
          >
            {page.insert?.kind === "products" ? (
              <ButtonLink
                href="/products"
                variant="secondary"
                arrow
                className="mt-10"
              >
                {page.insert.cta}
              </ButtonLink>
            ) : null}
          </RelatedProducts>
        ) : null}

        {page.insert?.kind === "academy" ? (
          <FeatureCard
            id="academy-insert-title"
            title={page.insert.title}
            text={page.insert.text}
            cta={page.insert.cta}
            href="/academy"
            visual={academy["intelligence-artificielle"]}
          />
        ) : null}

        <NextLink
          label={t("nextPractice")}
          name={content.poles[next.id].title}
          href={next.href}
          media={
            <ThemedImage
              asset={poleVisuals[next.visual].desktop}
              alt=""
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          }
        />
      </>
    );
  }

  return { generateMetadata, Page };
}
