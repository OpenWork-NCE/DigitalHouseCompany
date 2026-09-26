"use client";

import { useTranslations } from "next-intl";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useHeader } from "@/components/layout/header-shell";
import { LocaleSwitcher } from "@/components/layout/locale-switcher";
import type { NavItem } from "@/components/layout/nav-types";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { useSmoothScroll } from "@/components/providers/smooth-scroll";
import { TransitionLink } from "@/components/transition/transition-link";
import { ButtonLink } from "@/components/ui/button-link";
import { Disclosure } from "@/components/ui/disclosure";
import { useMounted } from "@/hooks/use-media-query";
import { gsap, SplitText } from "@/lib/motion/gsap";
import { cn } from "@/lib/utils";

const APP_REGIONS = "[data-app-region]";

const reduced = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function setAppInert(inert: boolean) {
  document
    .querySelectorAll<HTMLElement>(APP_REGIONS)
    .forEach((element) => (element.inert = inert));
}

export function MobileMenu({
  items,
  className,
}: {
  items: NavItem[];
  className?: string;
}) {
  const t = useTranslations("Header");
  const mounted = useMounted();
  const pathname = usePathname();
  const panelId = useId();
  const { stop, start } = useSmoothScroll();
  const { setMenuOpen } = useHeader();

  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const timeline = useRef<gsap.core.Timeline | null>(null);
  const split = useRef<SplitText | null>(null);
  const openedFor = useRef(pathname);

  const show = useCallback(() => {
    const panel = panelRef.current;
    if (!panel) return;
    timeline.current?.kill();
    split.current?.revert();
    gsap.set(panel, { autoAlpha: 1 });

    if (reduced()) {
      gsap.fromTo(
        panel,
        { opacity: 0, yPercent: 0 },
        { opacity: 1, duration: 0.15 },
      );
      return;
    }

    const lines = panel.querySelectorAll<HTMLElement>("[data-menu-line]");
    const lineSplit = SplitText.create(lines, {
      type: "lines",
      mask: "lines",
      aria: "none",
    });
    split.current = lineSplit;
    timeline.current = gsap
      .timeline({ onComplete: () => lineSplit.revert() })
      .fromTo(
        panel,
        { yPercent: -100 },
        { yPercent: 0, duration: 0.7, ease: "curtain" },
      )
      .from(
        lineSplit.lines,
        { yPercent: 110, duration: 0.9, ease: "enter", stagger: 0.05 },
        0.35,
      )
      .from(
        panel.querySelectorAll("[data-menu-foot]"),
        { opacity: 0, y: 16, duration: 0.6, ease: "enter" },
        0.6,
      );
  }, []);

  const hide = useCallback((onDone: () => void) => {
    const panel = panelRef.current;
    if (!panel) return onDone();
    timeline.current?.kill();
    split.current?.revert();
    split.current = null;
    const finish = () => {
      gsap.set(panel, { autoAlpha: 0 });
      onDone();
    };
    if (reduced()) {
      gsap.to(panel, { opacity: 0, duration: 0.15, onComplete: finish });
      return;
    }
    gsap.to(panel, {
      yPercent: -100,
      duration: 0.6,
      ease: "curtain",
      onComplete: finish,
    });
  }, []);

  useEffect(
    () => () => {
      timeline.current?.kill();
      split.current?.revert();
    },
    [],
  );

  const openMenu = useCallback(() => {
    openedFor.current = window.location.pathname;
    setOpen(true);
    setMenuOpen(true);
    stop();
    setAppInert(true);
    show();
    requestAnimationFrame(() => closeRef.current?.focus());
  }, [setMenuOpen, show, stop]);

  const closeMenu = useCallback(
    (options: { animate?: boolean; restoreFocus?: boolean } = {}) => {
      const { animate = true, restoreFocus = true } = options;
      const done = () => {
        setOpen(false);
        setExpanded(null);
        setMenuOpen(false);
        setAppInert(false);
        start();
        if (restoreFocus) toggleRef.current?.focus();
      };
      if (animate) hide(done);
      else {
        if (panelRef.current) gsap.set(panelRef.current, { autoAlpha: 0 });
        done();
      }
    },
    [hide, setMenuOpen, start],
  );

  // A navigation from inside the menu closes it behind the page curtain.
  useEffect(() => {
    if (open && pathname !== openedFor.current) {
      closeMenu({ animate: false, restoreFocus: false });
    }
  }, [pathname, open, closeMenu]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeMenu();
        return;
      }
      // Focus trap: Tab wraps inside the panel, whatever sits outside it.
      if (event.key !== "Tab" || !panelRef.current) return;
      const focusable = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => element.offsetParent !== null);
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;
      const outside = !panelRef.current.contains(active);
      if (event.shiftKey && (active === first || outside)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (active === last || outside)) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, closeMenu]);

  useEffect(() => () => setAppInert(false), []);

  const panel = (
    <div
      ref={panelRef}
      id={panelId}
      role="dialog"
      aria-modal="true"
      aria-label={t("menu")}
      inert={!open}
      className="tone-inverse invisible fixed inset-0 z-70 flex flex-col overflow-y-auto opacity-0"
      data-lenis-prevent=""
    >
      <div className="container-site flex h-(--header-h) shrink-0 items-center justify-end">
        <button
          ref={closeRef}
          type="button"
          onClick={() => closeMenu()}
          className="inline-flex h-11 items-center rounded-full px-4 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-focus"
        >
          {t("close")}
        </button>
      </div>

      <nav className="container-site flex-1 py-6">
        <ul className="divide-y divide-line border-y border-line">
          {items.map((item) => {
            if (item.type === "link") {
              return (
                <li key={item.id}>
                  <TransitionLink
                    href={item.href}
                    className="flex min-h-16 items-center py-3 type-h2"
                  >
                    <span data-menu-line="">{item.label}</span>
                  </TransitionLink>
                </li>
              );
            }
            const isOpen = expanded === item.id;
            const listId = `${panelId}-${item.id}`;
            return (
              <li key={item.id}>
                <Disclosure
                  id={listId}
                  open={isOpen}
                  onToggle={() => setExpanded(isOpen ? null : item.id)}
                  summary={<span data-menu-line="">{item.label}</span>}
                  buttonClassName="min-h-16 py-3 type-h2"
                  panelAs="ul"
                  panelClassName="pb-5"
                >
                  {item.overview ? (
                    <li>
                      <TransitionLink
                        href={item.overview.href}
                        className="flex min-h-11 items-center text-lg font-medium"
                      >
                        {item.overview.label}
                      </TransitionLink>
                    </li>
                  ) : null}
                  {item.entries.map((entry) => (
                    <li key={entry.id}>
                      <TransitionLink
                        href={entry.href}
                        className="flex min-h-11 items-center text-lg text-ink-2 hover:text-ink"
                      >
                        {entry.title}
                      </TransitionLink>
                    </li>
                  ))}
                </Disclosure>
              </li>
            );
          })}
        </ul>
      </nav>

      <div
        data-menu-foot=""
        className="container-site flex shrink-0 flex-wrap items-center justify-between gap-4 pt-4 pb-[max(1.5rem,env(safe-area-inset-bottom))]"
      >
        <div className="flex items-center gap-2">
          <LocaleSwitcher />
          <ThemeToggle />
        </div>
        <ButtonLink href="/contact" size="sm">
          {t("bookCall")}
        </ButtonLink>
      </div>
    </div>
  );

  return (
    <>
      <button
        ref={toggleRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={openMenu}
        className={cn(
          "-mr-3 inline-flex h-11 min-w-11 items-center justify-center gap-2.5 rounded-full px-3 text-sm font-medium text-ink sm:mr-0 sm:px-4",
          "focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-focus",
          className,
        )}
      >
        <span aria-hidden="true" className="grid gap-1">
          <span className="block h-px w-4 bg-current" />
          <span className="block h-px w-4 bg-current" />
        </span>
        <span className="max-sm:sr-only">{t("menu")}</span>
      </button>
      {mounted ? createPortal(panel, document.body) : null}
    </>
  );
}
