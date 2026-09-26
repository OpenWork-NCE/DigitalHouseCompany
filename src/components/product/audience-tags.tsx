import { navLabelOf, Section } from "@/components/layout/primitives";
import { SplitReveal } from "@/components/motion/split-reveal";
import { TagList } from "@/components/ui/tag-list";

/** Who it's for: tags bordered with --line-strong. */
export function AudienceTags({
  title,
  items,
}: {
  title: string;
  items: string[];
}) {
  return (
    <Section
      tone="pale"
      aria-labelledby="audience-title"
      navLabel={navLabelOf(title)}
    >
      <SplitReveal as="h2" id="audience-title" className="type-h2 text-ink">
        {title}
      </SplitReveal>
      <TagList items={items} className="mt-6" tagClassName="bg-surface" />
    </Section>
  );
}
