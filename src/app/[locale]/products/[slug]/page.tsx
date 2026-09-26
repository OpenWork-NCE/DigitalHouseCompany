import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { Fragment } from "react";
import type { FAQPage, SoftwareApplication, WithContext } from "schema-dts";
import { NextLink } from "@/components/page/next-link";
import { AudienceTags } from "@/components/product/audience-tags";
import { FaqAccordion } from "@/components/product/faq-accordion";
import { FeatureShowcase } from "@/components/product/feature-showcase";
import { HubFeatures } from "@/components/product/hub-features";
import { KpiRow } from "@/components/product/kpi-row";
import { ProblemSolution } from "@/components/product/problem-solution";
import { ProductCta } from "@/components/product/product-cta";
import { ProductHero } from "@/components/product/product-hero";
import { ProductLogoVisual } from "@/components/product/product-logo-visual";
import { UseCaseList } from "@/components/product/use-case-list";
import { organizationId, StructuredData } from "@/components/seo/json-ld";
import { getContent } from "@/content";
import { company, productBySlug, products } from "@/content/registry";
import { resolveLocale } from "@/i18n/locale";
import { productSlugs, type ProductSlug } from "@/i18n/routing";
import { buildMetadata, localizedUrl } from "@/lib/seo";
import { ordinal } from "@/lib/utils";
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-json-ld";

type ProductPageProps = {
  params: Promise<{ locale: string; slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return productSlugs.map((slug) => ({ slug }));
}

function isProductSlug(slug: string): slug is ProductSlug {
  return (productSlugs as readonly string[]).includes(slug);
}

const productHref = (slug: ProductSlug) =>
  ({ pathname: "/products/[slug]", params: { slug } }) as const;

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const locale = await resolveLocale(params);
  if (!isProductSlug(slug)) notFound();
  const content = getContent(locale);
  return buildMetadata({
    locale,
    href: productHref(slug),
    title: content.products[slug].title,
    description: content.productPages.pages[slug].lead,
  });
}

/**
 * One template for the six products. SaaS: stage in the hero and the
 * sticky feature showcase. Open hubs: their signature in the hero and a
 * grid of features; figures only where the content has them.
 */
export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const locale = await resolveLocale(params);
  if (!isProductSlug(slug)) notFound();
  const t = await getTranslations({ locale, namespace: "Products" });
  const content = getContent(locale);
  const page = content.productPages.pages[slug];
  const name = content.products[slug].title;
  const product = productBySlug(slug);
  const index = products.indexOf(product);
  // The last product leads back to the first.
  const next = products[(index + 1) % products.length];
  const labels = {
    requestDemo: t("requestDemo"),
    talkToExpert: t("talkToExpert"),
    newTab: t("newTab"),
    visit: page.cta.visit,
  };

  const faq: WithContext<FAQPage> = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: locale,
    mainEntity: page.faq.map((entry) => ({
      "@type": "Question",
      name: entry.question,
      acceptedAnswer: { "@type": "Answer", text: entry.answer },
    })),
  };

  const application: WithContext<SoftwareApplication> = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name,
    applicationCategory: page.category,
    description: page.lead,
    url: localizedUrl(locale, productHref(slug)),
    inLanguage: locale,
    publisher: {
      "@type": "Organization",
      "@id": organizationId,
      name: company.name,
    },
  };

  return (
    // Keyed by product: moving from one product to the next remounts the
    // page, so no ScrollTrigger or stage timeline outlives its markup.
    <Fragment key={slug}>
      <BreadcrumbJsonLd locale={locale} href={productHref(slug)} />
      <StructuredData data={faq} />
      {product.kind === "saas" ? <StructuredData data={application} /> : null}

      <ProductHero
        product={product}
        eyebrow={`${ordinal(index + 1)} ${page.category}`}
        title={page.title}
        lead={page.lead}
        labels={labels}
      />

      <ProblemSolution
        labels={{ problem: t("problem"), solution: t("solution") }}
        problem={page.problem}
        solution={page.solution}
      />

      {page.kpis ? <KpiRow kpis={page.kpis} /> : null}

      {product.kind === "saas" ? (
        <FeatureShowcase
          product={product.slug}
          title={t("features")}
          features={page.features}
        />
      ) : (
        <HubFeatures title={t("features")} features={page.features} />
      )}

      <UseCaseList title={t("useCases")} items={page.useCases} />
      <AudienceTags title={t("audience")} items={page.audience} />
      <FaqAccordion title={t("faq")} items={page.faq} />

      <ProductCta
        product={product}
        title={page.cta.title}
        text={page.cta.text}
        labels={labels}
      />

      <NextLink
        label={t("nextProduct")}
        name={content.products[next.slug].title}
        href={productHref(next.slug)}
        media={
          <ProductLogoVisual
            slug={next.slug}
            sizes="(min-width: 1024px) 40vw, 100vw"
          />
        }
      />
    </Fragment>
  );
}
