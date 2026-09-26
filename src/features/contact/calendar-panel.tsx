"use client";

/*
 * Brevo Meetings, an "External content" of the cookie settings. Nothing
 * from Brevo is fetched without that consent: "Show the calendar" grants it
 * (the note under the button says so) and loads the calendar; a visitor
 * who already allowed it sees the calendar at once. A lazy iframe (720px,
 * 560px on phones) fades in over a skeleton. Without a configured URL, a
 * message points to the form.
 */
import { CalendarDays } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { saveConsent, useConsent } from "@/lib/consent";
import { cn } from "@/lib/utils";

export function CalendarPanel({
  url,
  onOpenForm,
}: {
  url?: string;
  onOpenForm: () => void;
}) {
  const t = useTranslations("Contact.calendar");
  const consent = useConsent();
  const [loaded, setLoaded] = useState(false);
  const shown = consent?.external === true;
  const show = () =>
    saveConsent({ analytics: consent?.analytics ?? false, external: true });

  if (!url) {
    return (
      <div data-calendar-unavailable="" className="max-w-xl">
        <p className="type-lead">{t("unavailable")}</p>
        <Button type="button" arrow className="mt-8" onClick={onOpenForm}>
          {t("openForm")}
        </Button>
      </div>
    );
  }

  if (!shown) {
    return (
      <div className="max-w-xl">
        <p className="type-lead">{t("intro")}</p>
        <Button
          type="button"
          size="lg"
          className="mt-8"
          data-show-calendar=""
          onClick={show}
        >
          <CalendarDays aria-hidden="true" className="size-5" />
          {t("show")}
        </Button>
        <p className="mt-5 max-w-md type-small text-ink-muted">
          {t("cookies")}
        </p>
      </div>
    );
  }

  return (
    <div className="relative h-[560px] overflow-hidden rounded-lg bg-surface elev-1 md:h-[720px]">
      {/* Skeleton while Brevo loads. */}
      <div
        aria-hidden="true"
        className={cn(
          "absolute inset-0 space-y-4 p-6 transition-opacity duration-(--dur-3) ease-out",
          loaded && "opacity-0",
        )}
      >
        <div className="h-6 w-1/3 rounded-sm bg-surface-2" />
        <div className="grid grid-cols-7 gap-2 pt-4">
          {Array.from({ length: 28 }, (_, index) => (
            <div
              key={index}
              className="aspect-square rounded-sm bg-surface-2"
            />
          ))}
        </div>
      </div>
      <iframe
        src={url}
        title={t("frameTitle")}
        loading="lazy"
        data-calendar-frame=""
        onLoad={() => setLoaded(true)}
        className={cn(
          "relative size-full border-0 transition-opacity duration-(--dur-3) ease-out",
          loaded ? "opacity-100" : "opacity-0",
        )}
      />
    </div>
  );
}
