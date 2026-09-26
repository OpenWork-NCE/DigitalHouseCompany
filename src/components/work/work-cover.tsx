import type { CSSProperties } from "react";
import { ResponsiveImage } from "@/components/ui/responsive-image";
import type { CoverFraming } from "@/content/types";
import type { WorkSlug } from "@/i18n/routing";
import { workCovers } from "@/lib/brand/assets";
import { cn } from "@/lib/utils";

/** Shared by a card's cover and its case hero: the View Transition morphs one into the other. */
export const coverTransitionName = (slug: WorkSlug) => `work-cover-${slug}`;

/**
 * A case study cover filling its frame, framed per image (registry): a
 * cover crop at its object-position, or the whole screenshot contained
 * over a backdrop sampled from its own edges, so no client text or logo is
 * ever cut.
 */
export function WorkCover({
  slug,
  framing,
  alt,
  sizes,
  priority = false,
  transition = true,
  native = false,
  className,
}: {
  slug: WorkSlug;
  framing: CoverFraming;
  alt: string;
  sizes: string;
  priority?: boolean;
  /** Carries the view-transition-name (one per page per project). */
  transition?: boolean;
  /** The frame has the image's own ratio: always a plain cover. */
  native?: boolean;
  className?: string;
}) {
  const contain = !native && framing.fit === "contain";
  const style: CSSProperties = {
    ...(transition ? { viewTransitionName: coverTransitionName(slug) } : {}),
    ...(contain && framing.backdrop ? { background: framing.backdrop } : {}),
  };
  return (
    <div className="absolute inset-0" style={style}>
      <ResponsiveImage
        images={workCovers[slug].sizes}
        alt={alt}
        sizes={sizes}
        priority={priority}
        className={cn(
          "size-full",
          contain ? "object-contain" : "object-cover",
          className,
        )}
        style={{ objectPosition: framing.position }}
      />
    </div>
  );
}
