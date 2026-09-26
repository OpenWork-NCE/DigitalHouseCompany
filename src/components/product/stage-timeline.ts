import type { SaasSlug } from "@/content/types";
import { gsap, SplitText } from "@/lib/motion/gsap";

/** Label of a stage state: "s0" is the empty frame, "s1" to "s4" the features. */
export const stageLabel = (state: number) => `s${state}`;

export const STAGE_STATES = 4;

type Tools = {
  tl: gsap.core.Timeline;
  /** Every element of a data-role inside the root. */
  one: (role: string) => Element[];
  /** The characters of a data-role, split to be typed. */
  typed: (role: string) => Element[];
  /** A close-up plays its feature alone and ends on its own conclusion. */
  standalone: boolean;
};

type Builder = (tools: Tools) => void;

const rise = { opacity: 1, y: 0, duration: 0.45 };
const pop = { opacity: 1, scale: 1, duration: 0.4, ease: "enter" };
const typing = { opacity: 1, duration: 0.01, stagger: 0.028, ease: "none" };
const arriveFrom = { opacity: 0, y: 14, scale: 0.96 };
const arrive = { ...rise, scale: 1 };

/*
 * One builder per feature, in the order of the product's features. Each
 * appends its beat to the timeline through the data-role hooks of
 * stage-screens.tsx; a hook missing from a close-up is simply skipped.
 * fromTo tweens render their start values at once, so a fresh timeline sits
 * on the empty frame.
 */
