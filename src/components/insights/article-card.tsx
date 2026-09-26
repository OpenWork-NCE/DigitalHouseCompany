import { ArrowRight } from "lucide-react";
import {
  cardArrow,
  cardFrame,
  cardImage,
  cardMediaCorners,
  stretchedLink,
} from "@/components/page/shared";
import { TransitionLink } from "@/components/transition/transition-link";
import { ThemedImage } from "@/components/ui/themed-image";
import type { ArticlePathname } from "@/i18n/routing";
import type { ThemedAsset } from "@/lib/brand/assets";
import { cn } from "@/lib/utils";

/**
 * Article card: 16:9 cover, category, date, title (h3), a two-line lead and
 * the reading time. `featured` lays it out horizontally for the hub's lead
 * story.
 */
export function ArticleCard({
  href,
  cover,
  category,
  date,
  isoDate,
  title,
  lead,
  readingTime,
  featured = false,
  linkLabel,
  headingLevel = "h3",
}: {
  href: ArticlePathname;
  cover: ThemedAsset;
  category: string;
  date: string;
  isoDate: string;
  title: string;
  lead: string;
  readingTime: string;
  featured?: boolean;
  /** Shown on the featured card only. */
  linkLabel?: string;
  headingLevel?: "h2" | "h3";
}) {
  const Heading = headingLevel;
  return (
    <article
      data-article-card=""
      className={cn(
        cardFrame,
        "flex h-full flex-col",
        featured && "lg:grid lg:grid-cols-12",
      )}
    >
      <div
        className={cn(
          "relative aspect-16/9 overflow-hidden border-line",
          featured
            ? "max-lg:rounded-t-[calc(var(--radius-lg)-1px)] max-lg:border-b lg:col-span-7 lg:rounded-l-[calc(var(--radius-lg)-1px)] lg:border-r"
            : cn("border-b", cardMediaCorners.top),
        )}
      >
        <ThemedImage
          asset={cover}
          alt=""
          fill
          sizes={
            featured
              ? "(min-width: 1024px) 55vw, 100vw"
              : "(min-width: 1024px) 30vw, (min-width: 768px) 50vw, 100vw"
          }
          className={cn("object-cover", cardImage)}
        />
      </div>
      <div
        className={cn(
          "flex flex-1 flex-col p-4.5 md:p-5",
          featured && "lg:col-span-5 lg:justify-center lg:p-7.5",
        )}
      >
        <p className="flex flex-wrap items-center gap-x-3 gap-y-1 type-small text-ink-muted">
          <span className="font-medium text-accent-text">{category}</span>
          <span aria-hidden="true">·</span>
          <time dateTime={isoDate}>{date}</time>
        </p>
        <Heading
          className={cn("mt-3 text-ink", featured ? "type-h2" : "type-h3")}
        >
          <TransitionLink href={href} className={stretchedLink}>
            {title}
          </TransitionLink>
        </Heading>
        <p className="mt-3 line-clamp-2 text-ink-2">{lead}</p>
        <p className="mt-auto flex items-center justify-between gap-4 pt-4.5 type-small text-ink-muted">
          <span>{readingTime}</span>
          {linkLabel ? (
            <span
              aria-hidden="true"
              className="inline-flex items-center gap-2 font-medium text-accent-text"
            >
              {linkLabel}
              <ArrowRight className={cardArrow} />
            </span>
          ) : (
            <ArrowRight
              aria-hidden="true"
              className={cn(cardArrow, "text-accent-text")}
            />
          )}
        </p>
      </div>
    </article>
  );
}
