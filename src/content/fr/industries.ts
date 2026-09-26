import type { IndustriesContent } from "@/content/types";

// French typography: U+00A0 before ":", U+202F before ";", "?", "!" and "%".
export const industryPages: IndustriesContent = {
  hub: {
    eyebrow: "Secteurs",
    title:
      "Huit environnements, une exigence : des systèmes réellement utilisés.",
    lead: "Santé, industrie, secteur public, droit, finance et plus encore. Chaque environnement a ses contraintes. Notre méthode s’adapte, nos exigences restent les mêmes.",
    call: {
      title: "Votre secteur n’apparaît pas ?",
      text: "Notre méthode s’applique à tout environnement exigeant ou réglementé. Parlez-nous du vôtre.",
    },
  },
  pages: {
    healthcare: {
      title: "Plus de temps pour soigner, moins pour l’administratif.",
      lead: "Hôpitaux, cabinets médicaux et maisons de repos : nous libérons du temps clinique et administratif, sans jamais compromettre la confidentialité des patients.",
      useCases: {
        title: "Là où l’IA fait la différence",
        items: [
          {
            title: "Agents IA et RAG sur la documentation médicale",
            text: "Retrouver le bon protocole ou la bonne procédure en quelques secondes, source à l’appui.",
            icon: "file-search",
          },
          {
            title: "Analyse et synthèse de dossiers",
            text: "Des synthèses structurées qui font gagner du temps avant chaque consultation ou transmission.",
            icon: "clipboard-list",
          },
          {
            title: "Tableaux de bord d’activité, de qualité et de pilotage",
            text: "Une vision claire de l’activité et de la qualité pour les équipes de direction.",
            icon: "layout-dashboard",
          },
        ],
      },
      compliance: ["RGPD", "NIS2", "AI Act", "Hébergement souverain"],
    },
    industry: {
      title: "Connecter l’atelier. Anticiper plutôt que subir.",
      lead: "Nous digitalisons la production, la maintenance et la supervision, et connectons l’atelier à votre système d’information.",
      useCases: {
        title: "De l’atelier à la direction",
        items: [
          {
            title: "ERP de production",
            text: "Planifier, produire et suivre dans un seul système, avec Odoo Manufacturing ou ERPNext.",
            icon: "factory",
          },
          {
            title: "Supervision, SCADA & GMAO",
            text: "Une visibilité en temps réel sur les équipements et la maintenance.",
            icon: "gauge",
          },
          {
            title: "Analytics industriel & prévision",
            text: "Détecter les dérives tôt et planifier la capacité en confiance.",
            icon: "trending-up",
          },
        ],
      },
      tools: ["Odoo Manufacturing", "ERPNext"],
    },
    "public-sector": {
      title: "Des services publics accessibles, sûrs et souverains.",
      lead: "Administrations, ambassades et organismes publics : nous construisons des services numériques fondés sur la souveraineté, la sécurité et l’information vérifiée.",
      useCases: {
        title: "Servir les usagers, en toute sécurité",
        items: [
          {
            title: "Conformité AI Act, RGPD, NIS2, CyFun",
            text: "Une seule feuille de route de conformité, au lieu d’obligations dispersées.",
            icon: "shield-check",
          },
          {
            title: "Dématérialisation & workflows",
            text: "Des démarches dématérialisées qui raccourcissent les délais de traitement.",
            icon: "workflow",
          },
          {
            title: "Portails citoyens & support augmenté",
            text: "Des réponses claires pour les usagers, à toute heure, avec un relais humain.",
            icon: "landmark",
          },
        ],
      },
      compliance: ["AI Act", "RGPD", "NIS2", "CyFun", "EUCS"],
    },
    smb: {
      title: "L’IA des grandes entreprises, à la taille des petites équipes.",
      lead: "Une digitalisation accessible, des automatisations qui libèrent du temps, et des outils IA utilisables sans équipe technique.",
      useCases: {
        title: "Reprendre la main sur votre temps",
        items: [
          {
            title: "Automatisation administrative et commerciale",
            text: "Devis, factures, relances et suivis qui tournent tout seuls.",
            icon: "zap",
          },
          {
            title: "Un assistant IA avec Indibot",
            text: "Qualifier chaque demande et répondre à toute heure.",
            icon: "bot",
          },
          {
            title: "CRM, facturation, marketing automation & reporting",
            text: "Un outillage connecté, plutôt que des fichiers dispersés.",
            icon: "layers",
          },
        ],
      },
      tools: ["HubSpot", "Odoo", "n8n", "Brevo"],
    },
    legal: {
      title: "Un travail juridique plus rapide. Chaque réponse sourcée.",
      lead: "Cabinets d’avocats, directions juridiques et professions réglementées font face à une pression constante sur les délais et les coûts, avec de fortes exigences de confidentialité et de sources vérifiables.",
      useCases: {
        title: "Pensé pour les exigences du droit",
        items: [
          {
            title: "Jurisis, l’assistant juridique IA",
            text: "Une recherche juridique augmentée, avec des citations systématiques.",
            icon: "scale",
          },
          {
            title: "Automatisation documentaire",
            text: "Qualifier, classer et rédiger plus vite, en toute traçabilité.",
            icon: "files",
          },
          {
            title: "Recherche augmentée sur vos fonds internes",
            text: "Faire travailler vos propres précédents et modèles.",
            icon: "file-search",
          },
        ],
      },
      compliance: ["RGPD", "Secret professionnel"],
    },
    education: {
      title: "Faire entrer l’IA en classe, et dans la conception des cours.",
      lead: "Écoles, centres de formation et universités : nous intégrons l’IA pour les équipes pédagogiques comme pour les apprenants.",
      useCases: {
        title: "L’apprentissage, augmenté",
        items: [
          {
            title: "Plateformes d’apprentissage (LMS)",
            text: "Moodle, TalentLMS ou LearnDash, configurés autour de vos parcours.",
            icon: "school",
          },
          {
            title: "Production pédagogique",
            text: "Une conception de cours accélérée avec Articulate 360 et FormIA.",
            icon: "pen-tool",
          },
          {
            title: "Former les formateurs à l’IA générative",
            text: "Donner à vos équipes pédagogiques les compétences pour bien utiliser l’IA.",
            icon: "presentation",
          },
        ],
      },
      tools: ["Moodle", "TalentLMS", "LearnDash", "Articulate 360"],
    },
    finance: {
      title: "Sécurisé, conforme et conçu pour la confiance.",
      lead: "Des interfaces transactionnelles et des systèmes sécurisés, avec une attention particulière à la conformité, à la fiabilité et à l’expérience client.",
      useCases: {
        title: "La confiance, dès la conception",
        items: [
          {
            title: "Sites institutionnels sécurisés",
            text: "Une présence en ligne crédible et conforme.",
            icon: "shield-check",
          },
          {
            title: "Portails clients",
            text: "Un libre-service simple pour vos clients et sûr pour vous.",
            icon: "key-round",
          },
          {
            title: "Automatisation de la conformité et du reporting",
            text: "Moins de travail manuel, moins d’erreurs, un reporting plus rapide.",
            icon: "chart-column",
          },
        ],
      },
      compliance: ["DORA", "RGPD", "NIS2", "ISO 27001"],
    },
    communication: {
      title: "Campagnes et événements, mesurés de bout en bout.",
      lead: "Marques, médias et organisations culturelles : expériences éditoriales, campagnes, plateformes événementielles et mesure.",
      useCases: {
        title: "Du premier contact au dernier chiffre",
        items: [
          {
            title: "Plateformes événementielles",
            text: "Programmation, inscriptions et newsletters au même endroit.",
            icon: "calendar-clock",
          },
          {
            title: "Campagnes digitales & génération de leads",
            text: "Des landing pages pensées pour convertir, et mesurées.",
            icon: "megaphone",
          },
          {
            title: "Sites éditoriaux & newsletters",
            text: "Des contenus faciles à publier et agréables à lire.",
            icon: "newspaper",
          },
        ],
      },
      tools: ["Brevo"],
    },
  },
};
