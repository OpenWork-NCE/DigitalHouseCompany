"use client";

/*
 * Pinned side copy, through CSS sticky: one column (section title, a
 * visual or any media, an optional index) stays in view while the blocks
 * scroll in the other. The active block follows ScrollTrigger on each
 * [data-side-block] (onToggle): it gets data-active, the index entry lights
 * up and onActiveChange hears about it. A click on the index scrolls to its
 * block through Lenis, below the header. Under 1024px, and under reduced
 * motion, there is no sticky column and no index; the media sits above the
 * blocks.
 *
 *   <StickySideCopy title="Practices" visual={…} items={[{ id, title }]}>
 *     {blocks}
 *   </StickySideCopy>
 *   <StickySideCopy side="right" index={false} media={<Stage />} onActiveChange={set} …>
 */
import { useEffect, useRef, useState, type ReactNode } from "react";
import { useSmoothScroll } from "@/components/providers/smooth-scroll";
import { ScaleCrop } from "@/components/motion/scale-crop";
import { ThemedImage } from "@/components/ui/themed-image";
import type { ResponsiveThemedAsset } from "@/lib/brand/assets";
import { ScrollTrigger, useGSAP } from "@/lib/motion/gsap";
import { cn, ordinal } from "@/lib/utils";

type StickySideCopyProps = {
  title: string;
  titleId: string;
  items: { id: string; title: string }[];
  children: ReactNode;
  /** Side of the sticky column on desktop. */
  side?: "left" | "right";
  /** Image shown under the title, in ScaleCrop. */
  visual?: ResponsiveThemedAsset;
  /** Any other media under the title; replaces the visual. */
  media?: ReactNode;
  /** Numbered index of the blocks, desktop only. */
  index?: boolean;
  onActiveChange?: (index: number) => void;
  /** "reading": a narrow index column and a wide text column (legal pages). */
  columns?: "balanced" | "reading";
};

function headerOffset() {
  const header = parseFloat(
    getComputedStyle(document.documentElement).getPropertyValue("--header-h"),
  );
  return (Number.isFinite(header) ? header : 72) + 16;
}

export function StickySideCopy({
  title,
  titleId,
  items,
  children,
  side = "left",
  visual,
  media,
  index = true,
  onActiveChange,
  columns = "balanced",
}: StickySideCopyProps) {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const { lenis } = useSmoothScroll();
  const onChange = useRef(onActiveChange);
  useEffect(() => {
    onChange.current = onActiveChange;
  }, [onActiveChange]);

  useGSAP(
    () => {
      const blocks = Array.from(
        root.current?.querySelectorAll<HTMLElement>("[data-side-block]") ?? [],
      );
      const activate = (current: number) => {
        blocks.forEach((block, i) =>
          block.toggleAttribute("data-active", i === current),
        );
        setActive(current);
        onChange.current?.(current);
      };
      blocks.forEach((block, i) => {
        ScrollTrigger.create({
          trigger: block,
          start: "top 55%",
          end: "bottom 55%",
          onToggle: (self) => {
            if (self.isActive) activate(i);
          },
        });
      });
      blocks[0]?.setAttribute("data-active", "");
    },
    { scope: root },
  );

  function goTo(target: number) {
    const block = document.getElementById(items[target].id);
    if (!block) return;
    // Lenis honours the global scroll-margin-top (header height + 1rem).
    if (lenis) {
      lenis.scrollTo(block, { duration: 1.1 });
    } else {
      window.scrollTo({
        top:
          block.getBoundingClientRect().top + window.scrollY - headerOffset(),
      });
    }
    block.focus({ preventScroll: true });
  }

  const right = side === "right";
  const reading = columns === "reading";

  return (
    <div ref={root} className="grid-site gap-y-5">
      <div
        data-sticky-column=""
        className={cn(
          "col-span-12",
          right
            ? "lg:order-2 lg:col-span-6 lg:col-start-7"
            : reading
              ? "lg:col-span-3"
              : "lg:col-span-5",
        )}
      >
        <div className="lg:motion-safe:sticky lg:motion-safe:top-[calc(var(--header-h)+4vh)]">
          <h2 id={titleId} className="type-eyebrow text-ink-2">
            {title}
          </h2>
          {media ? (
            <div className="mt-4.5">{media}</div>
          ) : visual ? (
            <ScaleCrop className="mt-4.5 aspect-16/10 rounded-lg border border-line">
              <ThemedImage
                asset={visual.mobile}
                alt=""
                fill
                sizes="(min-width: 1024px) 38vw, 100vw"
                className="object-cover"
              />
            </ScaleCrop>
          ) : null}
          {index ? (
            <ol className="mt-6 hidden lg:block">
              {items.map((item, i) => (
                <li key={item.id}>
                  <button
                    type="button"
                    aria-current={active === i ? "true" : undefined}
                    onClick={() => goTo(i)}
                    data-active={active === i ? "" : undefined}
                    className={cn(
                      "group/index relative flex min-h-11 w-full items-baseline gap-4 border-t border-line py-3 text-left",
                      "text-ink-muted data-active:text-ink",
                      "focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-focus",
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className="absolute -top-px left-0 h-px w-full origin-left scale-x-0 bg-accent transition-[scale] duration-(--dur-4) ease-out group-data-active/index:scale-x-100"
                    />
                    <span className="font-heading text-sm font-bold tabular-nums">
                      {ordinal(i + 1)}
                    </span>
                    <span className="font-medium">{item.title}</span>
                  </button>
                </li>
              ))}
            </ol>
          ) : null}
        </div>
      </div>
      <div
        className={cn(
          "col-span-12 flex flex-col",
          reading ? "gap-7" : "gap-[calc(var(--section-y)*0.6)]",
          right
            ? "lg:order-1 lg:col-span-5 lg:col-start-1"
            : reading
              ? "lg:col-span-8 lg:col-start-5"
              : "lg:col-span-6 lg:col-start-7",
        )}
      >
        {children}
      </div>
    </div>
  );
}
