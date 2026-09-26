import { ArrowRight } from "lucide-react";
import {
  cardArrow,
  cardFrame,
  cardImage,
  cardMediaCorners,
  stretchedLink,
} from "@/components/page/shared";
import { TransitionLink } from "@/components/transition/transition-link";
import { WorkCover } from "@/components/work/work-cover";
import type { CaseCopy, WorkProject } from "@/content/types";
import { cn } from "@/lib/utils";

/**
 * Case study card: 4:3 cover (21:9 when it is the wide card of the /work
 * grid), industry, client, project title, three tags; compact on the home
 * strip (3:2 cover, no tags). Hover: the cover
 * settles to 1.04 in 700ms, the arrow slides, the cursor reads "View". The
 * link morphs the cover into the case hero where View Transitions exist.
 */
export function WorkCard({
  project,
  copy,
  industry,
  viewLabel,
  compact = false,
  className,
}: {
  project: WorkProject;
  copy: CaseCopy;
  industry: string;
  viewLabel: string;
  /** Home strip: 3:2 cover, no tags, a two-line title. */
  compact?: boolean;
  className?: string;
}) {
  return (
    <article
      data-cursor="view"
      data-work-card={project.slug}
      className={cn(cardFrame, "flex h-full flex-col", className)}
    >
      <div
        className={cn(
          "relative border-b border-line",
          compact
            ? "aspect-3/2"
            : "aspect-4/3 lg:group-data-wide/item:aspect-21/9",
          cardMediaCorners.top,
        )}
      >
        <WorkCover
          slug={project.slug}
          framing={project.cover}
          alt=""
          sizes={
            compact
              ? "(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw"
              : "(min-width: 1024px) 60vw, (min-width: 768px) 50vw, 100vw"
          }
          className={cardImage}
        />
      </div>
      <div
        className={cn(
          "flex flex-1 flex-col",
          compact ? "p-4 md:p-4.5" : "p-4.5 md:p-5",
        )}
      >
        <p className={cn("text-ink-muted", compact ? "text-xs" : "type-small")}>
          {industry}
        </p>
        <h3
          className={cn(
            "mt-2 text-ink",
            compact
              ? "font-heading text-lg leading-tight font-bold tracking-tight"
              : "type-h3",
          )}
        >
          <TransitionLink
            href={{ pathname: "/work/[slug]", params: { slug: project.slug } }}
            transition="morph"
            className={stretchedLink}
          >
            {copy.client}
          </TransitionLink>
        </h3>
        <p className={cn("mt-2 text-ink-2", compact && "line-clamp-2 text-sm")}>
          {copy.shortTitle}
        </p>
        {compact ? null : (
          <ul className="mt-4 flex flex-wrap gap-2">
            {copy.scope.slice(0, 3).map((tag) => (
              <li
                key={tag}
                className="rounded-full border border-line px-3 py-1 text-xs text-ink-2"
              >
                {tag}
              </li>
            ))}
          </ul>
        )}
        <span
          aria-hidden="true"
          className={cn(
            "mt-auto inline-flex items-center gap-2 font-medium text-accent-text",
            compact ? "pt-3 text-xs" : "pt-4.5 text-sm",
          )}
        >
          {viewLabel}
          <ArrowRight className={cardArrow} />
        </span>
      </div>
    </article>
  );
}
