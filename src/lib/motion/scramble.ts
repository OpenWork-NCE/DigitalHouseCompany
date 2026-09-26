import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";
import { gsap } from "@/lib/motion/gsap";

// Registered here, not in gsap.ts: only the sovereignty eyebrow uses it.
if (typeof window !== "undefined") gsap.registerPlugin(ScrambleTextPlugin);

export { ScrambleTextPlugin };
