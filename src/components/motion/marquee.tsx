/*
 * Endless horizontal track in pure CSS: pauses on hover, frozen under
 * reduced motion (see .marquee in globals.css).
 *
 *   <Marquee duration={50} className="gap-12">
 *     {logos.map((logo) => <ThemedImage key={logo.key} … />)}
 *   </Marquee>
 */
import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

type MarqueeProps = {
  children: ReactNode;
  /** Seconds per loop. */
  duration?: number;
  reverse?: boolean;
  /** Applied to each copy of the content; use it for the gap. */
  className?: string;
  label?: string;
};

export function Marquee({
  children,
  duration = 40,
  reverse = false,
  className,
  label,
}: MarqueeProps) {
  const copy = cn("flex shrink-0 items-center", className);

  return (
    <div
      className="marquee"
      data-direction={reverse ? "reverse" : "normal"}
      style={{ "--marquee-duration": `${duration}s` } as CSSProperties}
      role={label ? "region" : undefined}
      aria-label={label}
    >
      <div className="marquee-track">
        {/* Each copy carries the same trailing gap so -50% loops seamlessly. */}
        <div
          className={copy}
          style={{ paddingInlineEnd: "var(--marquee-gap, 3rem)" }}
        >
          {children}
        </div>
        <div
          className={copy}
          style={{ paddingInlineEnd: "var(--marquee-gap, 3rem)" }}
          aria-hidden="true"
          inert
        >
          {children}
        </div>
      </div>
    </div>
  );
}
