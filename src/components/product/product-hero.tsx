import Image from "next/image";
import { useTranslations } from "next-intl";
import { Eyebrow, Section } from "@/components/layout/primitives";
import { ClipReveal } from "@/components/motion/clip-reveal";
import { ScaleCrop } from "@/components/motion/scale-crop";
import { SplitReveal } from "@/components/motion/split-reveal";
import {
  ProductActions,
  type ProductActionLabels,
} from "@/components/product/product-actions";
import { ProductLogoVisual } from "@/components/product/product-logo-visual";
import { ProductStage } from "@/components/product/product-stage";
import type { Product } from "@/content/types";
import { overlays, productLogos } from "@/lib/brand/assets";

/**
 * Product hero on an inverse surface: signature, "02 LegalTech" eyebrow, H1,
 * lead and actions. On the right, the SaaS products show their stage in its
 * first state over the product glow; the open hubs show their signature on
 * brand/heroes/product. The media enters first, the title 0.3s later.
 */
export function ProductHero({
  product,
  eyebrow,
  title,
  lead,
  labels,
}: {
  product: Product;
  eyebrow: string;
  title: string;
  lead: string;
  labels: ProductActionLabels;
}) {
  const t = useTranslations("PageNav");
  const logo = productLogos[product.logo].dark;
  return (
    <Section
      id="introduction"
      navLabel={t("intro")}
      tone="inverse"
      spacing="none"
      className="overflow-hidden py-(--hero-y)"
    >
      <div className="grid-site items-center gap-y-7">
        <div className="col-span-12 lg:col-span-6">
          {/* Canvas margins absorbed by negative margins: never cropped. */}
          <Image
            src={logo.src}
            width={logo.width}
            height={logo.height}
            alt=""
            unoptimized
            priority
            className="pointer-events-none -my-8 -ml-4 h-auto w-32"
          />
          <Eyebrow className="mt-4.5">{eyebrow}</Eyebrow>
          <SplitReveal
            as="h1"
            trigger="load"
            delay={0.3}
            className="mt-4 type-display text-ink"
          >
            {title}
          </SplitReveal>
          <SplitReveal
            as="p"
            variant="words"
            trigger="load"
            delay={0.5}
            className="mt-4.5 type-lead max-w-xl"
          >
            {lead}
          </SplitReveal>
          <div className="mt-7.5 flex flex-wrap gap-3">
            <ProductActions product={product} labels={labels} />
          </div>
        </div>

        <div className="relative col-span-12 lg:col-span-6">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-[20%] bg-contain bg-center bg-no-repeat opacity-70"
            style={{
              backgroundImage: `url(${overlays.glowProduitOnDark.src})`,
            }}
          />
          {product.kind === "saas" ? (
            <ClipReveal trigger="load" className="relative mx-auto max-w-xl">
              <ProductStage product={product.slug} />
            </ClipReveal>
          ) : (
            <ClipReveal
              trigger="load"
              className="relative overflow-hidden rounded-lg border border-line"
            >
              <ScaleCrop className="aspect-16/10">
                <ProductLogoVisual
                  slug={product.slug}
                  inverse
                  priority
                  sizes="(min-width: 1024px) 45vw, 100vw"
                />
              </ScaleCrop>
            </ClipReveal>
          )}
        </div>
      </div>
    </Section>
  );
}
