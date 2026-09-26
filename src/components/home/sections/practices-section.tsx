import { ArrowRight } from "lucide-react";
import { Section } from "@/components/layout/primitives";
import { ClipReveal } from "@/components/motion/clip-reveal";
import { Reveal } from "@/components/motion/reveal";
import { TransitionLink } from "@/components/transition/transition-link";
import { ThemedImage } from "@/components/ui/themed-image";
import { poles } from "@/content/registry";
import type { HomeContent, SiteContent } from "@/content/types";
import { poleVisuals } from "@/lib/brand/assets";
import { cn, ordinal } from "@/lib/utils";
import {
  cardArrow,
  cardFrame,
  cardImage,
  SectionIntro,
  stretchedLink,
} from "@/components/page/shared";

/*
 * Editorial grid on desktop: Advise as the feature card over two rows
 * (7 columns), Build and Operate stacked beside it (5 columns), Train and
 * Invest sharing the last row (6 + 6).
 */
const placement = [
  "lg:col-span-7 lg:row-span-2",
  "lg:col-span-5",
  "lg:col-span-5",
  "lg:col-span-6",
  "lg:col-span-6",
];

export function PracticesSection({
  copy,
  poleCopy,
}: {
  copy: HomeContent["practices"];
  poleCopy: SiteContent["poles"];
}) {
  return (
    <Section
      id="practices"
      aria-labelledby="practices-title"
      navLabel={copy.eyebrow}
    >
      <SectionIntro
        id="practices-title"
        eyebrow={copy.eyebrow}
        title={copy.title}
        lead={copy.lead}
      />

      <Reveal
        group
        as="ul"
        className="mt-7 grid gap-(--grid-gap) md:grid-cols-2 lg:grid-cols-12"
      >
        {poles.map((pole, index) => {
          const feature = index === 0;
          const visual = poleVisuals[pole.visual];
          const text = poleCopy[pole.id];
          return (
            <li
              key={pole.id}
              className={cn(
                cardFrame,
                "flex",
                feature ? "flex-col md:col-span-2" : "flex-col sm:flex-row",
                placement[index],
              )}
            >
              <div
                className={cn(
                  "relative overflow-hidden",
                  feature
                    ? "aspect-16/9 rounded-t-[calc(var(--radius-lg)-1px)] border-b border-line"
                    : "aspect-square border-line max-sm:rounded-t-[calc(var(--radius-lg)-1px)] max-sm:border-b sm:w-2/5 sm:shrink-0 sm:rounded-l-[calc(var(--radius-lg)-1px)] sm:border-r",
                )}
              >
                {feature ? (
                  <ClipReveal className="absolute inset-0">
                    <ThemedImage
                      asset={visual.desktop}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 55vw, 100vw"
                      className={cn("object-cover", cardImage)}
                    />
                  </ClipReveal>
                ) : (
                  <ThemedImage
                    asset={visual.mobile}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 20vw, (min-width: 640px) 40vw, 100vw"
                    className={cn("object-cover", cardImage)}
                  />
                )}
              </div>
              <div className="flex flex-1 flex-col justify-between gap-4.5 p-4.5 md:p-6">
                <div>
                  <p className="font-heading text-sm font-bold text-accent-text tabular-nums">
                    {ordinal(index + 1)}
                  </p>
                  <h3
                    className={cn(
                      "mt-3 text-ink",
                      feature ? "type-h2" : "type-h3",
                    )}
                  >
                    <TransitionLink href={pole.href} className={stretchedLink}>
                      {text.title}
                    </TransitionLink>
                  </h3>
                  <p className="mt-3 text-ink-2">{text.description}</p>
                </div>
                <span
                  aria-hidden="true"
                  className="inline-flex items-center gap-2 text-sm font-medium text-accent-text"
                >
                  {copy.link}
                  <ArrowRight className={cardArrow} />
                </span>
              </div>
            </li>
          );
        })}
      </Reveal>
    </Section>
  );
}
