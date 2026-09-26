import { navLabelOf, Section } from "@/components/layout/primitives";
import { Reveal } from "@/components/motion/reveal";
import { SplitReveal } from "@/components/motion/split-reveal";
import { ordinal } from "@/lib/utils";

/** Numbered rows with a --line rule between each, in a 0.08 stagger. */
export function UseCaseList({
  title,
  items,
}: {
  title: string;
  items: string[];
}) {
  return (
    <Section aria-labelledby="use-cases-title" navLabel={navLabelOf(title)}>
      <div className="grid-site gap-y-5">
        <SplitReveal
          as="h2"
          id="use-cases-title"
          className="col-span-12 type-h1 text-ink lg:col-span-4"
        >
          {title}
        </SplitReveal>
        <Reveal
          group
          as="ol"
          stagger={0.08}
          className="col-span-12 border-t border-line lg:col-span-8"
        >
          {items.map((item, index) => (
            <li
              key={item}
              className="grid grid-cols-[3rem_1fr] items-baseline gap-4 border-b border-line py-4.5 md:grid-cols-[4rem_1fr]"
            >
              <span className="font-heading text-sm font-bold text-accent-text tabular-nums">
                {ordinal(index + 1)}
              </span>
              <span className="type-h3 text-ink">{item}</span>
            </li>
          ))}
        </Reveal>
      </div>
    </Section>
  );
}
