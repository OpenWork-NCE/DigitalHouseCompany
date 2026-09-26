import { loadTrace } from "@/components/motion/draw-path";
import { PreloaderClient } from "@/components/chrome/preloader-client";

/**
 * First visit of the session only. bootScript (lib/motion/preload) flags
 * html[data-preload] before first paint, never without JS nor under reduced
 * motion; the page itself is server rendered underneath.
 */
export async function Preloader() {
  const svg = await loadTrace("symbol-preload");
  return <PreloaderClient svg={svg} />;
}
