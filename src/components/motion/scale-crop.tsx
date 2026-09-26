"use client";

/*
 * The image settles from scale 1.2 (or `from`) to 1 while its frame crosses
 * the viewport.
 *
 *   <ScaleCrop className="aspect-[3/2] rounded-lg">
 *     <Image fill className="object-cover" … />
 *   </ScaleCrop>
 */
import { useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { gsap, useGSAP } from "@/lib/motion/gsap";
import { motionConditions, readConditions } from "@/lib/motion/media";

type ScaleCropProps = {
  children: ReactNode;
  className?: string;
  /** Starting scale; heroes use a lighter 1.08. */
  from?: number;
};

export function ScaleCrop({ children, className, from = 1.2 }: ScaleCropProps) {
  const frame = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!frame.current || !inner.current) return;
      const mm = gsap.matchMedia();
      mm.add(motionConditions, (context) => {
        if (readConditions(context).reduced) return;
        const layer = inner.current;
        gsap.fromTo(
          layer,
          { scale: from },
          {
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: frame.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
              // will-change only while the layer is actually moving (13.1).
              onToggle: (self) =>
                gsap.set(layer, {
                  willChange: self.isActive ? "transform" : "auto",
                }),
            },
          },
        );
      });
    },
    { scope: frame, dependencies: [from] },
  );

  return (
    <div ref={frame} className={cn("relative overflow-hidden", className)}>
      <div ref={inner} className="absolute inset-0">
        {children}
      </div>
    </div>
  );
}
