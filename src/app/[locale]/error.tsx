"use client";

import * as Sentry from "@sentry/nextjs";
import { useTranslations } from "next-intl";
import { useEffect } from "react";
import { Heading, Lead, Section } from "@/components/layout/primitives";
import { Button } from "@/components/ui/button";

export default function LocaleError({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  const t = useTranslations("Error");

  useEffect(() => {
    Sentry.captureException(error);
  }, [error]);

  return (
    <Section
      spacing="none"
      className="flex flex-1 items-center py-[calc(var(--section-y)*0.6)]"
    >
      <meta name="robots" content="noindex" />
      <div className="max-w-3xl">
        <Heading as="h1" size="h1">
          {t("title")}
        </Heading>
        <Lead className="mt-4.5">{t("body")}</Lead>
        <Button type="button" onClick={() => retry()} className="mt-7.5">
          {t("retry")}
        </Button>
      </div>
    </Section>
  );
}
