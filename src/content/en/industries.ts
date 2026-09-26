import type { IndustriesContent } from "@/content/types";

export const industryPages: IndustriesContent = {
  hub: {
    eyebrow: "Industries",
    title: "Eight environments, one standard: systems that get used.",
    lead: "Healthcare, industry, public sector, legal, finance and more. Every environment has its own constraints. Our method adapts; our standards don’t.",
    call: {
      title: "Don’t see your industry?",
      text: "Our method works in any demanding or regulated environment. Tell us about yours.",
    },
  },
  pages: {
    healthcare: {
      title: "More time for care. Less time on paperwork.",
      lead: "Hospitals, medical practices and care homes: we free up clinical and administrative time without ever compromising patient confidentiality.",
      useCases: {
        title: "Where AI makes a difference",
        items: [
          {
            title: "AI agents & RAG on medical documentation",
            text: "Find the right protocol or procedure in seconds, with the source attached.",
            icon: "file-search",
          },
          {
            title: "Record analysis & summaries",
            text: "Structured summaries that save time before every consultation or handover.",
            icon: "clipboard-list",
          },
          {
            title: "Activity, quality & steering dashboards",
            text: "A clear view of activity and quality for management teams.",
            icon: "layout-dashboard",
          },
        ],
      },
      compliance: ["GDPR", "NIS2", "AI Act", "Sovereign hosting"],
    },
    industry: {
      title: "Connect the shop floor. Anticipate instead of react.",
      lead: "We digitise production, maintenance and supervision, and connect the shop floor to your information system.",
      useCases: {
        title: "From the shop floor to the boardroom",
        items: [
          {
            title: "Production ERP",
            text: "Plan, produce and track in a single system, with Odoo Manufacturing or ERPNext.",
            icon: "factory",
          },
          {
            title: "Supervision, SCADA & CMMS",
            text: "Real-time visibility on equipment and maintenance.",
            icon: "gauge",
          },
          {
            title: "Industrial analytics & forecasting",
            text: "Spot drift early and plan capacity with confidence.",
            icon: "trending-up",
          },
        ],
      },
      tools: ["Odoo Manufacturing", "ERPNext"],
    },
    "public-sector": {
      title: "Public services that are accessible, secure and sovereign.",
      lead: "Administrations, embassies and public bodies: we build digital services grounded in sovereignty, security and verified information.",
      useCases: {
        title: "Serving citizens, safely",
        items: [
          {
            title: "Compliance: AI Act, GDPR, NIS2, CyFun",
            text: "A single compliance roadmap instead of scattered obligations.",
            icon: "shield-check",
          },
          {
            title: "Digitisation & workflows",
            text: "Paperless procedures that shorten processing times.",
            icon: "workflow",
          },
          {
            title: "Citizen portals & augmented support",
            text: "Clear answers for citizens, at any hour, with human follow-up.",
            icon: "landmark",
          },
        ],
      },
      compliance: ["AI Act", "GDPR", "NIS2", "CyFun", "EUCS"],
    },
    smb: {
      title: "Enterprise-grade AI, sized for smaller teams.",
      lead: "Accessible digitisation, automation that frees up time, and AI tools your team can use without developers.",
      useCases: {
        title: "Win back your time",
        items: [
          {
            title: "Admin & sales automation",
            text: "Quotes, invoices, follow-ups and reminders that run on their own.",
            icon: "zap",
          },
          {
            title: "An AI assistant with Indibot",
            text: "Qualify every request and answer around the clock.",
            icon: "bot",
          },
          {
            title: "CRM, invoicing, marketing automation & reporting",
            text: "One connected toolset instead of scattered spreadsheets.",
            icon: "layers",
          },
        ],
      },
      tools: ["HubSpot", "Odoo", "n8n", "Brevo"],
    },
    legal: {
      title: "Faster legal work. Every answer sourced.",
      lead: "Law firms, legal departments and regulated professions face constant pressure on time and cost, with strict demands for confidentiality and verifiable sources.",
      useCases: {
        title: "Built for the demands of the law",
        items: [
          {
            title: "Jurisis, the AI legal assistant",
            text: "Augmented legal research with systematic citations.",
            icon: "scale",
          },
          {
            title: "Document automation",
            text: "Qualify, classify and draft faster, with full traceability.",
            icon: "files",
          },
          {
            title: "Augmented search on internal knowledge",
            text: "Put your own precedents and templates to work.",
            icon: "file-search",
          },
        ],
      },
      compliance: ["GDPR", "Professional secrecy"],
    },
    education: {
      title: "Bring AI into the classroom, and into course design.",
      lead: "Schools, training centres and universities: we integrate AI for teaching teams and learners alike.",
      useCases: {
        title: "Learning, augmented",
        items: [
          {
            title: "Learning platforms (LMS)",
            text: "Moodle, TalentLMS or LearnDash, set up around your programmes.",
            icon: "school",
          },
          {
            title: "Course production",
            text: "Faster course design with Articulate 360 and FormIA.",
            icon: "pen-tool",
          },
          {
            title: "Training trainers in generative AI",
            text: "Give your teaching teams the skills to use AI well.",
            icon: "presentation",
          },
        ],
      },
      tools: ["Moodle", "TalentLMS", "LearnDash", "Articulate 360"],
    },
    finance: {
      title: "Secure, compliant and built for trust.",
      lead: "Transactional interfaces and secure systems, with close attention to compliance, reliability and customer experience.",
      useCases: {
        title: "Trust, by design",
        items: [
          {
            title: "Secure institutional websites",
            text: "A credible, compliant online presence.",
            icon: "shield-check",
          },
          {
            title: "Client portals",
            text: "Self-service that is simple for clients and safe for you.",
            icon: "key-round",
          },
          {
            title: "Compliance & reporting automation",
            text: "Less manual work, fewer errors, faster reporting.",
            icon: "chart-column",
          },
        ],
      },
      compliance: ["DORA", "GDPR", "NIS2", "ISO 27001"],
    },
    communication: {
      title: "Campaigns and events, measured end to end.",
      lead: "Brands, media and cultural organisations: editorial experiences, campaigns, event platforms and measurement.",
      useCases: {
        title: "From first touch to final figure",
        items: [
          {
            title: "Event platforms",
            text: "Programme, registrations and newsletters in one place.",
            icon: "calendar-clock",
          },
          {
            title: "Digital campaigns & lead generation",
            text: "Landing pages built to convert, and measured.",
            icon: "megaphone",
          },
          {
            title: "Editorial sites & newsletters",
            text: "Content that is easy to publish and a pleasure to read.",
            icon: "newspaper",
          },
        ],
      },
      tools: ["Brevo"],
    },
  },
};
