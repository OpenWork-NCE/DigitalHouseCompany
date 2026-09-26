"use client";

/*
 * The three SaaS mini-interfaces, coded in HTML with the brand tokens. They
 * are built from parts, one per feature: the product hero composes the whole
 * window (screens), each feature row shows its own part in close-up
 * (details). Everything scales with its container (cqi units) with readable
 * minimums on phones. Markup carries the final state, which is what reduced
 * motion and no-JS show; stage-timeline.ts rewinds it through the data-role
 * hooks.
 */
import {
  Bot,
  CalendarDays,
  Check,
  ClipboardCheck,
  FileText,
  Globe,
  LockKeyhole,
  MessageCircle,
  Mic,
  UsersRound,
  type LucideIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import type { ReactNode } from "react";
import type { SaasSlug } from "@/content/types";
import { cn } from "@/lib/utils";

const text = "text-[max(12px,2.5cqi)] leading-snug";
const small = "text-[max(11px,2cqi)] leading-tight";

type Part = () => ReactNode;

/* Jurisis, after its own chat (jurisis.be): product green and mint from .stage-jurisis. */

const cite =
  "inline-grid min-w-[max(16px,2.8cqi)] place-items-center rounded-[0.7cqi] bg-(--jr) px-[0.6cqi] py-[0.2cqi] font-bold text-(--jr-fg) tabular-nums";

function JurisisMark() {
  return (
    <span className="grid size-[max(20px,3.8cqi)] shrink-0 place-items-center rounded-[1cqi] bg-(--jr) font-heading text-[max(11px,2.1cqi)] font-extrabold text-(--jr-fg)">
      J
    </span>
  );
}

function JurisisConfidential() {
  const t = useTranslations("Stage.jurisis");
  return (
    <span
      data-role="confidential"
      className={cn(
        small,
        "inline-flex items-center gap-[0.8cqi] rounded-full border border-(--jr-line) px-[1.8cqi] py-[max(3px,0.6cqi)] font-medium text-(--jr-text)",
      )}
    >
      <LockKeyhole
        aria-hidden="true"
        className="size-[max(10px,1.8cqi)] shrink-0"
      />
      {t("confidential")}
    </span>
  );
}

function JurisisFile() {
  const t = useTranslations("Stage.jurisis");
  return (
    <div className="flex items-center gap-[1.2cqi] rounded-[1cqi] border border-line bg-surface px-[1.4cqi] py-[max(4px,0.8cqi)]">
      <FileText
        aria-hidden="true"
        className="size-[max(12px,2.2cqi)] shrink-0 text-(--jr-text)"
      />
      <span className="min-w-0 flex-1">
        <span className={cn(small, "block font-medium text-ink")}>
          {t("file")}
        </span>
        <span className="mt-[0.4cqi] grid">
          <span
            data-role="analysing"
            className="col-start-1 row-start-1 flex items-center opacity-0"
          >
            <span className="block h-[max(3px,0.6cqi)] flex-1 overflow-hidden rounded-full bg-line">
              <span
                data-role="analysis-bar"
                className="block h-full origin-left rounded-full bg-(--jr)"
              />
            </span>
          </span>
          <span
            data-role="analysed"
            className={cn(
              small,
              "col-start-1 row-start-1 inline-flex items-center gap-[0.8cqi] text-(--jr-text)",
            )}
          >
            <Check
              aria-hidden="true"
              className="size-[max(10px,1.8cqi)] shrink-0"
            />
            {t("analysed")}
          </span>
        </span>
      </span>
    </div>
  );
}

function JurisisQuestion({ file = true }: { file?: boolean }) {
  const t = useTranslations("Stage.jurisis");
  return (
    <div data-role="question" className="flex justify-end">
      <div className="max-w-[82%] rounded-[2cqi] rounded-br-[0.6cqi] bg-surface-2 px-[2.4cqi] py-[max(6px,1.3cqi)]">
        <p className={cn(text, "text-ink")}>{t("query")}</p>
        {file ? (
          <div className="mt-[1.2cqi]">
            <JurisisFile />
          </div>
        ) : null}
      </div>
    </div>
  );
}

function JurisisAnswer() {
  const t = useTranslations("Stage.jurisis");
  const answer = t.raw("answer") as string[];
  return (
    <div
      data-role="answer"
      className="rounded-[2cqi] rounded-bl-[0.6cqi] bg-(--jr-soft) px-[2.6cqi] py-[max(8px,1.8cqi)]"
    >
      <p className={cn(text, "text-ink")}>{t("intro")}</p>
      <ul className="mt-[1.2cqi] space-y-[1cqi]">
        {answer.map((line, index) => (
          <li
            key={line}
            data-role="answer-line"
            className={cn(text, "flex items-baseline gap-[1.2cqi] text-ink")}
          >
            <span className="size-[max(4px,0.8cqi)] shrink-0 -translate-y-[0.2em] rounded-full bg-(--jr)" />
            <span className="min-w-0">{line}</span>
            <span data-role="cite" className={cn(small, cite)}>
              {index + 1}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function JurisisSources() {
  const t = useTranslations("Stage.jurisis");
  const sources = t.raw("items") as string[];
  return (
    <p data-role="sources" className="flex flex-wrap items-center gap-[1cqi]">
      <span
        data-role="sources-label"
        className={cn(small, "mr-[0.4cqi] font-medium text-ink-muted")}
      >
        {t("sources")}
      </span>
      {sources.map((source, index) => (
        <span
          key={source}
          data-role="source"
          className={cn(
            small,
            "inline-flex items-center gap-[0.8cqi] rounded-full border border-(--jr-line) bg-surface py-[max(3px,0.5cqi)] pr-[1.6cqi] pl-[0.6cqi] text-ink",
          )}
        >
          <span className={cite}>{index + 1}</span>
          {source}
        </span>
      ))}
    </p>
  );
}

function JurisisInput() {
  const t = useTranslations("Stage.jurisis");
  return (
    <div className="flex items-center gap-[1.6cqi]">
      <span className="relative flex h-[max(28px,5.2cqi)] min-w-0 flex-1 items-center gap-[1cqi] rounded-[1.2cqi] border border-line bg-surface px-[2cqi]">
        <span className="grid min-w-0 flex-1">
          <span
            data-role="placeholder"
            className={cn(
              small,
              "col-start-1 row-start-1 truncate text-ink-muted",
            )}
          >
            {t("placeholder")}
          </span>
          <span
            data-role="typed"
            className={cn(
              small,
              "col-start-1 row-start-1 truncate text-ink opacity-0",
            )}
          >
            {t("query")}
          </span>
        </span>
        <Mic
          aria-hidden="true"
          className="size-[max(12px,2.2cqi)] shrink-0 text-ink-muted"
        />
      </span>
      <span
        data-role="send"
        className={cn(
          small,
          "inline-flex h-[max(28px,5.2cqi)] items-center rounded-[1.2cqi] bg-(--jr) px-[2.4cqi] font-bold tracking-wide text-(--jr-fg) uppercase",
        )}
      >
        {t("send")}
      </span>
    </div>
  );
}

function Jurisis() {
  const t = useTranslations("Stage.jurisis");
  return (
    <div className="stage-jurisis flex h-full flex-col">
      <div className="flex items-center justify-between gap-[2cqi] border-b border-line px-[4cqi] py-[2cqi]">
        <span className="flex items-center gap-[1.4cqi]">
          <JurisisMark />
          <span className={cn(text, "font-bold text-ink")}>{t("brand")}</span>
        </span>
        <JurisisConfidential />
      </div>
      <div className="flex min-h-0 flex-1 flex-col justify-end gap-[2cqi] overflow-hidden px-[4cqi] py-[2.4cqi]">
        <p data-role="greeting" className="flex items-center gap-[1.4cqi]">
          <span className="grid size-[max(20px,3.6cqi)] shrink-0 place-items-center rounded-full bg-(--jr-soft) text-(--jr-text)">
            <Bot aria-hidden="true" className="size-[62%]" />
          </span>
          <span className={cn(text, "text-ink-2")}>{t("greeting")}</span>
        </p>
        <JurisisQuestion />
        <JurisisAnswer />
        <JurisisSources />
      </div>
      <div className="border-t border-line px-[4cqi] py-[2cqi]">
        <JurisisInput />
      </div>
    </div>
  );
}

const jurisisDetails: Part[] = [
  // Research: the question is typed, sent, asked.
  () => (
    <div className="space-y-[3cqi]">
      <JurisisQuestion file={false} />
      <JurisisInput />
    </div>
  ),
  // Documents: the lease is read and structured.
  () => <JurisisFile />,
  // Assistance: the answer and its citations.
  () => <JurisisAnswer />,
  // Traceability: the sources behind it, and confidentiality.
  () => (
    <div className="space-y-[2.4cqi]">
      <JurisisConfidential />
      <JurisisSources />
    </div>
  ),
];

/* Indibot, drawn from its signature: monochrome ink, the visor as avatar. */

const bubble = cn(text, "rounded-[2cqi] px-[2.6cqi] py-[max(6px,1.3cqi)]");

/** The visor of Indibot's signature; its eyes glance while it writes. */
function Visor({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "flex h-[max(18px,3.4cqi)] w-[max(34px,6.4cqi)] shrink-0 items-center",
        className,
      )}
    >
      <span className="h-[42%] w-[9%] rounded-l-[40%] bg-ink" />
      <span className="flex h-full flex-1 rounded-full bg-ink p-[9%]">
        <span className="flex flex-1 items-center justify-center rounded-full bg-surface">
          <span
            data-role="eyes"
            className="flex items-center justify-center gap-[18%]"
          >
            <span className="aspect-square h-[max(3px,0.9cqi)] rounded-full bg-ink" />
            <span className="aspect-square h-[max(6px,1.7cqi)] rounded-full bg-ink" />
          </span>
        </span>
      </span>
      <span className="h-[42%] w-[9%] rounded-r-[40%] bg-ink" />
    </span>
  );
}

function IndibotHeader() {
  const t = useTranslations("Stage.indibot");
  return (
    <div className="flex items-center gap-[1.6cqi]">
      <Visor />
      <span className={cn(text, "font-bold text-ink")}>Indibot</span>
      <span
        className={cn(
          small,
          "inline-flex items-center gap-[0.8cqi] text-ink-2",
        )}
      >
        <span className="size-[max(6px,1cqi)] rounded-full bg-success" />
        {t("online")}
      </span>
    </div>
  );
}

function IndibotVisitor() {
  const t = useTranslations("Stage.indibot");
  return (
    <div data-role="visitor" className="flex justify-end">
      <p
        className={cn(
          bubble,
          "max-w-[80%] rounded-br-[0.6cqi] bg-ink text-page",
        )}
      >
        {t("visitor")}
      </p>
    </div>
  );
}

function IndibotGuide() {
  const t = useTranslations("Stage.indibot");
  const choices = t.raw("choices") as string[];
  return (
    <div className="flex flex-col gap-[1.6cqi]">
      <div data-role="question" className="flex">
        <p
          className={cn(
            bubble,
            "max-w-[80%] rounded-bl-[0.6cqi] bg-surface-2 text-ink",
          )}
        >
          {t("question")}
        </p>
      </div>
      <div className="flex flex-wrap justify-end gap-[1cqi]">
        {choices.map((choice, index) => (
          <span
            key={choice}
            data-role="choice"
            className={cn(
              small,
              "relative rounded-full border border-line-strong px-[1.8cqi] py-[max(4px,0.8cqi)] font-medium text-ink-2",
            )}
          >
            {choice}
            {index === 1 ? (
              // The visitor's pick: a filled layer over the outlined chip.
              <span
                data-role="picked"
                className="absolute -inset-px grid place-items-center rounded-full bg-ink text-page"
              >
                {choice}
              </span>
            ) : null}
          </span>
        ))}
      </div>
    </div>
  );
}

function IndibotReply() {
  const t = useTranslations("Stage.indibot");
  return (
    <div className="grid">
      <span
        data-role="typing"
        className="col-start-1 row-start-1 inline-flex items-center gap-[0.8cqi] self-start justify-self-start rounded-[2cqi] rounded-bl-[0.6cqi] bg-surface-2 px-[2cqi] py-[max(6px,1.3cqi)] opacity-0"
      >
        {[0, 1, 2].map((dot) => (
          <span
            key={dot}
            className="size-[max(4px,0.8cqi)] rounded-full bg-ink-muted"
          />
        ))}
      </span>
      <p
        data-role="reply"
        className={cn(
          bubble,
          "col-start-1 row-start-1 max-w-[80%] justify-self-start rounded-bl-[0.6cqi] bg-surface-2 text-ink",
        )}
      >
        {t("reply")}
      </p>
    </div>
  );
}

function IndibotHandover() {
  const t = useTranslations("Stage.indibot");
  return (
    <p
      data-role="handover"
      className={cn(small, "flex items-center gap-[1cqi] text-ink-2")}
    >
      <UsersRound
        aria-hidden="true"
        className="size-[max(11px,2cqi)] shrink-0"
      />
      {t("handover")}
    </p>
  );
}

function IndibotLead({ handover = true }: { handover?: boolean }) {
  const t = useTranslations("Stage.indibot");
  const fields = t.raw("fields") as { label: string; value: string }[];
  const overlay =
    "col-start-1 row-start-1 inline-flex items-center gap-[1cqi] rounded-full px-[1.8cqi] py-[max(3px,0.6cqi)] font-medium";
  return (
    <div
      data-role="lead"
      className="rounded-[1.6cqi] bg-surface px-[2.4cqi] py-[max(6px,1.4cqi)] elev-1"
    >
      <div className="flex items-center justify-between gap-[2cqi]">
        <span className={cn(small, "font-bold text-ink")}>{t("lead")}</span>
        <span className="grid">
          <span
            data-role="pending"
            className={cn(small, overlay, "bg-surface-2 text-ink-2 opacity-0")}
          >
            {t("pending")}
          </span>
          <span
            data-role="qualified"
            className={cn(small, overlay, "bg-success-soft text-success-text")}
          >
            <span className="size-[max(6px,1cqi)] rounded-full bg-success" />
            {t("qualified")}
          </span>
        </span>
      </div>
      <dl className="mt-[1cqi] grid grid-cols-[auto_1fr] gap-x-[2cqi] gap-y-[0.6cqi]">
        {fields.map((field, index) => [
          <dt
            key={`${field.label}-label`}
            data-role={index === 0 ? "field-first" : "field-next"}
            className={cn(small, "text-ink-muted")}
          >
            {field.label}
          </dt>,
          <dd
            key={`${field.label}-value`}
            data-role={index === 0 ? "field-typed" : "field-next"}
            className={cn(small, "font-medium text-ink")}
          >
            {field.value}
          </dd>,
        ])}
      </dl>
      {handover ? (
        <div className="mt-[1cqi] border-t border-line pt-[1cqi]">
          <IndibotHandover />
        </div>
      ) : null}
    </div>
  );
}

const channelIcons: LucideIcon[] = [Globe, MessageCircle, CalendarDays];

function IndibotChannels() {
  const t = useTranslations("Stage.indibot");
  const channels = t.raw("channelList") as string[];
  return (
    <p data-role="channels" className="flex flex-wrap items-center gap-[1cqi]">
      <span className={cn(small, "mr-[0.4cqi] text-ink-muted")}>
        {t("channels")}
      </span>
      {channels.map((channel, index) => {
        const Icon = channelIcons[index] ?? Globe;
        return (
          <span
            key={channel}
            data-role="channel"
            className={cn(
              small,
              "inline-flex items-center gap-[0.8cqi] rounded-full border border-line-strong px-[1.6cqi] py-[max(3px,0.5cqi)] text-ink",
            )}
          >
            <Icon
              aria-hidden="true"
              className="size-[max(10px,1.8cqi)] shrink-0"
            />
            {channel}
          </span>
        );
      })}
    </p>
  );
}

function Indibot() {
  return (
    <div className="flex h-full flex-col">
      <div className="border-b border-line px-[4cqi] py-[2cqi]">
        <IndibotHeader />
      </div>
      <div className="flex min-h-0 flex-1 flex-col justify-end gap-[1.6cqi] overflow-hidden px-[4cqi] py-[2.2cqi]">
        <IndibotVisitor />
        <IndibotGuide />
        <IndibotReply />
      </div>
      <div className="space-y-[1.4cqi] border-t border-line px-[4cqi] py-[2.2cqi]">
        <IndibotLead />
        <IndibotChannels />
      </div>
    </div>
  );
}

const indibotDetails: Part[] = [
  // Qualification: the lead card fills itself.
  () => (
    <div className="space-y-[2.4cqi]">
      <IndibotVisitor />
      <IndibotLead handover={false} />
    </div>
  ),
  // Guided conversation: a question and its quick replies.
  () => <IndibotGuide />,
  // Automation: the bot writes, answers and hands over.
  () => (
    <div className="space-y-[2.4cqi]">
      <IndibotHeader />
      <IndibotReply />
      <IndibotHandover />
    </div>
  ),
  // Multi-purpose: the same bot at the other front desks.
  () => (
    <div className="space-y-[2.4cqi]">
      <IndibotHeader />
      <IndibotChannels />
    </div>
  ),
];

/* FormIA. */

function FormiaPlan() {
  const t = useTranslations("Stage.formia");
  const modules = t.raw("modules") as { name: string; duration: string }[];
  return (
    <div className="space-y-[2.4cqi]">
      <div data-role="field">
        <p className={cn(small, "font-medium text-ink-muted")}>
          {t("objectiveLabel")}
        </p>
        <p className="mt-[1.4cqi] rounded-[1.4cqi] border border-line-strong bg-surface-2 px-[3cqi] py-[max(8px,2cqi)]">
          <span data-role="query" className={cn(text, "font-medium text-ink")}>
            {t("objective")}
          </span>
        </p>
      </div>
      <div data-role="modules" className="space-y-[1.6cqi]">
        {modules.map((module, index) => (
          <div
            key={module.name}
            data-role="module"
            className="flex items-center gap-[2.2cqi] rounded-[1.4cqi] bg-surface px-[2.6cqi] py-[max(7px,1.7cqi)] elev-1"
          >
            <span className="grid size-[max(20px,3.8cqi)] shrink-0 place-items-center rounded-full bg-accent-soft font-heading text-[max(10px,1.6cqi)] font-bold text-accent-text">
              {index + 1}
            </span>
            <span className={cn(text, "min-w-0 flex-1 font-medium text-ink")}>
              {module.name}
            </span>
            <span
              data-role="duration"
              className={cn(
                small,
                "shrink-0 rounded-full bg-surface-2 px-[1.8cqi] py-[0.6cqi] text-ink-2 tabular-nums",
              )}
            >
              {module.duration}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function FormiaAudience() {
  const t = useTranslations("Stage.formia");
  const audience = t.raw("audience") as string[];
  return (
    <p data-role="audience" className="flex flex-wrap items-center gap-[1cqi]">
      <span className={cn(small, "mr-[0.4cqi] text-ink-muted")}>
        {t("audienceLabel")}
      </span>
      {audience.map((item) => (
        <span
          key={item}
          data-role="audience-chip"
          className={cn(
            small,
            "rounded-full bg-accent-soft px-[1.8cqi] py-[max(4px,0.8cqi)] font-medium text-accent-text",
          )}
        >
          {item}
        </span>
      ))}
    </p>
  );
}

function FormiaBadges() {
  const t = useTranslations("Stage.formia");
  return (
    <div className="flex flex-wrap items-center justify-between gap-[2cqi]">
      <span
        data-role="assessment"
        className={cn(
          small,
          "inline-flex items-center gap-[1cqi] rounded-full bg-accent-soft px-[2.2cqi] py-[max(5px,1cqi)] font-medium text-accent-text",
        )}
      >
        <ClipboardCheck aria-hidden="true" className="size-[max(12px,2cqi)]" />
        {t("assessment")}
      </span>
      <span
        data-role="ready"
        className={cn(
          small,
          "inline-flex items-center gap-[1cqi] rounded-full bg-success-soft px-[2.2cqi] py-[max(5px,1cqi)] font-medium text-success-text",
        )}
      >
        <span className="size-[max(6px,1.1cqi)] rounded-full bg-success" />
        {t("ready")}
      </span>
    </div>
  );
}

function FormiaCompliance() {
  const t = useTranslations("Stage.formia");
  const checks = t.raw("checks") as string[];
  return (
    <div className="space-y-[2.4cqi]">
      <p className={cn(small, "font-medium text-ink-muted")}>
        {t("complianceLabel")}
      </p>
      <ul className="space-y-[1.2cqi]">
        {checks.map((check) => (
          <li
            key={check}
            data-role="check"
            className={cn(text, "flex items-center gap-[1.6cqi] text-ink")}
          >
            <span className="grid size-[max(16px,2.8cqi)] shrink-0 place-items-center rounded-full bg-success-soft text-success-text">
              <Check aria-hidden="true" className="size-[64%]" />
            </span>
            {check}
          </li>
        ))}
      </ul>
      <FormiaBadges />
    </div>
  );
}

function FormiaTime() {
  const t = useTranslations("Stage.formia");
  const rows = [
    {
      label: t("manual"),
      value: t("manualValue"),
      width: "w-full",
      tone: "bg-line-strong",
    },
    {
      label: t("withFormia"),
      value: t("formiaValue"),
      width: "w-1/5",
      tone: "bg-accent",
    },
  ];
  return (
    <div className="space-y-[2.4cqi]">
      {rows.map((row) => (
        <div key={row.label}>
          <p
            className={cn(
              small,
              "flex items-baseline justify-between gap-[2cqi] text-ink-2",
            )}
          >
            <span>{row.label}</span>
            <span className="font-bold text-ink tabular-nums">{row.value}</span>
          </p>
          <span className="mt-[1cqi] block h-[max(8px,1.6cqi)] rounded-full bg-surface-2">
            <span
              data-role="time-bar"
              className={cn(
                "block h-full origin-left rounded-full",
                row.width,
                row.tone,
              )}
            />
          </span>
        </div>
      ))}
      <p
        data-role="saved"
        className="font-heading text-[max(22px,5cqi)] leading-none font-extrabold text-accent-text tabular-nums"
      >
        {t("saved")}
      </p>
    </div>
  );
}

function Formia() {
  return (
    <div className="flex h-full flex-col justify-between gap-[2.6cqi] p-[5cqi]">
      <FormiaPlan />
      <FormiaAudience />
      <FormiaBadges />
    </div>
  );
}

const formiaDetails: Part[] = [
  () => <FormiaPlan />,
  () => <FormiaCompliance />,
  () => <FormiaAudience />,
  () => <FormiaTime />,
];

/** The whole window of each product, for its hero. */
export const screens: Record<SaasSlug, () => React.JSX.Element> = {
  jurisis: Jurisis,
  indibot: Indibot,
  formia: Formia,
};

/** One close-up per feature, in the order of the product's features. */
export const details: Record<SaasSlug, Part[]> = {
  jurisis: jurisisDetails,
  indibot: indibotDetails,
  formia: formiaDetails,
};
