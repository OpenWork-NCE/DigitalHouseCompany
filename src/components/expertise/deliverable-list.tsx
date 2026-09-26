import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { TransitionLink } from "@/components/transition/transition-link";
import type { Deliverable, SiteContent } from "@/content/types";
import { cn } from "@/lib/utils";

/**
 * Deliverables separated by --line rules, each behind an --accent dot, in a
 * 0.08 stagger. A product deliverable links to its page.
 */
export function DeliverableList({
  items,
  productCopy,
  className,
}: {
  items: Deliverable[];
  productCopy?: SiteContent["products"];
  className?: string;
}) {
  return (
    <Reveal
      group
      as="ul"
      stagger={0.08}
      className={cn("border-t border-line", className)}
    >
      {items.map((item) => {
        const key = typeof item === "string" ? item : item.product;
        return (
          <li
            key={key}
            className="flex items-center gap-4 border-b border-line py-3"
          >
            <span
              aria-hidden="true"
              className="size-1.5 shrink-0 rounded-full bg-accent"
            />
            {typeof item === "string" ? (
              <span className="text-ink">{item}</span>
            ) : (
              <TransitionLink
                href={{
                  pathname: "/products/[slug]",
                  params: { slug: item.product },
                }}
                className="group inline-flex min-h-8 items-center gap-2 font-medium text-ink hover:text-accent-text"
              >
                {productCopy?.[item.product].title ?? item.product}
                <ArrowRight
                  aria-hidden="true"
                  className="size-4 transition-transform duration-(--dur-2) ease-ui group-hover:translate-x-1"
                />
              </TransitionLink>
            )}
          </li>
        );
      })}
    </Reveal>
  );
}
