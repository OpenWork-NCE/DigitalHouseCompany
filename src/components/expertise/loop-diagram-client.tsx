"use client";

import { useRef } from "react";
import { useSectionNav } from "@/components/chrome/page-sections";
import { Eyebrow } from "@/components/layout/primitives";
import { SplitReveal } from "@/components/motion/split-reveal";
import { gsap, useGSAP } from "@/lib/motion/gsap";
import { motionConditions, readConditions } from "@/lib/motion/media";
import { cn, ordinal } from "@/lib/utils";

// Node rectangles of brand/diagrams/learning-loop-*.svg, on its 1400 x 900 grid.
const GRID = { width: 1400, height: 900 };
const NODES = [
  { x: 546, y: 110 },
  { x: 926, y: 327 },
  { x: 776, y: 670 },
  { x: 316, y: 670 },
  { x: 166, y: 327 },
] as const;
const NODE = { width: 308, height: 130 };
const PIN_VH = 250;

type LoopDiagramClientProps = {
  eyebrow: string;
  title: string;
  steps: { label: string; legend: string }[];
  trace: string;
};

function NodeFace({
  index,
  label,
  lit,
}: {
  index: number;
  label: string;
  lit?: boolean;
}) {
  return (
    <span
      className={cn(
        "absolute inset-0 flex items-center gap-[1.4cqi] rounded-[1.7cqi] px-[2cqi] elev-1",
        lit ? "bg-accent-soft elev-accent" : "bg-surface",
      )}
    >
      <span
        className={cn(
          "grid size-[max(24px,3.2cqi)] shrink-0 place-items-center rounded-full font-heading text-[max(11px,1.3cqi)] font-bold",
          lit
            ? "bg-accent text-accent-fg"
            : "border border-line-strong text-ink-muted",
        )}
      >
        {ordinal(index + 1)}
      </span>
      <span
        className={cn(
          "font-heading text-[max(13px,1.9cqi)] leading-tight font-bold",
          lit ? "text-accent-text" : "text-ink-2",
        )}
      >
        {label}
      </span>
    </span>
  );
}

/**
 * Pinned on desktop (the page's only pin, 250vh): five equal windows, each
 * lighting its node, cross-fading its legend and drawing its link. Rewinds
 * with the scroll. Phones: a vertical list joined by a line drawn in scrub.
 * Reduced motion: the whole loop, lit and linked, legends as a list.
 */
