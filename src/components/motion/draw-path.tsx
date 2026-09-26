import "server-only";

/*
 * Inlines a trace from public/brand/traces so DrawSVG can reach its paths.
 * Server Component: the SVG is read from disk, never loaded through <img>.
 *
 *   <DrawPath trace="brussels-yaounde-arc" className="absolute inset-0" />
 *   <DrawPath trace="learning-loop" mode="scrub" />
 */
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { cache } from "react";
import { traces, type TraceKey } from "@/lib/brand/assets";
import {
  DrawPathClient,
  type DrawPathMode,
} from "@/components/motion/draw-path-client";

export const loadTrace = cache(async (trace: TraceKey) => {
  const raw = await readFile(
    join(process.cwd(), "public", traces[trace]),
    "utf8",
  );
  return (
    raw
      .replace(/<\?xml[^>]*>\s*/, "")
      .replace(/<title>[\s\S]*?<\/title>/g, "")
      // Several instances may share a page, so ids would collide.
      .replace(/\sid="[^"]*"/g, "")
      .replace(/<svg([^>]*)>/, (_match, attributes: string) => {
        const kept = attributes
          .replace(/\s(width|height|role)="[^"]*"/g, "")
          .trim();
        return `<svg ${kept} aria-hidden="true" focusable="false">`;
      })
  );
});

type DrawPathProps = {
  trace: TraceKey;
  mode?: DrawPathMode;
  className?: string;
};

export async function DrawPath({
  trace,
  mode = "play",
  className,
}: DrawPathProps) {
  const svg = await loadTrace(trace);
  return <DrawPathClient svg={svg} mode={mode} className={className} />;
}
