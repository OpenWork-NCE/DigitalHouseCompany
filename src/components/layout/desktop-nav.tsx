"use client";

import { NavigationMenu } from "@base-ui/react/navigation-menu";
import { ArrowRight, ChevronDown } from "lucide-react";
import type { CSSProperties } from "react";
import { useHeader } from "@/components/layout/header-shell";
import type { NavItem, NavMenu } from "@/components/layout/nav-types";
import { TransitionLink } from "@/components/transition/transition-link";
import { ThemedImage } from "@/components/ui/themed-image";
import { abstracts } from "@/lib/brand/assets";
import { stretchedLink } from "@/components/page/shared";
import { cn } from "@/lib/utils";

const triggerClass = cn(
  "group/trigger inline-flex h-11 items-center gap-1 rounded-full px-2.5 text-[0.9375rem] font-medium text-ink-2 2xl:px-3.5",
  "hover:text-ink data-popup-open:text-ink",
  "focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-focus",
);

export function DesktopNav({
  items,
  className,
}: {
  items: NavItem[];
  className?: string;
}) {
  const { headerRef, setMenuOpen } = useHeader();

  return (
    <NavigationMenu.Root
      delay={120}
      closeDelay={120}
      onValueChange={(value) => setMenuOpen(value != null)}
      className={className}
    >
      <NavigationMenu.List className="flex items-center gap-0.5">
        {items.map((item) =>
          item.type === "menu" ? (
            <NavigationMenu.Item key={item.id} value={item.id}>
              <NavigationMenu.Trigger className={triggerClass}>
                {item.label}
                <NavigationMenu.Icon className="transition-transform duration-(--dur-2) ease-ui data-popup-open:rotate-180">
                  <ChevronDown aria-hidden="true" className="size-3.5" />
                </NavigationMenu.Icon>
              </NavigationMenu.Trigger>
              <NavigationMenu.Content className="w-full transition-opacity duration-(--dur-2) ease-ui data-ending-style:opacity-0 data-starting-style:opacity-0">
                <MegaPanel menu={item} />
              </NavigationMenu.Content>
            </NavigationMenu.Item>
          ) : (
            <NavigationMenu.Item key={item.id}>
              <NavigationMenu.Link
                closeOnClick
                render={<TransitionLink href={item.href} />}
                className={triggerClass}
              >
                {item.label}
              </NavigationMenu.Link>
            </NavigationMenu.Item>
          ),
        )}
      </NavigationMenu.List>

      <NavigationMenu.Portal>
        <NavigationMenu.Positioner
          anchor={headerRef}
          side="bottom"
          align="start"
          sideOffset={0}
          collisionPadding={0}
          collisionAvoidance={{ side: "none", align: "none" }}
          positionMethod="fixed"
          className="z-60 w-(--anchor-width)"
        >
          <NavigationMenu.Popup
            className={cn(
              // Level 2 shadow; a full-width panel keeps only its bottom edge. The
              // open clip leaves room under the panel for the shadow.
              "relative h-(--popup-height) w-full overflow-hidden border-b border-line bg-page shadow-(--elev-2) outline-none",
              "transition-[clip-path] duration-(--dur-3) ease-out [clip-path:inset(0_0_-80px_0)]",
              "data-ending-style:[clip-path:inset(0_0_100%_0)] data-starting-style:[clip-path:inset(0_0_100%_0)]",
            )}
          >
            <NavigationMenu.Viewport className="relative size-full" />
          </NavigationMenu.Popup>
        </NavigationMenu.Positioner>
      </NavigationMenu.Portal>
    </NavigationMenu.Root>
  );
}

function MegaPanel({ menu }: { menu: NavMenu }) {
  const featured = menu.featured;

  return (
    <div className="container-site grid-site gap-y-6 py-7.5 xl:py-9">
      <div
        className="mega-col col-span-8"
        style={{ "--i": 0 } as CSSProperties}
      >
        {menu.overview ? (
          <NavigationMenu.Link
            closeOnClick
            render={<TransitionLink href={menu.overview.href} />}
            className="group/overview mb-4.5 inline-flex min-h-11 items-center gap-2 type-h3 text-ink"
          >
            {menu.overview.label}
            <ArrowRight
              aria-hidden="true"
              className="size-5 transition-transform duration-(--dur-2) ease-ui group-hover/overview:translate-x-1"
            />
          </NavigationMenu.Link>
        ) : null}
        <ul
          className={cn(
            "grid gap-x-(--grid-gap) gap-y-1",
            menu.columns === 2 ? "grid-cols-2" : "max-w-md grid-cols-1",
          )}
        >
          {menu.entries.map((entry) => (
            <li key={entry.id}>
              <NavigationMenu.Link
                closeOnClick
                render={<TransitionLink href={entry.href} />}
                className="group/entry relative isolate -mx-3 flex min-h-11 flex-col justify-center rounded-sm px-3 py-3 before:absolute before:inset-0 before:-z-10 before:rounded-sm before:bg-surface-2 before:opacity-0 before:transition-opacity before:duration-(--dur-2) before:ease-ui hover:before:opacity-100"
              >
                <span className="text-base font-medium text-ink">
                  {entry.title}
                </span>
                {entry.description ? (
                  <span className="mt-1 text-sm text-ink-muted">
                    {entry.description}
                  </span>
                ) : null}
              </NavigationMenu.Link>
            </li>
          ))}
        </ul>
      </div>

      <div
        className="mega-col col-span-4"
        style={{ "--i": 1 } as CSSProperties}
      >
        {/*
         * The whole card is the link: the square visual (transparent, drawn
         * around its centre) on a tinted panel, the copy below.
         */}
        <div className="group/featured relative flex h-full flex-col overflow-hidden rounded-lg bg-surface elev-1">
          {/* 5:4 over the square: the composition keeps its centre, only margins go. */}
          <div className="relative aspect-5/4 shrink-0 overflow-hidden border-b border-line bg-surface-2">
            <ThemedImage
              asset={abstracts[featured.visual].mobile}
              alt=""
              fill
              sizes="(min-width: 1440px) 420px, 30vw"
              className="object-cover transition-[scale] duration-700 ease-out group-hover/featured:scale-[1.05]"
            />
          </div>
          <div className="flex flex-1 flex-col gap-2 p-4.5">
            {featured.title ? (
              <p className="type-h3 text-ink">{featured.title}</p>
            ) : null}
            <p className="text-sm text-ink-muted">{featured.body}</p>
            <NavigationMenu.Link
              closeOnClick
              render={<TransitionLink href={featured.link.href} />}
              className={cn(
                "mt-auto inline-flex min-h-11 items-center gap-2 pt-1 text-sm font-medium text-accent-text",
                stretchedLink,
              )}
            >
              <span className="relative after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-[scale] after:duration-400 after:ease-out group-hover/featured:after:scale-x-100">
                {featured.link.label}
              </span>
              <ArrowRight
                aria-hidden="true"
                className="size-4 transition-transform duration-(--dur-2) ease-ui group-hover/featured:translate-x-1"
              />
            </NavigationMenu.Link>
          </div>
        </div>
      </div>
    </div>
  );
}
