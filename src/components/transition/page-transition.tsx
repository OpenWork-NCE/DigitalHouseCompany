"use client";

import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  type ReactNode,
} from "react";
import { useReducedMotion } from "@/hooks/use-media-query";
import { logos } from "@/lib/brand/assets";
import { gsap } from "@/lib/motion/gsap";
import { CURTAIN_CLEAR_EVENT } from "@/lib/motion/media";

type PageTransitionValue = {
  /** Covers the page, navigates to an already localized URL, then uncovers it. */
  navigate: (url: string) => void;
  /**
   * Navigates inside a View Transition: elements sharing a
   * view-transition-name morph (a case card's cover into the case hero),
   * the rest cross-fades. Falls back to navigate() without the API, and
   * under reduced motion (its 150ms fade).
   */
  morph: (url: string) => void;
};

const PageTransitionContext = createContext<PageTransitionValue>({
  navigate: () => {},
  morph: () => {},
});

type ViewTransitionDocument = Document & {
  startViewTransition?: (update: () => Promise<void>) => {
    finished: Promise<void>;
  };
};

export function usePageTransition() {
  return useContext(PageTransitionContext);
}

// Hard stop in case a navigation never commits (network error, same URL).
const SAFETY_MS = 6000;
// A View Transition's update must finish before the browser aborts it (~4s):
// past this, the morph settles on whatever is on screen.
const MORPH_MAX_MS = 2500;
// Longest wait for the incoming morph target's image to decode.
const DECODE_MAX_MS = 800;

/** Resolves once the images of the incoming morph targets are decoded. */
function morphTargetsReady() {
  const images = Array.from(
    document.querySelectorAll<HTMLImageElement>("[data-morph-target] img"),
  );
  return Promise.race([
    Promise.all(images.map((image) => image.decode().catch(() => undefined))),
    new Promise((resolve) => window.setTimeout(resolve, DECODE_MAX_MS)),
  ]);
}

// Load animations of the incoming page wait for this flag to drop.
const lowerCurtain = () =>
  document.documentElement.setAttribute("data-curtain", "");
const clearCurtain = () => {
  document.documentElement.removeAttribute("data-curtain");
  window.dispatchEvent(new Event(CURTAIN_CLEAR_EVENT));
};

export function PageTransitionProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const reduced = useReducedMotion();
  const curtain = useRef<HTMLDivElement>(null);
  const pending = useRef(false);
  const busy = useRef(false);
  const lastPathname = useRef(pathname);
  const safety = useRef<number | undefined>(undefined);
  const morphCommitted = useRef<(() => void) | null>(null);

  const reveal = useCallback(() => {
    const element = curtain.current;
    window.clearTimeout(safety.current);
    pending.current = false;
    if (!element) {
      busy.current = false;
      clearCurtain();
      return;
    }
    const finish = () => {
      gsap.set(element, { autoAlpha: 0, yPercent: 100 });
      busy.current = false;
      clearCurtain();
    };
    gsap.killTweensOf(element);
    if (reduced) {
      gsap.to(element, {
        autoAlpha: 0,
        duration: 0.15,
        ease: "none",
        onComplete: finish,
      });
    } else {
      gsap.to(element, {
        yPercent: -100,
        duration: 0.55,
        ease: "curtain",
        onComplete: finish,
      });
    }
  }, [reduced]);

  const navigate = useCallback(
    (url: string) => {
      const element = curtain.current;
      if (busy.current) return;
      if (!element) {
        router.push(url);
        return;
      }
      busy.current = true;
      lowerCurtain();
      const go = () => {
        pending.current = true;
        safety.current = window.setTimeout(reveal, SAFETY_MS);
        router.push(url);
      };
      gsap.killTweensOf(element);
      if (reduced) {
        gsap.fromTo(
          element,
          { autoAlpha: 0, yPercent: 0 },
          { autoAlpha: 1, duration: 0.15, ease: "none", onComplete: go },
        );
      } else {
        gsap.fromTo(
          element,
          { autoAlpha: 1, yPercent: 100 },
          { yPercent: 0, duration: 0.45, ease: "curtain", onComplete: go },
        );
      }
    },
    [reduced, reveal, router],
  );

  const morph = useCallback(
    (url: string) => {
      const doc = document as ViewTransitionDocument;
      if (reduced || !doc.startViewTransition) {
        navigate(url);
        return;
      }
      if (busy.current) return;
      busy.current = true;
      // Load animations of the incoming page wait for the morph to end.
      lowerCurtain();
      const transition = doc.startViewTransition(
        () =>
          new Promise<void>((resolve) => {
            const done = () => {
              window.clearTimeout(safety.current);
              morphCommitted.current = null;
              resolve();
            };
            morphCommitted.current = done;
            safety.current = window.setTimeout(done, MORPH_MAX_MS);
            router.push(url);
          }),
      );
      void transition.finished.finally(() => {
        busy.current = false;
        clearCurtain();
      });
    },
    [navigate, reduced, router],
  );

  // The new route has committed: let it paint once, then lift the curtain.
  useEffect(() => {
    if (pathname === lastPathname.current) return;
    lastPathname.current = pathname;
    if (morphCommitted.current) {
      // The View Transition snapshots the new page once this resolves: wait
      // for the hero image, so the cover morphs into a painted frame.
      const resolve = morphCommitted.current;
      void morphTargetsReady().then(() => resolve());
      return;
    }
    if (!pending.current) return;
    const frame = requestAnimationFrame(reveal);
    return () => cancelAnimationFrame(frame);
  }, [pathname, reveal]);

  // Browser back and forward only play the exit.
  useEffect(() => {
    const onPopState = () => {
      const element = curtain.current;
      if (!element || window.location.pathname === lastPathname.current) {
        return;
      }
      busy.current = true;
      pending.current = true;
      lowerCurtain();
      gsap.killTweensOf(element);
      gsap.set(element, { autoAlpha: 1, yPercent: 0 });
      window.clearTimeout(safety.current);
      safety.current = window.setTimeout(reveal, SAFETY_MS);
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, [reveal]);

  useEffect(() => () => window.clearTimeout(safety.current), []);

  const value = useMemo(() => ({ navigate, morph }), [navigate, morph]);

  return (
    <PageTransitionContext.Provider value={value}>
      {children}
      <div
        ref={curtain}
        aria-hidden="true"
        className="invisible fixed inset-0 z-95 grid translate-y-full place-items-center bg-inverse-bg opacity-0"
      >
        <Image
          src={logos.symbol.white.src}
          width={logos.symbol.white.width}
          height={logos.symbol.white.height}
          alt=""
          unoptimized
          className="h-auto w-18"
        />
      </div>
    </PageTransitionContext.Provider>
  );
}
