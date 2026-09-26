import { loadTrace } from "@/components/motion/draw-path";
import { ProcessDiagramClient } from "@/components/expertise/process-diagram-client";

/**
 * The sovereignty process. brand/diagrams/sovereignty-process-*.svg sets its
 * text as outlines, so the five cards are rebuilt in HTML at the file's
 * positions, with brand/traces/sovereignty-links.svg (same viewBox) drawing
 * the four links in the gaps. sovereignty-path.svg is never laid over cards.
 */
export async function ProcessDiagram(props: {
  eyebrow: string;
  title: string;
  steps: { title: string; text: string }[];
}) {
  const trace = await loadTrace("sovereignty-links");
  return <ProcessDiagramClient {...props} trace={trace} />;
}
