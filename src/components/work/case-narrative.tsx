import { DeliverableList } from "@/components/expertise/deliverable-list";
import { Eyebrow } from "@/components/layout/primitives";
import { Reveal } from "@/components/motion/reveal";
import { SplitReveal } from "@/components/motion/split-reveal";

/**
 * The challenge, what we did, the outcome, stacked in the case's reading
 * column. Block titles as eyebrows (h2), texts as leads; the middle block
 * lists the deliverables.
 */
export function CaseNarrative({
  labels,
  challenge,
  deliverables,
  outcome,
}: {
  labels: { challenge: string; whatWeDid: string; outcome: string };
  challenge: string;
  deliverables: string[];
  outcome: string;
}) {
  const block = "border-t border-line pt-6";
  return (
    <div className="space-y-[calc(var(--section-y)*0.75)]">
      <div className={block}>
        <Eyebrow as="h2">{labels.challenge}</Eyebrow>
        <SplitReveal as="p" variant="words" className="mt-4.5 type-lead">
          {challenge}
        </SplitReveal>
      </div>
      <div className={block}>
        <Eyebrow as="h2">{labels.whatWeDid}</Eyebrow>
        <DeliverableList items={deliverables} className="mt-3" />
      </div>
      <div className={block}>
        <Eyebrow as="h2">{labels.outcome}</Eyebrow>
        <Reveal className="mt-4.5">
          <p className="type-lead text-ink">{outcome}</p>
        </Reveal>
      </div>
    </div>
  );
}
