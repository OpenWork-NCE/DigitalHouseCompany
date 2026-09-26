"use client";

/*
 * Page navigation: a pill, fixed bottom right, level 2. Its first part is
 * the page contents: an icon, "03 / 07" and the current section's name, so
 * the visitor sees at once that the page can be crossed faster; it opens the
 * panel. Its second part goes back to the top, circled by the progress
 * through the whole page (scrub). It appears once the first screen is
 * behind (opacity and scale 0.8 to 1, 400ms, CSS) and hides again at the
 * top, under the menus, the preloader and the page curtain (globals.css,
 * [data-page-nav]).
 *
 * The panel lists the sections registered through Section navLabel
 * (page-sections.tsx). Fine pointers open it on hover (120ms intent), on a
 * click or on keyboard focus and close it 200ms after the pointer leaves.
 * Touch: a tap on the contents opens or closes it as a sheet; a tap outside
 * or Escape closes it. The active section follows one ScrollTrigger per
 * section (top 40% to bottom 40%, onToggle); its progress fills a bar under
 * its label. A row scrolls there through Lenis (1.2s, header offset), then
 * focuses the section's heading. Reduced motion: no animation, an instant
 * jump.
 */
import { ArrowUp, ChevronUp, TableOfContents } from "lucide-react";
import { useTranslations } from "next-intl";
import { usePathname } from "next/navigation";
import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
} from "react";
import { usePageSections } from "@/components/chrome/page-sections";
import { useSmoothScroll } from "@/components/providers/smooth-scroll";
import { useMediaQuery, useReducedMotion } from "@/hooks/use-media-query";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/motion/gsap";
import { cn, ordinal } from "@/lib/utils";

const OPEN_INTENT_MS = 120;
const CLOSE_DELAY_MS = 200;
const SCROLL_DURATION = 1.2;
const FINE_QUERY = "(pointer: fine) and (hover: hover)";

// Soft ease-out, the same family as "enter".
const easeOutQuart = (t: number) => 1 - Math.pow(1 - t, 4);

function headerHeight() {
  const value = parseFloat(
    getComputedStyle(document.documentElement).getPropertyValue("--header-h"),
  );
  return Number.isFinite(value) ? value : 72;
}

/** A pinned chapter sits in a pin spacer that keeps its place in the flow. */
function flowAnchor(element: HTMLElement) {
  const parent = element.parentElement;
  return parent?.classList.contains("pin-spacer") ? parent : element;
}

function headingOf(element: HTMLElement) {
  const heading = element.querySelector<HTMLElement>("h1, h2") ?? element;
  if (!heading.hasAttribute("tabindex")) heading.setAttribute("tabindex", "-1");
  return heading;
}

