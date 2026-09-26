import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

/**
 * Tags bordered with --line-strong, entering in a tight stagger (0.04):
 * the cross-cutting layer, frameworks, audiences, tools and compliance.
 *
 *   <TagList items={["AI Act", "GDPR"]} tagClassName="bg-surface" />
 */
export function TagList({
  items,
  className,
  tagClassName,
}: {
  items: readonly string[];
  className?: string;
  tagClassName?: string;
}) {
  return (
    <Reveal
      group
      as="ul"
      stagger={0.04}
      className={cn("flex flex-wrap gap-3", className)}
    >
      {items.map((item) => (
        <li
          key={item}
          className={cn(
            "rounded-sm border border-line-strong px-4 py-2.5 font-medium text-ink",
            tagClassName,
          )}
        >
          {item}
        </li>
      ))}
    </Reveal>
  );
}
