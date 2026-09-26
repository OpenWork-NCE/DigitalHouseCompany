"use client";

/*
 * Fade and rise, batched so siblings entering together stagger.
 *
 *   <Reveal>…single block…</Reveal>
 *   <Reveal group as="ul" className="grid-site">{cards}</Reveal>  // each child staggers
 */
import { useRef, type ElementType, type ReactNode } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/motion/gsap";
import {
  afterCurtain,
  motionConditions,
  readConditions,
} from "@/lib/motion/media";

type RevealProps = {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  /** Animate each direct child instead of the wrapper. */
  group?: boolean;
  /** 0.08 to 0.12 for cards and rows, down to 0.03 for tags and badges. */
  stagger?: number;
};

export function Reveal({
  as: Tag = "div",
  children,
  className,
  group = false,
  stagger = 0.1,
}: RevealProps) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const element = ref.current;
      if (!element) return;
      const targets = group
        ? (Array.from(element.children) as HTMLElement[])
        : [element];
      if (targets.length === 0) return;

      const mm = gsap.matchMedia();
      mm.add(motionConditions, (context) => {
        if (readConditions(context).reduced) {
          gsap.set(targets, { opacity: 1, y: 0 });
          return;
        }

        const step = Math.min(Math.max(stagger, 0.03), 0.12);
        return afterCurtain(context, () => {
          gsap.set(targets, { opacity: 0, y: 24 });
          const show = (batch: Element[]) =>
            gsap.to(batch, {
              opacity: 1,
              y: 0,
              duration: 0.7,
              ease: "enter",
              stagger: step,
              overwrite: true,
            });
          // Rewinds below the start line, so scrolling back replays it (1.1).
          const hide = (batch: Element[]) =>
            gsap.to(batch, {
              opacity: 0,
              y: 24,
              duration: 0.5,
              ease: "ui",
              overwrite: true,
            });

          ScrollTrigger.batch(targets, {
            start: "top 88%",
            onEnter: show,
            onEnterBack: show,
            onLeaveBack: hide,
          });
        });
      });
    },
    { scope: ref, dependencies: [group, stagger] },
  );

  return (
    <Tag
      ref={ref}
      className={className}
      {...(group ? { "data-reveal-group": "" } : { "data-animate": "fade" })}
    >
      {children}
    </Tag>
  );
}
