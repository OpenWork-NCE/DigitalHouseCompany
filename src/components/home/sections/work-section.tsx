import { getTranslations } from "next-intl/server";
import { Section } from "@/components/layout/primitives";
import { Reveal } from "@/components/motion/reveal";
import { SectionIntro } from "@/components/page/shared";
import { ButtonLink } from "@/components/ui/button-link";
import { WorkCard } from "@/components/work/work-card";
import { workBySlug } from "@/content/registry";
import type { SiteContent } from "@/content/types";
import type { Locale, WorkSlug } from "@/i18n/routing";

/** The four cases shown on the home page, in this order. */
const featured: WorkSlug[] = [
  "les-ecuadors",
  "jurisis",
  "hyla-shop",
  "ecole-du-numerique",
];

export async function WorkSection({
  content,
  locale,
}: {
  content: SiteContent;
  locale: Locale;
}) {
  const t = await getTranslations({ locale, namespace: "Work" });
  const copy = content.work.home;
  return (
    <Section id="work" aria-labelledby="work-title" navLabel={copy.eyebrow}>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionIntro
          id="work-title"
          eyebrow={copy.eyebrow}
          title={copy.title}
        />
        <ButtonLink href="/work" variant="secondary" arrow>
          {copy.cta}
        </ButtonLink>
      </div>
      <Reveal
        group
        as="ul"
        className="mt-7 grid gap-(--grid-gap) sm:grid-cols-2 lg:grid-cols-4"
      >
        {featured.map((slug) => {
          const project = workBySlug(slug);
          return (
            <li key={slug}>
              <WorkCard
                project={project}
                copy={content.work.projects[slug]}
                industry={content.industries[project.industry].title}
                viewLabel={t("viewCase")}
                compact
              />
            </li>
          );
        })}
      </Reveal>
    </Section>
  );
}
