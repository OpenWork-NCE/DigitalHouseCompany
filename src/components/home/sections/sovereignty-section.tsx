import { Section } from "@/components/layout/primitives";
import { Reveal } from "@/components/motion/reveal";
import { ScaleCrop } from "@/components/motion/scale-crop";
import { ButtonLink } from "@/components/ui/button-link";
import { ThemedImage } from "@/components/ui/themed-image";
import type { HomeContent } from "@/content/types";
import { abstracts } from "@/lib/brand/assets";
import { SectionIntro } from "@/components/page/shared";
import { ordinal } from "@/lib/utils";

export function SovereigntySection({
  copy,
}: {
  copy: HomeContent["sovereignty"];
}) {
  return (
    <Section
      id="sovereignty"
      aria-labelledby="sovereignty-title"
      navLabel={copy.eyebrow}
    >
      <div className="grid-site items-center gap-y-6">
        <div className="col-span-12 lg:col-span-6">
          <SectionIntro
            id="sovereignty-title"
            eyebrow={copy.eyebrow}
            title={copy.title}
            lead={copy.lead}
          />
          <Reveal group as="ol" className="mt-5 border-t border-line">
            {copy.problems.map((problem, index) => (
              <li
                key={problem}
                className="flex gap-5 border-b border-line py-4"
              >
                <span className="font-heading text-sm font-bold text-accent-text tabular-nums">
                  {ordinal(index + 1)}
                </span>
                <span className="text-ink">{problem}</span>
              </li>
            ))}
          </Reveal>
          <ButtonLink href="/sovereignty" arrow className="mt-5">
            {copy.cta}
          </ButtonLink>
        </div>
        <div className="col-span-12 lg:col-span-5 lg:col-start-8">
          <ScaleCrop className="aspect-square rounded-lg border border-line">
            <ThemedImage
              asset={abstracts["sovereign-architecture"].mobile}
              alt=""
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </ScaleCrop>
        </div>
      </div>
    </Section>
  );
}
