import type { ExpertiseContent, SovereigntyContent } from "@/content/types";

export const expertise: ExpertiseContent = {
  hub: {
    eyebrow: "Expertise",
    title: "From strategy to production, one team.",
    lead: "Five practices, one value chain. What we learn advising becomes what we build, run, teach and turn into products.",
    loop: {
      eyebrow: "Our model",
      title: "A model that learns from every project.",
      steps: [
        {
          label: "Advise",
          legend: "Advisory spots the problems the market keeps repeating.",
        },
        {
          label: "Integrate",
          legend: "Integration creates the first reusable assets.",
        },
        {
          label: "Run",
          legend: "Operations generate recurring revenue and field knowledge.",
        },
        { label: "R&D", legend: "R&D turns that knowledge into products." },
        {
          label: "Products",
          legend: "Products strengthen every transformation project.",
        },
      ],
    },
    layer: {
      eyebrow: "On every engagement",
      title: "Built in from day one, never bolted on.",
      lead: "Every project, whatever its size, is designed with the same safeguards.",
      tags: [
        "Hyperscaler or sovereign?",
        "AI Act",
        "GDPR",
        "NIS2",
        "Cybersecurity",
        "Data architecture",
        "Data governance",
      ],
    },
    sovereigntyCard: {
      title: "Sovereignty & trust",
      text: "Performance without hidden dependencies.",
      cta: "Explore our approach",
    },
  },
  poles: {
    advise: {
      title: "Turn AI ambition into an executable roadmap.",
      lead: "Strategy, governance, architecture, risk and roadmap. We help leadership decide what to do with AI, in what order, and for what return.",
      practices: [
        {
          title: "Strategy & digital reinvention",
          hook: "An AI, data, cloud and cyber strategy tied to a real business case.",
          deliverables: [
            "AI, data, cloud and cyber strategy",
            "Business case and operating model",
            "A 12 to 36-month trajectory",
            "Build, buy or partner decisions",
          ],
        },
        {
          title: "Finance, risk & compliance",
          hook: "Decide with a clear view of risk and regulation.",
          deliverables: [
            "AI, data and cyber risk",
            "AI Act, GDPR and NIS2 compliance",
            "Executive reporting",
            "Investment decision models",
          ],
        },
        {
          title: "Talent, organisation & adoption",
          hook: "Prepare people and processes for change.",
          deliverables: [
            "Skills mapping",
            "Adoption plan",
            "Process redesign",
            "Support for executives, HR and managers",
          ],
        },
        {
          title: "Sustainability & impact",
          hook: "Digital performance that accounts for its footprint.",
          deliverables: [
            "ESG strategy",
            "Lean, efficient architectures",
            "Impact dashboards",
            "Responsible digital roadmaps",
          ],
        },
      ],
      formats: [
        {
          title: "Flash diagnostic",
          text: "A fast, honest read of where you stand and where to start.",
          icon: "zap",
        },
        {
          title: "Scoping sprint",
          text: "Prioritise use cases and frame the first projects.",
          icon: "target",
        },
        {
          title: "AI, data & cloud master plan",
          text: "A multi-year blueprint your teams can execute.",
          icon: "map",
        },
        {
          title: "Executive advisory",
          text: "A trusted partner alongside leadership, decision after decision.",
          icon: "handshake",
        },
      ],
      related: [],
    },
    build: {
      title: "Where strategy becomes system.",
      lead: "AI, data, cloud, CRM, ERP, e-commerce, applications and automation. We build and integrate systems that hold up in production.",
      practices: [
        {
          title: "AI, data & agents",
          hook: "Copilots and agents grounded in your data, and measured.",
          deliverables: [
            "Copilots and AI agents",
            "RAG on your internal knowledge",
            "Data pipelines and executive BI",
            "AI evaluation and observability",
          ],
        },
        {
          title: "Cloud, platforms & digital engineering",
          hook: "Foundations ready for AI, built to last.",
          deliverables: [
            "Hybrid and sovereign architecture",
            "Application modernisation",
            "Business applications",
            "Low-code and no-code, where it makes sense",
          ],
        },
        {
          title: "Customer service, sales & commerce",
          hook: "Every customer touchpoint, connected and automated.",
          deliverables: [
            "Chatbots and voicebots",
            "CRM",
            "B2B and B2C e-commerce",
            "HubSpot, Salesforce, Odoo, Shopify and WooCommerce integrations",
          ],
        },
        {
          title: "Supply chain & operations",
          hook: "Operations that anticipate instead of react.",
          deliverables: [
            "Demand forecasting",
            "Inventory management",
            "Procurement automation",
            "ERP, document management and operations dashboards",
          ],
        },
      ],
      formats: [
        {
          title: "Fixed-price project",
          text: "Clear scope, clear budget, clear delivery.",
          icon: "file-check",
        },
        {
          title: "Integration & resale",
          text: "The right platform, licensed and integrated for you.",
          icon: "plug",
        },
        {
          title: "Custom build",
          text: "Software designed around your processes.",
          icon: "code",
        },
        {
          title: "AI agent proof of concept",
          text: "Prove the value on a real case before scaling.",
          icon: "bot",
        },
      ],
      related: ["indibot", "jurisis"],
    },
    operate: {
      title: "Critical systems, run and improved every day.",
      lead: "Run, monitoring, continuous improvement, support and outsourced leadership. Your systems stay reliable long after go-live.",
      practices: [
        {
          title: "Managed AI, data & automation",
          hook: "AI in production, monitored and improved.",
          deliverables: [
            "AI, Data and Automation as a Service",
            "Runbooks and SLAs",
            "Steering committees",
            "Continuous improvement",
          ],
        },
        {
          title: "Cyber, cloud & resilience",
          hook: "Protected, backed up and ready for incidents.",
          deliverables: [
            "Monitoring and updates",
            "Tested backups",
            "Cyber supervision",
            "Incident management",
          ],
        },
        {
          title: "CIO, CDO & AI Officer as a Service",
          hook: "Senior leadership, without a full-time hire.",
          deliverables: [
            "Outsourced IT, data or AI leadership",
            "Monthly executive reporting",
            "Vendor and roadmap steering",
          ],
        },
      ],
      formats: [
        {
          title: "Monthly subscription",
          text: "A predictable run, at a predictable cost.",
          icon: "calendar-clock",
        },
        {
          title: "Run package",
          text: "A defined operating scope, fully handled.",
          icon: "server",
        },
        {
          title: "On-call & support",
          text: "Someone answers when it matters.",
          icon: "life-buoy",
        },
        {
          title: "Outsourced leadership",
          text: "A CIO, CDO or AI Officer, when you need one.",
          icon: "user-cog",
        },
      ],
      related: ["indibot"],
    },
    train: {
      title: "Adoption isn’t decreed. It’s learned.",
      lead: "Learning programmes and change management that make AI part of everyday work, from the boardroom to the front line.",
      practices: [
        {
          title: "AI, data & cyber learning",
          hook: "Practical programmes built on your real cases.",
          deliverables: [
            "Executive briefings",
            "In-company training",
            "Online sessions",
            "Certification pathways",
          ],
        },
        {
          title: "Adoption & change management",
          hook: "Make new tools stick, and measure it.",
          deliverables: [
            "In-company programmes",
            "Keynotes",
            "Adoption measurement",
            "Internal ambassador networks",
          ],
        },
      ],
      formats: [
        {
          title: "Catalogue training",
          text: "Proven sessions, ready to book.",
          icon: "book-open",
        },
        {
          title: "Tailored programme",
          text: "Built around your tools and your cases.",
          icon: "pen-tool",
        },
        {
          title: "Conference & keynote",
          text: "Align leadership and teams in a single session.",
          icon: "mic",
        },
        {
          title: "Internal academy",
          text: "A lasting learning structure inside your organisation.",
          icon: "graduation-cap",
        },
      ],
      related: ["formia", "figmani", "uxdesign-cm"],
      insert: {
        kind: "academy",
        title: "Explore the Academy programmes.",
        text: "Six domains, four formats, taught by practitioners.",
        cta: "Discover the Academy",
      },
    },
    invest: {
      title: "Field insight, turned into products.",
      lead: "Proprietary products, accelerators, ecosystem partners and emerging technology. We turn what we see in the field into assets that serve every client.",
      practices: [
        {
          title: "Ecosystem partners",
          hook: "The right platforms, selected, resold and integrated.",
          deliverables: [
            "AI platforms: OpenAI, Anthropic, Microsoft, Mistral AI",
            "Business and automation: Odoo, n8n",
            "Data: Databricks, Snowflake",
            "Sovereign cloud: OVHcloud",
          ],
        },
        {
          title: "Emerging technology",
          hook: "Test what’s next, with value, risk and sovereignty in view.",
          deliverables: [
            "Autonomous agents",
            "Open-weight models",
            "Multimodal AI",
            "Model Context Protocol (MCP)",
          ],
        },
        {
          title: "Proprietary products",
          hook: "Six products and hubs, born from client needs.",
          deliverables: [
            { product: "formia" },
            { product: "jurisis" },
            { product: "indibot" },
            { product: "ia4africa" },
            { product: "figmani" },
            { product: "uxdesign-cm" },
          ],
        },
      ],
      formats: [
        {
          title: "Product licence",
          text: "Deploy our products in your environment.",
          icon: "key-round",
        },
        {
          title: "SaaS",
          text: "Use our products as a service, always up to date.",
          icon: "cloud",
        },
        {
          title: "Distribution partnership",
          text: "Bring our products to your market.",
          icon: "network",
        },
        {
          title: "Emerging-tech proof of concept",
          text: "Assess a new technology before you commit.",
          icon: "flask",
        },
      ],
      related: [
        "formia",
        "jurisis",
        "indibot",
        "ia4africa",
        "figmani",
        "uxdesign-cm",
      ],
      insert: { kind: "products", cta: "All products" },
    },
  },
};

