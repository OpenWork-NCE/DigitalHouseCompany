"use client";

import { useRef } from "react";
import { cn } from "@/lib/utils";
import { gsap, useGSAP } from "@/lib/motion/gsap";
import "@/lib/motion/scramble";
import {
  afterCurtain,
  motionConditions,
  readConditions,
} from "@/lib/motion/media";

const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

/**
 * Eyebrow decoded once in 0.4s from uppercase letters to its exact text
 * (one kicker per page, played once). The accessible name is the final text.
 */
export function ScrambleEyebrow({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const element = ref.current;
      if (!element) return;
      const mm = gsap.matchMedia();
      mm.add(motionConditions, (context) => {
        if (readConditions(context).reduced) return;
        return afterCurtain(context, () => {
          gsap.to(element, {
            duration: 0.4,
            ease: "none",
            scrambleText: { text, chars: LETTERS, speed: 1 },
          });
        });
      });
    },
    { scope: ref, dependencies: [text] },
  );

  return (
    <p className={cn("type-eyebrow text-ink-2", className)}>
      <span className="sr-only">{text}</span>
      <span ref={ref} aria-hidden="true" className="tabular-nums">
        {text}
      </span>
    </p>
  );
}
