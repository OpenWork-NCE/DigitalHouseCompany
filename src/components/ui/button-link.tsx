"use client";

import {
  ButtonContent,
  buttonVariants,
  withMagnetic,
  type ButtonOwnProps,
} from "@/components/ui/button";
import {
  TransitionLink,
  type TransitionLinkProps,
} from "@/components/transition/transition-link";
import { cn } from "@/lib/utils";

type ButtonLinkProps = TransitionLinkProps & ButtonOwnProps;

/** A link styled as a button, routed through the page transition. */
export function ButtonLink({
  variant,
  size,
  arrow,
  magnetic,
  className,
  children,
  ...props
}: ButtonLinkProps) {
  return withMagnetic(
    <TransitionLink
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    >
      <ButtonContent arrow={arrow}>{children}</ButtonContent>
    </TransitionLink>,
    magnetic,
  );
}

type ButtonAnchorProps = React.ComponentProps<"a"> & ButtonOwnProps;

/** External or mailto/tel links styled as buttons. */
export function ButtonAnchor({
  variant,
  size,
  arrow,
  magnetic,
  className,
  children,
  ...props
}: ButtonAnchorProps) {
  return withMagnetic(
    <a className={cn(buttonVariants({ variant, size }), className)} {...props}>
      <ButtonContent arrow={arrow}>{children}</ButtonContent>
    </a>,
    magnetic,
  );
}