export const sovereignty: SovereigntyContent = {
  eyebrow: "SOVEREIGNTY & TRUST",
  title: "Performance without hidden dependencies.",
  lead: "Digital performance should never create an invisible dependency. We help you keep control of your data, your technology choices and your compliance, without slowing down.",
  cta: "Book a call",
  risks: {
    eyebrow: "Risks and answers",
    title: "Four risks we see again and again.",
    items: [
      {
        title: "Vendor & hyperscaler lock-in",
        text: "Your critical systems depend on one provider’s pricing, roadmap and jurisdiction.",
        lever: {
          title: "Sovereignty audit",
          text: "Map every dependency and rate its risk.",
        },
      },
      {
        title: "Data outside your jurisdiction",
        text: "Sensitive data is stored or processed where your law no longer fully applies.",
        lever: {
          title: "Hybrid architecture",
          text: "Place each workload where it belongs: hyperscaler, sovereign cloud or on-premise.",
        },
      },
      {
        title: "Shadow AI",
        text: "Teams use AI tools nobody approved, with data nobody classified.",
        lever: {
          title: "AI & data compliance",
          text: "Clear usage rules, approved tools and classified data.",
        },
      },
      {
        title: "Fragmented compliance",
        text: "AI Act, GDPR and NIS2 are handled by different people, in different silos.",
        lever: {
          title: "Cybersecurity & resilience",
          text: "One control framework for AI Act, GDPR and NIS2, with recovery plans that have actually been tested.",
        },
      },
    ],
  },
  process: {
    eyebrow: "Our approach",
    title: "A clear path, in five steps.",
    steps: [
      { title: "Map", text: "Inventory data, tools, vendors and flows." },
      {
        title: "Measure the risk",
        text: "Score each dependency by sensitivity and exposure.",
      },
      {
        title: "Decide",
        text: "Choose, workload by workload, what stays, moves or changes.",
      },
      {
        title: "Execute",
        text: "Migrate, secure and integrate without disrupting operations.",
      },
      {
        title: "Govern",
        text: "Keep control over time, with clear rules and regular reviews.",
      },
    ],
  },
  frameworks: {
    eyebrow: "Frameworks",
    title: "The frameworks we work with.",
    lead: "We translate regulation into architecture decisions, not binders.",
    badges: [
      "AI Act",
      "GDPR",
      "NIS2",
      "CyFun",
      "EUCS",
      "ISO 27001",
      "DORA",
      "Sovereign cloud",
      "Open-weight models",
    ],
  },
  call: {
    title: "Start with a sovereignty audit.",
    text: "A clear map of your dependencies and a prioritised action plan.",
    cta: "Book a call",
  },
};
