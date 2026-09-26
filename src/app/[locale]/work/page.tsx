import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Section } from "@/components/layout/primitives";
import { FlipGrid } from "@/components/motion/flip-grid";
import { Reveal } from "@/components/motion/reveal";
import { CallCard } from "@/components/page/call-card";
import { DetailHero } from "@/components/page/detail-hero";
import type { LocalePageProps } from "@/components/page/static-page";
import { ButtonLink } from "@/components/ui/button-link";
import { WorkCard } from "@/components/work/work-card";
import { getContent } from "@/content";
import { industries, workProjects } from "@/content/registry";
import { resolveLocale } from "@/i18n/locale";
import { overlays } from "@/lib/brand/assets";
import { buildMetadata } from "@/lib/seo";
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-json-ld";

export async function generateMetadata({
  params,
}: LocalePageProps): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const content = getContent(locale);
  return buildMetadata({
    locale,
    href: "/work",
    title: content.work.hub.title,
    description: content.work.hub.lead,
  });
}

/** /work: the filtered case grid (Flip), then the call card. */
export default async function WorkPage({ params }: LocalePageProps) {
  const locale = await resolveLocale(params);
  const t = await getTranslations({ locale, namespace: "Work" });
  const tHeader = await getTranslations({ locale, namespace: "Header" });
  const content = getContent(locale);
  const hub = content.work.hub;
  // Only the industries that have at least one case, in registry order.
  const sectors = industries.filter((industry) =>
    workProjects.some((project) => project.industry === industry.id),
  );

  return (
    <>
      <BreadcrumbJsonLd locale={locale} href={"/work"} />
      <DetailHero eyebrow={hub.eyebrow} title={hub.title} lead={hub.lead}>
        <Reveal className="mt-7 border-t border-line pt-6">
          <p className="gap-(--grid-gap) text-ink-2 md:columns-2">
            {hub.engagement}
          </p>
        </Reveal>
      </DetailHero>

      <Section
        spacing="none"
        aria-labelledby="work-grid-title"
        navLabel={hub.eyebrow}
        className="pb-(--section-y)"
      >
        <h2 id="work-grid-title" className="sr-only">
          {hub.eyebrow}
        </h2>
        <FlipGrid
          param="sector"
          layout="work"
          label={t("filterLabel")}
          allLabel={t("all")}
          filters={sectors.map((industry) => ({
            value: industry.id,
            label: content.industries[industry.id].title,
          }))}
          items={workProjects.map((project) => ({
            id: project.slug,
            group: project.industry,
            content: (
              <WorkCard
                project={project}
                copy={content.work.projects[project.slug]}
                industry={content.industries[project.industry].title}
                viewLabel={t("viewCase")}
              />
            ),
          }))}
        />
      </Section>

      <CallCard
        id="work-call-title"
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
