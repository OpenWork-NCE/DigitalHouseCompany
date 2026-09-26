import { HomeCinematic } from "@/components/home/home-cinematic";
import { AcademySection } from "@/components/home/sections/academy-section";
import { IndustriesSection } from "@/components/home/sections/industries-section";
import { InsightsSection } from "@/components/home/sections/insights-section";
import { PracticesSection } from "@/components/home/sections/practices-section";
import { ProductsSpotlight } from "@/components/home/sections/products-spotlight";
import { SovereigntySection } from "@/components/home/sections/sovereignty-section";
import { ValuesSection } from "@/components/home/sections/values-section";
import { WorkSection } from "@/components/home/sections/work-section";
import { ColorWash } from "@/components/motion/color-wash";
import { getContent } from "@/content";
import { articleEntries, workProjects } from "@/content/registry";
import { resolveLocale } from "@/i18n/locale";
import { buildMetadata } from "@/lib/seo";
import type { LocalePageProps } from "@/components/page/static-page";

export async function generateMetadata({ params }: LocalePageProps) {
  const locale = await resolveLocale(params);
  return buildMetadata({ locale, href: "/" });
}

export default async function HomePage({ params }: LocalePageProps) {
  const locale = await resolveLocale(params);
  const content = getContent(locale);
  const home = content.home;

  return (
    <>
      <HomeCinematic content={home} />
      {/* Colour wash: the page turns pale from the first section after the scene. */}
      <ColorWash />
      <PracticesSection copy={home.practices} poleCopy={content.poles} />
      <ProductsSpotlight copy={home.products} productCopy={content.products} />
      {workProjects.length > 0 ? (
        <WorkSection content={content} locale={locale} />
      ) : null}
      <IndustriesSection
        copy={home.industries}
        industryCopy={content.industries}
      />
      <SovereigntySection copy={home.sovereignty} />
      <ValuesSection copy={home.values} />
      <AcademySection copy={home.academy} />
      {articleEntries.length > 0 ? (
        <InsightsSection content={content} locale={locale} />
      ) : null}
    </>
  );
}
