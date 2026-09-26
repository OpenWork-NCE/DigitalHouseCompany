import { Eyebrow, Section } from "@/components/layout/primitives";
import { ClipReveal } from "@/components/motion/clip-reveal";
import { SplitReveal } from "@/components/motion/split-reveal";
import { ThemedImage } from "@/components/ui/themed-image";
import type { PageVisual } from "@/content/types";
import {
  abstracts,
  brandPages,
  heroes,
  industryVisuals,
  poleVisuals,
  type ResponsiveThemedAsset,
} from "@/lib/brand/assets";

export function resolveVisual(visual: PageVisual): ResponsiveThemedAsset {
  switch (visual.kind) {
    case "hero":
      return heroes[visual.key];
    case "abstract":
      return abstracts[visual.key];
    case "pole":
      return poleVisuals[visual.key];
    case "industry":
      return industryVisuals[visual.key];
    case "brand-page":
      return brandPages[visual.key];
  }
}

type PageHeroProps = {
  eyebrow: string;
  title: string;
  visual?: PageVisual | null;
};

/** Provisional hero shared by every route until its page is designed. */
export function PageHero({ eyebrow, title, visual }: PageHeroProps) {
  const asset = visual ? resolveVisual(visual) : null;

  return (
    <Section
      spacing="none"
      className="pt-[calc(var(--section-y)*0.6)] pb-(--section-y)"
    >
      <div className="grid-site gap-y-12 md:gap-y-16">
        <div className="col-span-12 lg:col-span-10">
          <Eyebrow>{eyebrow}</Eyebrow>
          {/* The visual leads, the type follows 0.3s later (7.6). */}
          <SplitReveal
            as="h1"
            trigger="load"
            delay={0.3}
            className="mt-6 type-display text-ink"
          >
            {title}
          </SplitReveal>
        </div>
        {asset ? (
          <ClipReveal
            trigger="load"
            className="col-span-12 overflow-hidden rounded-lg border border-line"
          >
            <div className="md:hidden">
              <ThemedImage
                asset={asset.mobile}
                alt=""
                className="h-auto w-full"
              />
            </div>
            <div className="hidden md:block">
              <ThemedImage
                asset={asset.desktop}
                alt=""
                className="h-auto w-full"
              />
            </div>
          </ClipReveal>
        ) : null}
      </div>
    </Section>
  );
}
