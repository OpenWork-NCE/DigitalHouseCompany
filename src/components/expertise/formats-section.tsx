import { Eyebrow, navLabelOf, Section } from "@/components/layout/primitives";
import { Reveal } from "@/components/motion/reveal";
import { SplitReveal } from "@/components/motion/split-reveal";
import { IconCard } from "@/components/page/icon-card";
import type { EngagementFormat } from "@/content/types";

/** Engagement formats: 4 cards, 2 x 2 on tablets, one column on phones. */
export function FormatsSection({
  eyebrow,
  title,
  formats,
}: {
  eyebrow: string;
  title: string;
  formats: EngagementFormat[];
}) {
  return (
    <Section
      aria-labelledby="formats-title"
      tone="pale"
      navLabel={navLabelOf(title)}
    >
      <Eyebrow>{eyebrow}</Eyebrow>
      <SplitReveal as="h2" id="formats-title" className="mt-4 type-h1 text-ink">
        {title}
      </SplitReveal>
      <Reveal
        group
        as="ul"
        className="mt-6 grid gap-(--grid-gap) md:grid-cols-2 lg:grid-cols-4"
      >
        {formats.map((format) => (
          <li key={format.title}>
            <IconCard
              icon={format.icon}
              title={format.title}
              text={format.text}
            />
          </li>
        ))}
      </Reveal>
    </Section>
  );
}
