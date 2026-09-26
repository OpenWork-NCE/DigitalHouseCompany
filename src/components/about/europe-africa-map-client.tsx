"use client";

import { useRef } from "react";
import { ThemedImage } from "@/components/ui/themed-image";
import { maps } from "@/lib/brand/assets";
import { gsap, useGSAP } from "@/lib/motion/gsap";
import { motionConditions, readConditions } from "@/lib/motion/media";
import { cn } from "@/lib/utils";

// Ends of the arc once zoomed like the map (see europe-africa-map.tsx), on
// its 800 x 800 grid: (420, 292) and (426, 390) before the zoom.
const ENDS = {
  brussels: { x: 340, y: 211 },
  yaounde: { x: 358, y: 505 },
} as const;
// Baselines of the words removed from the derived map, zoom applied.
const REGIONS = {
  europe: { x: 434, y: 262 },
  africa: { x: 460, y: 593 },
} as const;
const at = (point: { x: number; y: number }) => ({
  left: `${point.x / 8}%`,
  top: `${point.y / 8}%`,
});

/**
 * The regional map with the Brussels to Yaounde arc laid over it (same
 * 800 x 800 framing). The arc draws itself in scrub while the section
 * crosses the viewport; once complete, the two --accent dots pulse once
 * (1, 1.4, 1). Reduced motion: the arc is drawn, nothing pulses.
 */
export function EuropeAfricaMapClient({
  trace,
  labels,
}: {
  trace: string;
  labels: { brussels: string; yaounde: string; europe: string; africa: string };
}) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const element = root.current;
      const arc = element?.querySelector<SVGPathElement>('[data-draw="true"]');
      if (!element || !arc) return;
      const dots = element.querySelectorAll("[data-map-dot]");
      const mm = gsap.matchMedia();
      mm.add(motionConditions, (context) => {
        if (readConditions(context).reduced) {
          gsap.set(arc, { drawSVG: "100%", visibility: "visible" });
          return;
        }
        let pulsed = false;
        gsap.set(arc, { visibility: "visible" });
        gsap.fromTo(
          arc,
          { drawSVG: "0%" },
          {
            drawSVG: "100%",
            ease: "none",
            scrollTrigger: {
              trigger: element,
              start: "top 75%",
              end: "center 40%",
              scrub: true,
              onUpdate: (self) => {
                if (pulsed || self.progress < 1) return;
                pulsed = true;
                gsap.to(dots, {
                  keyframes: [
                    { scale: 1.4, duration: 0.3, ease: "power2.out" },
                    { scale: 1, duration: 0.4, ease: "power2.inOut" },
                  ],
                  stagger: 0.12,
                });
              },
            },
          },
        );
      });
    },
    { scope: root },
  );

  return (
    <div
      ref={root}
      data-europe-africa-map=""
      className="@container relative aspect-square w-full overflow-hidden rounded-lg bg-surface elev-1"
    >
      <ThemedImage
        asset={maps.europeAfriqueUnlabelled}
        alt=""
        fill
        sizes="(min-width: 1024px) 45vw, 100vw"
        className="object-cover"
      />
      <div
        aria-hidden="true"
        data-draw-root=""
        className="absolute inset-0 [&>svg]:size-full"
        dangerouslySetInnerHTML={{ __html: trace }}
      />
      {(Object.keys(REGIONS) as (keyof typeof REGIONS)[]).map((region) => (
        <span
          key={region}
          aria-hidden="true"
          className="absolute -translate-y-[0.78em] font-heading text-[4.9cqi] leading-none font-bold text-ink"
          style={at(REGIONS[region])}
        >
          {labels[region]}
        </span>
      ))}
      {(Object.keys(ENDS) as (keyof typeof ENDS)[]).map((city) => (
        <span key={city} className="absolute" style={at(ENDS[city])}>
          <span
            aria-hidden="true"
            data-map-dot=""
            className="absolute size-3 -translate-1/2 rounded-full bg-accent ring-4 ring-accent/25"
          />
          {/* Brussels sits above its pin, clear of the map's "Europe". */}
          <span
            className={cn(
              "absolute rounded-full bg-surface px-3 py-1 text-sm font-medium whitespace-nowrap text-ink elev-1",
              city === "brussels"
                ? "bottom-7 left-0 -translate-x-1/2"
                : "top-0 left-9 -translate-y-1/2",
            )}
          >
            {labels[city]}
          </span>
        </span>
      ))}
    </div>
  );
}
