import type { CSSProperties } from "react";
import type { ImageAsset } from "@/lib/brand/assets";

type ResponsiveImageProps = {
  /** The brand files at their widths, smallest first. */
  images: readonly ImageAsset[];
  alt: string;
  sizes: string;
  className?: string;
  style?: CSSProperties;
  priority?: boolean;
};

/**
 * Serves brand rasters that already exist at several widths as they are,
 * through srcset, without a second encode by the image optimizer.
 */
export function ResponsiveImage({
  images,
  alt,
  sizes,
  className,
  style,
  priority = false,
}: ResponsiveImageProps) {
  const fallback = images[Math.min(1, images.length - 1)];
  return (
    // eslint-disable-next-line @next/next/no-img-element -- the brand ships its own widths.
    <img
      src={fallback.src}
      srcSet={images.map((image) => `${image.src} ${image.width}w`).join(", ")}
      sizes={sizes}
      width={fallback.width}
      height={fallback.height}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      className={className}
      style={style}
    />
  );
}
