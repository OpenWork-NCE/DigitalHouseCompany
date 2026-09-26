"use client";

/*
 * Masked line or word reveal for headings and leads.
 *
 *   <SplitReveal as="h1" className="type-display">Where strategy becomes system.</SplitReveal>
 *   <SplitReveal as="p" variant="words" className="type-lead">{lead}</SplitReveal>
 *
 * Never split a paragraph into characters. SplitText keeps an aria-label on
 * the parent so assistive tech reads the sentence, not the fragments.
 */
import { useRef, type ElementType, type ReactNode } from "react";
import { gsap, SplitText, useGSAP } from "@/lib/motion/gsap";
import {
  afterCurtain,
  motionConditions,
  readConditions,
} from "@/lib/motion/media";

type SplitRevealProps = {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  id?: string;
  /** "lines" for headings, "words" for leads. */
  variant?: "lines" | "words";
  /**
   * "scroll" plays at 85% and rewinds. "load" (hero titles and leads) plays
   * once the page transition's curtain lifts; on a direct load the text is
   * painted at once, static, since it is the LCP.
   */
  trigger?: "scroll" | "load";
  delay?: number;
};

export function SplitReveal({
  as: Tag = "h2",
  children,
  className,
  id,
  variant = "lines",
  trigger = "scroll",
  delay = 0,
}: SplitRevealProps) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const element = ref.current;
      if (!element) return;
      const markReady = () => element.setAttribute("data-split-ready", "");

      const mm = gsap.matchMedia();
      mm.add(motionConditions, (context) => {
        if (readConditions(context).reduced) {
          markReady();
          return;
        }

        if (
          trigger === "load" &&
          !document.documentElement.hasAttribute("data-curtain")
        ) {
          markReady();
          return;
        }

        return afterCurtain(context, () => {
          SplitText.create(element, {
            type: "lines,words",
            mask: "lines",
            autoSplit: true,
            // An aria-label is allowed on headings, not on paragraphs.
            aria: /^H[1-6]$/.test(element.tagName) ? "auto" : "none",
            onSplit(self) {
              markReady();
              // fromTo, so a refresh never replays from the start (7.2).
              return gsap.fromTo(
                variant === "lines" ? self.lines : self.words,
                { yPercent: 110 },
                {
                  yPercent: 0,
                  duration: 1.1,
                  ease: "enter",
                  stagger: variant === "lines" ? 0.06 : 0.04,
                  delay,
                  // Default toggleActions: rewinds when scrolled back above.
                  scrollTrigger:
                    trigger === "scroll"
                      ? { trigger: element, start: "top 85%" }
                      : undefined,
                },
              );
            },
          });
        });
      });
    },
    { scope: ref, dependencies: [variant, trigger, delay] },
  );

  return (
    <Tag
      ref={ref}
      id={id}
      className={className}
      data-split=""
      data-trigger={trigger}
    >
      {children}
    </Tag>
  );
}
