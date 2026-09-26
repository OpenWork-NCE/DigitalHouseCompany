import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { EuropeAfricaMap } from "@/components/about/europe-africa-map";
import { TeamCard } from "@/components/about/team-card";
import { ValuesSection } from "@/components/home/sections/values-section";
import { LocalTime } from "@/components/layout/local-time";
import { Eyebrow, Section } from "@/components/layout/primitives";
import { Reveal } from "@/components/motion/reveal";
import { ScaleCrop } from "@/components/motion/scale-crop";
import { SplitReveal } from "@/components/motion/split-reveal";
import { DetailHero } from "@/components/page/detail-hero";
import { IconCard } from "@/components/page/icon-card";
import type { LocalePageProps } from "@/components/page/static-page";
import { ButtonLink } from "@/components/ui/button-link";
import { ResponsiveImage } from "@/components/ui/responsive-image";
import { getContent } from "@/content";
import { offices, partners, team } from "@/content/registry";
import { resolveLocale } from "@/i18n/locale";
import { brandPages, photos } from "@/lib/brand/assets";
import { buildMetadata } from "@/lib/seo";
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-json-ld";

export async function generateMetadata({
  params,
}: LocalePageProps): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const content = getContent(locale);
  return buildMetadata({
    locale,
    href: "/about",
    title: content.pages["/about"].title,
    description: content.about.hero.lead,
  });
}

const officePhoto = {
  brussels: "office-brussels",
  yaounde: "office-yaounde",
} as const;

