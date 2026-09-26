"use client";

/*
 * Questions as accessible disclosure buttons (aria-expanded, aria-controls),
 * several open at once. The FAQPage JSON-LD is rendered by the page.
 */
import { useId, useState } from "react";
import { navLabelOf, Section } from "@/components/layout/primitives";
import { SplitReveal } from "@/components/motion/split-reveal";
import { Disclosure } from "@/components/ui/disclosure";
import type { FaqEntry } from "@/content/types";

export function FaqAccordion({
  title,
  items,
}: {
  title: string;
  items: FaqEntry[];
}) {
  const baseId = useId();
  const [open, setOpen] = useState<ReadonlySet<number>>(new Set());

  const toggle = (index: number) =>
    setOpen((current) => {
      const next = new Set(current);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });

  return (
    <Section aria-labelledby="faq-title" navLabel={navLabelOf(title)}>
      <div className="grid-site gap-y-5">
        <SplitReveal
          as="h2"
          id="faq-title"
          className="col-span-12 type-h1 text-ink lg:col-span-4"
        >
          {title}
        </SplitReveal>
        <ul
          data-faq=""
          className="col-span-12 border-t border-line lg:col-span-8"
        >
          {items.map((item, index) => (
            <li key={item.question} className="border-b border-line">
              <Disclosure
                id={`${baseId}-answer-${index}`}
                open={open.has(index)}
                onToggle={() => toggle(index)}
                heading="h3"
                summary={<span className="type-h3">{item.question}</span>}
                buttonClassName="min-h-16 py-5 text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                panelClassName="max-w-3xl pb-4.5"
              >
                <p className="text-ink-2">{item.answer}</p>
              </Disclosure>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
