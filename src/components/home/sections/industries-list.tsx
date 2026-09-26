"use client";

import { ArrowRight } from "lucide-react";
import { useRef, useState } from "react";
import { TransitionLink } from "@/components/transition/transition-link";
import { ThemedImage } from "@/components/ui/themed-image";
import type { NavHref } from "@/components/layout/nav-types";
import { industryVisuals, type IndustryVisualKey } from "@/lib/brand/assets";
import { gsap, useGSAP } from "@/lib/motion/gsap";
import { cn, ordinal } from "@/lib/utils";
import { cardArrow } from "@/components/page/shared";

type IndustryRow = {
  id: string;
  href: NavHref;
  title: string;
  description: string;
  visual: IndustryVisualKey;
};

/**
 * Full-width typographic list. On desktop, hovering or focusing a row reveals
 * its visual in a floating square thumbnail (the square variant of the
 * visual, clip-path, 500ms, "enter") that follows the active row vertically,
 * kept within the list. No thumbnail under 1024px.
 */
export function IndustriesList({ rows }: { rows: IndustryRow[] }) {
  const [active, setActive] = useState<number | null>(null);
  const list = useRef<HTMLOListElement>(null);
  const thumb = useRef<HTMLDivElement>(null);
  const moveTo = useRef<gsap.QuickToFunc | null>(null);

  useGSAP(
    () => {
      if (!thumb.current) return;
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      moveTo.current = gsap.quickTo(thumb.current, "y", {
        duration: reduced ? 0 : 0.5,
        ease: "enter",
      });
    },
    { scope: list },
  );

  const activate = (index: number, row: HTMLElement) => {
    const frame = thumb.current;
    const listHeight = list.current?.offsetHeight ?? 0;
    if (frame && moveTo.current) {
      const centred =
        row.offsetTop + row.offsetHeight / 2 - frame.offsetHeight / 2;
      const y = Math.min(
        Math.max(centred, 0),
        Math.max(listHeight - frame.offsetHeight, 0),
      );
      // First reveal lands in place; later ones glide between rows.
      if (active === null) gsap.set(frame, { y });
      else moveTo.current(y);
    }
    setActive(index);
  };

  return (
    <div className="relative mt-7">
      <ol
        ref={list}
        className="border-t border-line lg:pr-[30%]"
        onPointerLeave={() => setActive(null)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null))
            setActive(null);
        }}
      >
        {rows.map((row, index) => (
          <li key={row.id} className="border-b border-line">
            <TransitionLink
              href={row.href}
              onPointerEnter={(event) => activate(index, event.currentTarget)}
              onFocus={(event) => activate(index, event.currentTarget)}
              className="group relative grid grid-cols-[3rem_1fr_auto] items-baseline gap-x-4 gap-y-2 py-4.5 focus-visible:outline-offset-[-2px] md:grid-cols-[4rem_minmax(0,5fr)_minmax(0,6fr)_auto] md:gap-x-(--grid-gap)"
            >
              <span className="font-heading text-sm font-bold text-ink-muted tabular-nums">
                {ordinal(index + 1)}
              </span>
              <h3 className="type-h3 text-ink">{row.title}</h3>
              <p className="col-start-2 text-ink-muted md:col-start-3 md:row-start-1">
                {row.description}
              </p>
              <ArrowRight
                aria-hidden="true"
                className={cn(
                  cardArrow,
                  "col-start-3 row-start-1 self-center text-ink md:col-start-4",
                )}
              />
              {/* Row underline, drawn from the left. */}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 -bottom-px h-px origin-left scale-x-0 bg-ink transition-[scale] duration-500 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100"
              />
            </TransitionLink>
          </li>
        ))}
      </ol>

      <div
        ref={thumb}
        aria-hidden="true"
        data-active={active !== null ? "" : undefined}
        className="pointer-events-none absolute top-0 right-0 hidden aspect-square w-[24%] overflow-hidden rounded-lg border border-line transition-[clip-path] duration-500 ease-out [clip-path:inset(0_0_100%_0)] lg:block data-active:[clip-path:inset(0_0_0_0)]"
      >
        {rows.map((row, index) => (
          <div
            key={row.id}
            className={cn(
              "absolute inset-0 transition-opacity duration-(--dur-2) ease-ui",
              active === index ? "opacity-100" : "opacity-0",
            )}
          >
            <ThemedImage
              asset={industryVisuals[row.visual].mobile}
              alt=""
              fill
              sizes="24vw"
              className="object-cover"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
