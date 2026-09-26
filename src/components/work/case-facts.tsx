import { Reveal } from "@/components/motion/reveal";
import { cardStatic } from "@/components/page/shared";
import { cn } from "@/lib/utils";

/**
 * The facts of a case (client, industry, location, scope) in a 2 x 2 grid of
 * level 1 tiles; with three facts, the last one spans the row.
 */
export function CaseFacts({
  facts,
}: {
  facts: { label: string; value: string }[];
}) {
  return (
    <Reveal group as="dl" stagger={0.08} className="grid gap-3 sm:grid-cols-2">
      {facts.map((fact, index) => (
        <div
          key={fact.label}
          className={cn(
            cardStatic,
            "p-4.5",
            facts.length % 2 === 1 &&
              index === facts.length - 1 &&
              "sm:col-span-2",
          )}
        >
          <dt className="type-eyebrow text-ink-2">{fact.label}</dt>
          <dd className="mt-3 font-medium text-ink">{fact.value}</dd>
        </div>
      ))}
    </Reveal>
  );
}
