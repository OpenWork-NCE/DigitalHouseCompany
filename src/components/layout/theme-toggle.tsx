"use client";

import { Moon, Sun } from "lucide-react";
import { useTranslations } from "next-intl";
import { useTheme } from "next-themes";
import { useRef } from "react";
import { gsap } from "@/lib/motion/gsap";
import { cn } from "@/lib/utils";

const iconClass = "col-start-1 row-start-1 size-[1.125rem]";
const hidden = { scale: 0.25, opacity: 0, filter: "blur(4px)" };
const shown = { scale: 1, opacity: 1, filter: "blur(0px)" };

/**
 * Icon and label follow the .dark class through CSS, so the markup is the
 * same on the server and the client whatever the stored theme. The swap is
 * tweened by GSAP because next-themes disables CSS transitions on change.
 */
export function ThemeToggle({ className }: { className?: string }) {
  const t = useTranslations("Header");
  const { resolvedTheme, setTheme } = useTheme();
  const moon = useRef<SVGSVGElement>(null);
  const sun = useRef<SVGSVGElement>(null);

  function toggle() {
    const next = resolvedTheme === "dark" ? "light" : "dark";
    setTheme(next);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const incoming = next === "dark" ? sun.current : moon.current;
    const outgoing = next === "dark" ? moon.current : sun.current;
    const tween = { duration: 0.3, ease: "ui", clearProps: "all" };
    gsap.fromTo(incoming, hidden, { ...shown, ...tween });
    gsap.fromTo(outgoing, shown, { ...hidden, ...tween });
  }

  return (
    <button
      type="button"
      onClick={toggle}
      className={cn(
        "grid size-11 place-items-center rounded-full text-ink-2 hover:text-ink",
        "focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-focus",
        className,
      )}
    >
      <span className="sr-only dark:hidden">{t("darkMode")}</span>
      <span className="sr-only hidden dark:inline">{t("lightMode")}</span>
      <span aria-hidden="true" className="grid">
        <Moon
          ref={moon}
          className={cn(iconClass, "opacity-100 dark:opacity-0")}
        />
        <Sun
          ref={sun}
          className={cn(iconClass, "opacity-0 dark:opacity-100")}
        />
      </span>
    </button>
  );
}
