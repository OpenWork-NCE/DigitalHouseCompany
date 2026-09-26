import Image from "next/image";
import { ThemedImage } from "@/components/ui/themed-image";
import { productBySlug } from "@/content/registry";
import type { ProductSlug } from "@/i18n/routing";
import { heroes, productLogos } from "@/lib/brand/assets";
import { cn } from "@/lib/utils";

/**
 * The product's signature in large on brand/heroes/product, filling its
 * frame. On an inverse surface both files are the dark ones; elsewhere the
 * theme picks. The signature is never cropped: it sits whole, beside the
 * background's motif.
 */
export function ProductLogoVisual({
  slug,
  inverse = false,
  priority = false,
  sizes,
}: {
  slug: ProductSlug;
  inverse?: boolean;
  priority?: boolean;
  sizes: string;
}) {
  const logo = productLogos[productBySlug(slug).logo];
  const background = heroes.product.desktop;
  // The background's motif sits on its right (x 62 to 95%): anchored right, it
  // shows whole and leaves the left half to the signature.
  const logoClass = "absolute top-1/2 left-[23%] h-auto w-[36%] -translate-1/2";
  return (
    <>
      {inverse ? (
        <Image
          src={background.dark.src}
          alt=""
          fill
          unoptimized
          priority={priority}
          sizes={sizes}
          className="object-cover object-right"
        />
      ) : (
        <ThemedImage
          asset={background}
          alt=""
          fill
          priority={priority}
          sizes={sizes}
          className="object-cover object-right"
        />
      )}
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
    </>
  );
}
