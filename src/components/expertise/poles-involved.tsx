import { PoleCompactCard } from "@/components/expertise/pole-compact-card";
import { navLabelOf, Section } from "@/components/layout/primitives";
import { Reveal } from "@/components/motion/reveal";
import { SplitReveal } from "@/components/motion/split-reveal";
import { poles } from "@/content/registry";
import type { PoleId, SiteContent } from "@/content/types";

/** "Practices involved": compact links to the practice pages concerned. */
export function PolesInvolved({
  title,
  ids,
  poleCopy,
}: {
  title: string;
  ids: PoleId[];
  poleCopy: SiteContent["poles"];
}) {
  return (
    <Section
      aria-labelledby="practices-involved-title"
      navLabel={navLabelOf(title)}
    >
      <SplitReveal
        as="h2"
        id="practices-involved-title"
        className="type-h2 text-ink"
      >
        {title}
      </SplitReveal>
      <Reveal
        group
        as="ul"
        className="mt-5 grid gap-(--grid-gap) md:grid-cols-2 lg:grid-cols-3"
      >
        {ids.map((id) => {
          const pole = poles.find((entry) => entry.id === id);
          if (!pole) return null;
          return (
            <li key={id}>
              <PoleCompactCard
                pole={pole}
                number={poles.indexOf(pole) + 1}
                name={poleCopy[id].title}
                description={poleCopy[id].description}
              />
            </li>
          );
        })}
      </Reveal>
    </Section>
  );
}
