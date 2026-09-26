"use client";

/*
 * Filtered grid. Pills with aria-pressed pick a group; the choice lives
 * in the URL (?sector= or ?category=, through nuqs) and survives a reload.
 * On change: Flip.getState, the DOM updates, then Flip.from (stagger 0.03,
 * 0.8s, "enter"). Leaving cards fade to scale 0.95, entering ones grow from
 * it. The same nodes move; nothing is cloned. Reduced motion: the filter
 * applies at once.
 *
 *   <FlipGrid param="sector" layout="work" filters={…} items={[{ id, group, content }]} … />
 */
import { parseAsStringLiteral, useQueryState } from "nuqs";
import { Suspense, useLayoutEffect, useRef, type ReactNode } from "react";
import { Flip } from "@/lib/motion/flip";
import { gsap, useGSAP } from "@/lib/motion/gsap";
import { REDUCED_MOTION_QUERY } from "@/lib/motion/media";
import { cn } from "@/lib/utils";

export type FlipGridItem = {
  id: string;
  group: string;
  content: ReactNode;
};

type FlipGridProps = {
  param: "sector" | "category";
  /** Accessible name of the filter group. */
  label: string;
  allLabel: string;
  filters: { value: string; label: string }[];
  items: FlipGridItem[];
  /** work: 8 + 4 then 4 + 4 + 4 on desktop when unfiltered. articles: thirds. */
  layout: "work" | "articles";
};

type ViewProps = FlipGridProps & {
  active: string | null;
  onSelect?: (value: string | null) => void;
  gridRef?: React.Ref<HTMLUListElement>;
};

function itemClass(
  layout: FlipGridProps["layout"],
  position: number,
  filtered: boolean,
) {
  if (layout === "articles") return "";
  return !filtered && position === 0 ? "lg:col-span-8" : "lg:col-span-4";
}

function FlipGridView({
  label,
  allLabel,
  filters,
  items,
  layout,
  active,
  onSelect,
  gridRef,
}: ViewProps) {
  const options = [{ value: null, label: allLabel }, ...filters];
  let position = 0;

  return (
    <>
      <div
        role="group"
        aria-label={label}
        className="flex flex-wrap gap-2"
        data-flip-filters=""
      >
        {options.map((option) => {
          const pressed = option.value === active;
          return (
            <button
              key={option.value ?? "all"}
              type="button"
              aria-pressed={pressed}
              data-filter={option.value ?? "all"}
              onClick={() => onSelect?.(option.value)}
              className={cn(
                "inline-flex min-h-11 items-center rounded-full border px-5 text-sm font-medium",
                "transition-colors duration-(--dur-2) ease-ui",
                "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus",
                pressed
                  ? "border-ink bg-ink text-page"
                  : "border-line-strong text-ink hover:border-ink",
              )}
            >
              {option.label}
            </button>
          );
        })}
      </div>

      <ul
        ref={gridRef}
        data-flip-grid=""
        className={cn(
          "mt-5 grid gap-(--grid-gap) md:grid-cols-2",
          layout === "work" ? "lg:grid-cols-12" : "lg:grid-cols-3",
        )}
      >
        {items.map((item) => {
          const visible = active === null || item.group === active;
          const slot = visible ? position++ : -1;
          const wide = layout === "work" && active === null && slot === 0;
          return (
            <li
              key={item.id}
              data-flip-id={item.id}
              data-group={item.group}
              data-wide={wide ? "" : undefined}
              hidden={!visible}
              className={cn(
                "group/item",
                itemClass(layout, slot, active !== null),
              )}
            >
              {item.content}
            </li>
          );
        })}
      </ul>
    </>
  );
}

function FlipGridLive(props: FlipGridProps) {
  const values = props.filters.map((filter) => filter.value);
  const [active, setActive] = useQueryState(
    props.param,
    parseAsStringLiteral(values).withOptions({
      history: "replace",
      scroll: false,
    }),
  );
  const grid = useRef<HTMLUListElement>(null);
  const pending = useRef<{ state: Flip.FlipState; height: number } | null>(
    null,
  );
  const { contextSafe } = useGSAP({ scope: grid });

  const select = (value: string | null) => {
    if (value === active) return;
    const reduced = window.matchMedia(REDUCED_MOTION_QUERY).matches;
    if (!reduced && grid.current) {
      pending.current = {
        state: Flip.getState(grid.current.children),
        height: grid.current.offsetHeight,
      };
    }
    void setActive(value);
  };

  const play = contextSafe(
    (list: HTMLElement, state: Flip.FlipState, height: number) => {
      // The list keeps its former height while the cards move, so leaving
      // cards never slide over the next section; released at the end.
      gsap.set(list, { minHeight: height });
      Flip.from(state, {
        duration: 0.8,
        ease: "enter",
        stagger: 0.03,
        absoluteOnLeave: true,
        onComplete: () => {
          gsap.set(list, { clearProps: "minHeight" });
        },
        onEnter: (elements) =>
          gsap.fromTo(
            elements,
            { opacity: 0, scale: 0.95 },
            { opacity: 1, scale: 1, duration: 0.8, ease: "enter" },
          ),
        onLeave: (elements) =>
          gsap.to(elements, {
            opacity: 0,
            scale: 0.95,
            duration: 0.8,
            ease: "enter",
          }),
      });
    },
  );

  useLayoutEffect(() => {
    const flip = pending.current;
    const list = grid.current;
    pending.current = null;
    if (flip && list) play(list, flip.state, flip.height);
  }, [active, play]);

  return (
    <FlipGridView {...props} active={active} onSelect={select} gridRef={grid} />
  );
}

export function FlipGrid(props: FlipGridProps) {
  // The URL is read on the client; the server renders the unfiltered grid.
  return (
    <Suspense fallback={<FlipGridView {...props} active={null} />}>
      <FlipGridLive {...props} />
    </Suspense>
  );
}
