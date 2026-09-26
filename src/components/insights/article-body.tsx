import type { ArticleBlock } from "@/content/types";

/**
 * Typed blocks set for reading: 68ch measure, 1.125rem body at 1.7, h2 in
 * Bricolage 700 with generous space above, --accent bullets. No MDX.
 */
export function ArticleBody({ blocks }: { blocks: ArticleBlock[] }) {
  return (
    <div
      data-article-body=""
      className="max-w-[68ch] text-[1.125rem] leading-[1.7] text-ink-2"
    >
      {blocks.map((block, index) => {
        switch (block.type) {
          case "p":
            return (
              <p key={index} className="mt-6 first:mt-0">
                {block.text}
              </p>
            );
          case "h2":
            return (
              <h2
                key={index}
                className="mt-14 font-heading text-[clamp(1.5rem,1.3rem+0.8vw,1.875rem)] leading-tight font-bold tracking-tight text-ink first:mt-0"
              >
                {block.text}
              </h2>
            );
          case "list":
            return (
              <ul key={index} className="mt-6 space-y-3">
                {block.items.map((item) => (
                  <li key={item} className="flex gap-4">
                    <span
                      aria-hidden="true"
                      className="mt-[0.7em] size-1.5 shrink-0 rounded-full bg-accent"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            );
          case "quote":
            return (
              <blockquote
                key={index}
                className="mt-10 border-l-2 border-accent pl-6 font-heading text-[1.375rem] leading-snug text-ink"
              >
                <p>{block.text}</p>
                {block.cite ? (
                  <footer className="mt-3 font-sans text-base text-ink-muted">
                    {block.cite}
                  </footer>
                ) : null}
              </blockquote>
            );
        }
      })}
    </div>
  );
}
