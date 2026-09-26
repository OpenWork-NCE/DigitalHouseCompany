import type { ReactNode } from "react";
import { Section } from "@/components/layout/primitives";
import type { ImageAsset } from "@/lib/brand/assets";
import { cn } from "@/lib/utils";

/**
 * Closing call card on an inverse surface: title, text and actions over a
 * faint brand overlay (a dark-ground file, whatever the theme). The outer
 * frame takes the elevation of the page around it, level 1.
 *
 *   <CallCard id="call-title" title={…} text={…} overlay={overlays.reseau.dark}>
 *     <ButtonLink href="/contact" size="lg" arrow magnetic>{cta}</ButtonLink>
 *   </CallCard>
 */
export function CallCard({
  id,
  title,
  text,
  overlay,
  overlayClassName = "opacity-15",
  children,
}: {
  id: string;
  title: string;
  text: string;
  overlay: ImageAsset;
  overlayClassName?: string;
  /** The actions. */
  children: ReactNode;
}) {
  return (
    <Section spacing="sm" aria-labelledby={id}>
      <div className="rounded-lg elev-1">
        <div className="tone-inverse relative overflow-hidden rounded-[inherit] p-6 md:p-10">
          <div
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute inset-0 bg-cover bg-center",
              overlayClassName,
            )}
            style={{ backgroundImage: `url(${overlay.src})` }}
          />
          <div className="relative max-w-2xl">
            <h2 id={id} className="type-h1 text-ink">
              {title}
            </h2>
            <p className="mt-4 type-lead">{text}</p>
            <div className="mt-6 flex flex-wrap gap-3">{children}</div>
          </div>
        </div>
      </div>
    </Section>
  );
}
