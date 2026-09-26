"use client";

import { useRef } from "react";
import { useSectionNav } from "@/components/chrome/page-sections";
import { Eyebrow } from "@/components/layout/primitives";
import { SplitReveal } from "@/components/motion/split-reveal";
import { gsap, useGSAP } from "@/lib/motion/gsap";
import { motionConditions, readConditions } from "@/lib/motion/media";
import { cn, ordinal } from "@/lib/utils";

// Card rectangles of brand/diagrams/sovereignty-process-*.svg, on its 1800 x 600 grid.
const GRID = { width: 1800, height: 600 };
const CARD = { y: 176, width: 295, height: 252 };
const CARD_X = [50, 400, 750, 1100, 1450] as const;
const PIN_VH = 200;

type ProcessDiagramClientProps = {
  eyebrow: string;
  title: string;
  steps: { title: string; text: string }[];
  trace: string;
};

function CardFace({ index, lit }: { index: number; lit?: boolean }) {
  return (
    <span
      className={cn(
        "absolute inset-0 flex items-start rounded-[1.6cqi] p-[1.6cqi] elev-1",
        lit ? "bg-accent-soft elev-accent" : "bg-surface",
      )}
    >
      <span
        className={cn(
          "font-heading text-[max(20px,3.4cqi)] leading-none font-extrabold tabular-nums",
          lit ? "text-accent-text" : "text-ink-muted",
        )}
      >
        {ordinal(index + 1)}
      </span>
    </span>
  );
}

/**
 * Pinned on desktop (the page's only pin, 200vh): five equal windows, each
 * lighting its card, then drawing the link to the next. Rewinds with the
 * scroll. Phones: stacked cards joined by a line drawn in scrub. Reduced
 * motion: everything lit and linked.
 */
export function ProcessDiagramClient({
  eyebrow,
  title,
  steps,
  trace,
}: ProcessDiagramClientProps) {
  const root = useRef<HTMLElement>(null);
  useSectionNav("sovereignty-process", eyebrow, root);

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
          gsap.fromTo(
            q("[data-process-line]"),
            { drawSVG: "0%" },
            {
              drawSVG: "100%",
              ease: "none",
              scrollTrigger: {
                trigger: q("[data-process-list]")[0],
                start: "top 70%",
                end: "bottom 60%",
                scrub: true,
              },
            },
          );
          return;
        }

        const lit = q("[data-card-lit]");
        const links = q("[data-process-map] [data-draw='true']");
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${(PIN_VH / 100) * window.innerHeight}`,
            pin: true,
            pinSpacing: true,
            scrub: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });
        tl.set(lit, { opacity: 0 }, 0).set(links, { drawSVG: "0%" }, 0);
        steps.forEach((_, k) => {
          tl.to(lit[k], { opacity: 1, duration: 0.3 }, k);
          if (links[k]) {
            tl.fromTo(
              links[k],
              { drawSVG: "0%" },
              { drawSVG: "100%", duration: 0.5, immediateRender: false },
              k + 0.4,
            );
          }
        });
        tl.set({}, {}, steps.length);
      });
    },
    { scope: root, dependencies: [steps.length] },
  );

  return (
    <section
      ref={root}
      id="sovereignty-process"
      aria-labelledby="process-title"
      className="relative py-(--section-y) md:cine:flex md:cine:min-h-screen md:cine:flex-col md:cine:justify-center md:cine:py-[calc(var(--header-h)+2rem)]"
    >
      <div className="container-site w-full">
        <Eyebrow>{eyebrow}</Eyebrow>
        <SplitReveal
          as="h2"
          id="process-title"
          className="mt-4 max-w-3xl type-h1 text-ink"
        >
          {title}
        </SplitReveal>

        {/* The process, on the file's own grid; titles and lines sit under the cards. */}
        <ol
          data-process-map=""
          className="@container relative mt-6 hidden md:block"
          style={{ aspectRatio: `${GRID.width} / ${GRID.height}` }}
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 [&_path]:[stroke-width:5] [&>svg]:size-full"
            dangerouslySetInnerHTML={{ __html: trace }}
          />
          {steps.map((step, index) => (
            <li
              key={step.title}
              className="absolute"
              style={{
                left: `${(CARD_X[index] / GRID.width) * 100}%`,
                top: `${(CARD.y / GRID.height) * 100}%`,
                width: `${(CARD.width / GRID.width) * 100}%`,
                height: `${(CARD.height / GRID.height) * 100}%`,
              }}
            >
              <span aria-hidden="true">
                <CardFace index={index} />
                <span data-card-lit="" className="absolute inset-0">
                  <CardFace index={index} lit />
                </span>
              </span>
              <span className="sr-only">{ordinal(index + 1)}</span>
              <span
                data-card-caption=""
                className="absolute inset-x-0 top-[calc(100%+1.4cqi)] block"
              >
                <h3 className="font-heading text-[max(14px,1.6cqi)] leading-tight font-bold text-ink">
                  {step.title}
                </h3>
                <p className="mt-[0.6cqi] text-[max(12px,1.1cqi)] leading-snug text-ink-2">
                  {step.text}
                </p>
              </span>
            </li>
          ))}
        </ol>

        {/* Phones: stacked cards joined by a line. */}
        <ol data-process-list="" className="relative mt-5 space-y-4 md:hidden">
          <svg
            aria-hidden="true"
            viewBox="0 0 2 100"
            preserveAspectRatio="none"
            className="absolute top-6 bottom-6 left-7 h-[calc(100%-3rem)] w-0.5 overflow-visible"
          >
            <path d="M1 0 V100" stroke="var(--line-strong)" strokeWidth="2" />
            <path
              data-process-line=""
              d="M1 0 V100"
              stroke="var(--accent)"
              strokeWidth="2"
            />
          </svg>
          {steps.map((step, index) => (
            <li
              key={step.title}
              className="relative flex gap-5 rounded-lg bg-surface p-4 elev-1"
            >
              <span className="font-heading text-2xl leading-none font-extrabold text-accent-text tabular-nums">
                {ordinal(index + 1)}
              </span>
              <div>
                <h3 className="font-heading text-lg font-bold text-ink">
                  {step.title}
                </h3>
                <p className="mt-1 text-ink-2">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
