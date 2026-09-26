"use client";

/*
 * Pulls its child a few pixels towards the pointer. Fine pointers on desktop
 * only; touch and reduced motion get a static element.
 *
 *   <Magnetic><Button>Book a call</Button></Magnetic>
 */
import { useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { gsap, useGSAP } from "@/lib/motion/gsap";
import { FINE_POINTER_QUERY } from "@/lib/motion/media";

const MAX_OFFSET = 8;

type MagneticProps = {
  children: ReactNode;
  className?: string;
};

export function Magnetic({ children, className }: MagneticProps) {
  const ref = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const element = ref.current;
      if (!element) return;

      const mm = gsap.matchMedia();
      mm.add(
        `${FINE_POINTER_QUERY} and (prefers-reduced-motion: no-preference)`,
        () => {
          const toX = gsap.quickTo(element, "x", {
            duration: 0.4,
            ease: "power3",
          });
          const toY = gsap.quickTo(element, "y", {
            duration: 0.4,
            ease: "power3",
          });

          const onMove = (event: PointerEvent) => {
            const rect = element.getBoundingClientRect();
            const dx = event.clientX - (rect.left + rect.width / 2);
            const dy = event.clientY - (rect.top + rect.height / 2);
            toX(gsap.utils.clamp(-MAX_OFFSET, MAX_OFFSET, dx * 0.35));
            toY(gsap.utils.clamp(-MAX_OFFSET, MAX_OFFSET, dy * 0.35));
          };
          const onLeave = () => {
            toX(0);
            toY(0);
          };

          element.addEventListener("pointermove", onMove);
          element.addEventListener("pointerleave", onLeave);
          return () => {
            element.removeEventListener("pointermove", onMove);
            element.removeEventListener("pointerleave", onLeave);
            gsap.set(element, { x: 0, y: 0 });
          };
        },
      );
    },
    { scope: ref },
  );

  return (
    <span ref={ref} data-magnetic="" className={cn("inline-flex", className)}>
      {children}
    </span>
  );
}