export function BackToTop() {
  const t = useTranslations("PageNav");
  const sections = usePageSections();
  const pathname = usePathname();
  const reduced = useReducedMotion();
  const fine = useMediaQuery(FINE_QUERY);
  const { lenis } = useSmoothScroll();
  const panelId = useId();

  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLOListElement>(null);
  const dot = useRef<HTMLSpanElement>(null);
  const openTimer = useRef<number | undefined>(undefined);
  const closeTimer = useRef<number | undefined>(undefined);
  // Focus given back on close must not reopen the panel.
  const returningFocus = useRef(false);

  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState<number | null>(null);

  const clearTimers = () => {
    window.clearTimeout(openTimer.current);
    window.clearTimeout(closeTimer.current);
  };

  const close = useCallback((restoreFocus = false) => {
    window.clearTimeout(openTimer.current);
    window.clearTimeout(closeTimer.current);
    setOpen(false);
    setHovered(null);
    if (restoreFocus) {
      returningFocus.current = true;
      button.current?.focus();
      returningFocus.current = false;
    }
  }, []);

  // Visibility after the first screen, and the ring's progress through the page.
  useGSAP(
    () => {
      const ring = root.current?.querySelector<SVGElement>("[data-page-ring]");
      ScrollTrigger.create({
        start: () => window.innerHeight,
        end: "max",
        // Progress, not toggles: a jump straight to the end fires no toggle,
        // and the button stays at the very bottom.
        onUpdate: (self) => setVisible(self.progress > 0),
        onRefresh: (self) => setVisible(self.progress > 0),
      });
      if (ring) {
        gsap.fromTo(
          ring,
          { "--progress": 0 },
          {
            "--progress": 1,
            ease: "none",
            scrollTrigger: { start: 0, end: "max", scrub: true },
          },
        );
      }
    },
    { scope: root },
  );

  // One trigger per registered section: the active one and its progress.
  useGSAP(
    () => {
      const bars = Array.from(
        list.current?.querySelectorAll<HTMLElement>("[data-nav-progress]") ??
          [],
      );
      sections.forEach((section, index) => {
        const setScale = bars[index]
          ? gsap.quickSetter(bars[index], "scaleX")
          : null;
        ScrollTrigger.create({
          trigger: flowAnchor(section.element),
          start: "top 40%",
          end: "bottom 40%",
          onToggle: (self) => {
            if (self.isActive) setActive(index);
          },
          onUpdate: (self) => setScale?.(self.progress),
          onRefresh: (self) => {
            setScale?.(self.progress);
            if (self.isActive) setActive(index);
          },
        });
      });
    },
    { scope: root, dependencies: [sections], revertOnUpdate: true },
  );

  // A new page starts closed, on its first section.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reset on route change
    setActive(0);
    close();
  }, [pathname, close]);

  // Hidden at the top: the panel goes with the button.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- follows the trigger
    if (!visible) close();
  }, [visible, close]);

  // The rail's dot sits on the hovered row, or on the active one.
  const target = hovered ?? active;
  useLayoutEffect(() => {
    const row =
      list.current?.querySelectorAll<HTMLElement>("[data-nav-row]")[target];
    if (!row || !dot.current) return;
    const y = row.offsetTop + row.offsetHeight / 2;
    dot.current.style.transform = `translate3d(0, ${y}px, 0)`;
  }, [target, open, sections]);

  // Long lists: keep the active row in view inside the panel.
  useLayoutEffect(() => {
    const scroller = list.current?.parentElement;
    const row =
      list.current?.querySelectorAll<HTMLElement>("[data-nav-row]")[active];
    if (!open || !scroller || !row) return;
    const top = row.offsetTop;
    const bottom = top + row.offsetHeight;
    if (top < scroller.scrollTop) scroller.scrollTo({ top });
    else if (bottom > scroller.scrollTop + scroller.clientHeight)
      scroller.scrollTo({ top: bottom - scroller.clientHeight });
  }, [active, open]);

  // A tap or click outside, or Escape wherever the focus is, closes it.
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) close();
    };
    const onEscape = (event: globalThis.KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (root.current?.contains(document.activeElement)) return;
      close();
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onEscape);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onEscape);
    };
  }, [open, close]);

  useEffect(() => () => clearTimers(), []);

  function scrollToY(y: number, onDone: () => void) {
    if (lenis && !reduced) {
      lenis.scrollTo(y, {
        duration: SCROLL_DURATION,
        easing: easeOutQuart,
        force: true,
        onComplete: onDone,
      });
    } else {
      if (lenis) lenis.scrollTo(y, { immediate: true, force: true });
      else window.scrollTo({ top: y, behavior: "instant" });
      onDone();
    }
  }

  function goToSection(index: number) {
    const section = sections[index];
    if (!section) return;
    const anchor = flowAnchor(section.element);
    const y = Math.max(
      0,
      anchor.getBoundingClientRect().top + window.scrollY - headerHeight(),
    );
    close();
    scrollToY(y, () =>
      headingOf(section.element).focus({ preventScroll: true }),
    );
  }

  function goToTop() {
    close();
    const first = sections[0];
    scrollToY(0, () => {
      if (first) headingOf(first.element).focus({ preventScroll: true });
      else
        document.getElementById("main-content")?.focus({ preventScroll: true });
    });
  }

  // Fine pointers: hover intent in, delayed close out.
  const onPointerEnter = () => {
    if (!fine) return;
    window.clearTimeout(closeTimer.current);
    if (!open) {
      openTimer.current = window.setTimeout(
        () => setOpen(true),
        OPEN_INTENT_MS,
      );
    }
  };
  const onPointerLeave = () => {
    if (!fine) return;
    window.clearTimeout(openTimer.current);
    closeTimer.current = window.setTimeout(() => {
      if (!root.current?.matches(":focus-within")) close();
    }, CLOSE_DELAY_MS);
  };

  const items = () =>
    Array.from(
      root.current?.querySelectorAll<HTMLElement>("[data-nav-item]") ?? [],
    );

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape" && open) {
      event.preventDefault();
      close(true);
      return;
    }
    const keys = ["ArrowDown", "ArrowUp", "Home", "End"];
    if (!keys.includes(event.key)) return;
    const all = items();
    if (all.length === 0) return;
    event.preventDefault();
    if (!open) setOpen(true);
    const current = all.indexOf(document.activeElement as HTMLElement);
    let next: number;
    if (event.key === "Home") next = 0;
    else if (event.key === "End") next = all.length - 1;
    else if (current === -1)
      next = event.key === "ArrowUp" ? all.length - 1 : 0;
    else
      next =
        (current + (event.key === "ArrowDown" ? 1 : -1) + all.length) %
        all.length;
    // The panel may still be inert for one frame after opening.
    requestAnimationFrame(() => all[next]?.focus());
  };

  const rowClass = cn(
    "group/row relative flex w-full items-start gap-3 rounded-sm py-2.5 pr-3 pl-7 text-left transition-colors duration-(--dur-2) ease-ui",
    "text-ink-2 hover:bg-accent-soft hover:text-ink focus-visible:bg-accent-soft focus-visible:text-ink",
    "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-focus",
    !fine && "min-h-12 items-center",
  );

  return (
    <div
      ref={root}
      data-page-nav=""
      data-visible={visible ? "" : undefined}
      data-open={open ? "" : undefined}
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
      onKeyDown={onKeyDown}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          if (!root.current?.matches(":hover")) close();
        }
      }}
      className={cn(
        "fixed right-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-45 md:right-6 md:bottom-[calc(1.5rem+env(safe-area-inset-bottom))]",
        "invisible scale-80 opacity-0 transition-[opacity,scale,visibility] duration-400 ease-out",
        "data-visible:visible data-visible:scale-100 data-visible:opacity-100",
        "origin-bottom-right",
      )}
    >
      {/*
       * A pill in two parts: the page contents (where you are, and that you
       * can jump further down), then back to top, circled by the progress.
       */}
      <div className="flex items-stretch rounded-full bg-surface text-ink elev-2">
        {sections.length > 0 ? (
          <>
            <button
              ref={button}
              type="button"
              aria-label={t("contentsLabel", {
                current: active + 1,
                total: sections.length,
                label: sections[active]?.label ?? "",
              })}
              aria-expanded={open}
              aria-controls={panelId}
              data-page-nav-button=""
              onClick={() => {
                clearTimers();
                setOpen((current) => (fine ? true : !current));
              }}
              onFocus={(event) => {
                if (returningFocus.current) return;
                if (fine && event.currentTarget.matches(":focus-visible")) {
                  clearTimers();
                  setOpen(true);
                }
              }}
              className="flex h-13 min-w-0 items-center gap-2.5 rounded-l-full pr-3 pl-4.5 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-focus"
            >
              <TableOfContents
                aria-hidden="true"
                className="size-4 shrink-0 text-accent-text"
              />
              <span
                aria-hidden="true"
                className="font-heading text-sm font-bold whitespace-nowrap tabular-nums"
              >
                {ordinal(active + 1)}
                <span className="text-ink-muted">
                  {" / "}
                  {ordinal(sections.length)}
                </span>
              </span>
              <span
                aria-hidden="true"
                className="hidden max-w-44 truncate text-sm text-ink-2 md:block"
              >
                {sections[active]?.label}
              </span>
              <ChevronUp
                aria-hidden="true"
                className="size-4 shrink-0 text-ink-muted transition-transform duration-(--dur-2) ease-ui in-data-open:rotate-180"
              />
            </button>
            <span aria-hidden="true" className="my-3 w-px shrink-0 bg-line" />
          </>
        ) : null}
        <button
          type="button"
          aria-label={t("backToTop")}
          data-page-nav-top=""
          onClick={goToTop}
          className="relative grid size-13 shrink-0 place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-focus"
        >
          <svg
            aria-hidden="true"
            data-page-ring=""
            viewBox="0 0 52 52"
            className="pointer-events-none absolute inset-0 -rotate-90 [--progress:0]"
          >
            <circle
              cx="26"
              cy="26"
              r="24"
              fill="none"
              stroke="var(--line)"
              strokeWidth="2"
            />
            <circle
              cx="26"
              cy="26"
              r="24"
              fill="none"
              stroke="var(--accent)"
              strokeWidth="2"
              pathLength={1}
              strokeDasharray="1"
              style={{ strokeDashoffset: "calc(1 - var(--progress))" }}
            />
          </svg>
          <ArrowUp aria-hidden="true" className="size-5" />
        </button>
      </div>

      <nav
        id={panelId}
        aria-label={t("label")}
        inert={!open}
        data-page-nav-panel=""
        className={cn(
          "absolute right-0 bottom-[calc(100%+0.75rem)] rounded-md bg-surface elev-2",
          fine ? "w-70" : "w-[min(20rem,calc(100vw-2rem))]",
          // Opens from the bottom edge; the open clip leaves room for the
          // shadow. Visible at once on opening (its rows take the focus
          // right away), hidden only once the closing clip has run.
          "invisible [clip-path:inset(100%_0_0_0)] [transition:clip-path_400ms_var(--ease-out),visibility_0s_linear_400ms]",
          "in-data-open:visible in-data-open:[clip-path:inset(-2rem_-2rem_-4rem_-2rem)] in-data-open:[transition:clip-path_400ms_var(--ease-out),visibility_0s]",
        )}
      >
        <p className="px-4 pt-4 pb-2 type-small text-ink-muted">
          {t("onThisPage")}
        </p>
        <div
          data-lenis-prevent=""
          className="relative max-h-[60vh] overflow-y-auto overscroll-contain px-2"
        >
          <ol
            ref={list}
            className="relative"
            onPointerLeave={() => setHovered(null)}
          >
            {/* The rail, and its dot on the active (or hovered) row. */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-3 bottom-3 left-3.5 z-1 w-px bg-line"
            />
            <span
              ref={dot}
              aria-hidden="true"
              className="pointer-events-none absolute top-0 left-3.5 z-1 -mt-1 -ml-[3.5px] size-2 rounded-full bg-accent transition-transform duration-(--dur-2) ease-ui"
            />
            {sections.map((section, index) => {
              const isActive = index === active;
              return (
                <li
                  key={section.id}
                  data-nav-row=""
                  className="nav-row"
                  style={{ "--i": index } as CSSProperties}
                  onPointerEnter={() => setHovered(index)}
                >
                  <a
                    href={`#${section.id}`}
                    data-nav-item=""
                    aria-current={isActive ? "location" : undefined}
                    onClick={(event) => {
                      event.preventDefault();
                      goToSection(index);
                    }}
                    className={cn(rowClass, isActive && "text-ink")}
                  >
                    <span className="pt-px font-heading text-xs font-bold text-accent-text tabular-nums">
                      {ordinal(index + 1)}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span
                        className={cn(
                          "block text-sm leading-snug",
                          isActive && "font-medium",
                        )}
                      >
                        {section.label}
                      </span>
                      <span
                        aria-hidden="true"
                        className={cn(
                          "mt-1.5 block h-px w-full bg-line",
                          isActive ? "opacity-100" : "hidden",
                        )}
                      >
                        <span
                          data-nav-progress=""
                          className="block h-px w-full origin-left scale-x-0 bg-accent"
                        />
                      </span>
                    </span>
                  </a>
                </li>
              );
            })}
          </ol>
        </div>
        <div
          className="nav-row mt-2 border-t border-line p-2"
          style={{ "--i": sections.length } as CSSProperties}
        >
          <button
            type="button"
            data-nav-item=""
            onClick={goToTop}
            className={cn(rowClass, "items-center pl-3 font-medium text-ink")}
          >
            <ArrowUp aria-hidden="true" className="size-4 shrink-0" />
            {t("backToTop")}
          </button>
        </div>
      </nav>
    </div>
  );
}
