"use client";

import { useTheme } from "next-themes";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/hooks/use-media-query";
import {
  homeHeroRaster,
  homeHeroSlides,
  type ImageAsset,
} from "@/lib/brand/assets";
import { ScrollTrigger, useGSAP } from "@/lib/motion/gsap";
import { mobileSrcSet, srcSet } from "@/components/home/matter-sources";

type Theme = "light" | "dark";

// Each still holds 7s, the cross-fade takes 1.4s (CSS, --ease-inout).
const SLIDE_MS = 7000;
// The stills turn only while the hero is in place: once the copy starts
// leaving (scene unit 0.15, about 11vh), the current one stays for the dive.
const HERO_SCROLL = 0.1;

function RasterPicture({
  images,
  theme,
  deferred,
}: {
  images: readonly ImageAsset[];
  theme: Theme;
  deferred?: boolean;
}) {
  // A deferred picture receives its sources from MatterLayer once the page is idle.
  const sources = deferred
    ? {
        "data-srcset": srcSet(images),
        "data-mobile-srcset": mobileSrcSet(images),
      }
    : null;

  return (
    <picture
      data-theme-picture={theme}
      className={theme === "light" ? "dark:hidden" : "hidden dark:block"}
    >
      <source
        media="(max-width: 767px)"
        sizes="100vw"
        {...(sources
          ? { "data-srcset": sources["data-mobile-srcset"] }
          : { srcSet: mobileSrcSet(images) })}
      />
      {/* Plain img: the brand ships its own files, no re-encoding. */}
      <img
        alt=""
        sizes="100vw"
        width={1920}
        height={1080}
        decoding="async"
        {...(sources
          ? { "data-srcset": sources["data-srcset"] }
          : {
              srcSet: srcSet(images),
              src: images[1].src,
              // Only the visible theme is fetched; the preload link covers LCP.
              loading: "lazy" as const,
              fetchPriority: "high" as const,
            })}
        className="absolute inset-0 size-full"
      />
    </picture>
  );
}

/*
 * The incoming still fades in above the outgoing one, which only fades out
 * once covered: never a see-through midpoint.
 */
const slideClass =
  "absolute inset-0 opacity-0 transition-opacity delay-[1400ms] duration-[1400ms] ease-inout data-active:z-1 data-active:opacity-100 data-active:delay-0";

/**
 * The home matter: three 16:9 stills shown in turn (cross-fade), and for
 * each its macro, stacked at scale(1/3) around the zoom origin so the dive
 * lands on the macro of the still on screen (public/README.md). The first
 * still is the LCP; the others and the macros load once the page is idle.
 * Reduced motion: the first still only. The container always covers the
 * viewport without object-fit.
 */
export function MatterLayer() {
  const root = useRef<HTMLDivElement>(null);
  const heroInPlace = useRef(true);
  const { resolvedTheme } = useTheme();
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);
  const [loaded, setLoaded] = useState(false);

  // Deferred stills and macros: sources set once the page is idle, decoded before use.
  useEffect(() => {
    const layer = root.current;
    // Reduced motion shows the first still only, with no dive.
    if (!layer || reduced) return;
    let cancelled = false;
    const load = () => {
      if (cancelled) return;
      const decoding: Promise<void>[] = [];
      layer
        .querySelectorAll<HTMLPictureElement>("[data-deferred] picture")
        .forEach((picture) => {
          if (getComputedStyle(picture).display === "none") return;
          picture
            .querySelectorAll<HTMLSourceElement | HTMLImageElement>(
              "[data-srcset]",
            )
            .forEach((node) => {
              node.srcset = node.dataset.srcset ?? "";
              node.removeAttribute("data-srcset");
            });
          const img = picture.querySelector("img");
          if (img) decoding.push(img.decode().catch(() => {}));
        });
      void Promise.all(decoding).then(() => {
        if (!cancelled) setLoaded(true);
      });
    };
    const idle = () =>
      typeof window.requestIdleCallback === "function"
        ? window.requestIdleCallback(load, { timeout: 2500 })
        : window.setTimeout(load, 1200);
    if (document.readyState === "complete") idle();
    else window.addEventListener("load", idle, { once: true });
    return () => {
      cancelled = true;
      window.removeEventListener("load", idle);
    };
  }, [resolvedTheme, reduced]);

  // Whether the hero is still in place, from the page scroll.
  useGSAP(
    () => {
      const update = (self: ScrollTrigger) => {
        heroInPlace.current = self.scroll() < window.innerHeight * HERO_SCROLL;
      };
      ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: update,
        onRefresh: update,
      });
    },
    { scope: root },
  );

  // The turn: only once the stills are decoded, with the hero in place and
  // the tab visible; never under reduced motion.
  useEffect(() => {
    if (!loaded || reduced) return;
    const timer = window.setInterval(() => {
      if (!heroInPlace.current || document.hidden) return;
      setActive((current) => (current + 1) % homeHeroSlides.length);
    }, SLIDE_MS);
    return () => window.clearInterval(timer);
  }, [loaded, reduced]);

  return (
    <div
      ref={root}
      aria-hidden="true"
      className="absolute overflow-hidden"
      style={{
        width: "max(100vw, 177.78vh)",
        height: "max(56.25vw, 100vh)",
        left: "calc(50% - max(100vw, 177.78vh) / 2)",
        top: "calc(50% - max(56.25vw, 100vh) / 2)",
      }}
    >
      {/* Load: scale and opacity, around the centre. */}
      <div
        data-intro="matter"
        data-matter-intro=""
        className="absolute inset-0"
      >
        {/* Scroll: zoom around the imposed origin. */}
        <div
          data-matter-zoom=""
          className="absolute inset-0"
          style={{ transformOrigin: homeHeroRaster.zoom.origin }}
        >
          <div data-matter-large="" className="absolute inset-0">
            {homeHeroSlides.map((slide, index) => (
              <div
                key={index}
                data-matter-slide={index}
                data-active={index === active ? "" : undefined}
                data-deferred={index > 0 ? "" : undefined}
                className={slideClass}
              >
                <RasterPicture
                  images={slide.large.light}
                  theme="light"
                  deferred={index > 0}
                />
                <RasterPicture
                  images={slide.large.dark}
                  theme="dark"
                  deferred={index > 0}
                />
              </div>
            ))}
          </div>
          <div
            data-matter-macro=""
            className="absolute inset-0 hidden opacity-0 cine:block"
            style={{
              transformOrigin: homeHeroRaster.zoom.origin,
              transform: `scale(${1 / homeHeroRaster.zoom.scale})`,
            }}
          >
            {homeHeroSlides.map((slide, index) => (
              <div
                key={index}
                data-deferred=""
                data-active={index === active ? "" : undefined}
                className="absolute inset-0 opacity-0 data-active:opacity-100"
              >
                <RasterPicture
                  images={slide.macro.light}
                  theme="light"
                  deferred
                />
                <RasterPicture
                  images={slide.macro.dark}
                  theme="dark"
                  deferred
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
