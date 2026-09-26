/*
 * A button that shows or hides the panel it controls: the accordion row of
 * the mobile menu and of the FAQ. The toggle is a CSS transition:
 * @starting-style fades and lifts the panel in, reduced motion shows it
 * at once.
 *
 *   <Disclosure id={panelId} open={open} onToggle={toggle} summary={label}>
 *     …panel…
 *   </Disclosure>
 */
import { Minus, Plus } from "lucide-react";
import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";

type DisclosureProps = {
  /** Id of the panel, referenced by aria-controls. */
  id: string;
  open: boolean;
  onToggle: () => void;
  summary: ReactNode;
  children: ReactNode;
  /** Wraps the button in a heading, as the accordion pattern expects. */
  heading?: "h2" | "h3" | "h4";
  headingClassName?: string;
  buttonClassName?: string;
  panelAs?: ElementType;
  panelClassName?: string;
};

export function Disclosure({
  id,
  open,
  onToggle,
  summary,
  children,
  heading: Heading,
  headingClassName,
  buttonClassName,
  panelAs: Panel = "div",
  panelClassName,
}: DisclosureProps) {
  const button = (
    <button
      type="button"
      aria-expanded={open}
      aria-controls={id}
      onClick={onToggle}
      className={cn(
        "flex w-full items-center justify-between gap-4 text-left",
        buttonClassName,
      )}
    >
      {summary}
      {open ? (
        <Minus aria-hidden="true" className="size-5 shrink-0" />
      ) : (
        <Plus aria-hidden="true" className="size-5 shrink-0" />
      )}
    </button>
  );

  return (
    <>
      {Heading ? (
        <Heading className={headingClassName}>{button}</Heading>
      ) : (
        button
      )}
      <Panel
        id={id}
        hidden={!open}
        className={cn(
          "transition-[opacity,translate] duration-(--dur-2) ease-out starting:-translate-y-2 starting:opacity-0",
          panelClassName,
        )}
      >
        {children}
      </Panel>
    </>
  );
}
