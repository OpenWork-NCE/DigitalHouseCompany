import { Flip } from "gsap/Flip";
import { gsap } from "@/lib/motion/gsap";

// Registered here, not in gsap.ts: only the filtered grids of /work and
// /insights load it.
if (typeof window !== "undefined") gsap.registerPlugin(Flip);

export { Flip };
