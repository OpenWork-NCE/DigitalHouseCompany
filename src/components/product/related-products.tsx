import type { ReactNode } from "react";
import { navLabelOf, Section } from "@/components/layout/primitives";
import { Reveal } from "@/components/motion/reveal";
import { SplitReveal } from "@/components/motion/split-reveal";
import { ProductCompactCard } from "@/components/product/product-compact-card";
import type { SiteContent } from "@/content/types";
import type { ProductSlug } from "@/i18n/routing";

/** Compact product cards, three per row on desktop; children follow the grid. */
export function RelatedProducts({
  title,
  slugs,
  productCopy,
  children,
}: {
  title: string;
  slugs: ProductSlug[];
  productCopy: SiteContent["products"];
  children?: ReactNode;
}) {
  return (
    <Section aria-labelledby="related-title" navLabel={navLabelOf(title)}>
      <SplitReveal as="h2" id="related-title" className="type-h2 text-ink">
        {title}
      </SplitReveal>
      <Reveal
        group
        as="ul"
        className="mt-5 grid gap-(--grid-gap) md:grid-cols-2 lg:grid-cols-3"
      >
        {slugs.map((slug) => (
          <li key={slug}>
            <ProductCompactCard
              slug={slug}
              name={productCopy[slug].title}
              promise={productCopy[slug].description}
              className="h-full"
            />
          </li>
        ))}
      </Reveal>
      {children}
    </Section>
  );
}
