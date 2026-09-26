import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { Eyebrow, Section } from "@/components/layout/primitives";
import { TransitionLink } from "@/components/transition/transition-link";
import type { NavHref } from "@/components/layout/nav-types";

/**
 * Full-width link to the next practice, product or industry; the last one
 * leads back to the first. On desktop its media is uncovered (clip-path,
 * from the top) on hover or focus; on smaller screens it is always shown.
 *
 *   <NextLink label="Next product" name="Jurisis" href={…} media={<ThemedImage fill … />} />
 */
export function NextLink({
  label,
  name,
  href,
  media,
}: {
  label: string;
  name: string;
  href: NavHref;
  /** Fills a 16:9 frame: an image with `fill`, or a composed visual. */
  media: ReactNode;
}) {
  return (
    <Section spacing="sm" aria-label={label}>
      <TransitionLink
        href={href}
        data-next-link=""
        className="group grid-site items-center gap-y-4 border-t border-line pt-6 focus-visible:outline-offset-8"
      >
        <span className="col-span-12 block lg:col-span-7">
          <Eyebrow as="span">{label}</Eyebrow>
          <span className="mt-4.5 flex items-end gap-5">
            {/* Long single words ("Communication") may hyphenate on phones. */}
            <span className="min-w-0 type-display [overflow-wrap:anywhere] hyphens-auto text-ink">
              {name}
            </span>
            <ArrowRight
              aria-hidden="true"
              className="mb-[0.4em] size-8 shrink-0 text-accent-text transition-transform duration-(--dur-3) ease-ui group-hover:translate-x-2 md:size-10"
            />
          </span>
        </span>
        <span className="relative col-span-12 block aspect-16/9 overflow-hidden rounded-lg border border-line lg:col-span-5 lg:transition-[clip-path] lg:duration-500 lg:ease-out lg:[clip-path:inset(0_0_100%_0)] lg:group-hover:[clip-path:inset(0_0_0_0)] lg:group-focus-visible:[clip-path:inset(0_0_0_0)]">
          {media}
        </span>
      </TransitionLink>
    </Section>
  );
}
