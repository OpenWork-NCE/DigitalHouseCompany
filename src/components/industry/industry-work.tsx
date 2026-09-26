import { getTranslations } from "next-intl/server";
import { navLabelOf, Section } from "@/components/layout/primitives";
import { Reveal } from "@/components/motion/reveal";
import { SplitReveal } from "@/components/motion/split-reveal";
import { WorkCard } from "@/components/work/work-card";
import type { SiteContent, WorkProject } from "@/content/types";
import type { Locale } from "@/i18n/routing";

/** "Related work": the industry's case studies, rendered only when it has some. */
export async function IndustryWork({
  projects,
  content,
  locale,
}: {
  projects: readonly WorkProject[];
  content: SiteContent;
  locale: Locale;
}) {
  const t = await getTranslations({ locale, namespace: "Work" });
  return (
    <Section
      aria-labelledby="related-work-title"
      navLabel={navLabelOf(t("relatedWork"))}
    >
      <SplitReveal as="h2" id="related-work-title" className="type-h2 text-ink">
        {t("relatedWork")}
      </SplitReveal>
      <Reveal
        group
        as="ul"
        className="mt-5 grid gap-(--grid-gap) md:grid-cols-2 lg:grid-cols-3"
      >
        {projects.map((project) => (
          <li key={project.slug}>
            <WorkCard
              project={project}
              copy={content.work.projects[project.slug]}
              industry={content.industries[project.industry].title}
              viewLabel={t("viewCase")}
            />
          </li>
        ))}
      </Reveal>
    </Section>
  );
}
