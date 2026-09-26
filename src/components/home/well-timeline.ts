import type { MethodWellKey } from "@/content/types";
import { gsap } from "@/lib/motion/gsap";

/** Scrubbed length of every well action, in scene units. */
export const WELL_DURATION = 0.5;

/**
 * The action a method mini-interface plays when its card enters, nested in
 * the scene's master timeline so scrolling back rewinds it. Hooks come from
 * method-wells.tsx: data-part for blocks, data-role for what switches state.
 * Each block moves with its own label, so nothing can drift apart.
 */
export function buildWellTimeline(root: Element, key: MethodWellKey) {
  const q = gsap.utils.selector(root);
  const parts = q("[data-part]");
  const tl = gsap.timeline({ defaults: { ease: "none" } });

  // The whole interface: a clip from the top, then its blocks.
  tl.fromTo(
    root,
    { clipPath: "inset(0% 0% 100% 0%)" },
    { clipPath: "inset(0% 0% 0% 0%)", duration: 0.35, ease: "curtain" },
    0,
  ).fromTo(
    parts,
    { opacity: 0, y: 12 },
    { opacity: 1, y: 0, duration: 0.25, stagger: 0.06 },
    0.1,
  );

  switch (key) {
    case "checklist":
      // Each box fills, then its tick is drawn, one after the other.
      q("[data-part]").forEach((row, index) => {
        const at = 0.35 + index * 0.12;
        tl.fromTo(
          row.querySelector('[data-role="box"]'),
          { opacity: 0 },
          { opacity: 1, duration: 0.05 },
          at,
        ).fromTo(
          row.querySelector('[data-role="check"]'),
          { drawSVG: "0%" },
          { drawSVG: "100%", duration: 0.1 },
          at + 0.03,
        );
      });
      break;
    case "prototype":
      // The build bar fills while the three checks light up in turn.
      tl.fromTo(
        q('[data-role="progress"]'),
        { scaleX: 0 },
        { scaleX: 1, duration: 0.55 },
        0.25,
      ).fromTo(
        q('[data-role="status"]'),
        { opacity: 0 },
        { opacity: 1, duration: 0.06, stagger: 0.16 },
        0.45,
      );
      break;
    case "curve":
      // Adoption drawn from pilot to daily use, points lit as it passes.
      tl.fromTo(
        q('[data-role="curve"]'),
        { drawSVG: "0%" },
        { drawSVG: "100%", duration: 0.55 },
        0.3,
      ).fromTo(
        q('[data-role="dot"]'),
        { opacity: 0 },
        { opacity: 1, duration: 0.06, stagger: 0.13 },
        0.3,
      );
      break;
    case "runbook":
      // Every step starts running, then turns green, one after the other.
      q('[data-role="running"]').forEach((running, index) => {
        const ok = q('[data-role="ok"]')[index];
        const at = 0.4 + index * 0.12;
        tl.fromTo(
          running,
          { opacity: 1 },
          { opacity: 0, duration: 0.06 },
          at,
        ).fromTo(ok, { opacity: 0 }, { opacity: 1, duration: 0.06 }, at);
      });
      break;
  }

  return tl.timeScale(tl.duration() / WELL_DURATION);
}
