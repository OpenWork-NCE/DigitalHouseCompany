import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { DetailHero } from "@/components/page/detail-hero";
import { FeatureCard } from "@/components/expertise/feature-card";
import { LoopDiagram } from "@/components/expertise/loop-diagram";
import { Eyebrow, Section } from "@/components/layout/primitives";
import { Reveal } from "@/components/motion/reveal";
import { ScaleCrop } from "@/components/motion/scale-crop";
import { SplitReveal } from "@/components/motion/split-reveal";
import type { LocalePageProps } from "@/components/page/static-page";
import { TransitionLink } from "@/components/transition/transition-link";
import { TagList } from "@/components/ui/tag-list";
import { ThemedImage } from "@/components/ui/themed-image";
import { getContent } from "@/content";
import { poles } from "@/content/registry";
import { resolveLocale } from "@/i18n/locale";
import { abstracts, heroes, poleVisuals } from "@/lib/brand/assets";
import { buildMetadata } from "@/lib/seo";
import { cn, ordinal } from "@/lib/utils";
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-json-ld";

export async function generateMetadata({
  params,
}: LocalePageProps): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const content = getContent(locale);
  return buildMetadata({
    locale,
    href: "/expertise",
    title: content.pages["/expertise"].title,
    description: content.expertise.hub.lead,
  });
}

export default async function ExpertisePage({ params }: LocalePageProps) {
  const locale = await resolveLocale(params);
  const t = await getTranslations({ locale, namespace: "Expertise" });
  const content = getContent(locale);
  const hub = content.expertise.hub;

  return (
    <>
      <BreadcrumbJsonLd locale={locale} href={"/expertise"} />
      <DetailHero
        eyebrow={hub.eyebrow}
        title={hub.title}
        lead={hub.lead}
        visual={heroes.transformation}
      />

      {/* The five practices, visual alternating left and right. */}
      <Section
        aria-label={hub.eyebrow}
        navLabel={t("practices")}
        spacing="none"
        className="pb-(--section-y)"
      >
        <ol className="space-y-[calc(var(--section-y)*0.75)]">
          {poles.map((pole, index) => {
            const name = content.poles[pole.id].title;
            const titleId = `pole-${pole.id}`;
            return (
              <li key={pole.id} className="grid-site items-center gap-y-4">
                <div
                  className={cn(
                    "col-span-12 lg:col-span-6",
                    index % 2 === 1 && "lg:order-2 lg:col-start-7",
                  )}
                >
                  <ScaleCrop className="aspect-16/10 rounded-lg border border-line">
                    <ThemedImage
                      asset={poleVisuals[pole.visual].desktop}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 45vw, 100vw"
                      className="object-cover"
                    />
                  </ScaleCrop>
                </div>
                <div
                  className={cn(
                    "col-span-12 lg:col-span-5",
                    index % 2 === 1
                      ? "lg:order-1 lg:col-start-1"
                      : "lg:col-start-8",
                  )}
                >
                  <p className="font-heading text-sm font-bold text-accent-text tabular-nums">
                    {ordinal(index + 1)}
                  </p>
                  <SplitReveal
                    as="h2"
                    id={titleId}
                    className="mt-3 type-h1 text-ink"
                  >
                    {name}
                  </SplitReveal>
                  <p className="mt-3 type-lead">
                    {content.poles[pole.id].description}
                  </p>
                  <Reveal
                    group
                    as="ul"
                    stagger={0.04}
                    className="mt-4.5 flex flex-wrap gap-2"
                  >
                    {content.expertise.poles[pole.id].practices.map(
                      (practice) => (
                        <li
                          key={practice.title}
                          className="rounded-full border border-line px-3 py-1.5 text-sm text-ink-2"
                        >
                          {practice.title}
                        </li>
                      ),
                    )}
                  </Reveal>
                  <TransitionLink
                    href={pole.href}
                    aria-describedby={titleId}
                    className="group mt-6 inline-flex min-h-11 items-center gap-2 font-medium text-accent-text"
                  >
                    <span className="relative after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-[scale] after:duration-400 after:ease-out group-hover:after:scale-x-100">
                      {t("explore")}
                    </span>
                    <ArrowRight
                      aria-hidden="true"
                      className="size-4 transition-transform duration-(--dur-2) ease-ui group-hover:translate-x-1"
                    />
                  </TransitionLink>
                </div>
              </li>
            );
          })}
        </ol>
      </Section>

      <LoopDiagram
        eyebrow={hub.loop.eyebrow}
        title={hub.loop.title}
        steps={hub.loop.steps}
      />

      <Section
        tone="pale"
        aria-labelledby="layer-title"
        navLabel={hub.layer.eyebrow}
      >
        <Eyebrow>{hub.layer.eyebrow}</Eyebrow>
        <SplitReveal
          as="h2"
          id="layer-title"
          className="mt-4 max-w-3xl type-h1 text-ink"
        >
          {hub.layer.title}
        </SplitReveal>
        <p className="mt-4.5 type-lead">{hub.layer.lead}</p>
        <TagList
          items={hub.layer.tags}
          className="mt-5"
          tagClassName="bg-surface"
        />
      </Section>

      <FeatureCard
        id="sovereignty-card-title"
        title={hub.sovereigntyCard.title}
        text={hub.sovereigntyCard.text}
        cta={hub.sovereigntyCard.cta}
        href="/sovereignty"
        visual={abstracts["sovereign-architecture"].desktop}
      />
    </>
  );
}
