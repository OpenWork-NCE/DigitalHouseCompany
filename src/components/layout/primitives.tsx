import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";
import { SectionNavEntry } from "@/components/chrome/page-sections";
import { cn, slugify } from "@/lib/utils";

type ContainerProps = {
  as?: ElementType;
  children: ReactNode;
  className?: string;
};

/** 1440px max, fluid gutter. */
export function Container({
  as: Tag = "div",
  children,
  className,
}: ContainerProps) {
  return <Tag className={cn("container-site", className)}>{children}</Tag>;
}

const tones = {
  default: "",
  pale: "bg-bg-pale",
  surface: "bg-surface",
  inverse: "tone-inverse",
} as const;

const spacings = {
  none: "",
  sm: "py-[calc(var(--section-y)*0.5)]",
  default: "py-(--section-y)",
  lg: "py-[calc(var(--section-y)*1.35)]",
} as const;

type SectionProps = Omit<ComponentPropsWithoutRef<"section">, "id"> & {
  tone?: keyof typeof tones;
  spacing?: keyof typeof spacings;
  id?: string;
  /** Wraps children in a Container; set false for full-bleed layouts. */
  contained?: boolean;
  /**
   * Lists the section in the page navigation under this label: its eyebrow
   * text, or its h2 cut to four words (navLabelOf). Without an id, one is
   * derived from the label.
   */
  navLabel?: string;
};

/** A page navigation label from a heading: four words at most. */
export function navLabelOf(title: string) {
  const words = title.trim().split(/\s+/);
  return words.length <= 4 ? title.trim() : `${words.slice(0, 4).join(" ")}…`;
}

export function Section({
  tone = "default",
  spacing = "default",
  id,
  contained = true,
  navLabel,
  className,
  children,
  ...props
}: SectionProps) {
  const sectionId =
    id ?? (navLabel ? `section-${slugify(navLabel)}` : undefined);
  return (
    <section
      id={sectionId}
      className={cn("relative", tones[tone], spacings[spacing], className)}
      {...props}
    >
      {navLabel && sectionId ? (
        <SectionNavEntry id={sectionId} label={navLabel} />
      ) : null}
      {contained ? <Container>{children}</Container> : children}
    </section>
  );
}

const headingSizes = {
  "display-xl": "type-display-xl",
  display: "type-display",
  h1: "type-h1",
  h2: "type-h2",
  h3: "type-h3",
} as const;

export type HeadingSize = keyof typeof headingSizes;

type HeadingProps = {
  /** Document level, independent from the visual size. */
  as?: "h1" | "h2" | "h3" | "h4" | "p";
  size?: HeadingSize;
  children: ReactNode;
  className?: string;
  id?: string;
};

export function Heading({
  as: Tag = "h2",
  size = "h2",
  children,
  className,
  id,
}: HeadingProps) {
  return (
    <Tag id={id} className={cn(headingSizes[size], className)}>
      {children}
    </Tag>
  );
}

export function headingClass(size: HeadingSize) {
  return headingSizes[size];
}

export function Eyebrow({
  children,
  className,
  as: Tag = "p",
}: {
  children: ReactNode;
  className?: string;
  as?: ElementType;
}) {
  return (
    <Tag className={cn("type-eyebrow text-ink-2", className)}>{children}</Tag>
  );
}

export function Lead({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <p className={cn("type-lead", className)}>{children}</p>;
}
