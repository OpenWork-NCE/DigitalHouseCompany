import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { navLabelOf, Section } from "@/components/layout/primitives";
import { DrawRule } from "@/components/motion/draw-rule";
import { Reveal } from "@/components/motion/reveal";
import { SplitReveal } from "@/components/motion/split-reveal";
import { DetailHero } from "@/components/page/detail-hero";
import type { LocalePageProps } from "@/components/page/static-page";
import { ProductCompactCard } from "@/components/product/product-compact-card";
import { SaasCard } from "@/components/product/saas-card";
import { getContent } from "@/content";
import { products } from "@/content/registry";
import { resolveLocale } from "@/i18n/locale";
import { heroes } from "@/lib/brand/assets";
import { buildMetadata } from "@/lib/seo";
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-json-ld";

export async function generateMetadata({
  params,
}: LocalePageProps): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const content = getContent(locale);
  return buildMetadata({
    locale,
    href: "/products",
    title: content.pages["/products"].title,
    description: content.productPages.hub.lead,
  });
}

export default async function ProductsPage({ params }: LocalePageProps) {
  const locale = await resolveLocale(params);
  const t = await getTranslations({ locale, namespace: "Products" });
  const content = getContent(locale);
  const { hub, pages } = content.productPages;
  const saas = products.filter((product) => product.kind === "saas");
  const hubs = products.filter((product) => product.kind === "hub");

  return (
    <>
      <BreadcrumbJsonLd locale={locale} href={"/products"} />
      <DetailHero
        eyebrow={hub.eyebrow}
        title={hub.title}
        lead={hub.lead}
        visual={heroes.product}
      />

      <Section
        spacing="none"
        aria-labelledby="saas-title"
        navLabel={t("saas")}
        className="pb-(--section-y)"
      >
        <h2 id="saas-title" className="type-eyebrow text-ink-2">
          {t("saas")}
        </h2>
        <Reveal
          group
          as="ul"
          className="grid-warp mt-4 grid gap-(--grid-gap) lg:grid-cols-3"
        >
          {saas.map((product) => (
            <li key={product.slug}>
              <SaasCard
                slug={product.slug}
                category={pages[product.slug].category}
                name={content.products[product.slug].title}
                promise={content.products[product.slug].description}
                figures={(pages[product.slug].kpis ?? []).slice(0, 2)}
                linkLabel={content.home.products.cardLink}
              />
            </li>
          ))}
        </Reveal>
      </Section>

      <Section tone="pale" aria-labelledby="hubs-title" navLabel={t("hubs")}>
        <h2 id="hubs-title" className="type-eyebrow text-ink-2">
          {t("hubs")}
        </h2>
        <Reveal
          group
          as="ul"
          className="mt-4 grid gap-(--grid-gap) md:grid-cols-2 lg:grid-cols-3"
        >
          {hubs.map((product) => (
            <li key={product.slug}>
              <ProductCompactCard
                slug={product.slug}
                category={pages[product.slug].category}
                name={content.products[product.slug].title}
                promise={content.products[product.slug].description}
                className="h-full"
              />
            </li>
          ))}
        </Reveal>
      </Section>

      <Section
        aria-labelledby="philosophy-title"
        navLabel={navLabelOf(hub.philosophy.title)}
      >
        <div className="grid-site gap-y-4">
          <div className="col-span-12 lg:col-span-5">
            <DrawRule className="w-12" />
            <SplitReveal
              as="h2"
              id="philosophy-title"
              className="mt-4.5 type-h1 text-ink"
            >
              {hub.philosophy.title}
            </SplitReveal>
          </div>
          <Reveal className="col-span-12 lg:col-span-6 lg:col-start-7 lg:pt-6">
            <p className="type-lead">{hub.philosophy.text}</p>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
