"use client";

import {
  Building2,
  Globe,
  GraduationCap,
  Layers,
  Smile,
  type LucideIcon,
} from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useMemo, useRef } from "react";
import { useSectionNav } from "@/components/chrome/page-sections";
import { Eyebrow } from "@/components/layout/primitives";
import { Marquee } from "@/components/motion/marquee";
import { useSmoothScroll } from "@/components/providers/smooth-scroll";
import { ButtonLink } from "@/components/ui/button-link";
import type { MethodWellKey, ProofIcon } from "@/content/types";
import { gsap, SplitText, useGSAP } from "@/lib/motion/gsap";
import {
  afterCurtain,
  motionConditions,
  readConditions,
} from "@/lib/motion/media";
import { MatterLayer } from "@/components/home/matter";
import { MethodWell } from "@/components/home/method-wells";
import { buildWellTimeline } from "@/components/home/well-timeline";
import { cn, ordinal } from "@/lib/utils";

const icons: Record<ProofIcon, LucideIcon> = {
  building: Building2,
  layers: Layers,
  globe: Globe,
  graduation: GraduationCap,
  smile: Smile,
};

// Proof entrances are staggered by this much (scatter timeline units).
const PROOF_STAGGER = 0.09;

/*
 * Scene clock, in timeline units. The master timeline lasts 6.8 units and is
 * scrubbed over the pin distance (runway minus one viewport).
 */
const CLOCK = {
  length: 6.8,
  // The copy and its CTAs leave together; the proofs take their place.
  hero: { marquee: [0, 0.15], copy: [0.15, 0.6], cta: [0.3, 0.7] },
  scatter: [0.45, 1.7],
  zoom: {
    down: [0.45, 1.7],
    dive: [1.7, 2.6],
    seam: [2.35, 2.6],
    macro: [2.6, 2.8],
  },
  plunge: { in: [2.3, 2.5], out: [2.65, 2.8] },
  morph: { start: 2.8, slot: 1 },
} as const;
const RUNWAY_VH = { desktop: 460, mobile: 360 };

export type SceneProps = {
  hero: {
    eyebrow: string;
    title: string;
    lead: string;
    primaryCta: string;
    secondaryCta: string;
    partnersLabel: string;
  };
  partners: readonly string[];
  proofs: { value: number; suffix?: string; label: string; icon: ProofIcon }[];
  plunge: string;
  method: {
    eyebrow: string;
    steps: { title: string; text: string; well: MethodWellKey }[];
  };
};

