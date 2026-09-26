import { homeHeroRaster, type ImageAsset } from "@/lib/brand/assets";

export const srcSet = (images: readonly ImageAsset[]) =>
  images.map((image) => `${image.src} ${image.width}w`).join(", ");

// Under 768px the matter never needs more than 1920px.
export const mobileSrcSet = (images: readonly ImageAsset[]) =>
  srcSet(images.filter((image) => image.width <= 1920));

/** Preload of the wide still, one per system colour scheme (LCP). */
export const matterPreloads = (["light", "dark"] as const).map((theme) => ({
  href: homeHeroRaster.large[theme][1].src,
  imageSrcSet: srcSet(homeHeroRaster.large[theme]),
  media: `(prefers-color-scheme: ${theme})`,
}));
