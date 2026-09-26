import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { FeatureCard } from "@/components/expertise/feature-card";
import { PolesInvolved } from "@/components/expertise/poles-involved";
import { ChipGroup } from "@/components/industry/chip-group";
import { IndustryWork } from "@/components/industry/industry-work";
import { Eyebrow, Section } from "@/components/layout/primitives";
import { Reveal } from "@/components/motion/reveal";
import { SplitReveal } from "@/components/motion/split-reveal";
import { DetailHero } from "@/components/page/detail-hero";
import { IconCard } from "@/components/page/icon-card";
import { NextLink } from "@/components/page/next-link";
import type { LocalePageProps } from "@/components/page/static-page";
import { RelatedProducts } from "@/components/product/related-products";
import { ThemedImage } from "@/components/ui/themed-image";
import { getContent } from "@/content";
import { industries, workForIndustry } from "@/content/registry";
import type { IndustryId } from "@/content/types";
import { resolveLocale } from "@/i18n/locale";
import { abstracts, industryVisuals } from "@/lib/brand/assets";
import { buildMetadata } from "@/lib/seo";
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-json-ld";

/**
 * The eight industry pages share one template: hero, three use cases,
 * tools and compliance, practices involved, related products, the
 * industry's projects once there are some, then the next industry.
 * Public sector adds the sovereignty card before the next link.
 */
export function industryPage(id: IndustryId) {
  const index = industries.findIndex((industry) => industry.id === id);
  const industry = industries[index];
  // The last industry leads back to the first.
  const next = industries[(index + 1) % industries.length];

  async function generateMetadata({
    params,
  }: LocalePageProps): Promise<Metadata> {
    const locale = await resolveLocale(params);
    const content = getContent(locale);
    return buildMetadata({
      locale,
      href: industry.href,
      title: content.industries[id].title,
      description: content.industryPages.pages[id].lead,
    });
  }

  async function Page({ params }: LocalePageProps) {
    const locale = await resolveLocale(params);
    const t = await getTranslations({ locale, namespace: "Industries" });
    const tExpertise = await getTranslations({
      locale,
      namespace: "Expertise",
    });
    const content = getContent(locale);
    const page = content.industryPages.pages[id];
    const chips = [
      { id: "tools-title", label: t("tools"), items: page.tools },
      {
        id: "compliance-title",
        label: t("compliance"),
        items: page.compliance,
      },
    ].filter((group): group is { id: string; label: string; items: string[] } =>
      Boolean(group.items?.length),
    );

    return (
      <>
        <BreadcrumbJsonLd locale={locale} href={industry.href} />
        <DetailHero
          eyebrow={content.pages[industry.href].eyebrow}
          title={page.title}
          lead={page.lead}
          visual={industryVisuals[industry.visual]}
        />

        <Section aria-labelledby="use-cases-title" navLabel={t("useCases")}>
          <Eyebrow>{t("useCases")}</Eyebrow>
          <SplitReveal
            as="h2"
            id="use-cases-title"
            className="mt-4 max-w-3xl type-h1 text-ink"
          >
            {page.useCases.title}
          </SplitReveal>
          <Reveal
            group
            as="ul"
            stagger={0.1}
            className="mt-6 grid gap-(--grid-gap) md:grid-cols-3"
          >
            {page.useCases.items.map((item) => (
              <li key={item.title}>
                <IconCard
                  icon={item.icon}
                  title={item.title}
                  text={item.text}
                />
              </li>
            ))}
          </Reveal>
        </Section>

        {chips.length > 0 ? (
          <Section
            tone="pale"
            navLabel={chips.map((group) => group.label).join(", ")}
          >
            <div className="grid gap-6 md:grid-cols-2">
              {chips.map((group) => (
                <ChipGroup
                  key={group.id}
                  id={group.id}
                  label={group.label}
                  items={group.items}
                />
              ))}
            </div>
          </Section>
        ) : null}

        <PolesInvolved
          title={t("practices")}
          ids={industry.poles}
          poleCopy={content.poles}
        />

        {industry.products.length > 0 ? (
          <RelatedProducts
            title={tExpertise("related")}
            slugs={industry.products}
            productCopy={content.products}
          />
        ) : null}

        {workForIndustry(id).length > 0 ? (
          <IndustryWork
            projects={workForIndustry(id)}
            content={content}
            locale={locale}
          />
        ) : null}

        {id === "public-sector" ? (
          <FeatureCard
            id="sovereignty-card-title"
            title={content.expertise.hub.sovereigntyCard.title}
            text={content.expertise.hub.sovereigntyCard.text}
            cta={content.expertise.hub.sovereigntyCard.cta}
            href="/sovereignty"
            visual={abstracts["sovereign-architecture"].desktop}
          />
        ) : null}

        <NextLink
          label={t("nextIndustry")}
          name={content.industries[next.id].title}
          href={next.href}
          media={
            <ThemedImage
              asset={industryVisuals[next.visual].desktop}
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
