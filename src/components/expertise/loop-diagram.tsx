import { loadTrace } from "@/components/motion/draw-path";
import { LoopDiagramClient } from "@/components/expertise/loop-diagram-client";

/**
 * The learning loop. brand/diagrams/learning-loop-*.svg sets its text as
 * outlines, so the five nodes are rebuilt in HTML at the file's positions
 * and brand/traces/learning-loop.svg is laid underneath with the same
 * viewBox: its links run centre to centre, the opaque nodes hide the ends.
 */
export async function LoopDiagram(props: {
  eyebrow: string;
  title: string;
  steps: { label: string; legend: string }[];
}) {
  const trace = await loadTrace("learning-loop");
  return <LoopDiagramClient {...props} trace={trace} />;
}
