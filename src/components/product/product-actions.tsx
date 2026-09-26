import { ArrowUpRight } from "lucide-react";
import { ButtonAnchor, ButtonLink } from "@/components/ui/button-link";
import type { Product } from "@/content/types";

export type ProductActionLabels = {
  requestDemo: string;
  talkToExpert: string;
  newTab: string;
  /** The hub's external button. */
  visit?: string;
};

/**
 * SaaS: "Request a demo" to /contact?product={slug} (read by the contact
 * form), plus "Talk to an expert" when `secondary`. Open hubs: their site in
 * a new tab, plus "Talk to an expert"; a hub whose site does not answer
 * keeps the expert button only.
 */
export function ProductActions({
  product,
  labels,
  secondary = true,
  size = "lg",
}: {
  product: Product;
  labels: ProductActionLabels;
  secondary?: boolean;
  size?: "md" | "lg";
}) {
  const expert = (variant: "primary" | "secondary") => (
    <ButtonLink href="/contact" variant={variant} size={size} arrow>
      {labels.talkToExpert}
    </ButtonLink>
  );

  if (product.kind === "saas") {
    return (
      <>
        <ButtonLink
          href={{ pathname: "/contact", query: { product: product.slug } }}
          size={size}
          arrow
          magnetic
          data-demo-link=""
        >
          {labels.requestDemo}
        </ButtonLink>
        {secondary ? expert("secondary") : null}
      </>
    );
  }

  if (!product.site || !labels.visit) return expert("primary");

  return (
    <>
      <ButtonAnchor
        href={product.site}
        target="_blank"
        rel="noopener"
        size={size}
        magnetic
        data-external-link=""
      >
        {labels.visit}
        <span className="sr-only"> ({labels.newTab})</span>
        <ArrowUpRight
          aria-hidden="true"
          className="ml-2 inline size-4 align-[-0.125em] transition-transform duration-(--dur-2) ease-ui group-hover/button:translate-x-0.5 group-hover/button:-translate-y-0.5"
        />
      </ButtonAnchor>
      {expert("secondary")}
    </>
  );
}
