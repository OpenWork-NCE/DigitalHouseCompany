"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { useReducedMotion } from "@/hooks/use-media-query";
import { gsap, ScrollTrigger } from "@/lib/motion/gsap";
import { CURTAIN_CLEAR_EVENT } from "@/lib/motion/media";

type SmoothScrollValue = {
  lenis: Lenis | null;
  /** Freezes page scroll (menus, modals), with or without Lenis. */
  stop: () => void;
  start: () => void;
};

const SmoothScrollContext = createContext<SmoothScrollValue>({
  lenis: null,
  stop: () => {},
  start: () => {},
});

export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
}

function refreshAfterPriorityImages() {
  const images = Array.from(
    document.querySelectorAll<HTMLImageElement>('img[fetchpriority="high"]'),
  ).filter((img) => !img.complete);
  if (images.length === 0) return Promise.resolve();
  return Promise.all(
    images.map(
      (img) =>
        new Promise<void>((resolve) => {
          img.addEventListener("load", () => resolve(), { once: true });
          img.addEventListener("error", () => resolve(), { once: true });
        }),
    ),
  );
}

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion();
  const pathname = usePathname();
  const [lenis, setLenis] = useState<Lenis | null>(null);

  useEffect(() => {
    if (reduced) return;

    const instance = new Lenis({ autoRaf: false });
    instance.on("scroll", ScrollTrigger.update);

    // One rAF for the whole site: GSAP's ticker drives Lenis.
    const tick = (time: number) => instance.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Scroll stays frozen under the first-visit preloader.
    const onPreloaderDone = () => instance.start();
    if (document.documentElement.hasAttribute("data-preload")) {
      instance.stop();
      window.addEventListener(CURTAIN_CLEAR_EVENT, onPreloaderDone, {
        once: true,
      });
    }

    // eslint-disable-next-line react-hooks/set-state-in-effect -- Lenis needs the DOM, so it can only exist after mount.
    setLenis(instance);

    return () => {
      window.removeEventListener(CURTAIN_CLEAR_EVENT, onPreloaderDone);
      gsap.ticker.remove(tick);
      instance.destroy();
      setLenis(null);
    };
  }, [reduced]);

  useEffect(() => {
    let cancelled = false;
    const refresh = () => {
      if (!cancelled) ScrollTrigger.refresh();
    };
    void document.fonts.ready.then(refresh);
    void refreshAfterPriorityImages().then(refresh);
    return () => {
      cancelled = true;
    };
  }, []);

  // Every route change starts at the top, with triggers measured afresh.
  useEffect(() => {
    lenis?.scrollTo(0, { immediate: true, force: true });
    const frame = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(frame);
  }, [pathname, lenis]);

  const value = useMemo<SmoothScrollValue>(
    () => ({
      lenis,
      stop: () => {
        if (lenis) lenis.stop();
        else document.documentElement.style.overflow = "hidden";
      },
      start: () => {
        if (lenis) lenis.start();
        else document.documentElement.style.removeProperty("overflow");
      },
    }),
    [lenis],
  );

  return (
    <SmoothScrollContext.Provider value={value}>
      {children}
    </SmoothScrollContext.Provider>
  );
}
