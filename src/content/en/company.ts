import type { AboutContent, AcademyContent } from "@/content/types";

export const academyPage: AcademyContent = {
  hero: {
    eyebrow: "Academy",
    title: "Train your teams to make AI their own.",
    lead: "Practical learning paths built on real cases, so the transformation stays inside your organisation.",
  },
  domains: {
    eyebrow: "Six domains",
    title: "What your teams will learn.",
    items: [
      {
        title: "Artificial intelligence",
        tags: [
          "ChatGPT",
          "Claude",
          "Copilot",
          "AI agents",
          "Prompt engineering",
          "Model evaluation and security",
        ],
      },
      {
        title: "Data & analytics",
        tags: [
          "SQL",
          "Python",
          "Databricks",
          "Power BI",
          "Dashboards",
          "Data governance and quality",
        ],
      },
      {
        title: "Cloud & DevOps",
        tags: [
          "Docker",
          "Git",
          "APIs",
          "Observability",
          "Cloud fundamentals",
          "Hybrid and sovereign architecture",
        ],
      },
      {
        title: "Automation & no-code",
        tags: [
          "n8n",
          "Make",
          "Bubble",
          "Lovable",
          "Retool",
          "Workflows and agent orchestration",
        ],
      },
      {
        title: "Cyber & compliance",
        tags: [
          "Cyber hygiene",
          "GDPR",
          "NIS2",
          "AI Act",
          "Data protection",
          "Maturity audits",
        ],
      },
      {
        title: "Experience & transformation",
        tags: [
          "UX/UI",
          "Adoption",
          "Change management",
          "AI marketing",
          "Design thinking",
          "Project leadership",
        ],
      },
    ],
  },
  formats: {
    eyebrow: "Formats",
    title: "A format for every need.",
    headers: { format: "Format", duration: "Duration", objective: "Objective" },
    rows: [
      {
        format: "Executive briefing",
        duration: "2 h",
        objective: "Understand AI and decide",
      },
      {
        format: "In-company training",
        duration: "1–3 days",
        objective: "Your cases and your tools",
      },
      {
        format: "Online sessions",
        duration: "4 h",
        objective: "Short, actionable formats",
      },
      {
        format: "Certification pathway",
        duration: "4–12 weeks",
        objective: "Assessment, certification and follow-up",
      },
    ],
  },
  pedagogy: {
    eyebrow: "Our approach",
    title: "Learning that sticks.",
    items: [
      {
        title: "Real cases, not generic slides",
        text: "We work on your processes, your data and your tools.",
        icon: "target",
      },
      {
        title: "Practitioner trainers",
        text: "Our trainers are also consultants on live projects.",
        icon: "user-cog",
      },
      {
        title: "Deliverables you keep",
        text: "Prompts, workflows, dashboards and a post-training adoption plan.",
        icon: "file-check",
      },
    ],
  },
  call: {
    title: "Let’s build a programme for your teams.",
    text: "Tell us about your teams, your tools and your goals. We’ll suggest the right format.",
  },
};

export const about: AboutContent = {
  hero: {
    eyebrow: "About",
    title: "An independent firm, rooted in Europe and Africa.",
    lead: "We keep the ambition of a large transformation firm, with a more direct approach: short decisions, useful prototypes, serious architecture, and skills transferred to your teams.",
  },
  mission: {
    eyebrow: "Our mission",
    text: "To take organisations from the idea of AI to systems that are useful, operable and measurable, combining advisory, integration, operations, training and products, with a constant focus on sovereignty, security and adoption in the field.",
  },
  ambition: {
    eyebrow: "Our ambition",
    text: "To become a reference technology group for ambitious organisations, covering the full chain of digital reinvention while staying closer to the field, and faster, than the big consulting machines.",
  },
  model: {
    eyebrow: "Our model",
    title: "Four businesses, one value chain.",
    items: [
      {
        title: "Advisory",
        text: "Strategy, governance, architecture, risk and roadmap.",
        icon: "map",
      },
      {
        title: "Build & integrate",
        text: "AI, data, cloud, CRM, ERP, e-commerce, applications and automation.",
        icon: "code",
      },
      {
        title: "Managed services",
        text: "Run, monitoring, continuous improvement, support and outsourced leadership.",
        icon: "server",
      },
      {
        title: "Ventures",
        text: "Proprietary products, accelerators, ecosystem partners and emerging technology.",
        icon: "flask",
      },
    ],
    link: "Explore our expertise",
  },
  europe: {
    eyebrow: "Europe & Africa",
    title: "Two continents, one team.",
    lead: "From Brussels and Yaoundé, we work on projects across Europe, Africa and beyond.",
    offices: {
      brussels: { city: "Brussels", country: "Belgium" },
      yaounde: { city: "Yaoundé", country: "Cameroon" },
    },
    regions: { europe: "Europe", africa: "Africa" },
  },
  team: {
    eyebrow: "Team",
    title: "The people behind the work.",
    placeholder: { name: "Full name", role: "Role" },
    members: {},
  },
  partners: {
    eyebrow: "Ecosystem",
    title: "Our technology partners.",
  },
};
