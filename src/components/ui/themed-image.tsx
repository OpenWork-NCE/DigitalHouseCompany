/*
 * Renders both theme variants and lets CSS pick one, so server and client
 * markup always match whatever the resolved theme is.
 *
 *   <ThemedImage asset={assets.maps.europeAfrique} alt="" />   // decorative
 */
import Image, { type ImageProps } from "next/image";
import type { ThemedAsset } from "@/lib/brand/assets";
import { cn } from "@/lib/utils";

type ThemedImageProps = Omit<
  ImageProps,
  "src" | "alt" | "width" | "height" | "priority" | "preload"
> & {
  asset: ThemedAsset;
  /** Required: pass "" for purely decorative visuals. */
  alt: string;
  /** Above-the-fold: eager loading with high fetch priority. */
  priority?: boolean;
};

export function ThemedImage({
  asset,
  alt,
  className,
  priority = false,
  fill,
  ...props
}: ThemedImageProps) {
  const variants = [
    { image: asset.light, visibility: "dark:hidden" },
    { image: asset.dark, visibility: "hidden dark:block" },
  ] as const;

  return (
    <>
      {variants.map(({ image, visibility }) => (
        <Image
          key={image.src}
          src={image.src}
          alt={alt}
          {...(fill ? { fill } : { width: image.width, height: image.height })}
          unoptimized={image.src.endsWith(".svg") || props.unoptimized}
          loading={priority ? "eager" : props.loading}
          fetchPriority={priority ? "high" : props.fetchPriority}
          className={cn(visibility, className)}
          {...props}
        />
      ))}
    </>
  );
}
