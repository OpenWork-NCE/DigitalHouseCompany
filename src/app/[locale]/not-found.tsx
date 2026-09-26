import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Heading, Lead, Section } from "@/components/layout/primitives";
import { ButtonLink } from "@/components/ui/button-link";
import { ThemedImage } from "@/components/ui/themed-image";
import { maps } from "@/lib/brand/assets";

export const metadata: Metadata = {
  robots: { index: false, follow: true },
};

export default async function NotFound() {
  const t = await getTranslations("NotFound");

  return (
    <Section
      spacing="none"
      className="flex flex-1 items-center py-[calc(var(--section-y)*0.6)]"
    >
      <div className="grid-site items-center gap-y-6">
        <div className="col-span-12 md:col-span-7">
          <Heading as="h1" size="h1">
            {t("title")}
          </Heading>
          <Lead className="mt-4.5">{t("body")}</Lead>
          <ButtonLink href="/" arrow className="mt-7.5">
            {t("cta")}
          </ButtonLink>
        </div>
        <div className="col-span-12 md:col-span-5">
          <ThemedImage
            asset={maps.europeAfriqueUnlabelled}
            alt=""
            className="mx-auto h-auto w-full max-w-md"
          />
        </div>
      </div>
    </Section>
  );
}
