import type { TransitionLinkProps } from "@/components/transition/transition-link";
import type { AbstractKey } from "@/lib/brand/assets";

export type NavHref = TransitionLinkProps["href"];

export type NavEntry = {
  id: string;
  href: NavHref;
  title: string;
  description?: string;
};

export type NavFeatured = {
  title?: string;
  body: string;
  visual: AbstractKey;
  link: { href: NavHref; label: string };
};

export type NavMenu = {
  type: "menu";
  id: string;
  label: string;
  /** Optional link to the section's index page, shown above the entries. */
  overview?: { href: NavHref; label: string };
  columns: 1 | 2;
  entries: NavEntry[];
  featured: NavFeatured;
};

export type NavLinkItem = {
  type: "link";
  id: string;
  label: string;
  href: NavHref;
};

export type NavItem = NavMenu | NavLinkItem;
