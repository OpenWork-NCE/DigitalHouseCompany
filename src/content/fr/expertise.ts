import type { ExpertiseContent, SovereigntyContent } from "@/content/types";

// French typography:   before ":",   before "?".
export const expertise: ExpertiseContent = {
  hub: {
    eyebrow: "Expertises",
    title: "De la stratégie à la production, une seule équipe.",
    lead: "Cinq pôles, une seule chaîne de valeur. Ce que nous apprenons en conseillant devient ce que nous construisons, opérons, enseignons et transformons en produits.",
    loop: {
      eyebrow: "Notre modèle",
      title: "Un modèle qui apprend de chaque mission.",
      steps: [
        {
          label: "Conseil",
          legend: "Le conseil repère les problèmes que le marché répète.",
        },
        {
          label: "Intégration",
          legend: "L’intégration crée les premiers actifs réutilisables.",
        },
        {
          label: "Run",
          legend: "Le run génère du récurrent et de la connaissance terrain.",
        },
        {
          label: "R&D",
          legend: "La R&D transforme cette connaissance en produits.",
        },
        {
          label: "Produits",
          legend: "Les produits renforcent chaque mission de transformation.",
        },
      ],
    },
    layer: {
      eyebrow: "Sur chaque mission",
      title: "Intégré dès le premier jour, jamais ajouté après coup.",
      lead: "Chaque mission, quelle que soit sa taille, est conçue avec les mêmes garde-fous.",
      tags: [
        "Hyperscaler ou souverain ?",
        "AI Act",
        "RGPD",
        "NIS2",
        "Cybersécurité",
        "Architecture des données",
        "Gouvernance des données",
      ],
    },
    sovereigntyCard: {
      title: "Souveraineté & confiance",
      text: "La performance, sans dépendance invisible.",
      cta: "Découvrir notre approche",
    },
  },
  poles: {
    advise: {
      title: "Transformer l’ambition IA en feuille de route exécutable.",
      lead: "Stratégie, gouvernance, architecture, risque et feuille de route. Nous aidons les directions à décider quoi faire avec l’IA, dans quel ordre, et pour quel retour.",
      practices: [
        {
          title: "Stratégie & réinvention numérique",
          hook: "Une stratégie IA, data, cloud et cyber adossée à un vrai business case.",
          deliverables: [
            "Stratégie IA, data, cloud et cyber",
            "Business case et operating model",
            "Une trajectoire à 12–36 mois",
            "Arbitrages build, buy ou partner",
          ],
        },
        {
          title: "Finance, risque & conformité",
          hook: "Décider avec une vision claire du risque et de la réglementation.",
          deliverables: [
            "Risques IA, data et cyber",
            "Conformité AI Act, RGPD et NIS2",
            "Reporting exécutif",
            "Modèles de décision d’investissement",
          ],
        },
        {
          title: "Talent, organisation & adoption",
          hook: "Préparer les équipes et les processus au changement.",
          deliverables: [
            "Cartographie des compétences",
            "Plan d’adoption",
            "Refonte des processus",
            "Accompagnement des dirigeants, RH et managers",
          ],
        },
        {
          title: "Durabilité & impact",
          hook: "Une performance numérique qui tient compte de son empreinte.",
          deliverables: [
            "Stratégie ESG",
            "Sobriété des architectures",
            "Tableaux de bord d’impact",
            "Feuilles de route numérique responsable",
          ],
        },
      ],
      formats: [
        {
          title: "Diagnostic flash",
          text: "Une lecture rapide et franche de votre situation et du bon point de départ.",
          icon: "zap",
        },
        {
          title: "Sprint de cadrage",
          text: "Prioriser les cas d’usage et cadrer les premiers projets.",
          icon: "target",
        },
        {
          title: "Schéma directeur IA, data & cloud",
          text: "Un plan pluriannuel que vos équipes peuvent exécuter.",
          icon: "map",
        },
        {
          title: "Accompagnement de direction",
          text: "Un partenaire de confiance aux côtés de la direction, décision après décision.",
          icon: "handshake",
        },
      ],
      related: [],
    },
    build: {
      title: "Là où la stratégie devient système.",
      lead: "IA, data, cloud, CRM, ERP, e-commerce, applications et automatisation. Nous construisons et intégrons des systèmes qui tiennent en production.",
      practices: [
        {
          title: "IA, data & agents",
          hook: "Des copilotes et des agents ancrés dans vos données, et mesurés.",
          deliverables: [
            "Copilotes et agents IA",
            "RAG sur vos connaissances internes",
            "Pipelines data et BI exécutive",
            "Évaluation et observabilité de l’IA",
          ],
        },
        {
          title: "Cloud, plateformes & ingénierie numérique",
          hook: "Des socles prêts pour l’IA, conçus pour durer.",
          deliverables: [
            "Architecture hybride et souveraine",
            "Modernisation applicative",
            "Applications métier",
            "Low-code et no-code, quand c’est pertinent",
          ],
        },
        {
          title: "Service client, ventes & commerce",
          hook: "Chaque point de contact client, connecté et automatisé.",
          deliverables: [
            "Chatbots et voicebots",
            "CRM",
            "E-commerce B2B et B2C",
            "Intégrations HubSpot, Salesforce, Odoo, Shopify et WooCommerce",
          ],
        },
        {
          title: "Supply chain & opérations",
          hook: "Des opérations qui anticipent au lieu de subir.",
          deliverables: [
            "Prévision de la demande",
            "Gestion des stocks",
            "Automatisation des achats",
            "ERP, GED et tableaux de bord opérationnels",
          ],
        },
      ],
      formats: [
        {
          title: "Projet au forfait",
          text: "Un périmètre, un budget et une livraison clairs.",
          icon: "file-check",
        },
        {
          title: "Intégration & revente",
          text: "La bonne plateforme, fournie et intégrée pour vous.",
          icon: "plug",
        },
        {
          title: "Développement sur mesure",
          text: "Un logiciel conçu autour de vos processus.",
          icon: "code",
        },
        {
          title: "POC agent IA",
          text: "Prouver la valeur sur un cas réel avant de passer à l’échelle.",
          icon: "bot",
        },
      ],
      related: ["indibot", "jurisis"],
    },
    operate: {
      title: "Des systèmes critiques, opérés et améliorés en continu.",
      lead: "Run, supervision, amélioration continue, support et directions externalisées. Vos systèmes restent fiables bien après la mise en production.",
      practices: [
        {
          title: "Services managés IA, data & automatisation",
          hook: "L’IA en production, supervisée et améliorée.",
          deliverables: [
            "IA, Data et Automation as a Service",
            "Runbooks et SLA",
            "Comités de pilotage",
            "Amélioration continue",
          ],
        },
        {
          title: "Cyber, cloud & résilience",
          hook: "Protégé, sauvegardé et prêt face aux incidents.",
          deliverables: [
            "Surveillance et mises à jour",
            "Sauvegardes testées",
            "Supervision cyber",
            "Gestion des incidents",
          ],
        },
        {
          title: "CIO, CDO & AI Officer as a Service",
          hook: "Une direction senior, sans recrutement à temps plein.",
          deliverables: [
            "Direction IT, data ou IA externalisée",
            "Reporting mensuel à la direction",
            "Pilotage des fournisseurs et de la feuille de route",
          ],
        },
      ],
      formats: [
        {
          title: "Abonnement mensuel",
          text: "Un run prévisible, pour un coût prévisible.",
          icon: "calendar-clock",
        },
        {
          title: "Forfait de run",
          text: "Un périmètre d’exploitation défini, entièrement pris en charge.",
          icon: "server",
        },
        {
          title: "Astreinte & support",
          text: "Quelqu’un répond quand ça compte.",
          icon: "life-buoy",
        },
        {
          title: "Direction externalisée",
          text: "Un CIO, un CDO ou un AI Officer, quand vous en avez besoin.",
          icon: "user-cog",
        },
      ],
      related: ["indibot"],
    },
    train: {
      title: "L’adoption ne se décrète pas, elle se forme.",
      lead: "Des parcours de formation et une conduite du changement qui ancrent l’IA dans le quotidien, de la direction jusqu’au terrain.",
      practices: [
        {
          title: "Formation IA, data & cyber",
          hook: "Des parcours pratiques, construits sur vos cas réels.",
          deliverables: [
            "Executive briefings",
            "Formations intra-entreprise",
            "Sessions en ligne",
            "Parcours certifiants",
          ],
        },
        {
          title: "Adoption & conduite du changement",
          hook: "Faire adopter les nouveaux outils, et le mesurer.",
          deliverables: [
            "Programmes intra",
            "Keynotes",
            "Mesure de l’adoption",
            "Réseaux d’ambassadeurs internes",
          ],
        },
      ],
      formats: [
        {
          title: "Formation sur catalogue",
          text: "Des sessions éprouvées, prêtes à réserver.",
          icon: "book-open",
        },
        {
          title: "Programme sur mesure",
          text: "Construit autour de vos outils et de vos cas.",
          icon: "pen-tool",
        },
        {
          title: "Conférence & keynote",
          text: "Aligner direction et équipes en une seule intervention.",
          icon: "mic",
        },
        {
          title: "Académie interne",
          text: "Une structure de formation durable au sein de votre organisation.",
          icon: "graduation-cap",
        },
      ],
      related: ["formia", "figmani", "uxdesign-cm"],
      insert: {
        kind: "academy",
        title: "Découvrir les parcours de l’Academy.",
        text: "Six domaines, quatre formats, animés par des praticiens.",
        cta: "Découvrir l’Academy",
      },
    },
    invest: {
      title: "Les besoins du terrain, transformés en produits.",
      lead: "Produits propriétaires, accélérateurs, partenaires d’écosystème et technologies émergentes. Nous transformons ce que nous observons sur le terrain en actifs utiles à chaque client.",
      practices: [
        {
          title: "Partenaires d’écosystème",
          hook: "Les bonnes plateformes, sélectionnées, revendues et intégrées.",
          deliverables: [
            "Plateformes IA : OpenAI, Anthropic, Microsoft, Mistral AI",
            "Métier et automatisation : Odoo, n8n",
            "Data : Databricks, Snowflake",
            "Cloud souverain : OVHcloud",
          ],
        },
        {
          title: "Technologies émergentes",
          hook: "Tester ce qui arrive, en mesurant valeur, risque et souveraineté.",
          deliverables: [
            "Agents autonomes",
            "Modèles open-weight",
            "IA multimodale",
            "Model Context Protocol (MCP)",
          ],
        },
        {
          title: "Produits propriétaires",
          hook: "Six produits et hubs, nés des besoins clients.",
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
          title: "Licence produit",
          text: "Déployer nos produits dans votre environnement.",
          icon: "key-round",
        },
        {
          title: "SaaS",
          text: "Utiliser nos produits en service, toujours à jour.",
          icon: "cloud",
        },
        {
          title: "Partenariat de distribution",
          text: "Porter nos produits sur votre marché.",
          icon: "network",
        },
        {
          title: "POC technologies émergentes",
          text: "Évaluer une technologie avant de vous engager.",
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
      insert: { kind: "products", cta: "Tous les produits" },
    },
  },
};

export const sovereignty: SovereigntyContent = {
  eyebrow: "SOUVERAINETÉ & CONFIANCE",
  title: "La performance, sans dépendance invisible.",
  lead: "La performance numérique ne doit jamais créer de dépendance invisible. Nous vous aidons à garder la maîtrise de vos données, de vos choix technologiques et de votre conformité, sans ralentir.",
  cta: "Prendre rendez-vous",
  risks: {
    eyebrow: "Risques et réponses",
    title: "Quatre risques que nous retrouvons sans cesse.",
    items: [
      {
        title: "Dépendance aux fournisseurs et aux hyperscalers",
        text: "Vos systèmes critiques dépendent des prix, de la feuille de route et de la juridiction d’un seul fournisseur.",
        lever: {
          title: "Audit de souveraineté",
          text: "Cartographier chaque dépendance et en évaluer le risque.",
        },
      },
      {
        title: "Des données hors de votre juridiction",
        text: "Des données sensibles sont stockées ou traitées là où votre droit ne s’applique plus pleinement.",
        lever: {
          title: "Architecture hybride",
          text: "Placer chaque usage au bon endroit : hyperscaler, cloud souverain ou sur site.",
        },
      },
      {
        title: "Shadow AI",
        text: "Les équipes utilisent des outils IA que personne n’a validés, avec des données que personne n’a classées.",
        lever: {
          title: "Conformité IA & données",
          text: "Des règles d’usage claires, des outils validés et des données classées.",
        },
      },
      {
        title: "Une conformité fragmentée",
        text: "AI Act, RGPD et NIS2 sont traités par des personnes différentes, dans des silos différents.",
        lever: {
          title: "Cybersécurité & résilience",
          text: "Un seul cadre de contrôle pour l’AI Act, le RGPD et NIS2, avec des plans de reprise réellement testés.",
        },
      },
    ],
  },
  process: {
    eyebrow: "Notre démarche",
    title: "Une démarche claire, en cinq étapes.",
    steps: [
      {
        title: "Cartographier",
        text: "Inventorier les données, les outils, les fournisseurs et les flux.",
      },
      {
        title: "Mesurer le risque",
        text: "Évaluer chaque dépendance selon sa sensibilité et son exposition.",
      },
      {
        title: "Arbitrer",
        text: "Choisir, usage par usage, ce qui reste, migre ou change.",
      },
      {
        title: "Exécuter",
        text: "Migrer, sécuriser et intégrer sans interrompre l’activité.",
      },
      {
        title: "Gouverner",
        text: "Garder le contrôle dans la durée, avec des règles claires et des revues régulières.",
      },
    ],
  },
  frameworks: {
    eyebrow: "Référentiels",
    title: "Les référentiels que nous maîtrisons.",
    lead: "Nous traduisons la réglementation en décisions d’architecture, pas en classeurs.",
    badges: [
      "AI Act",
      "RGPD",
      "NIS2",
      "CyFun",
      "EUCS",
      "ISO 27001",
      "DORA",
      "Cloud souverain",
      "Modèles open-weight",
    ],
  },
  call: {
    title: "Commencez par un audit de souveraineté.",
    text: "Une cartographie claire de vos dépendances et un plan d’action priorisé.",
    cta: "Prendre rendez-vous",
  },
};
