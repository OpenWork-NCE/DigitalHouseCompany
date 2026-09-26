/*
 * The SaaS features: one row per feature, its copy beside the close-up of
 * the part of the interface that shows it (FeatureDetail), sides
 * alternating from 768px. The hero holds the whole window; here each part
 * plays alone, so the interface is never shown twice.
 */
import { navLabelOf, Section } from "@/components/layout/primitives";
import { SplitReveal } from "@/components/motion/split-reveal";
import { FeatureDetail } from "@/components/product/feature-detail";
import type { ProductFeature, SaasSlug } from "@/content/types";
import { cn, ordinal } from "@/lib/utils";

export function FeatureShowcase({
  product,
  title,
  features,
}: {
  product: SaasSlug;
  title: string;
  features: ProductFeature[];
}) {
  return (
    <Section aria-labelledby="features-title" navLabel={navLabelOf(title)}>
      <SplitReveal as="h2" id="features-title" className="type-h1 text-ink">
        {title}
      </SplitReveal>
      <ol className="mt-7 space-y-[calc(var(--section-y)*0.75)]">
        {features.map((feature, index) => {
          const flip = index % 2 === 1;
          return (
            <li
              key={feature.title}
              id={`feature-${index + 1}`}
              className="grid-site items-center gap-y-5"
            >
              <div
                className={cn(
                  "col-span-12 md:col-span-5",
                  flip && "md:order-2 md:col-start-8",
                )}
              >
                <p className="font-heading text-sm font-bold text-accent-text tabular-nums">
                  {ordinal(index + 1)}
                </p>
                <SplitReveal as="h3" className="mt-3 type-h2 text-ink">
                  {feature.title}
                </SplitReveal>
                <p className="mt-3 type-lead">{feature.text}</p>
              </div>
              <div
                className={cn(
                  "col-span-12 md:col-span-6",
                  flip ? "md:order-1 md:col-start-1" : "md:col-start-7",
                )}
              >
                <FeatureDetail product={product} feature={index} />
              </div>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
