import type { SeoOverrides } from "@/content/types";

/**
 * Search snippets where the page's own lead is too long or too short for a
 * meta description (120 to 160 characters), and shorter titles where the
 * visible one exceeds 60. Keys are internal pathnames, slugs filled in.
 */
export const seo: SeoOverrides = {
  "/": {
    description:
      "Independent AI transformation firm in Europe and Africa. From strategy to production, we build AI systems that are useful, governed and used by your teams.",
  },
  "/sovereignty": {
    description:
      "Keep control of your data, technology choices and compliance. We map dependencies and help you choose between hyperscalers and sovereign solutions.",
  },
  "/products/ia4africa": {
    description:
      "ia4africa.org, the reference on AI in Africa: analyses, use cases and resources on AI, its uses and digital sovereignty across the continent.",
  },
  "/industries/industry": {
    description:
      "Industry 4.0: we digitise production, maintenance and supervision, connect the shop floor to your information system, and help you anticipate.",
  },
  "/industries/smb": {
    description:
      "Enterprise-grade AI sized for SMBs and independents: accessible digitisation, automation that frees up time, and AI tools usable without developers.",
  },
  "/industries/education": {
    description:
      "AI for schools, training centres and universities: learning platforms, faster course production and generative AI training for teaching teams.",
  },
  "/industries/communication": {
    description:
      "For brands, media and cultural organisations: editorial experiences, campaigns, event platforms and measurement, from first touch to final figure.",
  },
  "/work": {
    title: "Work",
    description:
      "A selection of our engagements across AI, data, automation, platforms and operational transformation, each built to leave a lasting capability.",
  },
  "/work/jurisis": {
    description:
      "An AI LegalTech platform that makes Belgian legal information clearer and more usable for citizens and legal professionals, with sourced answers.",
  },
  "/work/hyla-shop": {
    description:
      "An e-commerce and information platform for Hyla air purification and surface cleaning products in Belgium, built to educate before it sells.",
  },
  "/work/ecole-du-numerique": {
    description:
      "An intensive EdTech platform covering technology, AI, cybersecurity, no-code, data and digital marketing, organised into clear learning paths.",
  },
  "/work/black-history-month": {
    description:
      "A platform to promote, organise and showcase Black History Month events in Aachen, with a full programme, a newsletter and its community.",
  },
  "/academy": {
    description:
      "Practical AI training built on real cases: six domains, from executive briefings to certification pathways, so the transformation stays in-house.",
  },
  "/insights": {
    description:
      "Analysis, guides and news from Digital House Company on AI, data, cybersecurity and digital sovereignty, drawn from our work in the field.",
  },
  "/insights/cybersecurity-five-habits": {
    title: "Cybersecurity: 5 habits that protect 80% of organisations",
  },
  "/insights/jurisis-updates": {
    title: "Jurisis: sourced answers and a broader knowledge base",
    description:
      "Jurisis, our AI assistant for legal professionals, keeps improving: every answer now cites its sources, and the knowledge base covers more of the law.",
  },
  "/about": {
    description:
      "An independent AI transformation firm rooted in Europe and Africa: short decisions, useful prototypes, serious architecture and skills transferred.",
  },
  "/contact": {
    description:
      "Book a call directly in our calendar, or send us a message. We read every request and reply personally, from our offices in Brussels and Yaoundé.",
  },
};
