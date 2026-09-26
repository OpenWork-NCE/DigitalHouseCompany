"use client";

/*
 * A short accent rule that draws itself from the left when it enters.
 *
 *   <DrawRule className="w-8" />
 */
import { useRef } from "react";
import { cn } from "@/lib/utils";
import { gsap, useGSAP } from "@/lib/motion/gsap";
import {
  afterCurtain,
  motionConditions,
  readConditions,
} from "@/lib/motion/media";

export function DrawRule({ className }: { className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const element = ref.current;
      if (!element) return;
      const mm = gsap.matchMedia();
      mm.add(motionConditions, (context) => {
        if (readConditions(context).reduced) {
          gsap.set(element, { scaleX: 1 });
          return;
        }
        return afterCurtain(context, () => {
          gsap.fromTo(
            element,
            { scaleX: 0 },
            {
              scaleX: 1,
              duration: 0.8,
              ease: "enter",
              scrollTrigger: { trigger: element, start: "top 88%" },
            },
          );
        });
      });
    },
    { scope: ref },
  );

  return (
    <span
      ref={ref}
      aria-hidden="true"
      data-animate="rule"
      className={cn("block h-0.5 w-8 origin-left bg-accent", className)}
    />
  );
}