export default async function AboutPage({ params }: LocalePageProps) {
  const locale = await resolveLocale(params);
  const tFooter = await getTranslations({ locale, namespace: "Footer" });
  const content = getContent(locale);
  const page = content.about;
  const caption = content.home.academy.caption;

  return (
    <>
      <BreadcrumbJsonLd locale={locale} href={"/about"} />
      <DetailHero
        eyebrow={page.hero.eyebrow}
        title={page.hero.title}
        lead={page.hero.lead}
        visual={brandPages["a-propos"]}
      />

      <Section
        aria-label={`${page.mission.eyebrow}, ${page.ambition.eyebrow}`}
        navLabel={page.mission.eyebrow}
      >
        <div className="grid gap-x-(--grid-gap) gap-y-7 md:grid-cols-2">
          {[page.mission, page.ambition].map((block) => (
            <div key={block.eyebrow} className="border-t border-line pt-6">
              <Eyebrow as="h2">{block.eyebrow}</Eyebrow>
              <SplitReveal as="p" variant="words" className="mt-4.5 type-lead">
                {block.text}
              </SplitReveal>
            </div>
          ))}
        </div>
      </Section>

      <Section
        tone="pale"
        aria-labelledby="model-title"
        navLabel={page.model.eyebrow}
      >
        <Eyebrow>{page.model.eyebrow}</Eyebrow>
        <SplitReveal
          as="h2"
          id="model-title"
          className="mt-4 max-w-3xl type-h1 text-ink"
        >
          {page.model.title}
        </SplitReveal>
        <Reveal
          group
          as="ul"
          className="mt-6 grid gap-(--grid-gap) md:grid-cols-2 lg:grid-cols-4"
        >
          {page.model.items.map((item) => (
            <li key={item.title}>
              <IconCard icon={item.icon} title={item.title} text={item.text} />
            </li>
          ))}
        </Reveal>
        <ButtonLink
          href="/expertise"
          variant="secondary"
          arrow
          className="mt-5"
        >
          {page.model.link}
        </ButtonLink>
      </Section>

      <ValuesSection copy={content.home.values} />

      <Section
        tone="pale"
        aria-labelledby="europe-title"
        navLabel={page.europe.eyebrow}
      >
        <div className="max-w-3xl">
          <Eyebrow>{page.europe.eyebrow}</Eyebrow>
          <SplitReveal
            as="h2"
            id="europe-title"
            className="mt-4 type-h1 text-ink"
          >
            {page.europe.title}
          </SplitReveal>
          <p className="mt-4.5 type-lead">{page.europe.lead}</p>
        </div>
        <div className="mt-6 grid-site gap-y-5">
          <div className="col-span-12 lg:col-span-6">
            <EuropeAfricaMap
              labels={{
                brussels: page.europe.offices.brussels.city,
                yaounde: page.europe.offices.yaounde.city,
                europe: page.europe.regions.europe,
                africa: page.europe.regions.africa,
              }}
            />
          </div>
          <ul className="col-span-12 grid gap-(--grid-gap) sm:grid-cols-2 lg:col-span-6 lg:grid-cols-1 xl:grid-cols-2">
            {offices.map((office) => {
              const place = page.europe.offices[office.id];
              const images = [...photos[officePhoto[office.id]]].sort(
                (a, b) => a.width - b.width,
              );
              return (
                <li
                  key={office.id}
                  className="flex flex-col overflow-hidden rounded-lg bg-surface elev-1"
                >
                  <figure>
                    <ScaleCrop className="aspect-3/2 border-b border-line">
                      <ResponsiveImage
                        images={images}
                        alt=""
                        sizes="(min-width: 1280px) 22vw, (min-width: 1024px) 45vw, 50vw"
                        className="size-full object-cover"
                      />
                    </ScaleCrop>
                    {/* Required on every generated photo (public/README.md). */}
                    <figcaption className="px-6 pt-3 type-small text-ink-muted">
                      {caption}
                    </figcaption>
                  </figure>
                  <div className="flex flex-1 flex-col p-4.5">
                    <h3 className="type-h3 text-ink">{place.city}</h3>
                    <p className="text-ink-2">{place.country}</p>
                    <p className="mt-3 flex items-baseline justify-between gap-4 border-t border-line pt-3 text-sm text-ink-muted">
                      <span>{tFooter("localTime")}</span>
                      <span className="font-heading text-lg font-bold text-ink">
                        <LocalTime timeZone={office.timeZone} />
                      </span>
                    </p>
                    {office.id === "brussels" ? (
                      <address className="mt-3 text-sm text-ink-2 not-italic">
                        {content.company.address}
                      </address>
                    ) : null}
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </Section>

      <Section aria-labelledby="team-title" navLabel={page.team.eyebrow}>
        <Eyebrow>{page.team.eyebrow}</Eyebrow>
        <SplitReveal as="h2" id="team-title" className="mt-4 type-h1 text-ink">
          {page.team.title}
        </SplitReveal>
        <Reveal
          group
          as="ul"
          className="mt-6 grid gap-(--grid-gap) sm:grid-cols-2 lg:grid-cols-3"
        >
          {team.map((member) => {
            const copy = member.placeholder
              ? page.team.placeholder
              : (page.team.members[member.id] ?? page.team.placeholder);
            return (
              <li key={member.id}>
                <TeamCard
                  name={copy.name}
                  role={copy.role}
                  photo={member.photo}
                  linkedin={member.linkedin}
                  linkedinLabel="LinkedIn"
                />
              </li>
            );
          })}
        </Reveal>
      </Section>

      <Section
        aria-labelledby="partners-title"
        navLabel={page.partners.eyebrow}
      >
        <Eyebrow>{page.partners.eyebrow}</Eyebrow>
        <SplitReveal
          as="h2"
          id="partners-title"
          className="mt-4 type-h1 text-ink"
        >
          {page.partners.title}
        </SplitReveal>
        <Reveal
          group
          as="ul"
          stagger={0.04}
          className="mt-6 grid grid-cols-2 border-t border-l border-line sm:grid-cols-3 lg:grid-cols-4"
        >
          {partners.map((partner) => (
            <li
              key={partner}
              className="flex min-h-24 items-center border-r border-b border-line px-4.5 py-6 font-heading text-lg font-bold text-ink"
            >
              {partner}
            </li>
          ))}
        </Reveal>
      </Section>
    </>
  );
}
