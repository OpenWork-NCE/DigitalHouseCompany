"use client";

/*
 * Gentle vertical drift for visuals, never for text.
 *
 *   <Parallax amount={8}><ThemedImage … /></Parallax>
 */
import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/motion/gsap";
import { motionConditions, readConditions } from "@/lib/motion/media";

type ParallaxProps = {
  children: ReactNode;
  className?: string;
  /** Total travel as a percentage of the element height, capped at 10. */
  amount?: number;
};

export function Parallax({ children, className, amount = 10 }: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const element = ref.current;
      if (!element) return;
      const travel = Math.min(Math.abs(amount), 10) / 2;

      const mm = gsap.matchMedia();
      mm.add(motionConditions, (context) => {
        if (readConditions(context).reduced) return;
        gsap.fromTo(
          element,
          { yPercent: -travel },
          {
            yPercent: travel,
            ease: "none",
            scrollTrigger: {
              trigger: element,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );
      });
    },
    { scope: ref, dependencies: [amount] },
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
