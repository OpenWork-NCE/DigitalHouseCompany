"use client";

import { useSyncExternalStore } from "react";
import { REDUCED_MOTION_QUERY } from "@/lib/motion/media";

/**
 * Subscribes to a media query. The server snapshot is `serverValue`, so
 * motion-only UI can default to "off" and appear after hydration.
 */
export function useMediaQuery(query: string, serverValue = false) {
  return useSyncExternalStore(
    (onChange) => {
      const media = window.matchMedia(query);
      media.addEventListener("change", onChange);
      return () => media.removeEventListener("change", onChange);
    },
    () => window.matchMedia(query).matches,
    () => serverValue,
  );
}

/** True when the visitor prefers reduced motion. Assumed true on the server. */
export function useReducedMotion() {
  return useMediaQuery(REDUCED_MOTION_QUERY, true);
}

const noopSubscribe = () => () => {};

/** False during SSR and hydration, true once mounted on the client. */
export function useMounted() {
  return useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );
}
