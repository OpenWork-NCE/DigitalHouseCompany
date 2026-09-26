"use client";

import { useTranslations } from "next-intl";
import { useRef } from "react";
import { useMediaQuery, useReducedMotion } from "@/hooks/use-media-query";
import { gsap, useGSAP } from "@/lib/motion/gsap";
import { FINE_POINTER_QUERY } from "@/lib/motion/media";

const INTERACTIVE =
  'a[href], button:not(:disabled), [role="button"], input, select, textarea, label, summary, [data-cursor]';
const RING = 36;
// A magnetic element pulls the ring at most this far; the element itself moves 8px.
const PULL = 12;

/** Dot and ring cursor for fine pointers. Absent on touch and reduced motion. */
export function Cursor() {
  const fine = useMediaQuery(FINE_POINTER_QUERY);
  const reduced = useReducedMotion();
  if (!fine || reduced) return null;
  return <CursorLayer />;
}

function CursorLayer() {
  const t = useTranslations("Header");
  const root = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const html = document.documentElement;
      const parts = [dot.current, ring.current, label.current];
      if (parts.some((part) => !part)) return;
      html.setAttribute("data-cursor-active", "");

      gsap.set(parts, { xPercent: -50, yPercent: -50, x: -100, y: -100 });
      gsap.set(root.current, { autoAlpha: 0 });

      const dotX = gsap.quickTo(dot.current, "x", {
        duration: 0.12,
        ease: "power3",
      });
      const dotY = gsap.quickTo(dot.current, "y", {
        duration: 0.12,
        ease: "power3",
      });
      const ringX = gsap.quickTo([ring.current, label.current], "x", {
        duration: 0.45,
        ease: "power3",
      });
      const ringY = gsap.quickTo([ring.current, label.current], "y", {
        duration: 0.45,
        ease: "power3",
      });

      let state: "default" | "hover" | "view" = "default";
      const setState = (next: typeof state) => {
        if (next === state) return;
        state = next;
        root.current?.setAttribute("data-state", next);
        gsap.to(ring.current, {
          scale: next === "view" ? 88 / RING : next === "hover" ? 56 / RING : 1,
          duration: 0.35,
          ease: "enter",
        });
        gsap.to(label.current, {
          opacity: next === "view" ? 1 : 0,
          duration: 0.25,
          ease: "ui",
        });
        gsap.to(dot.current, {
          opacity: next === "view" ? 0 : 1,
          duration: 0.2,
          ease: "ui",
        });
      };

      let magnet: Element | null = null;
      const onMove = (event: PointerEvent) => {
        if (event.pointerType !== "mouse") return;
        let pullX = 0;
        let pullY = 0;
        if (magnet) {
          const rect = magnet.getBoundingClientRect();
          pullX = gsap.utils.clamp(
            -PULL,
            PULL,
            rect.left + rect.width / 2 - event.clientX,
          );
          pullY = gsap.utils.clamp(
            -PULL,
            PULL,
            rect.top + rect.height / 2 - event.clientY,
          );
        }
        dotX(event.clientX);
        dotY(event.clientY);
        ringX(event.clientX + pullX);
        ringY(event.clientY + pullY);
        gsap.to(root.current, {
          autoAlpha: 1,
          duration: 0.2,
          overwrite: "auto",
        });
      };
      const onOver = (event: PointerEvent) => {
        const target = event.target instanceof Element ? event.target : null;
        magnet = target?.closest("[data-magnetic]") ?? null;
        if (target?.closest('[data-cursor="view"]')) setState("view");
        else if (target?.closest(INTERACTIVE)) setState("hover");
        else setState("default");
      };
      const onLeave = () =>
        gsap.to(root.current, {
          autoAlpha: 0,
          duration: 0.2,
          overwrite: "auto",
        });

      window.addEventListener("pointermove", onMove, { passive: true });
      document.addEventListener("pointerover", onOver, { passive: true });
      document.documentElement.addEventListener("pointerleave", onLeave);

      return () => {
        html.removeAttribute("data-cursor-active");
        window.removeEventListener("pointermove", onMove);
        document.removeEventListener("pointerover", onOver);
        document.documentElement.removeEventListener("pointerleave", onLeave);
      };
    },
    { scope: root },
  );

  return (
    <div
      ref={root}
      aria-hidden="true"
      data-state="default"
      // The blend sits on this layer: a fixed layer with a z-index is its own
      // stacking context, so a blend on the children would only see transparency.
      className="group/cursor pointer-events-none fixed inset-0 z-110 mix-blend-difference data-[state=view]:mix-blend-normal"
    >
      <div
        ref={ring}
        className="absolute top-0 left-0 size-9 rounded-full border border-white group-data-[state=view]/cursor:border-transparent group-data-[state=view]/cursor:bg-accent"
      />
      <div
        ref={dot}
        className="absolute top-0 left-0 size-2 rounded-full bg-white"
      />
      <div
        ref={label}
        className="absolute top-0 left-0 text-xs font-medium tracking-wide text-accent-fg uppercase opacity-0"
      >
        {t("view")}
      </div>
    </div>
  );
}
