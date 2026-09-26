import { EuropeAfricaMapClient } from "@/components/about/europe-africa-map-client";
import { loadTrace } from "@/components/motion/draw-path";

/*
 * brand/maps/map-europe-afrique-*.svg draws its content through a zoom
 * (this transform, on its 800 x 800 viewBox) that the arc trace does not
 * carry: the same transform lays the trace exactly over the map's arc.
 */
const MAP_ZOOM = "translate(400 400) scale(3) translate(-440 -355)";

/** Server part: inlines the arc trace so DrawSVG can reach its path. */
export async function EuropeAfricaMap({
  labels,
}: {
  labels: { brussels: string; yaounde: string; europe: string; africa: string };
}) {
  const trace = (await loadTrace("brussels-yaounde-arc"))
    .replace(/<svg[^>]*>/, (open) => `${open}<g transform="${MAP_ZOOM}">`)
    .replace("</svg>", "</g></svg>");
  return <EuropeAfricaMapClient trace={trace} labels={labels} />;
}
