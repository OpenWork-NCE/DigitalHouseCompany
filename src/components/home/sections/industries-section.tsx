import { Section } from "@/components/layout/primitives";
import { industries } from "@/content/registry";
import type { HomeContent, SiteContent } from "@/content/types";
import { IndustriesList } from "@/components/home/sections/industries-list";
import { SectionIntro } from "@/components/page/shared";

export function IndustriesSection({
  copy,
  industryCopy,
}: {
  copy: HomeContent["industries"];
  industryCopy: SiteContent["industries"];
}) {
  return (
    <Section
      id="industries"
      aria-labelledby="industries-title"
      navLabel={copy.eyebrow}
    >
      <SectionIntro
        id="industries-title"
        eyebrow={copy.eyebrow}
        title={copy.title}
      />
      <IndustriesList
        rows={industries.map((industry) => ({
          id: industry.id,
          href: industry.href,
          title: industryCopy[industry.id].title,
          description: industryCopy[industry.id].description,
          visual: industry.visual,
        }))}
      />
    </Section>
  );
}
