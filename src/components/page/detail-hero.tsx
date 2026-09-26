import { useTranslations } from "next-intl";
import type { ReactNode } from "react";
import { Eyebrow, Section } from "@/components/layout/primitives";
import { ClipReveal } from "@/components/motion/clip-reveal";
import { ScaleCrop } from "@/components/motion/scale-crop";
import { SplitReveal } from "@/components/motion/split-reveal";
import { ButtonLink } from "@/components/ui/button-link";
import { ThemedImage } from "@/components/ui/themed-image";
import type { ResponsiveThemedAsset } from "@/lib/brand/assets";
import { cn } from "@/lib/utils";

type DetailHeroProps = {
  /** Plain text, or a node such as ScrambleEyebrow. */
  eyebrow: ReactNode;
  title: string;
  lead: string;
  cta?: string;
  /** Omitted on text-only heroes (/contact, /work, /insights). */
  visual?: ResponsiveThemedAsset;
  /** Below the lead, such as the engagement paragraph of /work. */
  children?: ReactNode;
};

/**
 * Hero of the practice, industry, brand and hub pages. With a visual: two
 * columns from 768px, the copy on 7 columns (H1 at h1 size), the visual on
 * the other 5 in a square frame at level 1, centred on the copy; under
 * 768px the frame follows the copy in 4:3. The frame shows the square
 * variant of the visual (the mobile files, composed around their centre).
 * The visual enters first (ClipReveal on load, then a light ScaleCrop on
 * scroll), the H1 0.3s later. No minimum height: --hero-y above and below.
 */
export function DetailHero({
  eyebrow,
  title,
  lead,
  cta,
  visual,
  children,
}: DetailHeroProps) {
  const t = useTranslations("PageNav");
  const copy = (
    <>
      {typeof eyebrow === "string" ? <Eyebrow>{eyebrow}</Eyebrow> : eyebrow}
      <SplitReveal
        as="h1"
        trigger="load"
        delay={0.3}
        className={cn("mt-4.5 text-ink", visual ? "type-h1" : "type-display")}
      >
        {title}
      </SplitReveal>
      <SplitReveal
        as="p"
        variant="words"
        trigger="load"
        delay={0.5}
        className="mt-4.5 type-lead"
      >
        {lead}
      </SplitReveal>
      {cta ? (
        <ButtonLink
          href="/contact"
          size="lg"
          arrow
          magnetic
          className="mt-6 self-start"
        >
          {cta}
        </ButtonLink>
      ) : null}
    </>
  );

  return (
    <Section
      id="introduction"
      navLabel={t("intro")}
      spacing="none"
      data-hero=""
      className="py-(--hero-y)"
    >
      {visual ? (
        <div className="grid-site items-center gap-y-6">
          <div className="col-span-12 flex flex-col md:col-span-7">{copy}</div>
          <div className="col-span-12 md:col-span-5 md:flex md:justify-end">
            {/*
             * The frame holds the elevation; the clip runs inside it, so
             * the shadow is never cut. Square from 768px, capped by the
             * screen height; 4:3 and at most 280px tall on phones.
             */}
            <div
              data-hero-frame=""
              className="relative aspect-4/3 max-h-[280px] w-full rounded-lg bg-surface elev-1 md:aspect-square md:max-h-none md:max-w-[min(64vh,560px)]"
            >
              <ClipReveal
                trigger="load"
                className="absolute inset-0 overflow-hidden rounded-[calc(var(--radius-lg)-1px)]"
              >
                <ScaleCrop from={1.08} className="absolute inset-0">
                  <ThemedImage
                    asset={visual.mobile}
                    alt=""
                    fill
                    priority
                    sizes="(min-width: 1440px) 560px, (min-width: 768px) 40vw, 100vw"
                    className="object-cover"
                  />
                </ScaleCrop>
              </ClipReveal>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid-site">
          <div className="col-span-12 flex flex-col lg:col-span-10">{copy}</div>
        </div>
      )}

      {children}
    </Section>
  );
}
