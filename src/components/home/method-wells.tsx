"use client";

/*
 * The four method mini-interfaces, coded in HTML with the brand tokens after
 * public/brand/method/*.svg (checklist, prototype, curve, runbook). They sit
 * in a container of the same 820 x 450 ratio and scale with it (cqi units),
 * with readable minimums on small screens.
 *
 * Markup carries the final state, which is what reduced motion and no-JS
 * show. The scene rewinds it through well-timeline.ts using data-part and
 * data-role hooks.
 */
import { useTranslations } from "next-intl";
import type { MethodWellKey } from "@/content/types";
import { cn, ordinal } from "@/lib/utils";

const label = "text-[max(11px,2.1cqi)] leading-tight";

function Checklist() {
  const t = useTranslations("Method");
  const items = t.raw("checklist") as string[];
  return (
    <div className="flex h-full flex-col justify-center gap-[2.2cqi] px-[6cqi] py-[5cqi]">
      {items.map((item) => (
        <div
          key={item}
          data-part=""
          className="flex items-center gap-[2.6cqi] rounded-[1.4cqi] bg-accent-soft px-[3cqi] py-[max(8px,2.4cqi)]"
        >
          <span className="relative grid size-[max(16px,3.2cqi)] shrink-0 place-items-center overflow-hidden rounded-[0.8cqi] border-2 border-accent">
            <span data-role="box" className="absolute inset-0 bg-accent" />
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              className="relative size-[80%] overflow-visible"
            >
              <path
                data-role="check"
                d="M5 12.5l4.5 4.5L19 7.5"
                fill="none"
                stroke="var(--accent-fg)"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span className={cn(label, "font-medium text-ink")}>{item}</span>
        </div>
      ))}
    </div>
  );
}

function Prototype() {
  const t = useTranslations("Method");
  const items = t.raw("prototype.items") as string[];
  return (
    <div className="flex h-full gap-[2.6cqi] p-[4cqi]">
      <div
        data-part=""
        className="flex w-[21%] shrink-0 flex-col gap-[1.6cqi] rounded-[1.4cqi] bg-surface-2 p-[2cqi]"
      >
        {[0, 1, 2, 3].map((index) => (
          <span
            key={index}
            className={cn(
              "h-[max(8px,3.4cqi)] rounded-[0.8cqi]",
              index === 1 ? "bg-accent" : "bg-line-strong",
            )}
          />
        ))}
      </div>
      <div className="flex min-w-0 flex-1 flex-col justify-between gap-[2.2cqi]">
        <div
          data-part=""
          className="rounded-[1.4cqi] bg-surface-2 px-[3cqi] py-[max(8px,2.2cqi)]"
        >
          <p className={cn(label, "font-medium text-ink")}>
            {t("prototype.generating")}
          </p>
          <div className="mt-[1.4cqi] h-[max(4px,0.8cqi)] overflow-hidden rounded-full bg-line">
            <div
              data-role="progress"
              className="h-full w-full origin-left rounded-full bg-accent"
            />
          </div>
        </div>
        <div className="grid grid-cols-3 gap-[2cqi]">
          {items.map((item) => (
            <div
              key={item}
              data-part=""
              className="flex min-w-0 flex-col justify-between gap-[1.4cqi] rounded-[1.4cqi] bg-surface p-[max(8px,2.2cqi)] elev-1"
            >
              <div className="space-y-[1.2cqi]">
                <span className="block h-[max(3px,0.6cqi)] w-1/2 rounded-full bg-line-strong" />
                <span className="block h-[max(4px,0.8cqi)] w-3/4 rounded-full bg-accent" />
                <span className="block h-[max(3px,0.6cqi)] w-2/3 rounded-full bg-line" />
              </div>
              <p
                className={cn(
                  "flex items-start gap-[1cqi] text-[max(10px,1.6cqi)] leading-tight text-ink-2",
                )}
              >
                <span
                  data-role="status"
                  className="mt-[0.35em] size-[max(6px,1.1cqi)] shrink-0 rounded-full bg-success"
                />
                {item}
              </p>
            </div>
          ))}
        </div>
        <div data-part="" className="flex gap-[2cqi]">
          <span className="h-[max(24px,6cqi)] flex-1 rounded-[1.2cqi] bg-surface elev-1" />
          <span className="h-[max(24px,6cqi)] w-[26%] rounded-[1.2cqi] bg-accent" />
        </div>
      </div>
    </div>
  );
}

