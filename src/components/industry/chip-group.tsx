import { TagList } from "@/components/ui/tag-list";

/** A labelled set of chips: tools, compliance frameworks. */
export function ChipGroup({
  id,
  label,
  items,
}: {
  id: string;
  label: string;
  items: string[];
}) {
  return (
    <div role="group" aria-labelledby={id}>
      <h2 id={id} className="type-eyebrow text-ink-2">
        {label}
      </h2>
      <TagList items={items} className="mt-4.5" tagClassName="bg-surface" />
    </div>
  );
}
