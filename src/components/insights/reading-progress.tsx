"use client";

/*
 * 2px --accent bar at the bottom edge of the existing header (rendered into
 * its [data-header-progress] slot, not a new fixed layer). scaleX follows
 * the scroll through the article body, 0 to 1, in scrub. Reduced motion
 * keeps it: it is a position indicator, not an effect.
 */
import { useRef } from "react";
import { createPortal } from "react-dom";
import { useMounted } from "@/hooks/use-media-query";
import { ScrollTrigger, useGSAP, gsap } from "@/lib/motion/gsap";

export function ReadingProgress({ target }: { target: string }) {
  const mounted = useMounted();
  const slot = mounted
    ? document.querySelector<HTMLElement>("[data-header-progress]")
    : null;
  const bar = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const body = document.querySelector(target);
      if (!bar.current || !body) return;
      const setScale = gsap.quickSetter(bar.current, "scaleX");
      ScrollTrigger.create({
        trigger: body,
        start: "top 60%",
        end: "bottom bottom",
        onUpdate: (self) => setScale(self.progress),
        onRefresh: (self) => setScale(self.progress),
      });
    },
    { dependencies: [slot, target] },
  );

  if (!slot) return null;
  return createPortal(
    <div
      ref={bar}
      aria-hidden="true"
      data-reading-progress=""
      className="h-0.5 w-full origin-left scale-x-0 bg-accent"
    />,
    slot,
  );
}
