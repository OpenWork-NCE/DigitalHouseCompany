import { navLabelOf, Section } from "@/components/layout/primitives";
import { Reveal } from "@/components/motion/reveal";
import { SplitReveal } from "@/components/motion/split-reveal";
import { cn } from "@/lib/utils";

/** Two editorial columns: the problem on --surface, our solution on --accent-soft. */
export function ProblemSolution({
  labels,
  problem,
  solution,
}: {
  labels: { problem: string; solution: string };
  problem: string;
  solution: string;
}) {
  const columns = [
    {
      id: "problem-title",
      title: labels.problem,
      text: problem,
      tone: "bg-surface",
    },
    {
      id: "solution-title",
      title: labels.solution,
      text: solution,
      tone: "bg-accent-soft elev-accent",
    },
  ];
  return (
    <Section
      aria-labelledby="problem-title"
      navLabel={navLabelOf(labels.problem)}
    >
      <div className="grid gap-(--grid-gap) md:grid-cols-2">
        {columns.map((column) => (
          <div
            key={column.id}
            className={cn("rounded-lg p-6 elev-1 md:p-9", column.tone)}
          >
            <SplitReveal as="h2" id={column.id} className="type-h2 text-ink">
              {column.title}
            </SplitReveal>
            <Reveal className="mt-4">
              <p className="type-lead text-ink-2">{column.text}</p>
            </Reveal>
          </div>
        ))}
      </div>
    </Section>
  );
}
