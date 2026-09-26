"use client";

import { useRef } from "react";
import { cn } from "@/lib/utils";
import { gsap, useGSAP } from "@/lib/motion/gsap";
import {
  afterCurtain,
  motionConditions,
  readConditions,
} from "@/lib/motion/media";

export type DrawPathMode = "play" | "scrub";

type DrawPathClientProps = {
  /** Sanitized markup of a file from public/brand/traces. */
  svg: string;
  mode: DrawPathMode;
  className?: string;
};

export function DrawPathClient({ svg, mode, className }: DrawPathClientProps) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const element = ref.current;
      if (!element) return;
      const paths =
        element.querySelectorAll<SVGGeometryElement>('[data-draw="true"]');
      if (paths.length === 0) return;

      const mm = gsap.matchMedia();
      mm.add(motionConditions, (context) => {
        if (readConditions(context).reduced) {
          gsap.set(paths, { drawSVG: "100%", visibility: "visible" });
          return;
        }
        return afterCurtain(context, () => {
          gsap.set(paths, { drawSVG: "0%", visibility: "visible" });
          gsap.to(paths, {
            drawSVG: "100%",
            ease: mode === "scrub" ? "none" : "enter",
            duration: mode === "scrub" ? 1 : 1.4,
            stagger: 0.12,
            scrollTrigger:
              mode === "scrub"
                ? {
                    trigger: element,
                    start: "top 80%",
                    end: "bottom 40%",
                    scrub: true,
                  }
                : { trigger: element, start: "top 80%" },
          });
        });
      });
    },
    { scope: ref, dependencies: [svg, mode] },
  );

  return (
    <div
      ref={ref}
      data-draw-root=""
      aria-hidden="true"
      className={cn("[&>svg]:block [&>svg]:h-auto [&>svg]:w-full", className)}
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}
