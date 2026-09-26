import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { IndustriesSection } from "@/components/home/sections/industries-section";
import { CallCard } from "@/components/page/call-card";
import { DetailHero } from "@/components/page/detail-hero";
import type { LocalePageProps } from "@/components/page/static-page";
import { ButtonLink } from "@/components/ui/button-link";
import { getContent } from "@/content";
import { resolveLocale } from "@/i18n/locale";
import { abstracts, overlays } from "@/lib/brand/assets";
import { buildMetadata } from "@/lib/seo";
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-json-ld";

export async function generateMetadata({
  params,
}: LocalePageProps): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const content = getContent(locale);
  return buildMetadata({
    locale,
    href: "/industries",
    title: content.pages["/industries"].title,
    description: content.industryPages.hub.lead,
  });
}

export default async function IndustriesPage({ params }: LocalePageProps) {
  const locale = await resolveLocale(params);
  const tHeader = await getTranslations({ locale, namespace: "Header" });
  const content = getContent(locale);
  const hub = content.industryPages.hub;

  return (
    <>
      <BreadcrumbJsonLd locale={locale} href={"/industries"} />
      <DetailHero
        eyebrow={hub.eyebrow}
        title={hub.title}
        lead={hub.lead}
        visual={abstracts["data-grid"]}
      />

      {/* The home list: floating thumbnail on hover or focus, row underline. */}
      <IndustriesSection
        copy={content.home.industries}
        industryCopy={content.industries}
      />

      <CallCard
        id="industries-call-title"
        title={hub.call.title}
        text={hub.call.text}
        overlay={overlays.reseau.dark}
      >
        <ButtonLink href="/contact" size="lg" arrow magnetic>
          {tHeader("bookCall")}
        </ButtonLink>
      </CallCard>
    </>
  );
}
