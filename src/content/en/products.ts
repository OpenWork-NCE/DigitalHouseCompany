import type { ProductsContent } from "@/content/types";

const demoText = (name: string) =>
  `A first conversation, with no commitment. We look at your needs and show you what ${name} can do for your organisation.`;

export const productPages: ProductsContent = {
  hub: {
    eyebrow: "Products",
    title: "Our products are born from client needs.",
    lead: "We advise, integrate and operate. Then we turn what the market keeps repeating into products, accelerators and reusable platforms.",
    philosophy: {
      title: "Advisory feeds R&D. R&D strengthens advisory.",
      text: "Each product is designed as a transformation asset: closer to real use, faster to deploy, and able to serve several markets without starting from scratch. Our products don’t replace advisory. They amplify it, by turning what we learn in the field into accelerators that are reusable, maintainable and measurable.",
    },
  },
  pages: {
    formia: {
      category: "Copilot for trainers",
      title: "Certified programmes, designed in hours.",
      lead: "FormIA turns your learning objectives into structured programmes. The trainer stays in charge: they steer, adjust and approve.",
      problem:
        "Designing a certified training programme takes time: objectives, sequences, materials, assessments, and adapting it all to each audience.",
      solution:
        "FormIA generates coherent programmes from your objectives, ready for the trainer to refine and approve.",
      kpis: [
        { before: "up to", value: 80, suffix: "%", label: "less design time" },
        { value: 4, suffix: "\u00a0h", label: "for a complete programme" },
        { value: "Qualiopi-ready", label: "structure" },
      ],
      features: [
        {
          title: "Structured programmes",
          text: "Objectives, sequences, durations and assessments, generated consistently.",
        },
        {
          title: "Compliance",
          text: "A structure aligned with certification requirements.",
        },
        {
          title: "Personalisation",
          text: "Adapted to audience, sector, level and duration.",
        },
        {
          title: "Time saved",
          text: "Hours of preparation saved on every session.",
        },
      ],
      useCases: [
        "Draft a complete certified programme in record time",
        "Adapt an existing course to a new audience or sector",
        "Produce the documents funders require (OPCO, CPF)",
        "Structure a multi-track internal academy",
      ],
      audience: [
        "Training organisations",
        "Independent trainers",
        "HR and L&D teams",
      ],
      faq: [
        {
          question: "Does FormIA replace the trainer?",
          answer:
            "No. FormIA produces a structured base that the trainer validates, enriches and personalises. The trainer stays in control.",
        },
        {
          question: "Are the programmes Qualiopi-ready?",
          answer:
            "The generated structure follows what certified pathways expect: objectives, prerequisites, methods, assessment and durations.",
        },
        {
          question: "Can a programme be tailored to a specific sector?",
          answer:
            "Yes. You specify the sector, the audience level and your business constraints, and FormIA generates a programme in context.",
        },
      ],
      cta: {
        title: "Ready to see FormIA in action?",
        text: demoText("FormIA"),
      },
    },
    jurisis: {
      category: "LegalTech",
      title: "Legal research, fully sourced.",
      lead: "Jurisis helps legal professionals research, analyse, organise and use their legal content more effectively, with AI that always shows its sources.",
      problem:
        "Legal professionals spend considerable time searching, analysing and organising legal content. Generic tools lack verifiable sources and confidentiality guarantees.",
      solution:
        "An assistant built for legal work: augmented research, document structuring and expert support, with every answer traced back to its source.",
      kpis: [
        {
          before: "up to",
          value: 70,
          suffix: "%",
          label: "less research time",
        },
        { value: 100, suffix: "%", label: "sourced answers" },
        { value: "GDPR", label: "by design" },
      ],
      features: [
        {
          title: "Augmented legal research",
          text: "Explore a legal knowledge base quickly, with sourced answers.",
        },
        {
          title: "Document analysis & structuring",
          text: "Qualify documents, prepare notes and summaries.",
        },
        {
          title: "AI support for legal work",
          text: "Help with case analysis and regulatory research.",
        },
        {
          title: "Traceability & confidentiality",
          text: "Governed answers and a strict focus on data confidentiality.",
        },
      ],
      useCases: [
        "Searching a legal knowledge base",
        "Preparing a legal note or summary",
        "Qualifying and classifying documents",
        "Supporting the analysis of complex cases",
        "Exploring regulatory content",
      ],
      audience: ["Law firms", "In-house legal teams", "Regulated professions"],
      faq: [
        {
          question: "Are the answers reliable?",
          answer:
            "Every answer cites its sources with precise references, so users can check the legal basis immediately.",
        },
        {
          question: "Is my data protected?",
          answer:
            "The architecture is built for confidentiality: no data sharing between users, and GDPR-compliant hosting.",
        },
        {
          question: "Does Jurisis only cover Belgian law?",
          answer:
            "The current version covers Belgian law. The architecture can be extended to other jurisdictions on request.",
        },
      ],
      cta: {
        title: "Ready to see Jurisis in action?",
        text: demoText("Jurisis"),
      },
    },
    indibot: {
      category: "AI interaction assistant",
      title: "Every request, qualified.",
      lead: "Indibot streamlines conversations, qualifies requests and automates repetitive exchanges, so your teams can focus on the ones that matter.",
      problem:
        "Organisations lose time qualifying requests by hand, repeating the same answers and routing conversations to the right person.",
      solution:
        "An AI assistant that structures conversations with clients, prospects and users: it collects the right information, answers recurring questions and hands over to a human when needed.",
      kpis: [
        {
          value: 60,
          suffix: "%",
          label: "of requests qualified automatically",
        },
        { value: "24/7", label: "with no intervention needed" },
        { value: 3, suffix: "×", label: "more qualified leads" },
      ],
      features: [
        {
          title: "Automatic qualification",
          text: "Qualify requests and collect structured information.",
        },
        {
          title: "Guided conversation",
          text: "Smooth exchanges that route people to the right team or channel.",
        },
        {
          title: "Automation",
          text: "Automate repetitive interactions, with human handover at any time.",
        },
        {
          title: "Multi-purpose",
          text: "Digital reception, first-line support, events or training.",
        },
      ],
      useCases: [
        "Qualifying prospects on a website",
        "Welcoming and routing visitors",
        "First-line support, around the clock",
        "Collecting information before a meeting",
        "Assisting at events and training sessions",
      ],
      audience: [
        "SMBs and organisations",
        "Websites and portals",
        "Sales and support teams",
      ],
      faq: [
        {
          question: "Can Indibot be tailored to my business?",
          answer:
            "Yes. Conversation flows are configured around your activity, your services and your tone of voice.",
        },
        {
          question: "What happens if the bot doesn’t know the answer?",
          answer:
            "Indibot can hand the conversation over to a human at any time, with the context it has already collected.",
        },
        {
          question: "How long does deployment take?",
          answer:
            "A first working bot can be live within a few days. Advanced scenarios take two to four weeks.",
        },
      ],
      cta: { title: "Ready to meet Indibot?", text: demoText("Indibot") },
    },
    ia4africa: {
      category: "Reference platform",
      title: "The reference on AI in Africa.",
      lead: "Analyses, use cases and resources on AI, its uses and digital sovereignty across the continent.",
      problem:
        "AI in Africa lacks practical, reliable benchmarks: uses, sovereignty, data, skills, infrastructure and the real conditions of deployment.",
      solution:
        "ia4africa.org brings together analyses, use cases and resources to support African institutions and businesses.",
      kpis: [
        { value: 54, label: "African countries covered" },
        { value: 200, suffix: "+", label: "documented use cases" },
        { value: 2, label: "continents, Africa and Europe" },
      ],
      features: [
        {
          title: "Reference analyses",
          text: "An operational view of AI, its uses and sovereignty in Africa.",
          icon: "book-open",
        },
        {
          title: "Use cases",
          text: "Concrete examples, sector by sector.",
          icon: "lightbulb",
        },
        {
          title: "Skills transfer",
          text: "Training and support for institutions.",
          icon: "graduation-cap",
        },
        {
          title: "Data sovereignty",
          text: "Towards control of infrastructure and data.",
          icon: "database",
        },
      ],
      useCases: [
        "Mapping AI initiatives by country and sector",
        "Analysing the conditions for deploying AI in Africa",
        "Resources for training and skills transfer",
        "A reference for public policy and AI governance",
      ],
      audience: [
        "African institutions",
        "Pan-African businesses",
        "Training providers",
      ],
      faq: [
        {
          question: "Is ia4africa a commercial product?",
          answer:
            "It is an open reference platform. Related services, such as training, advisory and support, are provided by Digital House.",
        },
        {
          question: "Is the content kept up to date?",
          answer:
            "Yes. Analyses and use cases are updated regularly as the African market evolves.",
        },
      ],
      cta: {
        title: "Explore ia4africa.org",
        text: "An open platform, with Digital House support whenever you need it.",
        visit: "Visit ia4africa.org",
      },
    },
    figmani: {
      category: "Design & prototyping hub",
      title: "Better interfaces, built together.",
      lead: "Figmani.be is a resource hub for interface design, Figma, components, design systems and designer–developer collaboration.",
      problem:
        "Product and design teams lack structured resources to work well together, build UI kits and document their design systems.",
      solution:
        "A hub of practical resources on interface design and Figma, for designers, developers and product teams alike.",
      features: [
        {
          title: "Figma resources",
          text: "Ready-to-use templates, components and variants.",
          icon: "component",
        },
        {
          title: "Design systems & tokens",
          text: "Documenting and structuring design systems.",
          icon: "palette",
        },
        {
          title: "Design-to-development workflow",
          text: "Best practices for designers and developers working together.",
          icon: "git-merge",
        },
        {
          title: "Interface documentation",
          text: "Guides and conventions for consistent interfaces.",
          icon: "book-open",
        },
      ],
      useCases: [
        "Figma training for design and product teams",
        "Building a reusable UI kit",
        "Creating components and variants",
        "Documenting a design system",
        "Improving design–development collaboration",
      ],
      audience: ["UI/UX designers", "Product teams", "Front-end developers"],
      faq: [
        {
          question: "Does Figmani offer training?",
          answer:
            "Yes. Figma courses are available through Digital House Academy, from beginner to advanced.",
        },
        {
          question: "Are the resources free?",
          answer:
            "The editorial hub is free to access. Design system and UI support services are quoted on request.",
        },
      ],
      cta: {
        title: "Explore Figmani.be",
        text: "Free resources, and expert support when your team needs it.",
        visit: "Visit Figmani.be",
      },
    },
    "uxdesign-cm": {
      category: "UX editorial hub",
      title: "UX culture, made for Central Africa.",
      lead: "An editorial and learning hub on UX, experience design and interface best practice, for digital professionals in French-speaking Africa.",
      problem:
        "Digital professionals in French-speaking Africa lack learning content adapted to their context to build their UX skills.",
      solution:
        "UXDesign.cm publishes articles, learning resources and analyses on UX culture and interface best practice.",
      features: [
        {
          title: "UX & design articles",
          text: "Editorial content on UX strategy and best practice.",
          icon: "newspaper",
        },
        {
          title: "Learning resources",
          text: "Material for training teams and building design culture.",
          icon: "graduation-cap",
        },
        {
          title: "French-speaking design culture",
          text: "Content adapted to African and French-speaking markets.",
          icon: "globe",
        },
        {
          title: "Product culture",
          text: "Design systems, trends and analyses for digital teams.",
          icon: "layers",
        },
      ],
      useCases: [
        "UX training and team onboarding",
        "Design and product watch",
        "Learning material for digital teams",
        "Publishing UX analyses",
        "Building editorial authority",
      ],
      audience: [
        "Digital professionals",
        "Design teams in Africa",
        "Schools and training centres",
      ],
      faq: [
        {
          question: "Is UXDesign.cm only for the African market?",
          answer:
            "Its content is adapted to African and French-speaking markets, but good UX practice is universal.",
        },
        {
          question: "Do you offer UX audits?",
          answer:
            "Yes. Digital House carries out UX audits as part of design and product support projects.",
        },
      ],
      cta: {
        title: "Explore UXDesign.cm",
        text: "Open content, and UX audits led by Digital House.",
        visit: "Visit UXDesign.cm",
      },
    },
  },
};
