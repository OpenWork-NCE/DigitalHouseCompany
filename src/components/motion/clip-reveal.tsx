"use client";

/*
 * Curtain reveal through clip-path.
 *
 *   <ClipReveal direction="up" className="aspect-video overflow-hidden rounded-lg">
 *     <ThemedImage … />
 *   </ClipReveal>
 */
import { useRef, type CSSProperties, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/motion/gsap";
import {
  afterCurtain,
  motionConditions,
  readConditions,
} from "@/lib/motion/media";

const hiddenInsets = {
  up: "inset(100% 0% 0% 0%)",
  down: "inset(0% 0% 100% 0%)",
  left: "inset(0% 0% 0% 100%)",
  right: "inset(0% 100% 0% 0%)",
} as const;

type ClipRevealProps = {
  children: ReactNode;
  className?: string;
  /** Direction the content is uncovered towards. */
  direction?: keyof typeof hiddenInsets;
  delay?: number;
  /**
   * "load" (hero visuals): uncovered as the page transition's curtain lifts;
   * a direct load shows the visual at once, as it may be the LCP.
   */
  trigger?: "scroll" | "load";
};

export function ClipReveal({
  children,
  className,
  direction = "up",
  delay = 0,
  trigger = "scroll",
}: ClipRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const element = ref.current;
      if (!element) return;

      const mm = gsap.matchMedia();
      mm.add(motionConditions, (context) => {
        const direct =
          trigger === "load" &&
          !document.documentElement.hasAttribute("data-curtain");
        if (readConditions(context).reduced || direct) {
          gsap.set(element, { clipPath: "inset(0% 0% 0% 0%)" });
          return;
        }
        return afterCurtain(context, () => {
          // Default toggleActions: closes again when scrolled back above.
          gsap.fromTo(
            element,
            { clipPath: hiddenInsets[direction] },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 1.1,
              ease: "curtain",
              delay,
              scrollTrigger:
                trigger === "load"
                  ? undefined
                  : { trigger: element, start: "top 85%" },
            },
          );
        });
      });
    },
    { scope: ref, dependencies: [direction, delay, trigger] },
  );

  return (
    <div
      ref={ref}
      className={className}
      data-animate="clip"
      data-trigger={trigger}
      style={{ "--clip-from": hiddenInsets[direction] } as CSSProperties}
    >
      {children}
    </div>
  );
}