export function HomeScene({
  hero,
  partners,
  proofs,
  plunge,
  method,
}: SceneProps) {
  const root = useRef<HTMLElement>(null);
  const locale = useLocale();
  const tNav = useTranslations("PageNav");
  // The pinned scene is the page's introduction in the page navigation.
  useSectionNav("introduction", tNav("intro"), root);
  const { lenis } = useSmoothScroll();
  // Read through a ref: Lenis arrives after mount and must not rebuild the scene.
  const lenisRef = useRef(lenis);
  useEffect(() => {
    lenisRef.current = lenis;
  }, [lenis]);
  const format = useMemo(() => new Intl.NumberFormat(locale), [locale]);
  const figure = (value: number, suffix = "") =>
    `${format.format(value)}${suffix}`;
  const total = method.steps.length;

  useGSAP(
    () => {
      const scene = root.current;
      if (!scene) return;
      const q = gsap.utils.selector(scene);

      const mm = gsap.matchMedia();
      mm.add(motionConditions, (context) => {
        const { reduced, mobile } = readConditions(context);
        if (reduced) {
          scene
            .querySelectorAll("[data-split]")
            .forEach((el) => el.setAttribute("data-split-ready", ""));
          return;
        }

        const runway = mobile ? RUNWAY_VH.mobile : RUNWAY_VH.desktop;
        const indicator = q("[data-morph-index]")[0];
        const steps = q("[data-step]");
        let activeCard = -1;

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: scene,
            start: "top top",
            end: () =>
              `+=${(runway / 100) * window.innerHeight - window.innerHeight}`,
            pin: true,
            // <main> is a flex column, where ScrollTrigger turns spacing off by default.
            pinSpacing: true,
            scrub: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
          onUpdate: () => {
            const index = gsap.utils.clamp(
              0,
              total - 1,
              Math.floor((tl.time() - CLOCK.morph.start) / CLOCK.morph.slot),
            );
            if (index !== activeCard && indicator) {
              activeCard = index;
              indicator.textContent = ordinal(index + 1);
              steps.forEach((step, i) =>
                step.toggleAttribute("data-active", i === index),
              );
            }
          },
        });

        const span = ([a, b]: readonly [number, number]) => b - a;

        // Hero: the marquee dies first, the copy leaves, the CTAs hold on.
        const { marquee, copy, cta } = CLOCK.hero;
        tl.to(
          q("[data-hero-marquee]"),
          { opacity: 0, duration: span(marquee) },
          marquee[0],
        )
          .to(
            q("[data-hero-copy]"),
            { y: -60, opacity: 0, duration: span(copy) },
            copy[0],
          )
          .to(
            q("[data-hero-veil]"),
            { opacity: 0, duration: span(copy) },
            copy[0],
          )
          .to(
            q("[data-hero-cta]"),
            { y: -40, opacity: 0, duration: span(cta) },
            cta[0],
          );

        /*
         * Proofs, with their entrance, hold and exit compressed into its
         * window. Each counter shares its card's entrance: same start, same
         * length, same ease, so it lands on its value exactly as the card
         * reaches opacity 1, before the hold. Scrubbing back counts down.
         */
        const cards = q("[data-proof]");
        const values = q("[data-proof-value]");
        const scatter = gsap.timeline({ defaults: { ease: "none" } });
        cards.forEach((card, index) => {
          const proof = proofs[index];
          const node = values[index];
          const state = { value: 0 };
          const at = index * PROOF_STAGGER;
          scatter
            .fromTo(
              card,
              { opacity: 0, y: 30 },
              { opacity: 1, y: 0, duration: 1 },
              at,
            )
            .fromTo(
              state,
              { value: 0 },
              {
                value: proof.value,
                duration: 1,
                snap: { value: 1 },
                onUpdate: () => {
                  node.textContent = figure(state.value, proof.suffix);
                },
              },
              at,
            );
        });
        // A long hold: the moment to read the figures.
        scatter.to({}, { duration: 1 }).to(cards, {
          opacity: 0,
          y: -200,
          stagger: PROOF_STAGGER,
          duration: 1,
        });
        tl.add(
          scatter.timeScale(scatter.duration() / span(CLOCK.scatter)),
          CLOCK.scatter[0],
        );

        // Matter: steps back under the figures, then dives into its fibre.
        const zoom = q("[data-matter-zoom]");
        const { down, dive, seam, macro: macroWindow } = CLOCK.zoom;
        tl.set(zoom, { willChange: "transform" }, down[0] - 0.05)
          .fromTo(
            zoom,
            { scale: 1 },
            { scale: 0.92, duration: span(down) },
            down[0],
          )
          .fromTo(
            zoom,
            { scale: 0.92 },
            {
              scale: 3,
              duration: span(dive),
              ease: "power2.in",
              immediateRender: false,
            },
            dive[0],
          )
          .fromTo(
            q("[data-matter-macro]"),
            { opacity: 0 },
            { opacity: 1, duration: span(seam) },
            seam[0],
          )
          .set(q("[data-matter-large]"), { opacity: 0 }, seam[1])
          .fromTo(
            zoom,
            { scale: 3 },
            {
              scale: 3 * 1.15,
              duration: span(macroWindow),
              immediateRender: false,
            },
            macroWindow[0],
          )
          .to(
            q("[data-matter-macro]"),
            { opacity: 0.3, duration: span(CLOCK.plunge.out) },
            CLOCK.plunge.out[0],
          )
          .set(zoom, { willChange: "auto" }, macroWindow[1]);

        // The chapter's only interface: one sentence.
        const plungeNode = q("[data-plunge]");
        tl.fromTo(
          plungeNode,
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: span(CLOCK.plunge.in) },
          CLOCK.plunge.in[0],
        ).to(
          plungeNode,
          { opacity: 0, y: -24, duration: span(CLOCK.plunge.out) },
          CLOCK.plunge.out[0],
        );

        // Method, slot morph: one card at a time, strictly sequential.
        const { start, slot } = CLOCK.morph;
        tl.fromTo(
          q("[data-morph-head]"),
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.2 },
          start,
        ).fromTo(
          q("[data-morph-progress]"),
          { scaleX: 0 },
          { scaleX: 1, duration: CLOCK.length - start },
          start,
        );
        q("[data-morph-card]").forEach((card, index) => {
          const last = index === total - 1;
          const beat = gsap.timeline({ defaults: { ease: "none" } });
          beat
            .fromTo(card, { opacity: 0, y: 40 }, { opacity: 1, duration: 0.3 })
            .fromTo(
              card.querySelector("[data-card-surface]"),
              { opacity: 0.72 },
              { opacity: 1, duration: 0.3 },
              0,
            )
            .to(card, { y: -20, duration: 0.5 });
          if (!last) beat.to(card, { opacity: 0, y: -30, duration: 0.1 });
          const well = card.querySelector("[data-well]");
          if (well) {
            beat.add(buildWellTimeline(well, method.steps[index].well), 0.05);
          }
          // A 0.9 unit beat stretched to the card's slot.
          tl.add(beat.timeScale(0.9 / slot), start + index * slot);
        });
        tl.set({}, {}, CLOCK.length);

        // A CTA focused after it left the stage brings the hero back.
        const trigger = tl.scrollTrigger;
        const onFocus = () => {
          if (!trigger || trigger.progress < 0.02) return;
          const smooth = lenisRef.current;
          if (smooth)
            smooth.scrollTo(trigger.start, { immediate: true, force: true });
          else window.scrollTo(0, trigger.start);
        };
        const ctaNode = q("[data-hero-cta]")[0];
        ctaNode?.addEventListener("focusin", onFocus);

        /*
         * Load: matter first, then the type. The H1 is painted by the
         * server and is the LCP element, so it only animates when a curtain
         * (preloader or page transition) hides it right now: its lines are
         * masked under the curtain and rise once it lifts. On a direct load
         * it stays put and only the matter, eyebrow, lead and CTAs enter.
         */
        const title = q("[data-hero-title]")[0];
        // Under the preloader the title stays painted (LCP); only a page
        // transition masks it.
        const titleSplit = document.documentElement.hasAttribute("data-curtain")
          ? SplitText.create(title, { type: "lines", mask: "lines" })
          : null;
        if (titleSplit) gsap.set(titleSplit.lines, { yPercent: 110 });

        const cancelIntro = afterCurtain(context, () => {
          const lead = q("[data-hero-lead]")[0];
          const leadSplit = SplitText.create(lead, {
            type: "lines,words",
            mask: "lines",
            aria: "none",
          });
          lead.setAttribute("data-split-ready", "");
          const intro = gsap
            .timeline({
              defaults: { ease: "power2.out" },
              onComplete: () => {
                titleSplit?.revert();
                leadSplit.revert();
              },
            })
            .fromTo(
              q("[data-intro='matter']"),
              { scale: 1.15, opacity: 0.7 },
              { scale: 1, opacity: 1, duration: 3 },
              0,
            )
            .fromTo(
              q("[data-intro='eyebrow']"),
              { y: 12, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.6 },
              0.3,
            )
            .fromTo(
              leadSplit.words,
              { yPercent: 110 },
              { yPercent: 0, stagger: 0.02, duration: 1, ease: "enter" },
              0.6,
            )
            .fromTo(
              q("[data-intro='fade']"),
              { y: 16, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.6 },
              0.9,
            );
          if (titleSplit) {
            intro.fromTo(
              titleSplit.lines,
              { yPercent: 110 },
              { yPercent: 0, stagger: 0.06, duration: 1.2, ease: "enter" },
              0.3,
            );
          }
        });

        return () => {
          cancelIntro();
          ctaNode?.removeEventListener("focusin", onFocus);
        };
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="introduction"
      data-home-scene=""
      aria-labelledby="home-title"
      className="relative cine:-mt-(--header-h) cine:h-screen cine:overflow-hidden"
    >
      {/* Hero: matter behind, then copy. In the static render only this block carries the matter. */}
      <div className="relative flex min-h-svh flex-col overflow-hidden cine:absolute cine:inset-0 cine:min-h-0">
        <MatterLayer />
        {/*
         * From 768px the stills leave their left side empty for the copy: no
         * veil. Under 768px the matter lies right under the text, so a
         * uniform veil keeps it AA.
         */}
        <div
          aria-hidden="true"
          data-hero-veil=""
          className="pointer-events-none absolute inset-0 bg-[color-mix(in_srgb,var(--bg)_85%,transparent)] md:hidden"
        />

        <div className="relative container-site flex flex-1 flex-col justify-center pt-(--header-h) pb-28">
          <div
            data-hero-copy=""
            className="max-w-4xl lg:max-w-[calc(50vw-var(--gutter))]"
          >
            <div data-intro="eyebrow">
              <Eyebrow>{hero.eyebrow}</Eyebrow>
            </div>
            <h1
              id="home-title"
              data-hero-title=""
              className="mt-6 type-display-xl text-ink"
            >
              {hero.title}
            </h1>
            <p data-hero-lead="" data-split="" className="mt-6 type-lead">
              {hero.lead}
            </p>
          </div>
          <div data-hero-cta="" className="mt-10">
            <div
              data-intro="fade"
              className="flex flex-wrap items-center gap-4"
            >
              <ButtonLink href="/contact" size="lg" magnetic>
                {hero.primaryCta}
              </ButtonLink>
              <ButtonLink href="/expertise" variant="secondary" size="lg" arrow>
                {hero.secondaryCta}
              </ButtonLink>
            </div>
          </div>
        </div>

        <div
          data-hero-marquee=""
          className="relative pb-6 cine:absolute cine:inset-x-0 cine:bottom-0"
        >
          <div
            data-intro="fade"
            className="container-site flex items-center gap-6 max-md:[&_.marquee-track]:animate-none!"
          >
            <p className="shrink-0 type-small text-ink-2">
              {hero.partnersLabel}
            </p>
            <div className="min-w-0 flex-1">
              <Marquee
                duration={45}
                label={hero.partnersLabel}
                className="gap-6"
              >
                {partners.map((name) => (
                  <span
                    key={name}
                    className="flex items-center gap-6 text-sm font-medium whitespace-nowrap text-ink-muted"
                  >
                    {name}
                    <span
                      aria-hidden="true"
                      className="size-1 rounded-full bg-accent"
                    />
                  </span>
                ))}
              </Marquee>
            </div>
          </div>
        </div>
      </div>

      {/*
       * Proofs: from 768px the figures take the copy's place, in the
       * left half the stills leave empty: a lead figure, then a 2 x 2 grid,
       * each under a rule, no cards. A column of cards on phones, a grid
       * when static.
       */}
      <div className="container-site py-(--section-y) cine:pointer-events-none cine:absolute cine:inset-0 cine:flex cine:flex-col cine:justify-center cine:py-0 cine:pt-(--header-h)">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5 cine:mx-auto cine:flex cine:w-full cine:max-w-[420px] cine:flex-col cine:gap-3 md:cine:mx-0 md:cine:grid md:cine:max-w-[min(640px,calc(50vw-var(--gutter)))] md:cine:grid-cols-2 md:cine:gap-x-(--grid-gap) md:cine:gap-y-[clamp(1.25rem,4vh,2.5rem)]">
          {proofs.map((proof) => {
            const Icon = icons[proof.icon];
            return (
              <li key={proof.label} className="md:cine:first:col-span-2">
                <div
                  data-proof=""
                  className={cn(
                    // A card: static render and phones.
                    "flex h-full items-center gap-4 rounded-md bg-surface p-4 elev-2 lg:flex-col lg:items-start lg:justify-between cine:opacity-0",
                    // From 768px in the scene: a figure under a rule.
                    "md:cine:block md:cine:rounded-none md:cine:border-t-line-strong md:cine:bg-transparent md:cine:px-0 md:cine:pt-4 md:cine:pb-0 md:cine:shadow-none md:cine:[--elev-tint:transparent]",
                  )}
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-sm bg-accent-soft text-accent-text md:cine:hidden">
                    <Icon aria-hidden="true" className="size-5" />
                  </span>
                  <span className="block">
                    <span
                      data-proof-value=""
                      className="block font-heading text-[clamp(2.25rem,1.6rem+2vw,3.5rem)] leading-none font-extrabold tracking-tight text-ink tabular-nums md:cine:text-[clamp(2.25rem,1.2rem+2.2vw,3.5rem)] md:cine:in-[li:first-child]:text-[clamp(3rem,1.6rem+3.6vw,5.5rem)]"
                    >
                      {figure(proof.value, proof.suffix)}
                    </span>
                    <span className="mt-2 block text-sm leading-snug text-ink-2 md:cine:max-w-[26ch] md:cine:text-base">
                      {proof.label}
                    </span>
                  </span>
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Plunge: the chapter's only interface element. */}
      <div className="container-site grid place-items-center py-(--section-y) cine:pointer-events-none cine:absolute cine:inset-0 cine:py-0">
        {/* Functional scrim: keeps the sentence AA over the darkest part of the macro. */}
        <div
          aria-hidden="true"
          data-plunge=""
          className="absolute inset-0 hidden cine:block cine:opacity-0"
          style={{
            background:
              "radial-gradient(ellipse 60% 45% at 50% 50%, color-mix(in srgb, var(--bg) 88%, transparent) 0%, color-mix(in srgb, var(--bg) 60%, transparent) 55%, transparent 100%)",
          }}
        />
        <h2
          data-plunge=""
          className="max-w-4xl text-center type-display text-ink cine:opacity-0"
        >
          {plunge}
        </h2>
      </div>

      {/*
       * Method: one slot, one card at a time. Static: a list.
       * From 1024px a stepper on the left names the four steps and lights the
       * active one; the card holds the copy and the illustration. The slot
       * width follows the height budget so the card, illustration included,
       * always fits the pinned screen (viewBox ratio 820 / 450).
       */}
      <div className="container-site pb-(--section-y) [--slot-w:min(92vw,720px,calc((100vh_-_362px)*1.82))] lg:[--slot-w:min(92vw,1040px,calc((100vh_-_330px)*1.82_+_280px))] cine:pointer-events-none cine:absolute cine:inset-0 cine:flex cine:flex-col cine:items-center cine:justify-center cine:pt-(--header-h) cine:pb-6">
        <div
          data-morph-head=""
          className="mb-8 w-full cine:mb-5 cine:w-(--slot-w) cine:opacity-0"
        >
          <div className="flex items-center justify-between gap-4">
            <Eyebrow>{method.eyebrow}</Eyebrow>
            <p
              aria-hidden="true"
              className="hidden font-heading text-sm font-bold text-ink-2 tabular-nums cine:block"
            >
              <span data-morph-index="">01</span>
              <span className="text-ink-muted"> / {ordinal(total)}</span>
            </p>
          </div>
          <div
            aria-hidden="true"
            className="mt-3 hidden h-px w-full bg-line cine:block"
          >
            <div
              data-morph-progress=""
              className="h-px w-full origin-left scale-x-0 bg-accent"
            />
          </div>
        </div>

        <div className="cine:w-(--slot-w) lg:cine:grid lg:cine:grid-cols-[minmax(0,15rem)_minmax(0,1fr)] lg:cine:items-center lg:cine:gap-10">
          {/* Stepper: the cards carry the headings, this is a visual index. */}
          <ol
            aria-hidden="true"
            data-morph-head=""
            className="hidden cine:opacity-0 lg:cine:block"
          >
            {method.steps.map((step, index) => (
              <li
                key={step.title}
                data-step=""
                data-active={index === 0 ? "" : undefined}
                className="group/step relative flex items-baseline gap-4 border-t border-line py-5 opacity-40 transition-opacity duration-(--dur-3) ease-ui last:border-b data-active:opacity-100"
              >
                <span
                  aria-hidden="true"
                  className="absolute -top-px left-0 h-px w-full origin-left scale-x-0 bg-accent transition-[scale] duration-(--dur-4) ease-out group-data-active/step:scale-x-100"
                />
                <span className="font-heading text-sm font-bold text-accent-text tabular-nums">
                  {ordinal(index + 1)}
                </span>
                <span className="font-heading text-xl font-bold tracking-tight text-ink">
                  {step.title}
                </span>
              </li>
            ))}
          </ol>

          <ol className="grid gap-6 md:grid-cols-2 cine:gap-0 md:cine:grid-cols-1">
            {method.steps.map((step, index) => (
              <li
                key={step.title}
                data-morph-card=""
                className="relative flex flex-col overflow-hidden rounded-lg bg-bg elev-1 cine:col-start-1 cine:row-start-1 cine:opacity-0"
              >
                {/* Header on the card surface (translucent while entering, solid at hold). */}
                <div className="relative flex gap-4 p-6 md:gap-5 md:p-8 cine:p-5 md:cine:px-7 md:cine:py-6">
                  <div
                    data-card-surface=""
                    aria-hidden="true"
                    className="absolute inset-0 bg-surface"
                  />
                  <span
                    aria-hidden="true"
                    className="relative grid size-10 shrink-0 place-items-center rounded-full bg-accent font-heading text-sm font-bold text-accent-fg tabular-nums md:size-11"
                  >
                    {ordinal(index + 1)}
                  </span>
                  <div className="relative min-w-0">
                    <h2 className="type-h2 text-ink">
                      <span className="sr-only">{ordinal(index + 1)}. </span>
                      {step.title}
                    </h2>
                    <p className="mt-2 max-w-[56ch] text-ink-2">{step.text}</p>
                  </div>
                </div>
                {/* The illustration runs edge to edge, like a product preview. */}
                <div
                  data-well={step.well}
                  className="relative aspect-820/450 flex-1 overflow-hidden border-t border-line bg-bg max-md:aspect-4/3"
                >
                  <MethodWell kind={step.well} />
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
