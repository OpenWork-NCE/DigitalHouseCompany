"use client";

import { useRef } from "react";
import { ScrollTrigger, useGSAP } from "@/lib/motion/gsap";

/**
 * The sticky footer sits under the page for the whole visit. Until the end of
 * <main> comes near, it stays unpainted (visibility), which saves the work and
 * keeps its large type out of the LCP candidates. Without JS it is always shown.
 * ScrollTrigger rather than IntersectionObserver: a jump straight to the end
 * (End key, anchor) must still reveal it. It also decides whether the footer
 * can be revealed at all (see fit below).
 */
export function FooterStage() {
  const sentinel = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const footer = document.querySelector<HTMLElement>("[data-site-footer]");
      if (!footer || !sentinel.current) return;
      // One viewport ahead, so it is painted well before the page uncovers it.
      // Progress, not toggles: a jump straight past the zone fires no toggle.
      const sync = (self: ScrollTrigger) =>
        footer.toggleAttribute("data-offstage", self.progress === 0);
      ScrollTrigger.create({
        trigger: sentinel.current,
        start: "top bottom+=100%",
        end: "max",
        onUpdate: sync,
        onRefresh: sync,
      });

      // A sticky reveal only works for a footer that fits the screen: a taller
      // one would keep its top hidden for good. Then it simply follows the page.
      const fit = () => {
        const flow = footer.offsetHeight > window.innerHeight;
        if (flow !== footer.hasAttribute("data-flow")) {
          footer.toggleAttribute("data-flow", flow);
          ScrollTrigger.refresh();
        }
      };
      const observer = new ResizeObserver(fit);
      observer.observe(footer);
      window.addEventListener("resize", fit);
      fit();

      return () => {
        observer.disconnect();
        window.removeEventListener("resize", fit);
        footer.removeAttribute("data-offstage");
      };
    },
    { scope: sentinel },
  );

  return <div ref={sentinel} aria-hidden="true" className="h-px" />;
}
