import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Eyebrow, Section } from "@/components/layout/primitives";
import { Reveal } from "@/components/motion/reveal";
import { ScaleCrop } from "@/components/motion/scale-crop";
import { SplitReveal } from "@/components/motion/split-reveal";
import { StickyStack } from "@/components/motion/sticky-stack";
import { CallCard } from "@/components/page/call-card";
import { DetailHero } from "@/components/page/detail-hero";
import { IconCard } from "@/components/page/icon-card";
import { FigureGrid } from "@/components/page/shared";
import type { LocalePageProps } from "@/components/page/static-page";
import { ButtonLink } from "@/components/ui/button-link";
import { ResponsiveImage } from "@/components/ui/responsive-image";
import { TagList } from "@/components/ui/tag-list";
import { ThemedImage } from "@/components/ui/themed-image";
import { getContent } from "@/content";
import { resolveLocale } from "@/i18n/locale";
import {
  academy,
  academyKeys,
  brandPages,
  overlays,
  photos,
} from "@/lib/brand/assets";
import { buildMetadata } from "@/lib/seo";
import { ordinal } from "@/lib/utils";
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-json-ld";

export async function generateMetadata({
  params,
}: LocalePageProps): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const content = getContent(locale);
  return buildMetadata({
    locale,
    href: "/academy",
    title: content.pages["/academy"].title,
    description: content.academyPage.hero.lead,
  });
}

// Smallest first for srcset.
const bySize = (key: "academy-brussels" | "academy-yaounde") =>
  [...photos[key]].sort((a, b) => a.width - b.width);

export default async function AcademyPage({ params }: LocalePageProps) {
  const locale = await resolveLocale(params);
  const tHeader = await getTranslations({ locale, namespace: "Header" });
  const content = getContent(locale);
  const page = content.academyPage;
  const caption = content.home.academy.caption;

  return (
    <>
      <BreadcrumbJsonLd locale={locale} href={"/academy"} />
      <DetailHero
        eyebrow={page.hero.eyebrow}
        title={page.hero.title}
        lead={page.hero.lead}
        cta={tHeader("bookCall")}
        visual={brandPages.academy}
      />

      <Section spacing="sm" aria-label={content.home.academy.eyebrow}>
        <FigureGrid figures={content.home.academy.figures} wide />
      </Section>

      <Section aria-labelledby="domains-title" navLabel={page.domains.eyebrow}>
        <Eyebrow>{page.domains.eyebrow}</Eyebrow>
        <SplitReveal
          as="h2"
          id="domains-title"
          className="mt-4 max-w-3xl type-h1 text-ink"
        >
          {page.domains.title}
        </SplitReveal>
        <div className="mt-6">
          <StickyStack label={page.domains.eyebrow}>
            {page.domains.items.map((domain, index) => (
              <article
                key={domain.title}
                className="grid min-h-[min(78vh,640px)] overflow-hidden rounded-lg bg-surface elev-1 lg:grid-cols-2"
              >
                <div className="flex flex-col p-5 md:p-7.5">
                  <p className="font-heading text-sm font-bold text-accent-text tabular-nums">
                    {ordinal(index + 1)}
                  </p>
                  <h2 className="mt-3 type-h2 text-ink">{domain.title}</h2>
                  <TagList items={domain.tags} className="mt-6" />
                </div>
                <div className="relative aspect-16/10 border-line max-lg:border-t lg:aspect-auto lg:border-l">
                  <ThemedImage
                    asset={academy[academyKeys[index]]}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 45vw, 100vw"
                    className="object-cover"
                  />
                </div>
              </article>
            ))}
          </StickyStack>
        </div>
      </Section>

      <Section
        tone="pale"
        aria-labelledby="formats-title"
        navLabel={page.formats.eyebrow}
      >
        <Eyebrow>{page.formats.eyebrow}</Eyebrow>
        <SplitReveal
          as="h2"
          id="formats-title"
          className="mt-4 type-h1 text-ink"
        >
          {page.formats.title}
        </SplitReveal>
        <Reveal className="mt-6 hidden md:block">
          <table className="w-full border-collapse text-left">
            <caption className="sr-only">{page.formats.title}</caption>
            <thead>
              <tr className="border-b border-line-strong">
                {[
                  page.formats.headers.format,
                  page.formats.headers.duration,
                  page.formats.headers.objective,
                ].map((header) => (
                  <th
                    key={header}
                    scope="col"
                    className="type-eyebrow py-4 pr-6 font-medium text-ink-2"
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {page.formats.rows.map((row) => (
                <tr key={row.format} className="border-b border-line">
                  <th scope="row" className="py-4.5 pr-6 type-h3 text-ink">
                    {row.format}
                  </th>
                  <td className="py-4.5 pr-6 font-medium whitespace-nowrap text-ink tabular-nums">
                    {row.duration}
                  </td>
                  <td className="py-4.5 text-ink-2">{row.objective}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
        <Reveal group as="ul" className="mt-5 space-y-3 md:hidden">
          {page.formats.rows.map((row) => (
            <li key={row.format} className="rounded-lg bg-surface p-4.5 elev-1">
              <h3 className="type-h3 text-ink">{row.format}</h3>
              <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-sm">
                <dt className="text-ink-muted">
                  {page.formats.headers.duration}
                </dt>
                <dd className="font-medium text-ink">{row.duration}</dd>
                <dt className="text-ink-muted">
                  {page.formats.headers.objective}
                </dt>
                <dd className="text-ink-2">{row.objective}</dd>
              </dl>
            </li>
          ))}
        </Reveal>
      </Section>

      <Section
        aria-labelledby="pedagogy-title"
        navLabel={page.pedagogy.eyebrow}
      >
        <Eyebrow>{page.pedagogy.eyebrow}</Eyebrow>
        <SplitReveal
          as="h2"
          id="pedagogy-title"
          className="mt-4 type-h1 text-ink"
        >
          {page.pedagogy.title}
        </SplitReveal>
        <Reveal
          group
          as="ul"
          className="mt-6 grid gap-(--grid-gap) md:grid-cols-3"
        >
          {page.pedagogy.items.map((item) => (
            <li key={item.title}>
              <IconCard icon={item.icon} title={item.title} text={item.text} />
            </li>
          ))}
        </Reveal>
      </Section>

      <Section spacing="sm" aria-label={content.home.academy.eyebrow}>
        <div className="grid gap-(--grid-gap) md:grid-cols-2">
          {(["academy-brussels", "academy-yaounde"] as const).map((key) => (
            <figure key={key} data-generated-photo="">
              <ScaleCrop className="aspect-3/2 rounded-lg border border-line">
                <ResponsiveImage
                  images={bySize(key)}
                  alt=""
                  sizes="(min-width: 768px) 45vw, 100vw"
                  className="size-full object-cover"
                />
              </ScaleCrop>
              {/* Required on every generated photo (public/README.md). */}
              <figcaption className="mt-3 type-small text-ink-muted">
                {caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </Section>

      <CallCard
        id="academy-call-title"
        title={page.call.title}
        text={page.call.text}
        overlay={overlays.reseau.dark}
      >
        <ButtonLink href="/contact" size="lg" arrow magnetic>
          {tHeader("bookCall")}
        </ButtonLink>
      </CallCard>
    </>
  );
}
