import type { SiteContent } from "@/content/types";
import { expertise, sovereignty } from "@/content/en/expertise";
import { about, academyPage } from "@/content/en/company";
import { industryPages } from "@/content/en/industries";
import { insights } from "@/content/en/insights";
import { legalContent } from "@/content/en/legal";
import { seo } from "@/content/en/seo";
import { productPages } from "@/content/en/products";
import { work } from "@/content/en/work";

const brand = "Digital House Company";

export const en: SiteContent = {
  company: {
    address: "Avenue de la Basilique 385, 1081 Koekelberg, Brussels, Belgium",
    offices: {
      brussels: "Brussels, Belgium",
      yaounde: "Yaoundé, Cameroon",
    },
  },
  poles: {
    advise: {
      title: "Advise",
      description: "Turn AI ambition into an executable roadmap.",
    },
    build: { title: "Build", description: "Where strategy becomes system." },
    operate: {
      title: "Operate",
      description: "Critical systems, run and improved every day.",
    },
    train: {
      title: "Train",
      description: "Adoption isn’t decreed. It’s learned.",
    },
    invest: {
      title: "Invest",
      description: "Field insight, turned into products.",
    },
  },
  products: {
    formia: { title: "FormIA", description: "The copilot for trainers" },
    jurisis: {
      title: "Jurisis",
      description: "The AI legal assistant, fully sourced",
    },
    indibot: {
      title: "Indibot",
      description: "The AI assistant that qualifies every request",
    },
    ia4africa: {
      title: "ia4africa",
      description: "The reference on AI in Africa",
    },
    figmani: {
      title: "Figmani",
      description: "The design and prototyping hub",
    },
    "uxdesign-cm": {
      title: "UXDesign.cm",
      description: "UX culture for Central Africa",
    },
  },
  industries: {
    healthcare: {
      title: "Healthcare",
      description:
        "Save clinical and administrative time without compromising patient confidentiality.",
    },
    industry: {
      title: "Industry 4.0",
      description:
        "Connect the shop floor to your information system. Anticipate instead of react.",
    },
    "public-sector": {
      title: "Public sector",
      description:
        "Accessible public services built on sovereignty, security and verified information.",
    },
    smb: {
      title: "SMBs & independents",
      description:
        "Automation that frees up time, and AI tools your team can use without developers.",
    },
    legal: {
      title: "Legal & regulated professions",
      description:
        "Faster research, strict confidentiality and sources you can verify.",
    },
    education: {
      title: "Education & training",
      description:
        "Bring AI to your teams and learners, from course design to delivery.",
    },
    finance: {
      title: "Finance & fintech",
      description: "Secure, compliant interfaces your clients can trust.",
    },
    communication: {
      title: "Communication & events",
      description:
        "Editorial experiences, campaigns and event platforms, measured end to end.",
    },
  },
  pages: {
    "/": {
      eyebrow: brand,
      title: "AI transformation, from strategy to production",
    },
    "/expertise": { eyebrow: brand, title: "Expertise" },
    "/expertise/advise": { eyebrow: "Expertise", title: "Advise" },
    "/expertise/build": { eyebrow: "Expertise", title: "Build" },
    "/expertise/operate": { eyebrow: "Expertise", title: "Operate" },
    "/expertise/train": { eyebrow: "Expertise", title: "Train" },
    "/expertise/invest": { eyebrow: "Expertise", title: "Invest" },
    "/sovereignty": { eyebrow: "Company", title: "Sovereignty" },
    "/products": { eyebrow: brand, title: "Products" },
    "/industries": { eyebrow: brand, title: "Industries" },
    "/industries/healthcare": { eyebrow: "Industries", title: "Healthcare" },
    "/industries/industry": { eyebrow: "Industries", title: "Industry 4.0" },
    "/industries/public-sector": {
      eyebrow: "Industries",
      title: "Public sector",
    },
    "/industries/smb": { eyebrow: "Industries", title: "SMBs & independents" },
    "/industries/legal": {
      eyebrow: "Industries",
      title: "Legal & regulated professions",
    },
    "/industries/education": {
      eyebrow: "Industries",
      title: "Education & training",
    },
    "/industries/finance": {
      eyebrow: "Industries",
      title: "Finance & fintech",
    },
    "/industries/communication": {
      eyebrow: "Industries",
      title: "Communication & events",
    },
    "/work": { eyebrow: brand, title: "Work" },
    "/academy": { eyebrow: brand, title: "Academy" },
    "/insights": { eyebrow: "Company", title: "Insights" },
    "/about": { eyebrow: "Company", title: "About" },
    "/contact": { eyebrow: "Company", title: "Contact" },
    "/legal-notice": { eyebrow: brand, title: "Legal notice" },
    "/privacy": { eyebrow: brand, title: "Privacy policy" },
  },
  home: {
    hero: {
      eyebrow: "AI transformation firm, Europe & Africa",
      title: "Reinventing business with AI.",
      lead: "From strategy to production, we build AI systems that are useful, governed and actually used by your teams.",
      primaryCta: "Book a call",
      secondaryCta: "Explore our expertise",
      partnersLabel: "Technology partners",
    },
    proofs: [
      {
        value: 600,
        suffix: "+",
        label: "organisations supported",
        icon: "building",
      },
      {
        value: 5,
        label: "practices, from advisory to products",
        icon: "layers",
      },
      { value: 2, label: "continents, Europe and Africa", icon: "globe" },
      {
        value: 1000,
        suffix: "+",
        label: "professionals trained",
        icon: "graduation",
      },
      {
        value: 96,
        suffix: "%",
        label: "participant satisfaction",
        icon: "smile",
      },
    ],
    plunge: "Beyond the pilot. Down to the system.",
    method: {
      eyebrow: "Our method",
      steps: [
        {
          title: "Diagnose",
          text: "Understand your priorities, your data and your constraints before writing a single line of code.",
          well: "checklist",
        },
        {
          title: "Build",
          text: "Prototype fast, secure the architecture and embed AI into the way your business actually works.",
          well: "prototype",
        },
        {
          title: "Scale",
          text: "Move from pilot to everyday use, with governance and clear metrics.",
          well: "curve",
        },
        {
          title: "Operate",
          text: "Maintain, improve and hand the skills over to your teams.",
          well: "runbook",
        },
      ],
    },
    practices: {
      eyebrow: "What we do",
      title: "One value chain. Five practices.",
      lead: "We don’t stop at recommendations. The same team advises, builds, operates, trains, and turns what it learns into products.",
      link: "Explore",
    },
    products: {
      eyebrow: "Products",
      title: "Products born in the field.",
      lead: "Every problem we solve twice becomes a reusable asset. Six products and hubs, already in use.",
      cardLink: "View product",
      allLink: "All products",
      spotlight: {
        jurisis: {
          promise: "Legal research, fully sourced.",
          figures: [
            {
              before: "up to",
              value: 70,
              suffix: "%",
              label: "less research time",
            },
            { value: 100, suffix: "%", label: "sourced answers" },
          ],
        },
        indibot: {
          promise: "Every request, qualified.",
          figures: [
            {
              value: 60,
              suffix: "%",
              label: "of requests qualified automatically",
            },
            { value: "24/7", label: "availability" },
          ],
        },
        formia: {
          promise: "Certified programmes, designed in hours.",
          figures: [
            {
              before: "up to",
              value: 80,
              suffix: "%",
              label: "less design time",
            },
            { value: 4, suffix: "\u00a0h", label: "for a complete programme" },
          ],
        },
      },
    },
    industries: {
      eyebrow: "Industries",
      title: "Built for demanding environments.",
    },
    sovereignty: {
      eyebrow: "Sovereignty & trust",
      title: "Performance without hidden dependencies.",
      lead: "Neither paranoia nor naivety. We map your dependencies, measure the risk and help you choose, workload by workload, between hyperscalers and sovereign solutions.",
      problems: [
        "Vendor and hyperscaler lock-in",
        "Data outside your jurisdiction",
        "Shadow AI, used without oversight",
        "Compliance handled in silos: AI Act, GDPR, NIS2",
      ],
      cta: "Explore our approach",
    },
    values: {
      eyebrow: "Our standards",
      title: "What we hold ourselves to.",
      items: [
        {
          title: "Concrete",
          text: "We deliver systems, not just recommendations.",
        },
        {
          title: "Sovereign",
          text: "We protect your data, your technology choices and your autonomy.",
        },
        {
          title: "Measurable",
          text: "Value you can observe, in time, quality, risk or revenue.",
        },
        {
          title: "Transferable",
          text: "We train your teams so the expertise stays in-house.",
        },
      ],
    },
    academy: {
      eyebrow: "Academy",
      title: "Adoption isn’t decreed. It’s learned.",
      lead: "Hands-on programmes built on real cases, for executives, managers and technical teams. Taught by practitioners who are also consultants on live projects.",
      figures: [
        { value: 1000, suffix: "+", label: "professionals trained" },
        { value: "20–30%", label: "operational efficiency gained" },
        { value: 96, suffix: "%", label: "participant satisfaction" },
        { value: 6, label: "training domains" },
      ],
      cta: "Discover the Academy",
      caption: "AI-generated illustration. Location and people are fictional.",
    },
  },
  expertise,
  sovereignty,
  productPages,
  industryPages,
  work,
  academyPage,
  about,
  insights,
  legal: legalContent,
  seo,
};
