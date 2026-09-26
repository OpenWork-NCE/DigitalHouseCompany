"use client";

/*
 * The contact form: react-hook-form + zod (the schema the server action
 * revalidates), Turnstile, a honeypot. Labels always sit above their field;
 * errors appear under it, tied by aria-describedby, and an invalid submit
 * focuses the first field in error. On success the form cross-fades (400ms)
 * into a confirmation whose check is drawn with DrawSVG.
 *
 * ?product={slug} selects "Product demo" and the product; ?topic= accepts
 * the practice slugs (nuqs).
 */
import { zodResolver } from "@hookform/resolvers/zod";
import { ChevronDown, Loader2 } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { parseAsStringLiteral, useQueryStates } from "nuqs";
import { useCallback, useId, useRef, useState, type ReactNode } from "react";
import { useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";
import { TransitionLink } from "@/components/transition/transition-link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { submitContact } from "@/features/contact/actions";
import {
  contactSchema,
  contactTopics,
  topicFromParam,
  topicParams,
  type ContactData,
  type ContactInput,
} from "@/features/contact/schema";
import { TurnstileWidget } from "@/features/contact/turnstile-widget";
import { productSlugs, type Locale } from "@/i18n/routing";
import { gsap, useGSAP } from "@/lib/motion/gsap";
import { motionConditions, readConditions } from "@/lib/motion/media";
import { cn } from "@/lib/utils";

type ErrorKey =
  | "name"
  | "email"
  | "company"
  | "topic"
  | "product"
  | "messageShort"
  | "messageLong"
  | "consent"
  | "turnstile";

const errorKeys = new Set<string>([
  "name",
  "email",
  "company",
  "topic",
  "product",
  "messageShort",
  "messageLong",
  "consent",
  "turnstile",
]);

function Field({
  id,
  label,
  error,
  help,
  children,
  className,
}: {
  id: string;
  label: string;
  error?: string;
  help?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("space-y-2", className)}>
      <label htmlFor={id} className="block text-sm font-medium text-ink">
        {label}
      </label>
      {children}
      {help}
      {error ? (
        <p
          id={`${id}-error`}
          className="text-sm text-destructive transition-[opacity,translate] duration-(--dur-2) ease-ui starting:-translate-y-1 starting:opacity-0"
        >
          {error}
        </p>
      ) : null}
    </div>
  );
}

const describedBy = (...ids: (string | false | undefined)[]) =>
  ids.filter(Boolean).join(" ") || undefined;

