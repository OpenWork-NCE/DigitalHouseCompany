"use client";

import {
  createContext,
  useCallback,
  useContext,
  useRef,
  type ReactNode,
  type RefObject,
} from "react";
import { ScrollTrigger, useGSAP } from "@/lib/motion/gsap";

type HeaderContextValue = {
  headerRef: RefObject<HTMLElement | null>;
  /** While a menu is open the header never hides. */
  setMenuOpen: (open: boolean) => void;
};

const HeaderContext = createContext<HeaderContextValue | null>(null);

export function useHeader() {
  const value = useContext(HeaderContext);
  if (!value) throw new Error("useHeader must be used inside <HeaderShell>");
  return value;
}

const SCROLLED_AT = 24;
const HIDE_AFTER = 160;

export function HeaderShell({ children }: { children: ReactNode }) {
  const headerRef = useRef<HTMLElement>(null);
  const menuOpen = useRef(false);

  const setMenuOpen = useCallback((open: boolean) => {
    menuOpen.current = open;
    const header = headerRef.current;
    if (!header) return;
    header.toggleAttribute("data-menu-open", open);
    if (open) header.removeAttribute("data-hidden");
  }, []);

  useGSAP(
    () => {
      const header = headerRef.current;
      if (!header) return;

      const update = (scroll: number, direction: number) => {
        header.setAttribute("data-scrolled", String(scroll > SCROLLED_AT));
        const pinned =
          menuOpen.current ||
          header.matches(":focus-within") ||
          scroll <= HIDE_AFTER;
        if (pinned || direction < 0) header.removeAttribute("data-hidden");
        else if (direction > 0) header.setAttribute("data-hidden", "");
      };

      ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: (self) => update(self.scroll(), self.direction),
        onRefresh: (self) => update(self.scroll(), 0),
      });

      const onFocusIn = () => header.removeAttribute("data-hidden");
      header.addEventListener("focusin", onFocusIn);
      return () => header.removeEventListener("focusin", onFocusIn);
    },
    { scope: headerRef },
  );

  return (
    <HeaderContext.Provider value={{ headerRef, setMenuOpen }}>
      <header
        ref={headerRef}
        data-scrolled="false"
        data-app-region=""
        className="group/header sticky top-0 z-50 transition-[translate] duration-(--dur-3) ease-out data-hidden:-translate-y-full"
      >
        {/*
         * Always the page colour: the sticky footer sits behind the header's
         * slot in the flow and must never show through. Only the rule appears
         * once scrolled.
         */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-page"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-line opacity-0 transition-opacity duration-(--dur-3) ease-out group-data-[menu-open]/header:opacity-100 group-data-[scrolled=true]/header:opacity-100"
        />
        {children}
        {/*
         * Slot for page-level indicators such as ReadingProgress, hung from
         * the header's bottom edge: it follows the header, and stays on
         * screen, at the very top, while the header is tucked away.
         */}
        <div
          data-header-progress=""
          className="pointer-events-none absolute inset-x-0 top-full"
        />
      </header>
    </HeaderContext.Provider>
  );
}
