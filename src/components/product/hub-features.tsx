import { navLabelOf, Section } from "@/components/layout/primitives";
import { Reveal } from "@/components/motion/reveal";
import { SplitReveal } from "@/components/motion/split-reveal";
import { IconCard } from "@/components/page/icon-card";
import type { ProductFeature } from "@/content/types";

/** The open hubs' four features: a grid of icon cards in a 0.08 stagger. */
export function HubFeatures({
  title,
  features,
}: {
  title: string;
  features: ProductFeature[];
}) {
  return (
    <Section
      tone="pale"
      aria-labelledby="features-title"
      navLabel={navLabelOf(title)}
    >
      <SplitReveal as="h2" id="features-title" className="type-h1 text-ink">
        {title}
      </SplitReveal>
      <Reveal
        group
        as="ul"
        stagger={0.08}
        className="mt-6 grid gap-(--grid-gap) md:grid-cols-2 lg:grid-cols-4"
      >
        {features.map((feature) => (
          <li key={feature.title}>
            <IconCard
              icon={feature.icon ?? "layers"}
              title={feature.title}
              text={feature.text}
            />
          </li>
        ))}
      </Reveal>
    </Section>
  );
}
