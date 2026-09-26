import type { ReactNode } from "react";
import { Eyebrow } from "@/components/layout/primitives";
import { Counter } from "@/components/motion/counter";
import { Reveal } from "@/components/motion/reveal";
import { SplitReveal } from "@/components/motion/split-reveal";
import type { Figure } from "@/content/types";
import { cn } from "@/lib/utils";

/** Eyebrow, h2 in masked lines, lead in words: the opening of a content section. */
export function SectionIntro({
  id,
  eyebrow,
  title,
  lead,
  className,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  lead?: string;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <div className={cn("max-w-3xl", className)}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <SplitReveal as="h2" id={id} className="mt-4 type-h1 text-ink">
        {title}
      </SplitReveal>
      {lead ? (
        <SplitReveal as="p" variant="words" className="mt-4.5 type-lead">
          {lead}
        </SplitReveal>
      ) : null}
      {children}
    </div>
  );
}

/** A figure: numbers count up (Counter), ranges and ratios stay as written. */
export function FigureBlock({
  figure,
  size = "md",
  className,
}: {
  figure: Figure;
  size?: "md" | "lg";
  className?: string;
}) {
  const valueClass = cn(
    "block font-heading font-extrabold tracking-tight text-ink tabular-nums",
    size === "lg"
      ? "text-[clamp(2.5rem,1.8rem+2.5vw,4rem)] leading-none"
      : "text-[clamp(1.75rem,1.4rem+1.2vw,2.5rem)] leading-none",
  );
  return (
    <div className={className}>
      {figure.before ? (
        <span className="mb-1 block type-small text-ink-muted">
          {figure.before}
        </span>
      ) : null}
      {typeof figure.value === "number" ? (
        <Counter
          value={figure.value}
          suffix={figure.suffix}
          className={valueClass}
        />
      ) : (
        <Reveal as="span" className={valueClass}>
          {figure.value}
        </Reveal>
      )}
      {figure.label ? (
        <span className="mt-2 block type-small text-ink-2">{figure.label}</span>
      ) : null}
    </div>
  );
}

/** Figures in a bordered grid of two, or four on desktop (`wide`). */
export function FigureGrid({
  figures,
  wide = false,
  className,
}: {
  figures: Figure[];
  wide?: boolean;
  className?: string;
}) {
  return (
    <dl
      className={cn(
        "grid grid-cols-2 gap-x-(--grid-gap) gap-y-6 border-t border-line pt-6",
        wide && "lg:grid-cols-4",
        className,
      )}
    >
      {figures.map((figure) => (
        <div key={figure.label ?? String(figure.value)}>
          <dt className="sr-only">{figure.label}</dt>
          <dd>
            <FigureBlock figure={figure} size="lg" />
          </dd>
        </div>
      ))}
    </dl>
  );
}

/**
 * Interactive card chrome: level 1 at rest, level 2 and a 2px rise on hover
 * or focus (elev-hover). It does not clip its overflow, so the shadow layer
 * stays whole: media inside round their own corners with cardMediaCorners.
 */
export const cardFrame =
  "group relative isolate rounded-lg bg-surface elev-1 elev-hover";

/** Static card on level 1: team, facts, figures. */
export const cardStatic = "rounded-lg bg-surface elev-1";

/** Corners of a media flush with a cardFrame edge (1px inside its border). */
export const cardMediaCorners = {
  top: "overflow-hidden rounded-t-[calc(var(--radius-lg)-1px)]",
  bottom: "overflow-hidden rounded-b-[calc(var(--radius-lg)-1px)]",
  left: "overflow-hidden rounded-l-[calc(var(--radius-lg)-1px)]",
  right: "overflow-hidden rounded-r-[calc(var(--radius-lg)-1px)]",
} as const;

/** Image inside an overflow-hidden frame: 1.04 on card hover, 700ms. */
export const cardImage =
  "transition-[scale] duration-700 ease-out group-hover:scale-[1.04]";

/** Arrow that slides 4px on card hover. */
export const cardArrow =
  "size-4 transition-transform duration-(--dur-2) ease-ui group-hover:translate-x-1";

/** Makes a link cover its whole card; the card must be positioned. */
export const stretchedLink =
  "before:absolute before:inset-0 before:z-1 before:content-[''] focus-visible:outline-none focus-visible:before:rounded-[inherit] focus-visible:before:outline-2 focus-visible:before:-outline-offset-2 focus-visible:before:outline-focus";
