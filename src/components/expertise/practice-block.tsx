import { DeliverableList } from "@/components/expertise/deliverable-list";
import { SplitReveal } from "@/components/motion/split-reveal";
import type { Practice, SiteContent } from "@/content/types";
import { cn, ordinal } from "@/lib/utils";

/**
 * One practice: number, h3, hook as lead, deliverables separated by rules.
 * Title in masked lines, deliverables in a 0.08 stagger.
 */
export function PracticeBlock({
  id,
  index,
  practice,
  productCopy,
  className,
}: {
  id: string;
  index: number;
  practice: Practice;
  productCopy: SiteContent["products"];
  className?: string;
}) {
  return (
    <article
      id={id}
      tabIndex={-1}
      data-side-block=""
      className={cn("outline-none", className)}
    >
      <p className="font-heading text-sm font-bold text-accent-text tabular-nums">
        {ordinal(index + 1)}
      </p>
      <SplitReveal as="h3" className="mt-3 type-h2 text-ink">
        {practice.title}
      </SplitReveal>
      <p className="mt-3 type-lead">{practice.hook}</p>
      <DeliverableList
        items={practice.deliverables}
        productCopy={productCopy}
        className="mt-6"
      />
    </article>
  );
}
