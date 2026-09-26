import { Section } from "@/components/layout/primitives";
import { DrawRule } from "@/components/motion/draw-rule";
import { Reveal } from "@/components/motion/reveal";
import type { HomeContent } from "@/content/types";
import { SectionIntro } from "@/components/page/shared";

export function ValuesSection({ copy }: { copy: HomeContent["values"] }) {
  return (
    <Section id="values" aria-labelledby="values-title" navLabel={copy.eyebrow}>
      <SectionIntro
        id="values-title"
        eyebrow={copy.eyebrow}
        title={copy.title}
      />
      <Reveal
        group
        as="ul"
        className="mt-7 grid gap-x-(--grid-gap) gap-y-6 md:grid-cols-2 lg:grid-cols-4"
      >
        {copy.items.map((item) => (
          <li key={item.title}>
            <DrawRule />
            <h3 className="mt-4.5 type-h3 text-ink">{item.title}</h3>
            <p className="mt-3 text-ink-2">{item.text}</p>
          </li>
        ))}
      </Reveal>
    </Section>
  );
}
