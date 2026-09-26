import { Section } from "@/components/layout/primitives";
import { ScaleCrop } from "@/components/motion/scale-crop";
import { ButtonLink } from "@/components/ui/button-link";
import { ResponsiveImage } from "@/components/ui/responsive-image";
import type { HomeContent } from "@/content/types";
import { photos } from "@/lib/brand/assets";
import { FigureGrid, SectionIntro } from "@/components/page/shared";

export function AcademySection({ copy }: { copy: HomeContent["academy"] }) {
  // Smallest first for srcset.
  const photo = [...photos["academy-brussels"]].sort(
    (a, b) => a.width - b.width,
  );

  return (
    <Section
      id="academy"
      aria-labelledby="academy-title"
      navLabel={copy.eyebrow}
    >
      <div className="grid-site items-center gap-y-6">
        <div className="col-span-12 lg:col-span-6">
          <SectionIntro
            id="academy-title"
            eyebrow={copy.eyebrow}
            title={copy.title}
            lead={copy.lead}
          />
          <FigureGrid figures={copy.figures} className="mt-5" />
          <ButtonLink
            href="/academy"
            variant="secondary"
            arrow
            className="mt-5"
          >
            {copy.cta}
          </ButtonLink>
        </div>
        <figure className="col-span-12 lg:col-span-5 lg:col-start-8">
          <ScaleCrop className="aspect-3/2 rounded-lg border border-line">
            <ResponsiveImage
              images={photo}
              alt=""
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="size-full object-cover"
            />
          </ScaleCrop>
          {/* Required on every generated photo (public/README.md). */}
          <figcaption className="mt-3 type-small text-ink-muted">
            {copy.caption}
          </figcaption>
        </figure>
      </div>
    </Section>
  );
}
