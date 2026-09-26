"use client";

/*
 * A SaaS mini-interface in its window, for the product hero.
 *
 *   <ProductStage product="jurisis" />
 *
 * It plays every feature's beat once the curtain is clear (the whole
 * exchange); reduced motion shows the end at once. The features section
 * shows each beat again, alone, in close-up (FeatureDetail).
 *
 * The window is decorative (aria-hidden); the copy carries the meaning. Its
 * bar shows the product's address: the real domain where there is one.
 */
import { LockKeyhole } from "lucide-react";
import { useRef } from "react";
import { screens } from "@/components/product/stage-screens";
import {
  buildStageTimeline,
  STAGE_STATES,
  stageLabel,
} from "@/components/product/stage-timeline";
import type { SaasSlug } from "@/content/types";
import { gsap, useGSAP } from "@/lib/motion/gsap";
import {
  afterCurtain,
  motionConditions,
  readConditions,
} from "@/lib/motion/media";
import { cn } from "@/lib/utils";

// Jurisis has a public domain; the others show their name.
const address: Record<SaasSlug, { label: string; secure: boolean }> = {
  jurisis: { label: "jurisis.be", secure: true },
  indibot: { label: "Indibot", secure: false },
  formia: { label: "FormIA", secure: false },
};

export function ProductStage({
  product,
  className,
}: {
  product: SaasSlug;
  className?: string;
}) {
  const root = useRef<HTMLDivElement>(null);
  const Screen = screens[product];

  useGSAP(
    () => {
      const screen = root.current?.querySelector("[data-stage-screen]");
      if (!screen) return;
      const mm = gsap.matchMedia();
      mm.add(motionConditions, (context) => {
        const tl = buildStageTimeline(screen, product);
        if (readConditions(context).reduced) {
          tl.seek(stageLabel(STAGE_STATES));
          return;
        }
        return afterCurtain(context, () => {
          tl.tweenTo(stageLabel(STAGE_STATES), { delay: 0.35 });
        });
      });
    },
    { scope: root, dependencies: [product] },
  );

  return (
    <div
      ref={root}
      data-product-stage={product}
      className={cn("relative", className)}
    >
      <div className="@container overflow-hidden rounded-lg bg-surface elev-2">
        {/* Window bar: three quiet dots and the address, as in a browser. */}
        <div
          aria-hidden="true"
          className="grid grid-cols-[1fr_auto_1fr] items-center gap-[2cqi] border-b border-line bg-surface-2 px-[3cqi] py-[max(7px,1.5cqi)]"
        >
          <span className="flex gap-[1cqi]">
            {[0, 1, 2].map((dot) => (
              <span
                key={dot}
                className="size-[max(7px,1.2cqi)] rounded-full bg-line-strong"
              />
            ))}
          </span>
          <span className="inline-flex min-w-[40cqi] items-center justify-center gap-[1cqi] rounded-full bg-surface px-[2.4cqi] py-[max(3px,0.6cqi)] text-[max(11px,1.7cqi)] text-ink-2">
            {address[product].secure ? (
              <LockKeyhole className="size-[max(10px,1.6cqi)] shrink-0" />
            ) : null}
            {address[product].label}
          </span>
          <span />
        </div>
        <div
          aria-hidden="true"
          data-stage-screen=""
          className="relative aspect-4/5 sm:aspect-4/3"
        >
          <div className="absolute inset-0">
            <Screen />
          </div>
        </div>
      </div>
    </div>
  );
}
