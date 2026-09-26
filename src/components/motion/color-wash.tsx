"use client";

/*
 * Marker that washes the page background to --bg-pale once it scrolls past,
 * and back when the visitor returns above it.
 *
 *   <ColorWash />   // place it at the first section after the home scene
 */
import { useRef } from "react";
import { ScrollTrigger, useGSAP } from "@/lib/motion/gsap";

type ColorWashProps = {
  /** ScrollTrigger start, relative to the marker. */
  start?: string;
};

export function ColorWash({ start = "top bottom" }: ColorWashProps) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!ref.current) return;
      const root = document.documentElement;
      ScrollTrigger.create({
        trigger: ref.current,
        start,
        onEnter: () => root.setAttribute("data-wash", "pale"),
        onLeaveBack: () => root.removeAttribute("data-wash"),
      });
      return () => root.removeAttribute("data-wash");
    },
    { scope: ref, dependencies: [start] },
  );

  return <div ref={ref} aria-hidden="true" className="h-px w-full" />;
}
