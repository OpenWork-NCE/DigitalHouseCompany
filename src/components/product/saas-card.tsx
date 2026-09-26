import Image from "next/image";
import { ArrowRight } from "lucide-react";
import {
  cardArrow,
  FigureBlock,
  stretchedLink,
} from "@/components/page/shared";
import { TransitionLink } from "@/components/transition/transition-link";
import type { Figure } from "@/content/types";
import type { ProductSlug } from "@/i18n/routing";
import { overlays, productLogos } from "@/lib/brand/assets";
import { productBySlug } from "@/content/registry";
import { cn } from "@/lib/utils";

/**
 * Large SaaS card on an inverse surface: signature, category, name, promise,
 * two figures, link. Its halo brightens on hover or focus. The frame takes
 * the elevation of the page around it (a cast shadow on a light page), the
 * inner layer the inverse palette; the neighbours' spread comes from
 * .grid-warp on the list (CSS).
 */
export function SaasCard({
  slug,
  category,
  name,
  promise,
  figures,
  linkLabel,
}: {
  slug: ProductSlug;
  category: string;
  name: string;
  promise: string;
  figures: Figure[];
  linkLabel: string;
}) {
  const logo = productLogos[productBySlug(slug).logo].dark;
  return (
    <div className="group elev-hover flex h-full rounded-lg elev-1">
      <div className="tone-inverse relative isolate flex flex-1 flex-col overflow-hidden rounded-[inherit] bg-surface p-5 md:p-6">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-cover bg-center opacity-30 transition-opacity duration-(--dur-3) ease-out group-hover:opacity-55 group-has-focus-visible:opacity-55"
          style={{ backgroundImage: `url(${overlays.glowProduitOnDark.src})` }}
        />
        <Image
          src={logo.src}
          width={logo.width}
          height={logo.height}
          alt=""
          unoptimized
          className="pointer-events-none -my-8 -ml-4 h-auto w-28"
        />
        <p className="mt-4.5 type-eyebrow text-ink-2">{category}</p>
        <h3 className="mt-3 type-h2 text-ink">
          <TransitionLink
            href={{ pathname: "/products/[slug]", params: { slug } }}
            className={stretchedLink}
          >
            {name}
          </TransitionLink>
        </h3>
        <p className="mt-3 text-ink-2">{promise}</p>
        <div className="mt-6 grid flex-1 grid-cols-2 content-end gap-4 border-t border-line pt-4.5">
          {figures.map((figure) => (
            <FigureBlock
              key={`${figure.value}${figure.label ?? ""}`}
              figure={figure}
            />
          ))}
        </div>
        <span
          aria-hidden="true"
          className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-accent-text"
        >
          {linkLabel}
          <ArrowRight className={cn(cardArrow)} />
        </span>
      </div>
    </div>
  );
}
