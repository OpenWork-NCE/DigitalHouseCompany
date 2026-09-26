"use client";

/*
 * Counts up once when it enters the viewport. The final value is server
 * rendered and exposed to assistive tech; the counting digits are not.
 *
 *   <Counter value={120} prefix="+" />   <Counter value={98} suffix="%" />
 */
import { useLocale } from "next-intl";
import { useMemo, useRef } from "react";
import { gsap, useGSAP } from "@/lib/motion/gsap";
import {
  afterCurtain,
  motionConditions,
  readConditions,
} from "@/lib/motion/media";

type CounterProps = {
  value: number;
  prefix?: string;
  /** "+", "%", "×", "h"… */
  suffix?: string;
  className?: string;
};

export function Counter({
  value,
  prefix = "",
  suffix = "",
  className,
}: CounterProps) {
  const locale = useLocale();
  const ref = useRef<HTMLSpanElement>(null);
  const format = useMemo(
    () => new Intl.NumberFormat(locale, { maximumFractionDigits: 0 }),
    [locale],
  );
  const label = `${prefix}${format.format(value)}${suffix}`;

  useGSAP(
    () => {
      const element = ref.current;
      if (!element) return;
      const mm = gsap.matchMedia();
      mm.add(motionConditions, (context) => {
        if (readConditions(context).reduced) return;
        const state = { current: 0 };
        const render = () => {
          element.textContent = `${prefix}${format.format(state.current)}${suffix}`;
        };
        const cancel = afterCurtain(context, () => {
          render();
          gsap.to(state, {
            current: value,
            duration: 1.4,
            ease: "power1.out",
            snap: { current: 1 },
            onUpdate: render,
            scrollTrigger: { trigger: element, start: "top 90%", once: true },
          });
        });
        return () => {
          cancel();
          element.textContent = label;
        };
      });
    },
    { scope: ref, dependencies: [value, prefix, suffix, format, label] },
  );

  return (
    <span className={className}>
      <span ref={ref} aria-hidden="true" className="tabular-nums">
        {label}
      </span>
      <span className="sr-only">{label}</span>
    </span>
  );
}
