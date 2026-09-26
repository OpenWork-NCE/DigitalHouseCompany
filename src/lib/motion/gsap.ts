import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

/*
 * Only what every page may need is registered here:
 * ScrollTrigger, SplitText, DrawSVG, CustomEase. Flip and ScrambleText live
 * in their own modules (flip.ts, scramble.ts), loaded by the pages that use
 * them.
 */
if (typeof window !== "undefined") {
  gsap.registerPlugin(
    useGSAP,
    ScrollTrigger,
    SplitText,
    DrawSVGPlugin,
    CustomEase,
  );

  // Same curves as --ease-out, --ease-inout and --ease-ui in globals.css.
  CustomEase.create("enter", "0.16, 1, 0.3, 1");
  CustomEase.create("curtain", "0.76, 0, 0.24, 1");
  CustomEase.create("ui", "0.2, 0, 0, 1");

  ScrollTrigger.defaults({
    toggleActions: "play none none reverse",
    invalidateOnRefresh: true,
  });

  // Read-only diagnostic for e2e: live triggers, to catch orphans after a
  // client navigation.
  (window as Window & { __dhcTriggerCount?: () => number }).__dhcTriggerCount =
    () => ScrollTrigger.getAll().length;
}

export { CustomEase, DrawSVGPlugin, gsap, ScrollTrigger, SplitText, useGSAP };