export function ContactForm({
  siteKey,
  productNames,
}: {
  siteKey?: string;
  productNames: Record<(typeof productSlugs)[number], string>;
}) {
  const t = useTranslations("Contact");
  const locale = useLocale() as Locale;
  const uid = useId();
  const id = (name: string) => `${uid}-${name}`;
  const [query] = useQueryStates({
    product: parseAsStringLiteral(productSlugs),
    topic: parseAsStringLiteral(topicParams),
  });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">(
    "idle",
  );
  const panel = useRef<HTMLDivElement>(null);

  const {
    register,
    handleSubmit,
    setValue,
    control,
    formState: { errors },
  } = useForm<ContactInput, unknown, ContactData>({
    resolver: zodResolver(contactSchema),
    shouldFocusError: true,
    defaultValues: {
      name: "",
      email: "",
      company: "",
      phone: "",
      topic: query.product
        ? "product-demo"
        : (topicFromParam(query.topic) ?? ("" as ContactInput["topic"])),
      product: query.product ?? undefined,
      message: "",
      consent: false as unknown as true,
      turnstileToken: "",
      website: "",
      locale,
    },
  });

  const topic = useWatch({ control, name: "topic" });
  const message = useWatch({ control, name: "message" }) ?? "";

  const errorText = (key?: string) =>
    key && errorKeys.has(key) ? t(`errors.${key as ErrorKey}`) : undefined;

  const onToken = useCallback(
    (token: string) =>
      setValue("turnstileToken", token, { shouldValidate: token !== "" }),
    [setValue],
  );

  async function onSubmit(values: ContactData) {
    setStatus("sending");
    const result = await submitContact({
      ...values,
      locale,
      page: `${window.location.pathname}${window.location.search}`,
    });
    if (result.ok) {
      setStatus("sent");
      toast.success(t("success.title"));
      return;
    }
    setStatus("failed");
  }

  // The check draws itself once the confirmation shows.
  useGSAP(
    () => {
      if (status !== "sent" || !panel.current) return;
      panel.current.focus();
      const path = panel.current.querySelector("[data-check]");
      const mm = gsap.matchMedia();
      mm.add(motionConditions, (context) => {
        if (readConditions(context).reduced) {
          gsap.set(path, { drawSVG: "100%" });
          return;
        }
        gsap.fromTo(
          path,
          { drawSVG: "0%" },
          { drawSVG: "100%", duration: 0.7, delay: 0.25, ease: "enter" },
        );
      });
    },
    { dependencies: [status], scope: panel },
  );

  const sending = status === "sending";
  const sent = status === "sent";
  const field =
    "h-12 w-full rounded-sm border border-input bg-surface px-4 text-base text-ink outline-hidden focus-visible:border-ring focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-focus focus-visible:outline-solid aria-invalid:border-destructive md:text-sm";

  return (
    <div className="grid">
      <form
        noValidate
        onSubmit={handleSubmit(onSubmit)}
        aria-hidden={sent || undefined}
        inert={sent}
        data-contact-form=""
        className={cn(
          "col-start-1 row-start-1 space-y-4.5 transition-opacity duration-400 ease-out",
          sent && "pointer-events-none opacity-0",
        )}
      >
        <div className="grid gap-4.5 sm:grid-cols-2">
          <Field
            id={id("name")}
            label={t("fields.name")}
            error={errorText(errors.name?.message)}
          >
            <Input
              id={id("name")}
              autoComplete="name"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={describedBy(
                errors.name && `${id("name")}-error`,
              )}
              {...register("name")}
            />
          </Field>
          <Field
            id={id("email")}
            label={t("fields.email")}
            error={errorText(errors.email?.message)}
          >
            <Input
              id={id("email")}
              type="email"
              autoComplete="email"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={describedBy(
                errors.email && `${id("email")}-error`,
              )}
              {...register("email")}
            />
          </Field>
          <Field
            id={id("company")}
            label={t("fields.company")}
            error={errorText(errors.company?.message)}
          >
            <Input
              id={id("company")}
              autoComplete="organization"
              aria-invalid={Boolean(errors.company)}
              aria-describedby={describedBy(
                errors.company && `${id("company")}-error`,
              )}
              {...register("company")}
            />
          </Field>
          <Field id={id("phone")} label={t("fields.phone")}>
            <Input
              id={id("phone")}
              type="tel"
              autoComplete="tel"
              {...register("phone", {
                setValueAs: (value: string) => value || undefined,
              })}
            />
          </Field>
        </div>

        <Field
          id={id("topic")}
          label={t("fields.topic")}
          error={errorText(errors.topic?.message)}
        >
          <div className="relative">
            <select
              id={id("topic")}
              aria-invalid={Boolean(errors.topic)}
              aria-describedby={describedBy(
                errors.topic && `${id("topic")}-error`,
              )}
              className={cn(field, "appearance-none pr-10")}
              {...register("topic")}
            >
              <option value="" />
              {contactTopics.map((value) => (
                <option key={value} value={value}>
                  {t(`topics.${value}`)}
                </option>
              ))}
            </select>
            <ChevronDown
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-ink-muted"
            />
          </div>
        </Field>

        {topic === "product-demo" ? (
          <Field
            id={id("product")}
            label={t("fields.product")}
            error={errorText(errors.product?.message)}
            className="transition-[opacity,translate] duration-(--dur-2) ease-ui starting:-translate-y-1 starting:opacity-0"
          >
            <div className="relative">
              <select
                id={id("product")}
                aria-invalid={Boolean(errors.product)}
                aria-describedby={describedBy(
                  errors.product && `${id("product")}-error`,
                )}
                className={cn(field, "appearance-none pr-10")}
                {...register("product", {
                  setValueAs: (value: string) => value || undefined,
                })}
              >
                <option value="" />
                {productSlugs.map((slug) => (
                  <option key={slug} value={slug}>
                    {productNames[slug]}
                  </option>
                ))}
              </select>
              <ChevronDown
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-ink-muted"
              />
            </div>
          </Field>
        ) : null}

        <Field
          id={id("message")}
          label={t("fields.message")}
          error={errorText(errors.message?.message)}
          help={
            <p className="flex justify-between gap-4 text-sm text-ink-muted">
              <span id={`${id("message")}-help`}>
                {t("fields.messageHelp")}
              </span>
              <span aria-hidden="true" className="shrink-0 tabular-nums">
                {t("fields.counter", { count: message.length })}
              </span>
            </p>
          }
        >
          <Textarea
            id={id("message")}
            rows={6}
            maxLength={3000}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={describedBy(
              `${id("message")}-help`,
              errors.message && `${id("message")}-error`,
            )}
            {...register("message")}
          />
        </Field>

        <div className="space-y-2">
          <div className="flex items-start gap-3">
            <input
              id={id("consent")}
              type="checkbox"
              aria-invalid={Boolean(errors.consent)}
              aria-describedby={describedBy(
                errors.consent && `${id("consent")}-error`,
              )}
              className="mt-0.5 size-5 shrink-0 accent-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
              {...register("consent")}
            />
            <label htmlFor={id("consent")} className="text-sm text-ink-2">
              {t("fields.consentBefore")}
              <TransitionLink
                href="/privacy"
                className="font-medium text-accent-text underline underline-offset-2"
              >
                {t("fields.consentLink")}
              </TransitionLink>
              {t("fields.consentAfter")}
            </label>
          </div>
          {errors.consent ? (
            <p
              id={`${id("consent")}-error`}
              className="text-sm text-destructive transition-[opacity,translate] duration-(--dur-2) ease-ui starting:-translate-y-1 starting:opacity-0"
            >
              {errorText(errors.consent.message)}
            </p>
          ) : null}
        </div>

        {/* Honeypot: off-screen, out of the tab order, ignored by people. */}
        <div
          aria-hidden="true"
          className="absolute -left-[9999px] h-px w-px overflow-hidden"
        >
          <label htmlFor={id("website")}>{t("fields.honeypot")}</label>
          <input
            id={id("website")}
            type="text"
            tabIndex={-1}
            autoComplete="off"
            {...register("website")}
          />
        </div>

        <input type="hidden" {...register("turnstileToken")} />
        <div className="space-y-2">
          {siteKey ? (
            <TurnstileWidget siteKey={siteKey} onToken={onToken} />
          ) : null}
          {errors.turnstileToken ? (
            <p className="text-sm text-destructive">{errorText("turnstile")}</p>
          ) : null}
        </div>

        {status === "failed" ? (
          <p
            role="alert"
            data-contact-failure=""
            className="rounded-sm border border-destructive/40 bg-destructive/5 px-4 py-3 text-sm text-ink"
          >
            {t("failure")}
          </p>
        ) : null}

        <Button
          type="submit"
          size="lg"
          magnetic
          disabled={sending}
          aria-busy={sending || undefined}
        >
          <span className="grid">
            <span
              className={cn(
                "col-start-1 row-start-1 transition-opacity duration-(--dur-2) ease-ui",
                sending && "opacity-0",
              )}
            >
              {t("submit")}
            </span>
            <span
              className={cn(
                "col-start-1 row-start-1 flex items-center justify-center opacity-0 transition-opacity duration-(--dur-2) ease-ui",
                sending && "opacity-100",
              )}
            >
              <Loader2 aria-hidden="true" className="size-5 animate-spin" />
              <span className="sr-only">{sending ? t("sending") : null}</span>
            </span>
          </span>
        </Button>
      </form>

      <div
        ref={panel}
        tabIndex={-1}
        aria-hidden={!sent || undefined}
        data-contact-success={sent ? "" : undefined}
        className={cn(
          "col-start-1 row-start-1 self-start rounded-lg bg-surface p-6 elev-1 transition-opacity duration-400 ease-out outline-none md:p-7.5",
          sent ? "opacity-100" : "pointer-events-none invisible opacity-0",
        )}
      >
        <svg
          viewBox="0 0 48 48"
          aria-hidden="true"
          className="size-14 text-accent"
        >
          <circle
            cx="24"
            cy="24"
            r="22"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            opacity="0.25"
          />
          <path
            data-check=""
            d="M14 24.5l7 7 13-14"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <h2 className="mt-4.5 type-h2 text-ink">{t("success.title")}</h2>
        <p className="mt-3 type-lead">{t("success.text")}</p>
      </div>
    </div>
  );
}
