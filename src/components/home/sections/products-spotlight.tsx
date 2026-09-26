import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Section } from "@/components/layout/primitives";
import { Reveal } from "@/components/motion/reveal";
import { TransitionLink } from "@/components/transition/transition-link";
import { ButtonLink } from "@/components/ui/button-link";
import {
  ProductCompactCard,
  productLogo,
} from "@/components/product/product-compact-card";
import type {
  HomeContent,
  SiteContent,
  SpotlightProduct,
} from "@/content/types";
import type { ProductSlug } from "@/i18n/routing";
import { overlays } from "@/lib/brand/assets";
import { cn } from "@/lib/utils";
import {
  cardArrow,
  cardFrame,
  FigureBlock,
  SectionIntro,
  stretchedLink,
} from "@/components/page/shared";

const spotlight: SpotlightProduct[] = ["jurisis", "indibot", "formia"];
const hubs: ProductSlug[] = ["ia4africa", "figmani", "uxdesign-cm"];

function logoOf(slug: ProductSlug) {
  // Inverse section: the "dark" signatures are the ones drawn for dark grounds.
  // Uniform CSS width, never cropped: the canvas margins are absorbed by negative margins.
  return productLogo(slug).dark;
}

const productHref = (slug: ProductSlug) =>
  ({ pathname: "/products/[slug]", params: { slug } }) as const;

export function ProductsSpotlight({
  copy,
  productCopy,
}: {
  copy: HomeContent["products"];
  productCopy: SiteContent["products"];
}) {
  return (
    <Section
      id="products"
      navLabel={copy.eyebrow}
      tone="inverse"
      aria-labelledby="products-title"
      className="overflow-hidden"
    >
      {/* Only here: brand glow and halo, faint and behind the content. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-35"
          style={{ backgroundImage: `url(${overlays.glowProduitOnDark.src})` }}
        />
        <div
          className="absolute inset-0 bg-cover bg-center opacity-25"
          style={{ backgroundImage: `url(${overlays.haloOnDark.src})` }}
        />
      </div>

      <div className="relative">
        <SectionIntro
          id="products-title"
          eyebrow={copy.eyebrow}
          title={copy.title}
          lead={copy.lead}
        />

        <Reveal
          group
          as="ul"
          className="mt-7 grid gap-(--grid-gap) lg:grid-cols-3"
        >
          {spotlight.map((slug) => {
            const logo = logoOf(slug);
            const item = copy.spotlight[slug];
            return (
              <li
                key={slug}
                className={cn(cardFrame, "flex flex-col p-4.5 md:p-6")}
              >
                <Image
                  src={logo.src}
                  width={logo.width}
                  height={logo.height}
                  alt=""
                  unoptimized
                  className="pointer-events-none -my-16 -ml-6 h-auto w-46"
                />
                <h3 className="mt-4.5 type-h3 text-ink">
                  <TransitionLink
                    href={productHref(slug)}
                    className={stretchedLink}
                  >
                    {productCopy[slug].title}
                  </TransitionLink>
                </h3>
                <p className="mt-2 text-ink-2">{item.promise}</p>
                <div className="mt-6 grid grid-cols-2 gap-4.5 border-t border-line pt-4.5">
                  {item.figures.map((figure, index) => (
                    <FigureBlock key={index} figure={figure} />
                  ))}
                </div>
                <span
                  aria-hidden="true"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-accent-text"
                >
                  {copy.cardLink}
                  <ArrowRight className={cardArrow} />
                </span>
              </li>
            );
          })}
        </Reveal>

        <Reveal
          group
          as="ul"
          className="mt-(--grid-gap) grid gap-(--grid-gap) md:grid-cols-3"
        >
          {hubs.map((slug) => (
            <li key={slug}>
              <ProductCompactCard
                slug={slug}
                name={productCopy[slug].title}
                promise={productCopy[slug].description}
                inverse
                className="h-full"
              />
            </li>
          ))}
        </Reveal>

        <ButtonLink href="/products" variant="secondary" arrow className="mt-6">
          {copy.allLink}
        </ButtonLink>
      </div>
    </Section>
  );
}
