import type { Metadata } from "next";
import { DetailHero } from "@/components/page/detail-hero";
import { ProcessDiagram } from "@/components/expertise/process-diagram";
import { RiskRows } from "@/components/expertise/risk-rows";
import { ScrambleEyebrow } from "@/components/expertise/scramble-eyebrow";
import { Eyebrow, Section } from "@/components/layout/primitives";
import { SplitReveal } from "@/components/motion/split-reveal";
import { CallCard } from "@/components/page/call-card";
import type { LocalePageProps } from "@/components/page/static-page";
import { ButtonLink } from "@/components/ui/button-link";
import { TagList } from "@/components/ui/tag-list";
import { getContent } from "@/content";
import { resolveLocale } from "@/i18n/locale";
import { heroes, overlays } from "@/lib/brand/assets";
import { buildMetadata } from "@/lib/seo";
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-json-ld";

export async function generateMetadata({
  params,
}: LocalePageProps): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const content = getContent(locale);
  return buildMetadata({
    locale,
    href: "/sovereignty",
    title: content.expertise.hub.sovereigntyCard.title,
    description: content.sovereignty.lead,
  });
}

export default async function SovereigntyPage({ params }: LocalePageProps) {
  const locale = await resolveLocale(params);
  const page = getContent(locale).sovereignty;

  return (
    <>
      <BreadcrumbJsonLd locale={locale} href={"/sovereignty"} />
      <DetailHero
        eyebrow={<ScrambleEyebrow text={page.eyebrow} />}
        title={page.title}
        lead={page.lead}
        cta={page.cta}
        visual={heroes["confidential-computing"]}
      />

      <Section aria-labelledby="risks-title" navLabel={page.risks.eyebrow}>
        <Eyebrow>{page.risks.eyebrow}</Eyebrow>
        <SplitReveal
          as="h2"
          id="risks-title"
          className="mt-4 max-w-3xl type-h1 text-ink"
        >
          {page.risks.title}
        </SplitReveal>
        <RiskRows items={page.risks.items} />
      </Section>

      <ProcessDiagram
        eyebrow={page.process.eyebrow}
        title={page.process.title}
        steps={page.process.steps}
      />

      <Section
        tone="pale"
        aria-labelledby="frameworks-title"
        navLabel={page.frameworks.eyebrow}
      >
        <Eyebrow>{page.frameworks.eyebrow}</Eyebrow>
        <SplitReveal
          as="h2"
          id="frameworks-title"
          className="mt-4 max-w-3xl type-h1 text-ink"
        >
          {page.frameworks.title}
        </SplitReveal>
        <p className="mt-4.5 type-lead">{page.frameworks.lead}</p>
        <TagList items={page.frameworks.badges} className="mt-5" />
      </Section>

      <CallCard
        id="call-title"
        title={page.call.title}
        text={page.call.text}
        overlay={overlays.reseau.dark}
      >
        <ButtonLink href="/contact" size="lg" arrow magnetic>
          {page.call.cta}
        </ButtonLink>
      </CallCard>
    </>
  );
}
