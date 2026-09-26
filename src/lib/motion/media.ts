/*
 * Shared gsap.matchMedia conditions. Every primitive branches on these so
 * reduced motion always lands directly on the final state.
 *
 *   const mm = gsap.matchMedia();
 *   mm.add(motionConditions, (context) => {
 *     const { reduced, desktop } = readConditions(context);
 *     if (reduced) return gsap.set(el, finalState);
 *     ...
 *   });
 */
export const motionConditions = {
  desktop: "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
  mobile: "(max-width: 767px) and (prefers-reduced-motion: no-preference)",
  reduced: "(prefers-reduced-motion: reduce)",
} as const;

/**
 * The 1024px split used by sticky chapters (StickySideCopy, FeatureShowcase):
 * a sticky column above it, a plain stack below it or under reduced motion.
 */
export const stickyConditions = {
  wide: "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
  narrow: "(max-width: 1023px) and (prefers-reduced-motion: no-preference)",
  reduced: "(prefers-reduced-motion: reduce)",
} as const;

export type MotionConditions = Record<keyof typeof motionConditions, boolean>;

export function readConditions(context: gsap.Context): MotionConditions {
  const conditions = context.conditions ?? {};
  return {
    desktop: Boolean(conditions.desktop),
    mobile: Boolean(conditions.mobile),
    reduced: Boolean(conditions.reduced),
  };
}

export const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
export const FINE_POINTER_QUERY =
  "(pointer: fine) and (hover: hover) and (min-width: 768px)";

export const CURTAIN_CLEAR_EVENT = "dhc:curtain-clear";

/**
 * True while the preloader or the page transition covers the page. Both set
 * an attribute on <html> and dispatch CURTAIN_CLEAR_EVENT once fully lifted.
 */
export function curtainDown() {
  if (typeof document === "undefined") return false;
  const html = document.documentElement;
  return html.hasAttribute("data-preload") || html.hasAttribute("data-curtain");
}

/** Resolves when no curtain covers the page (preloader or page transition). */
export function whenCurtainClear(): Promise<void> {
  if (!curtainDown()) return Promise.resolve();
  return new Promise((resolve) => {
    const check = () => {
      if (curtainDown()) return;
      window.removeEventListener(CURTAIN_CLEAR_EVENT, check);
      resolve();
    };
    window.addEventListener(CURTAIN_CLEAR_EVENT, check);
  });
}

/**
 * Runs `build` inside the matchMedia context once the curtain is clear, so
 * load animations never play hidden underneath it. Returns the cleanup.
 */
export function afterCurtain(context: gsap.Context, build: () => void) {
  let cancelled = false;
  void whenCurtainClear().then(() => {
    if (!cancelled) context.add(build);
  });
  return () => {
    cancelled = true;
  };
}
