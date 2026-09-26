import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { Fragment } from "react";
import type { CreativeWork, WithContext } from "schema-dts";
import { PolesInvolved } from "@/components/expertise/poles-involved";
import { Eyebrow, Section } from "@/components/layout/primitives";
import { SplitReveal } from "@/components/motion/split-reveal";
import { NextLink } from "@/components/page/next-link";
import { RelatedProducts } from "@/components/product/related-products";
import { organizationId, StructuredData } from "@/components/seo/json-ld";
import { CaseFacts } from "@/components/work/case-facts";
import { CaseNarrative } from "@/components/work/case-narrative";
import { coverTransitionName, WorkCover } from "@/components/work/work-cover";
import { siteConfig } from "@/config/site";
import { getContent } from "@/content";
import { company, workBySlug, workProjects } from "@/content/registry";
import { resolveLocale } from "@/i18n/locale";
import { routing, workSlugs, type Locale, type WorkSlug } from "@/i18n/routing";
import { workCovers } from "@/lib/brand/assets";
import { buildMetadata, localizedUrl } from "@/lib/seo";
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-json-ld";

type WorkPageProps = {
  params: Promise<{ locale: string; slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return workSlugs.map((slug) => ({ slug }));
}

function isWorkSlug(slug: string): slug is WorkSlug {
  return (workSlugs as readonly string[]).includes(slug);
}

const workHref = (slug: WorkSlug) =>
  ({ pathname: "/work/[slug]", params: { slug } }) as const;

/** The generated card of app/[locale]/work/[slug]/opengraph-image.tsx. */
function caseImageUrl(locale: Locale, slug: WorkSlug) {
  const prefix = locale === routing.defaultLocale ? "" : `/${locale}`;
  return new URL(
    `${prefix}/work/${slug}/opengraph-image`,
    siteConfig.url,
  ).toString();
}

export async function generateMetadata({
  params,
}: WorkPageProps): Promise<Metadata> {
  const { slug } = await params;
  const locale = await resolveLocale(params);
  if (!isWorkSlug(slug)) notFound();
  const project = getContent(locale).work.projects[slug];
  return buildMetadata({
    locale,
    href: workHref(slug),
    title: `${project.client} – ${project.shortTitle}`,
    description: project.lead,
    image: caseImageUrl(locale, slug),
  });
}

export default async function WorkCasePage({ params }: WorkPageProps) {
  const { slug } = await params;
  const locale = await resolveLocale(params);
  if (!isWorkSlug(slug)) notFound();
  const t = await getTranslations({ locale, namespace: "Work" });
  const tNav = await getTranslations({ locale, namespace: "PageNav" });
  const content = getContent(locale);
  const project = workBySlug(slug);
  const copy = content.work.projects[slug];
  const index = workProjects.indexOf(project);
  // The last case leads back to the first.
  const next = workProjects[(index + 1) % workProjects.length];
  const cover = workCovers[slug];

  const facts = [
    { label: t("client"), value: copy.client },
    { label: t("industry"), value: content.industries[project.industry].title },
    ...(copy.location ? [{ label: t("location"), value: copy.location }] : []),
    { label: t("scope"), value: copy.scope.join(", ") },
  ];

  const creativeWork: WithContext<CreativeWork> = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: `${copy.client}: ${copy.title}`,
    headline: copy.title,
    description: copy.lead,
    image: new URL(
      cover.sizes.at(-1)?.src ?? cover.original.src,
      siteConfig.url,
    ).toString(),
    url: localizedUrl(locale, workHref(slug)),
    inLanguage: locale,
    creator: {
      "@type": "Organization",
      "@id": organizationId,
      name: company.name,
    },
  };

  return (
    // Keyed by case: moving to the next one remounts the page, so no
    // ScrollTrigger outlives its markup.
    <Fragment key={slug}>
      <BreadcrumbJsonLd locale={locale} href={workHref(slug)} />
      <StructuredData data={creativeWork} />

      <Section
        id="introduction"
        navLabel={tNav("intro")}
        spacing="none"
        className="py-(--hero-y)"
      >
        <div className="grid-site">
          <div className="col-span-12 lg:col-span-8">
            <Eyebrow>{copy.client}</Eyebrow>
            <SplitReveal
              as="h1"
              trigger="load"
              delay={0.3}
              className="mt-4.5 type-h1 text-ink"
            >
              {copy.title}
            </SplitReveal>
            <SplitReveal
              as="p"
              variant="words"
              trigger="load"
              delay={0.5}
              className="mt-4.5 type-lead"
            >
              {copy.lead}
            </SplitReveal>
          </div>
        </div>
      </Section>

      {/*
       * The cover and the story side by side from 1024px: the cover, at its
       * own ratio, stays in view while the facts and the narrative scroll.
       * Above it stacks, cover first.
       */}
      <Section
        spacing="none"
        navLabel={tNav("project")}
        aria-label={tNav("project")}
        className="pb-(--section-y)"
      >
        <div className="grid-site gap-y-7">
          <div className="col-span-12 self-start lg:col-span-6 lg:motion-safe:sticky lg:motion-safe:top-[calc(var(--header-h)+4vh)]">
            {/*
             * Same view-transition-name as the card: the cover morphs into
             * this frame. No clip reveal here, it would still be closed when
             * the new page is captured.
             */}
            <div
              data-morph-target=""
              className="relative w-full overflow-hidden rounded-lg bg-surface elev-1"
              style={{
                aspectRatio: `${project.cover.width} / ${project.cover.height}`,
                viewTransitionName: coverTransitionName(slug),
              }}
            >
              <WorkCover
                slug={slug}
                framing={project.cover}
                alt=""
                sizes="(min-width: 1024px) 50vw, 100vw"
                priority
                native
                transition={false}
              />
            </div>
          </div>
          <div className="col-span-12 space-y-[calc(var(--section-y)*0.75)] lg:col-span-6">
            <CaseFacts facts={facts} />
            <CaseNarrative
              labels={{
                challenge: t("challenge"),
                whatWeDid: t("whatWeDid"),
                outcome: t("outcome"),
              }}
              challenge={copy.challenge}
              deliverables={copy.deliverables}
              outcome={copy.outcome}
            />
          </div>
        </div>
      </Section>

      <PolesInvolved
        title={t("practices")}
        ids={project.poles}
        poleCopy={content.poles}
      />

      {project.product ? (
        <RelatedProducts
          title={t("discoverProduct")}
          slugs={[project.product]}
          productCopy={content.products}
        />
      ) : null}

      <NextLink
        label={t("nextCase")}
        name={content.work.projects[next.slug].client}
        href={workHref(next.slug)}
        media={
          <WorkCover
            slug={next.slug}
            framing={next.cover}
            alt=""
            sizes="(min-width: 1024px) 40vw, 100vw"
            transition={false}
          />
        }
      />
    </Fragment>
  );
}
