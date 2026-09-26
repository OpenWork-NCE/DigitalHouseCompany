import { Section } from "@/components/layout/primitives";
import { FigureBlock } from "@/components/page/shared";
import type { Figure } from "@/content/types";
import { cn } from "@/lib/utils";

/** Two or three figures in large type: numbers count up, the rest reveal. */
export function KpiRow({ kpis }: { kpis: Figure[] }) {
  return (
    <Section spacing="sm">
      <ul
        className={cn(
          "grid gap-(--grid-gap) border-t border-line",
          kpis.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3",
        )}
      >
        {kpis.map((kpi) => (
          <li key={`${kpi.value}${kpi.label ?? ""}`} className="pt-6">
            <FigureBlock figure={kpi} size="lg" />
          </li>
        ))}
      </ul>
    </Section>
  );
}