const builders: Record<SaasSlug, Builder[]> = {
  jurisis: [
    // Research: the bot greets, the question is typed, sent and asked.
    ({ tl, one, typed }) => {
      tl.fromTo(one("greeting"), { opacity: 0, y: 10 }, rise)
        .fromTo(
          one("placeholder"),
          { opacity: 1 },
          { opacity: 0, duration: 0.15 },
        )
        .fromTo(
          one("typed"),
          { opacity: 0 },
          { opacity: 1, duration: 0.01 },
          "<",
        )
        .fromTo(typed("typed"), { opacity: 0 }, typing)
        .fromTo(
          one("send"),
          { scale: 1 },
          { scale: 0.92, duration: 0.12, yoyo: true, repeat: 1 },
          "+=0.1",
        )
        .to(one("typed"), { opacity: 0, duration: 0.15 })
        .to(one("placeholder"), { opacity: 1, duration: 0.2 }, "<")
        .fromTo(one("question"), { opacity: 0, y: 16 }, rise, "<");
    },
    // Documents: the attached lease is read, then marked as analysed.
    ({ tl, one }) => {
      tl.fromTo(
        one("analysis-bar"),
        { scaleX: 0 },
        { scaleX: 1, duration: 0.9, ease: "power1.inOut" },
      )
        .fromTo(one("analysing"), { opacity: 1 }, { opacity: 0, duration: 0.2 })
        .fromTo(
          one("analysed"),
          { opacity: 0, y: 4 },
          { ...rise, duration: 0.3 },
          "<",
        );
    },
    // Assistance: the answer arrives in the mint panel, citations last.
    ({ tl, one }) => {
      tl.fromTo(one("answer"), { opacity: 0, y: 16 }, rise)
        .fromTo(
          one("answer-line"),
          { opacity: 0, y: 8 },
          { ...rise, duration: 0.35, stagger: 0.16 },
          "-=0.15",
        )
        .fromTo(
          one("cite"),
          { opacity: 0, scale: 0.6 },
          { ...pop, stagger: 0.14 },
          "-=0.2",
        );
    },
    // Traceability: the sources behind each citation, then confidentiality.
    ({ tl, one }) => {
      tl.fromTo(
        one("sources-label"),
        { opacity: 0, y: 6 },
        { ...rise, duration: 0.3 },
      )
        .fromTo(
          one("source"),
          { opacity: 0, y: 8 },
          { ...rise, stagger: 0.12 },
          "-=0.15",
        )
        .fromTo(one("confidential"), { opacity: 0, scale: 0.85 }, pop, "-=0.1");
    },
  ],

  indibot: [
    // Qualification: a visitor asks; the lead card fills itself.
    ({ tl, one, typed, standalone }) => {
      tl.fromTo(one("visitor"), arriveFrom, arrive)
        .fromTo(one("lead"), { opacity: 0, y: 12 }, rise, "+=0.1")
        .fromTo(
          one("pending"),
          { opacity: 0 },
          { opacity: 1, duration: 0.2 },
          "<",
        )
        .fromTo(
          one("field-first"),
          { opacity: 0 },
          { opacity: 1, duration: 0.2 },
        )
        .fromTo(typed("field-typed"), { opacity: 0 }, typing);
      if (standalone) {
        tl.fromTo(
          one("field-next"),
          { opacity: 0, x: -6 },
          { opacity: 1, x: 0, duration: 0.3 },
          "+=0.15",
        )
          .to(one("pending"), { opacity: 0, duration: 0.2 }, "+=0.2")
          .fromTo(one("qualified"), { opacity: 0, scale: 0.85 }, pop, "<0.1");
      }
    },
    // Guided conversation: the bot asks, the visitor picks a quick reply.
    ({ tl, one }) => {
      tl.fromTo(one("question"), arriveFrom, arrive)
        .fromTo(
          one("choice"),
          { opacity: 0, y: 8 },
          { ...rise, duration: 0.3, stagger: 0.08 },
        )
        .fromTo(
          one("picked"),
          { opacity: 0 },
          { opacity: 1, duration: 0.2 },
          "+=0.25",
        )
        .fromTo(
          one("field-next"),
          { opacity: 0, x: -6 },
          { opacity: 1, x: 0, duration: 0.3 },
        );
    },
    // Automation: the bot writes (the visor glances), replies, hands over.
    ({ tl, one }) => {
      tl.fromTo(one("typing"), { opacity: 0 }, { opacity: 1, duration: 0.15 })
        .fromTo(
          one("eyes"),
          { xPercent: 0 },
          {
            xPercent: 30,
            duration: 0.22,
            ease: "power1.inOut",
            yoyo: true,
            repeat: 3,
          },
          "<",
        )
        .to(one("typing"), { opacity: 0, duration: 0.15 })
        .fromTo(one("reply"), arriveFrom, arrive, "<")
        .fromTo(
          one("handover"),
          { opacity: 0, x: -8 },
          { opacity: 1, x: 0, duration: 0.35 },
        )
        .to(one("pending"), { opacity: 0, duration: 0.2 }, "+=0.1")
        .fromTo(one("qualified"), { opacity: 0, scale: 0.85 }, pop, "<0.1");
    },
    // Multi-purpose: the same bot at the other front desks.
    ({ tl, one }) => {
      tl.fromTo(
        one("channels"),
        { opacity: 0 },
        { opacity: 1, duration: 0.01 },
      ).fromTo(
        one("channel"),
        { opacity: 0, scale: 0.85 },
        { ...pop, stagger: 0.1 },
      );
    },
  ],

  formia: [
    // Structured programmes: the objective is typed, the plan builds itself.
    ({ tl, one, typed }) => {
      tl.fromTo(one("field"), { opacity: 0, y: 12 }, rise)
        .fromTo(typed("query"), { opacity: 0 }, typing, "-=0.15")
        .fromTo(one("modules"), { opacity: 0 }, { opacity: 1, duration: 0.01 })
        .fromTo(
          one("module"),
          { opacity: 0, x: -14 },
          { opacity: 1, x: 0, duration: 0.45, stagger: 0.2 },
        )
        .fromTo(
          one("duration"),
          { opacity: 0 },
          { opacity: 1, duration: 0.25, stagger: 0.2 },
          "<0.3",
        );
    },
    // Compliance: the certification structure is ticked, then ready.
    ({ tl, one }) => {
      tl.fromTo(
        one("check"),
        { opacity: 0, x: -8 },
        { opacity: 1, x: 0, duration: 0.3, stagger: 0.14 },
      )
        .fromTo(one("assessment"), { opacity: 0, scale: 0.85 }, pop, "+=0.1")
        .fromTo(one("ready"), { opacity: 0, scale: 0.85 }, pop, "+=0.1");
    },
    // Personalisation: audience, sector, level and duration.
    ({ tl, one }) => {
      tl.fromTo(
        one("audience"),
        { opacity: 0 },
        { opacity: 1, duration: 0.01 },
      ).fromTo(
        one("audience-chip"),
        { opacity: 0, scale: 0.85 },
        { ...pop, stagger: 0.1 },
      );
    },
    // Time saved: the two bars, then the gain.
    ({ tl, one }) => {
      tl.fromTo(
        one("time-bar"),
        { scaleX: 0 },
        { scaleX: 1, duration: 0.7, stagger: 0.35, ease: "power2.out" },
      ).fromTo(one("saved"), { opacity: 0, y: 10 }, rise, "-=0.1");
    },
  ],
};

function tools(root: Element, tl: gsap.core.Timeline, standalone: boolean) {
  const q = gsap.utils.selector(root);
  const one = (role: string) => q(`[data-role="${role}"]`);
  const typed = (role: string) => {
    const element = one(role)[0];
    return element
      ? SplitText.create(element, { type: "words,chars" }).chars
      : [];
  };
  return { tl, one, typed, standalone };
}

/**
 * The paused timeline of a product's whole window, one label per state:
 * every feature's beat in turn.
 */
export function buildStageTimeline(root: Element, product: SaasSlug) {
  const tl = gsap.timeline({ paused: true, defaults: { ease: "power2.out" } });
  const kit = tools(root, tl, false);
  tl.addLabel(stageLabel(0), 0);
  builders[product].forEach((build, index) => {
    build(kit);
    tl.addLabel(stageLabel(index + 1));
  });
  return tl;
}

/** The paused timeline of one feature's close-up. */
export function buildDetailTimeline(
  root: Element,
  product: SaasSlug,
  feature: number,
) {
  const tl = gsap.timeline({ paused: true, defaults: { ease: "power2.out" } });
  builders[product][feature]?.(tools(root, tl, true));
  return tl;
}
