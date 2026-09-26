"use client";

import Image from "next/image";
import { useRef } from "react";
import { logos } from "@/lib/brand/assets";
import { gsap, useGSAP } from "@/lib/motion/gsap";
import { CURTAIN_CLEAR_EVENT } from "@/lib/motion/media";
import { PRELOAD_STORAGE_KEY } from "@/lib/motion/preload";

export function PreloaderClient({ svg }: { svg: string }) {
  const root = useRef<HTMLDivElement>(null);
  const traces = useRef<HTMLDivElement>(null);
  const logo = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const html = document.documentElement;
      if (!html.hasAttribute("data-preload") || !root.current) return;

      try {
        sessionStorage.setItem(PRELOAD_STORAGE_KEY, "1");
      } catch {
        // Private mode: the preloader simply plays again next time.
      }

      const paths =
        traces.current?.querySelectorAll('[data-draw="true"]') ?? [];
      // The hero type only arrives once the boot film is over.
      const clear = () => {
        html.removeAttribute("data-preload");
        window.dispatchEvent(new Event(CURTAIN_CLEAR_EVENT));
      };

      // 1.1s draw, crossfade to the official symbol, 0.7s curtain: 1.8s in all.
      gsap
        .timeline({ onComplete: clear })
        .fromTo(
          paths,
          { drawSVG: "0%" },
          { drawSVG: "100%", duration: 0.95, stagger: 0.05, ease: "enter" },
          0,
        )
        .to(traces.current, { opacity: 0, duration: 0.3, ease: "ui" }, 0.8)
        .fromTo(
          logo.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.3, ease: "ui" },
          0.8,
        )
        .to(
          root.current,
          { yPercent: -100, duration: 0.7, ease: "curtain" },
          1.1,
        );
    },
    { scope: root },
  );

  return (
    <div
      ref={root}
      aria-hidden="true"
      className="preloader fixed inset-0 z-100 place-items-center bg-inverse-bg"
    >
      <div className="relative w-[min(44vw,15rem)]">
        <div
          ref={traces}
          className="[&>svg]:block [&>svg]:h-auto [&>svg]:w-full"
          dangerouslySetInnerHTML={{ __html: svg }}
        />
        <div ref={logo} className="absolute inset-0 opacity-0">
          <Image
            src={logos.symbol.white.src}
            width={logos.symbol.white.width}
            height={logos.symbol.white.height}
            alt=""
            unoptimized
            className="h-auto w-full"
          />
        </div>
      </div>
    </div>
  );
}
