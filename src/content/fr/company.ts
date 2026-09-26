import type { AboutContent, AcademyContent } from "@/content/types";

// French typography: U+00A0 before ":", U+202F before ";", "?", "!" and "%".
export const academyPage: AcademyContent = {
  hero: {
    eyebrow: "Academy",
    title: "Formez vos équipes à faire de l’IA leur outil.",
    lead: "Des parcours concrets, construits sur des cas réels, pour que la transformation reste dans votre organisation.",
  },
  domains: {
    eyebrow: "Six domaines",
    title: "Ce que vos équipes vont apprendre.",
    items: [
      {
        title: "Intelligence artificielle",
        tags: [
          "ChatGPT",
          "Claude",
          "Copilot",
          "Agents IA",
          "Prompt engineering",
          "Évaluation et sécurité des modèles",
        ],
      },
      {
        title: "Data & analytics",
        tags: [
          "SQL",
          "Python",
          "Databricks",
          "Power BI",
          "Tableaux de bord",
          "Gouvernance et qualité des données",
        ],
      },
      {
        title: "Cloud & DevOps",
        tags: [
          "Docker",
          "Git",
          "API",
          "Observabilité",
          "Fondamentaux du cloud",
          "Architecture hybride et souveraine",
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
          "Workflows et orchestration d’agents",
        ],
      },
      {
        title: "Cyber & conformité",
        tags: [
          "Hygiène cyber",
          "RGPD",
          "NIS2",
          "AI Act",
          "Protection des données",
          "Audits de maturité",
        ],
      },
      {
        title: "Expérience & transformation",
        tags: [
          "UX/UI",
          "Adoption",
          "Conduite du changement",
          "Marketing IA",
          "Design thinking",
          "Conduite de projet",
        ],
      },
    ],
  },
  formats: {
    eyebrow: "Formats",
    title: "Un format pour chaque besoin.",
    headers: { format: "Format", duration: "Durée", objective: "Objectif" },
    rows: [
      {
        format: "Executive briefing",
        duration: "2 h",
        objective: "Comprendre l’IA et décider",
      },
      {
        format: "Formation intra-entreprise",
        duration: "1 à 3 jours",
        objective: "Vos cas et vos outils",
      },
      {
        format: "Sessions en ligne",
        duration: "4 h",
        objective: "Des formats courts et actionnables",
      },
      {
        format: "Parcours certifiant",
        duration: "4 à 12 semaines",
        objective: "Évaluation, certification et suivi",
      },
    ],
  },
  pedagogy: {
    eyebrow: "Notre pédagogie",
    title: "Une formation qui laisse des traces.",
    items: [
      {
        title: "Des cas réels, pas des slides génériques",
        text: "Nous travaillons sur vos processus, vos données et vos outils.",
        icon: "target",
      },
      {
        title: "Des formateurs praticiens",
        text: "Nos formateurs sont aussi consultants en mission.",
        icon: "user-cog",
      },
      {
        title: "Des livrables qui restent",
        text: "Prompts, workflows, tableaux de bord et un plan d’adoption après la formation.",
        icon: "file-check",
      },
    ],
  },
  call: {
    title: "Construisons un parcours pour vos équipes.",
    text: "Parlez-nous de vos équipes, de vos outils et de vos objectifs. Nous vous proposerons le bon format.",
  },
};

export const about: AboutContent = {
  hero: {
    eyebrow: "À propos",
    title: "Un cabinet indépendant, ancré en Europe et en Afrique.",
    lead: "Nous gardons l’ambition d’un grand cabinet de transformation, avec une approche plus directe : des décisions courtes, des prototypes utiles, une architecture sérieuse et des compétences transmises à vos équipes.",
  },
  mission: {
    eyebrow: "Notre mission",
    text: "Faire passer les organisations de l’idée IA à des systèmes utiles, opérables et mesurables, en combinant conseil, intégration, exploitation, formation et produits, avec une exigence constante de souveraineté, de sécurité et d’adoption sur le terrain.",
  },
  ambition: {
    eyebrow: "Notre ambition",
    text: "Devenir un groupe technologique de référence pour les organisations ambitieuses, en couvrant toute la chaîne de la réinvention numérique, tout en restant plus proches du terrain, et plus rapides, que les grandes machines du conseil.",
  },
  model: {
    eyebrow: "Notre modèle",
    title: "Quatre métiers, une seule chaîne de valeur.",
    items: [
      {
        title: "Conseil",
        text: "Stratégie, gouvernance, architecture, risque et feuille de route.",
        icon: "map",
      },
      {
        title: "Construction & intégration",
        text: "IA, data, cloud, CRM, ERP, e-commerce, applications et automatisation.",
        icon: "code",
      },
      {
        title: "Services managés",
        text: "Run, supervision, amélioration continue, support et directions externalisées.",
        icon: "server",
      },
      {
        title: "Ventures",
        text: "Produits propriétaires, accélérateurs, partenaires d’écosystème et technologies émergentes.",
        icon: "flask",
      },
    ],
    link: "Découvrir nos expertises",
  },
  europe: {
    eyebrow: "Europe & Afrique",
    title: "Deux continents, une seule équipe.",
    lead: "Depuis Bruxelles et Yaoundé, nous intervenons en Europe, en Afrique et au-delà.",
    offices: {
      brussels: { city: "Bruxelles", country: "Belgique" },
      yaounde: { city: "Yaoundé", country: "Cameroun" },
    },
    regions: { europe: "Europe", africa: "Afrique" },
  },
  team: {
    eyebrow: "Équipe",
    title: "Les personnes derrière nos missions.",
    placeholder: { name: "Nom complet", role: "Rôle" },
    members: {},
  },
  partners: {
    eyebrow: "Écosystème",
    title: "Nos partenaires technologiques.",
  },
};
