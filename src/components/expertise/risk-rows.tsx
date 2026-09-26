"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/motion/gsap";
import {
  afterCurtain,
  motionConditions,
  readConditions,
} from "@/lib/motion/media";
import { cardStatic } from "@/components/page/shared";
import { cn, ordinal } from "@/lib/utils";

type Risk = {
  title: string;
  text: string;
  lever: { title: string; text: string };
};

/**
 * Each risk faces the lever that answers it. When a row enters, the
 * connector is drawn, then the lever appears; scrolling back rewinds it.
 * Under 768px the lever sits below its risk and the connector turns vertical.
 */
export function RiskRows({ items }: { items: Risk[] }) {
  const root = useRef<HTMLOListElement>(null);

  useGSAP(
    () => {
      const list = root.current;
      if (!list) return;
      const mm = gsap.matchMedia();
      mm.add(motionConditions, (context) => {
        const { reduced, desktop } = readConditions(context);
        if (reduced) return;
        return afterCurtain(context, () => {
          list.querySelectorAll("[data-risk-row]").forEach((row) => {
            const connector = row.querySelector(
              desktop
                ? "[data-connector='h'] path"
                : "[data-connector='v'] path",
            );
            const lever = row.querySelector("[data-lever]");
            gsap
              .timeline({
                defaults: { ease: "enter" },
                scrollTrigger: { trigger: row, start: "top 78%" },
              })
              .fromTo(
                row.querySelector("[data-risk]"),
                { opacity: 0, y: 20 },
                { opacity: 1, y: 0, duration: 0.6 },
              )
              .fromTo(
                connector,
                { drawSVG: "0%" },
                { drawSVG: "100%", duration: 0.5, ease: "power2.inOut" },
                0.3,
              )
              .fromTo(
                lever,
                desktop ? { opacity: 0, x: -16 } : { opacity: 0, y: -12 },
                { opacity: 1, x: 0, y: 0, duration: 0.6 },
                0.7,
              );
          });
        });
      });
    },
    { scope: root },
  );

  return (
    <ol ref={root} className="mt-6 space-y-4 md:space-y-3">
      {items.map((item, index) => (
        <li
          key={item.title}
          data-risk-row=""
          className="grid items-stretch md:grid-cols-[minmax(0,1fr)_4rem_minmax(0,1fr)]"
        >
          <div data-risk="" className={cn(cardStatic, "p-4.5 md:p-6")}>
            <p className="font-heading text-sm font-bold text-ink-muted tabular-nums">
              {ordinal(index + 1)}
            </p>
            <h3 className="mt-3 type-h3 text-ink">{item.title}</h3>
            <p className="mt-2 text-ink-2">{item.text}</p>
          </div>

          <div aria-hidden="true" className="flex items-center justify-center">
            <svg
              data-connector="h"
              viewBox="0 0 64 2"
              preserveAspectRatio="none"
              className="hidden h-0.5 w-full overflow-visible md:block"
            >
              <path d="M0 1 H64" stroke="var(--accent)" strokeWidth="2" />
            </svg>
            <svg
              data-connector="v"
              viewBox="0 0 2 32"
              className="h-8 w-0.5 overflow-visible md:hidden"
            >
              <path d="M1 0 V32" stroke="var(--accent)" strokeWidth="2" />
            </svg>
          </div>

          <div
            data-lever=""
            className="rounded-lg bg-accent-soft p-4.5 elev-1 elev-accent md:p-6"
          >
            <h4 className="type-h3 text-ink">{item.lever.title}</h4>
            <p className="mt-2 text-ink-2">{item.lever.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
