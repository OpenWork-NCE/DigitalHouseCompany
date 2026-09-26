import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { Magnetic } from "@/components/motion/magnetic";
import { cn } from "@/lib/utils";

/*
 * primary and secondary fill with a disc rising from the bottom edge
 * (::before, scaled 0 to 1.15). ghost draws its underline from the left.
 */
const buttonVariants = cva(
  [
    "group/button relative isolate inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 font-medium whitespace-nowrap select-none",
    "transition-[scale] ease-ui active:scale-[0.96]",
    "focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-focus",
    "disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0",
  ],
  {
    variants: {
      variant: {
        primary: [
          "overflow-hidden rounded-full bg-accent text-accent-fg duration-(--dur-1)",
          "before:absolute before:top-full before:left-1/2 before:-z-10 before:aspect-square before:w-[160%] before:-translate-1/2 before:scale-0 before:rounded-full before:bg-inverse-bg before:content-['']",
          "before:transition-[scale] before:duration-(--dur-4) before:ease-fill hover:before:scale-115",
        ],
        secondary: [
          // White label in difference mode reads ink on the page and inverse on the disc.
          "overflow-hidden rounded-full border border-line-strong bg-page text-white hover:border-ink *:mix-blend-difference",
          "before:absolute before:top-full before:left-1/2 before:-z-10 before:aspect-square before:w-[160%] before:-translate-1/2 before:scale-0 before:rounded-full before:bg-ink before:content-['']",
          "before:transition-[scale] before:duration-(--dur-4) before:ease-fill hover:before:scale-115",
          "duration-(--dur-1)",
        ],
        ghost: [
          "rounded-sm text-ink duration-(--dur-1)",
          "after:absolute after:inset-x-0 after:bottom-[calc(50%-0.85em)] after:h-px after:origin-left after:scale-x-0 after:bg-current after:content-['']",
          "after:transition-[scale] after:duration-400 after:ease-out hover:after:scale-x-100",
        ],
      },
      size: {
        sm: "min-h-11 px-5 text-sm",
        md: "min-h-12 px-6 text-[0.9375rem]",
        lg: "min-h-14 px-8 text-base",
      },
    },
    compoundVariants: [
      { variant: "ghost", size: ["sm", "md", "lg"], className: "px-0" },
    ],
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

export type ButtonVariantProps = VariantProps<typeof buttonVariants>;

export type ButtonOwnProps = ButtonVariantProps & {
  /** Trailing arrow that slides 4px on hover. */
  arrow?: boolean;
  /** Pointer attraction, desktop fine pointers only. */
  magnetic?: boolean;
};

/** Label and optional arrow, shared by Button and ButtonLink. */
export function ButtonContent({
  children,
  arrow,
}: {
  children: ReactNode;
  arrow?: boolean;
}) {
  return (
    <>
      <span className="relative">{children}</span>
      {arrow ? (
        <ArrowRight
          aria-hidden="true"
          className="relative size-4 transition-transform duration-(--dur-2) ease-ui group-hover/button:translate-x-1"
        />
      ) : null}
    </>
  );
}

export function withMagnetic(node: ReactNode, magnetic?: boolean) {
  return magnetic ? <Magnetic>{node}</Magnetic> : node;
}

function Button({
  className,
  variant,
  size,
  arrow,
  magnetic,
  children,
  ...props
}: ButtonPrimitive.Props & ButtonOwnProps) {
  return withMagnetic(
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    >
      <ButtonContent arrow={arrow}>{children}</ButtonContent>
    </ButtonPrimitive>,
    magnetic,
  );
}

export { Button, buttonVariants };
