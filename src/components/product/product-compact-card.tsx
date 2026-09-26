import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { TransitionLink } from "@/components/transition/transition-link";
import { ThemedImage } from "@/components/ui/themed-image";
import { productBySlug } from "@/content/registry";
import type { ProductSlug } from "@/i18n/routing";
import { productLogos } from "@/lib/brand/assets";
import { cn } from "@/lib/utils";
import { cardArrow, cardFrame, stretchedLink } from "@/components/page/shared";

export function productLogo(slug: ProductSlug) {
  return productLogos[productBySlug(slug).logo];
}

/**
 * Compact product card: signature, optional category, name, promise, link. On an inverse
 * surface only the "dark" signature applies; elsewhere the theme picks.
 * Signatures keep one CSS width and are never cropped (public/README.md):
 * their canvas margins are absorbed by negative margins.
 */
export function ProductCompactCard({
  slug,
  name,
  promise,
  category,
  inverse = false,
  className,
}: {
  slug: ProductSlug;
  name: string;
  promise: string;
  /** Shown above the name on the products hub. */
  category?: string;
  inverse?: boolean;
  className?: string;
}) {
  const logo = productLogo(slug);
  const logoClass = "pointer-events-none -my-10 -ml-3 h-auto w-28 shrink-0";
  return (
    <div className={cn(cardFrame, "flex items-center gap-4 p-4", className)}>
      {inverse ? (
        <Image
          src={logo.dark.src}
          width={logo.dark.width}
          height={logo.dark.height}
          alt=""
          unoptimized
          className={logoClass}
        />
      ) : (
        <span className={cn(logoClass, "block")}>
          <ThemedImage asset={logo} alt="" className="h-auto w-full" />
        </span>
      )}
      <div className="min-w-0 flex-1">
        {category ? (
          <p className="mb-1 type-small text-ink-muted">{category}</p>
        ) : null}
        <h3 className="font-medium text-ink">
          <TransitionLink
            href={{ pathname: "/products/[slug]", params: { slug } }}
            className={stretchedLink}
          >
            {name}
          </TransitionLink>
        </h3>
        <p className="mt-1 type-small text-ink-muted">{promise}</p>
      </div>
      <ArrowRight
        aria-hidden="true"
        className={cn(cardArrow, "shrink-0 text-accent-text")}
      />
    </div>
  );
}
