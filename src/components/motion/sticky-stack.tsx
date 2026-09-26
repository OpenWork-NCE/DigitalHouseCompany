"use client";

/*
 * Sticky stack. Each card sticks a little lower than the previous one
 * (top: header + 4vh + index x 14px, 7px under 768px). While the next card
 * slides over it, the covered card goes to scale 0.94 and brightness 0.85
 * in scrub: never to opacity 0. Reduced motion: a plain list, no sticky,
 * no scrub.
 *
 *   <StickyStack label="Six domains">{cards}</StickyStack>
 */
import { Children, useRef, type CSSProperties, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/motion/gsap";
import { motionConditions, readConditions } from "@/lib/motion/media";

export function StickyStack({
  children,
  label,
}: {
  children: ReactNode;
  label?: string;
}) {
  const root = useRef<HTMLOListElement>(null);
  const cards = Children.toArray(children);

  useGSAP(
    () => {
      const list = root.current;
      if (!list) return;
      const items = Array.from(
        list.querySelectorAll<HTMLElement>("[data-stack-card]"),
      );
      const mm = gsap.matchMedia();
      mm.add(motionConditions, (context) => {
        if (readConditions(context).reduced) return;
        items.slice(0, -1).forEach((card, index) => {
          const next = items[index + 1];
          gsap.fromTo(
            card,
            { scale: 1, filter: "brightness(1)" },
            {
              scale: 0.94,
              filter: "brightness(0.85)",
              ease: "none",
              scrollTrigger: {
                trigger: next,
                start: "top bottom",
                // The next card reaches its own sticky line.
                end: () =>
                  `top ${parseFloat(getComputedStyle(next).top) || 0}px`,
                scrub: true,
              },
            },
          );
        });
      });
    },
    { scope: root },
  );

  return (
    <ol
      ref={root}
      aria-label={label}
      className="relative space-y-4 [--stack-step:7px] md:[--stack-step:14px]"
    >
      {cards.map((card, index) => (
        <li
          key={index}
          data-stack-card=""
          style={{ "--i": index } as CSSProperties}
          className="origin-top motion-safe:sticky motion-safe:top-[calc(var(--header-h)+4vh+var(--i)*var(--stack-step))]"
        >
          {card}
        </li>
      ))}
    </ol>
  );
}