// Geometry of public/brand/method/curve-*.svg, cropped to its grid.
const CURVE_BOX = { x: 136, y: 235, width: 692, height: 307 };
const CURVE_PATH =
  "M136 515 C225 515 246 473 309 462 S430 462 482 391 S607 400 655 314 S765 278 828 245";
const CURVE_POINTS = [
  [136, 515],
  [309, 462],
  [482, 391],
  [655, 314],
  [828, 245],
] as const;
const GRID_X = [136, 309, 482, 655, 828];
const GRID_Y = [246, 320, 394, 468, 542];

function Curve() {
  const t = useTranslations("Method");
  const { x, y, width, height } = CURVE_BOX;
  return (
    <div className="flex h-full flex-col px-[5cqi] pt-[4cqi] pb-[3.4cqi]">
      <p data-part="" className={cn(label, "font-medium text-ink")}>
        {t("curve.title")}
      </p>
      <div className="relative mt-[3cqi] flex-1">
        <svg
          viewBox={`${x} ${y} ${width} ${height}`}
          preserveAspectRatio="none"
          aria-hidden="true"
          className="absolute inset-0 size-full overflow-visible"
        >
          <g
            data-part=""
            stroke="var(--line-strong)"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          >
            {GRID_Y.map((gy) => (
              <line
                key={`y${gy}`}
                x1={x}
                x2={x + width}
                y1={gy}
                y2={gy}
                vectorEffect="non-scaling-stroke"
              />
            ))}
            {GRID_X.map((gx) => (
              <line
                key={`x${gx}`}
                x1={gx}
                x2={gx}
                y1={y}
                y2={y + height}
                vectorEffect="non-scaling-stroke"
              />
            ))}
          </g>
          <path
            data-role="curve"
            d={CURVE_PATH}
            fill="none"
            stroke="var(--accent)"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        </svg>
        {/* Points in HTML so they stay round whatever the stretch. */}
        {CURVE_POINTS.map(([px, py]) => (
          <span
            key={px}
            data-role="dot"
            className="absolute size-[max(10px,1.8cqi)] -translate-1/2 rounded-full border-2 border-accent bg-bg"
            style={{
              left: `${((px - x) / width) * 100}%`,
              top: `${((py - y) / height) * 100}%`,
            }}
          >
            <span className="absolute inset-[25%] rounded-full bg-accent" />
          </span>
        ))}
      </div>
      <div
        data-part=""
        className="mt-[2.4cqi] flex justify-between text-[max(10px,1.6cqi)] text-ink-muted"
      >
        <span>{t("curve.pilot")}</span>
        <span>{t("curve.rollout")}</span>
        <span>{t("curve.dailyUse")}</span>
      </div>
    </div>
  );
}

function Runbook() {
  const t = useTranslations("Method");
  const items = t.raw("runbook.items") as string[];
  const pill =
    "col-start-1 row-start-1 inline-flex items-center justify-center gap-[0.9cqi] rounded-full px-[2.2cqi] py-[max(3px,0.8cqi)] text-[max(10px,1.8cqi)] font-medium";
  return (
    <div className="relative flex h-full flex-col justify-center gap-[3.6cqi] px-[6cqi] py-[5cqi]">
      {items.map((item, index) => (
        <div key={item} data-part="" className="flex items-center gap-[2.4cqi]">
          <span className="grid size-[max(22px,5cqi)] shrink-0 place-items-center rounded-full border-2 border-accent bg-bg font-heading text-[max(10px,1.8cqi)] font-bold text-accent-text">
            {ordinal(index + 1)}
          </span>
          <span className={cn(label, "min-w-0 flex-1 font-medium text-ink")}>
            {item}
          </span>
          <span className="grid">
            <span
              data-role="running"
              className={cn(pill, "bg-surface-2 text-ink-2 opacity-0")}
            >
              <span className="size-[max(5px,0.9cqi)] rounded-full bg-accent" />
              {t("runbook.running")}
            </span>
            <span
              data-role="ok"
              className={cn(pill, "bg-success-soft text-success-text")}
            >
              <span className="size-[max(5px,0.9cqi)] rounded-full bg-success" />
              {t("runbook.ok")}
            </span>
          </span>
        </div>
      ))}
    </div>
  );
}

const wells: Record<MethodWellKey, () => React.JSX.Element> = {
  checklist: Checklist,
  prototype: Prototype,
  curve: Curve,
  runbook: Runbook,
};

/** A method mini-interface; decorative, the card copy carries the meaning. */
export function MethodWell({ kind }: { kind: MethodWellKey }) {
  const Well = wells[kind];
  return (
    <div aria-hidden="true" className="@container size-full">
      <Well />
    </div>
  );
}
