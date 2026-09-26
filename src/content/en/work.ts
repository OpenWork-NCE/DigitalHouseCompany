import type { WorkContent } from "@/content/types";

export const work: WorkContent = {
  hub: {
    eyebrow: "Work",
    title: "Concrete projects, measurable results.",
    lead: "A selection of our engagements across AI, data, automation, platforms and operational transformation.",
    engagement:
      "Every engagement should leave a lasting capability: time saved, risk reduced, better steering, smoother service or a reusable product. We document choices, dependencies, limits and next steps, so the result doesn’t disappear after delivery.",
    call: {
      title: "Your project could be next.",
      text: "Tell us where you want to go. We’ll show you how to get there.",
    },
  },
  home: {
    eyebrow: "Selected work",
    title: "Proof, not promises.",
    cta: "All work",
  },
  projects: {
    "les-ecuadors": {
      client: "Les Ecuadors",
      shortTitle: "Digital transformation",
      title: "A complete digital ecosystem for a Belgian premium brand.",
      lead: "The digital transformation of a Belgian company selling premium fragrances and pop art decoration, from online sales to in-house training.",
      location: "Belgium",
      challenge:
        "Bring online sales, customer relationships and back-office operations together in one coherent system, and give the team the skills to run it.",
      deliverables: [
        "Online store",
        "CRM and customer management",
        "Accounting and reporting",
        "Cloud infrastructure and security",
        "Digital marketing",
        "In-house training",
      ],
      outcome:
        "A complete digital ecosystem: online sales, customer management, reporting, and a team that has grown its skills.",
      scope: ["E-commerce", "CRM", "Cloud", "Cybersecurity"],
    },
    jurisis: {
      client: "Jurisis",
      shortTitle: "AI LegalTech platform",
      title: "Making Belgian legal information clearer and easier to use.",
      lead: "The design of an AI LegalTech platform that makes Belgian legal information more accessible, clearer and more usable, for citizens and legal professionals alike.",
      location: "Belgium",
      challenge:
        "Legal information is dense and scattered. The platform had to give reliable answers, always tied to their sources, without compromising confidentiality.",
      deliverables: [
        "Retrieval-augmented generation on legal sources",
        "Systematic citations",
        "Document analysis and structuring",
        "Confidentiality by design",
      ],
      outcome:
        "Augmented legal research, document structuring and AI assistance for legal professionals.",
      scope: ["AI", "LLM", "RAG", "LegalTech"],
    },
    "hyla-shop": {
      client: "Hyla Shop",
      shortTitle: "Commerce and product education",
      title: "E-commerce that educates, and converts.",
      lead: "An e-commerce and information platform for Hyla air purification and surface cleaning products in Belgium.",
      location: "Belgium",
      challenge:
        "These are products that need explaining before they sell. The platform had to build understanding and trust before asking for the purchase.",
      deliverables: [
        "E-commerce platform",
        "Product education content",
        "Personalised recommendations",
        "Conversion-focused UX",
        "Generative AI training for the team",
      ],
      outcome:
        "Commerce combined with educational content, building trust and conversion, with a team trained in generative AI.",
      scope: ["E-commerce", "Product education", "UX", "Generative AI"],
    },
    "ecole-du-numerique": {
      client: "École du Numérique",
      shortTitle: "EdTech platform",
      title: "A training platform for the digital skills that matter now.",
      lead: "An intensive training platform covering technology, AI, cybersecurity, no-code, data and digital marketing.",
      challenge:
        "Turn a broad catalogue of intensive programmes into clear, accessible learning paths.",
      deliverables: [
        "Platform design and build",
        "Structured learning paths",
        "A catalogue across six fields",
        "Learner-centred UX",
      ],
      outcome:
        "A complete EdTech platform with structured, accessible learning paths.",
      scope: ["EdTech", "Training platform", "UX"],
    },
    "black-history-month": {
      client: "Black History Month Aachen",
      shortTitle: "Event platform",
      title: "One platform for a month of events, and the community behind it.",
      lead: "A platform to promote, organise and showcase Black History Month events in Aachen.",
      location: "Aachen, Germany",
      challenge:
        "Many events, many organisers, one audience. The programme needed a single home and a direct line to its community.",
      deliverables: [
        "Event platform and programme",
        "Editorial website",
        "Newsletter",
        "Community engagement",
      ],
      outcome:
        "An event platform that brings the community together, with a newsletter and a full programme.",
      scope: ["Event platform", "Editorial", "Newsletter", "Community"],
    },
  },
};
