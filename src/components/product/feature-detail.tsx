"use client";

/*
 * One feature's close-up: the part of the product's interface that shows
 * it, alone in a level 1 card, played when the card enters (top 75%) and
 * rewound when scrolled back above it. Reduced motion shows its end.
 *
 *   <FeatureDetail product="jurisis" feature={1} />
 */
import { useRef } from "react";
import { details } from "@/components/product/stage-screens";
import { buildDetailTimeline } from "@/components/product/stage-timeline";
import type { SaasSlug } from "@/content/types";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/motion/gsap";
import {
  afterCurtain,
  motionConditions,
  readConditions,
} from "@/lib/motion/media";
import { cn } from "@/lib/utils";

export function FeatureDetail({
  product,
  feature,
}: {
  product: SaasSlug;
  feature: number;
}) {
  const root = useRef<HTMLDivElement>(null);
  const Part = details[product][feature];

  useGSAP(
    () => {
      const card = root.current;
      if (!card) return;
      const mm = gsap.matchMedia();
      mm.add(motionConditions, (context) => {
        const tl = buildDetailTimeline(card, product, feature);
        if (readConditions(context).reduced) {
          tl.progress(1);
          return;
        }
        return afterCurtain(context, () => {
          ScrollTrigger.create({
            trigger: card,
            start: "top 75%",
            onEnter: () => tl.play(0),
            onLeaveBack: () => tl.pause(0),
          });
        });
      });
    },
    { scope: root, dependencies: [product, feature] },
  );

  if (!Part) return null;
  return (
    <div
      ref={root}
      aria-hidden="true"
      data-feature-detail={feature + 1}
      className={cn(
        "@container grid min-h-[clamp(220px,26vw,340px)] place-items-center rounded-lg bg-surface p-5 elev-1 md:p-8",
        product === "jurisis" && "stage-jurisis",
      )}
    >
      <div className="w-full max-w-[34rem]">
        <Part />
      </div>
    </div>
  );
}
