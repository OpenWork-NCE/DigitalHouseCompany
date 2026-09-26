import { preload } from "react-dom";
import { HomeScene } from "@/components/home/home-scene";
import { matterPreloads } from "@/components/home/matter-sources";
import type { HomeContent } from "@/content/types";
import { partners } from "@/content/registry";

/** The pinned scene of the home page: hero, proofs, dive into the matter, method. */
export function HomeCinematic({ content }: { content: HomeContent }) {
  // The wide still, fetched early for the system colour scheme. Chrome keeps
  // full-viewport images out of LCP; the server-rendered H1 is the LCP element.
  for (const { href, imageSrcSet, media } of matterPreloads) {
    preload(href, {
      as: "image",
      imageSrcSet,
      imageSizes: "100vw",
      fetchPriority: "high",
      media,
    });
  }

  return (
    <HomeScene
      hero={content.hero}
      partners={partners}
      proofs={content.proofs}
      plunge={content.plunge}
      method={content.method}
    />
  );
}