export function LoopDiagramClient({
  eyebrow,
  title,
  steps,
  trace,
}: LoopDiagramClientProps) {
  const root = useRef<HTMLElement>(null);
  useSectionNav("learning-loop", eyebrow, root);

  useGSAP(
    () => {
      const section = root.current;
      if (!section) return;
      const q = gsap.utils.selector(section);
      const mm = gsap.matchMedia();

      mm.add(motionConditions, (context) => {
        const { reduced, desktop } = readConditions(context);
        if (reduced) return;

        if (!desktop) {
          // Phones: the line joining the steps follows the scroll.
          gsap.fromTo(
            q("[data-loop-line]"),
            { drawSVG: "0%" },
            {
              drawSVG: "100%",
              ease: "none",
              scrollTrigger: {
                trigger: q("[data-loop-list]")[0],
                start: "top 70%",
                end: "bottom 60%",
                scrub: true,
              },
            },
          );
          return;
        }

        const lit = q("[data-node-lit]");
        const legends = q("[data-legend]");
        const links = q("[data-loop-map] [data-draw='true']");
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${(PIN_VH / 100) * window.innerHeight}`,
            pin: true,
            // <main> is a flex column, where ScrollTrigger turns spacing off by default.
            pinSpacing: true,
            scrub: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });
        tl.set(lit, { opacity: 0 }, 0)
          .set(legends, { opacity: 0 }, 0)
          .set(links, { drawSVG: "0%" }, 0);
        steps.forEach((_, k) => {
          tl.to(lit[k], { opacity: 1, duration: 0.15 }, k).fromTo(
            legends[k],
            { opacity: 0, y: 12 },
            { opacity: 1, y: 0, duration: 0.15, immediateRender: false },
            k + 0.05,
          );
          if (k > 0)
            tl.to(legends[k - 1], { opacity: 0, y: -12, duration: 0.12 }, k);
          tl.fromTo(
            links[k],
            { drawSVG: "0%" },
            { drawSVG: "100%", duration: 0.65, immediateRender: false },
            k + 0.3,
          );
        });
        tl.set({}, {}, steps.length);
      });
    },
    { scope: root, dependencies: [steps.length] },
  );

  return (
    <section
      ref={root}
      id="learning-loop"
      aria-labelledby="loop-title"
      className="relative py-(--section-y) md:cine:flex md:cine:min-h-screen md:cine:items-center md:cine:py-[calc(var(--header-h)+2rem)]"
    >
      <div className="container-site w-full">
        <div className="grid-site items-center gap-y-6">
          <div className="col-span-12 md:col-span-5">
            <Eyebrow>{eyebrow}</Eyebrow>
            <SplitReveal
              as="h2"
              id="loop-title"
              className="mt-4 type-h1 text-ink"
            >
              {title}
            </SplitReveal>

            {/* Desktop legends: stacked and cross-faded in the pinned chapter, listed otherwise. */}
            <ol className="mt-5 hidden gap-4 md:grid">
              {steps.map((step, index) => (
                <li
                  key={step.label}
                  data-legend=""
                  className="flex gap-4 md:cine:col-start-1 md:cine:row-start-1"
                >
                  <span className="font-heading text-sm font-bold text-accent-text tabular-nums">
                    {ordinal(index + 1)}
                  </span>
                  <p className="type-lead text-ink">{step.legend}</p>
                </li>
              ))}
            </ol>
          </div>

          {/* The loop, on the file's own grid. */}
          <div
            aria-hidden="true"
            data-loop-map=""
            className="@container relative col-span-12 hidden md:col-span-7 md:block"
            style={{ aspectRatio: `${GRID.width} / ${GRID.height}` }}
          >
            <div
              className="absolute inset-0 [&_path]:[stroke-width:4] [&>svg]:size-full"
              dangerouslySetInnerHTML={{ __html: trace }}
            />
            {steps.map((step, index) => {
              const node = NODES[index];
              return (
                <span
                  key={step.label}
                  className="absolute"
                  style={{
                    left: `${(node.x / GRID.width) * 100}%`,
                    top: `${(node.y / GRID.height) * 100}%`,
                    width: `${(NODE.width / GRID.width) * 100}%`,
                    height: `${(NODE.height / GRID.height) * 100}%`,
                  }}
                >
                  <NodeFace index={index} label={step.label} />
                  <span data-node-lit="" className="absolute inset-0">
                    <NodeFace index={index} label={step.label} lit />
                  </span>
                </span>
              );
            })}
          </div>

          {/* Phones: a vertical list joined by a line. */}
          <ol
            data-loop-list=""
            className="relative col-span-12 space-y-6 md:hidden"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 2 100"
              preserveAspectRatio="none"
              className="absolute top-5 bottom-5 left-[19px] h-[calc(100%-2.5rem)] w-0.5 overflow-visible"
            >
              <path d="M1 0 V100" stroke="var(--line-strong)" strokeWidth="2" />
              <path
                data-loop-line=""
                d="M1 0 V100"
                stroke="var(--accent)"
                strokeWidth="2"
              />
            </svg>
            {steps.map((step, index) => (
              <li key={step.label} className="relative flex gap-5">
                <span className="grid size-10 shrink-0 place-items-center rounded-full border border-accent bg-bg font-heading text-sm font-bold text-accent-text">
                  {ordinal(index + 1)}
                </span>
                <div className="pt-1.5">
                  <p className="font-heading text-lg font-bold text-ink">
                    {step.label}
                  </p>
                  <p className="mt-1 text-ink-2">{step.legend}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
