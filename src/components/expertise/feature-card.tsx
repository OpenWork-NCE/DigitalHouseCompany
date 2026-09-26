import { navLabelOf, Section } from "@/components/layout/primitives";
import { ScaleCrop } from "@/components/motion/scale-crop";
import { cardStatic } from "@/components/page/shared";
import type { NavHref } from "@/components/layout/nav-types";
import { ButtonLink } from "@/components/ui/button-link";
import { ThemedImage } from "@/components/ui/themed-image";
import type { ThemedAsset } from "@/lib/brand/assets";
import { cn } from "@/lib/utils";

/** Wide card: copy and button on one side, a visual in ScaleCrop on the other. */
export function FeatureCard({
  id,
  title,
  text,
  cta,
  href,
  visual,
}: {
  id: string;
  title: string;
  text: string;
  cta: string;
  href: NavHref;
  visual: ThemedAsset;
}) {
  return (
    <Section spacing="sm" aria-labelledby={id} navLabel={navLabelOf(title)}>
      <div className={cn(cardStatic, "grid overflow-hidden lg:grid-cols-2")}>
        <div className="flex flex-col justify-center gap-4 p-6 md:p-9">
          <h2 id={id} className="type-h2 text-ink">
            {title}
          </h2>
          <p className="type-lead">{text}</p>
          <ButtonLink href={href} arrow className="mt-3 self-start">
            {cta}
          </ButtonLink>
        </div>
        <ScaleCrop className="aspect-16/10 border-line max-lg:border-t lg:border-l">
          <ThemedImage
            asset={visual}
            alt=""
            fill
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="object-cover"
          />
        </ScaleCrop>
      </div>
    </Section>
  );
}
