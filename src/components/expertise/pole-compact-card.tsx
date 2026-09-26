import { ArrowRight } from "lucide-react";
import { cardArrow, cardFrame, stretchedLink } from "@/components/page/shared";
import { TransitionLink } from "@/components/transition/transition-link";
import type { Pole } from "@/content/types";
import { cn, ordinal } from "@/lib/utils";

/** Compact link to a practice page: number, name, promise, arrow. */
export function PoleCompactCard({
  pole,
  number,
  name,
  description,
}: {
  pole: Pole;
  number: number;
  name: string;
  description: string;
}) {
  return (
    <div
      className={cn(cardFrame, "flex h-full items-start gap-4 p-4.5 md:p-5")}
    >
      <span className="font-heading text-sm font-bold text-accent-text tabular-nums">
        {ordinal(number)}
      </span>
      <div className="min-w-0 flex-1">
        <h3 className="type-h3 text-ink">
          <TransitionLink href={pole.href} className={stretchedLink}>
            {name}
          </TransitionLink>
        </h3>
        <p className="mt-2 text-ink-2">{description}</p>
      </div>
      <ArrowRight
        aria-hidden="true"
        className={cn(cardArrow, "mt-1.5 shrink-0 text-accent-text")}
      />
    </div>
  );
}
