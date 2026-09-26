import type { SiteContent } from "@/content/types";
import { expertise, sovereignty } from "@/content/fr/expertise";
import { about, academyPage } from "@/content/fr/company";
import { industryPages } from "@/content/fr/industries";
import { insights } from "@/content/fr/insights";
import { legalContent } from "@/content/fr/legal";
import { seo } from "@/content/fr/seo";
import { productPages } from "@/content/fr/products";
import { work } from "@/content/fr/work";

const brand = "Digital House Company";

// French typography:   before ":",   before ";", "?" and "!".
export const fr: SiteContent = {
  company: {
    address: "Avenue de la Basilique 385, 1081 Koekelberg, Bruxelles, Belgique",
    offices: {
      brussels: "Bruxelles, Belgique",
      yaounde: "Yaoundé, Cameroun",
    },
  },
  poles: {
    advise: {
      title: "Conseiller",
      description: "Transformer l’ambition IA en feuille de route exécutable.",
    },
    build: {
      title: "Construire",
      description: "Là où la stratégie devient système.",
    },
    operate: {
      title: "Opérer",
      description: "Des systèmes critiques, opérés et améliorés en continu.",
    },
    train: {
      title: "Former",
      description: "L’adoption ne se décrète pas, elle se forme.",
    },
    invest: {
      title: "Investir",
      description: "Les besoins du terrain, transformés en produits.",
    },
  },
  products: {
    formia: { title: "FormIA", description: "Le copilote des formateurs" },
    jurisis: {
      title: "Jurisis",
      description: "L’assistant juridique IA, entièrement sourcé",
    },
    indibot: {
      title: "Indibot",
      description: "L’assistant IA qui qualifie chaque demande",
    },
    ia4africa: {
      title: "ia4africa",
      description: "La référence de l’IA en Afrique",
    },
    figmani: {
      title: "Figmani",
      description: "Le hub design et prototypage",
    },
    "uxdesign-cm": {
      title: "UXDesign.cm",
      description: "La culture UX pour l’Afrique centrale",
    },
  },
  industries: {
    healthcare: {
      title: "Santé",
      description:
        "Gagner du temps clinique et administratif sans compromettre la confidentialité des patients.",
    },
    industry: {
      title: "Industrie 4.0",
      description:
        "Connecter l’atelier au système d’information. Anticiper plutôt que subir.",
    },
    "public-sector": {
      title: "Secteur public",
      description:
        "Des services accessibles, fondés sur la souveraineté, la sécurité et l’information vérifiée.",
    },
    smb: {
      title: "PME & indépendants",
      description:
        "Des automatisations qui libèrent du temps, et des outils IA utilisables sans équipe technique.",
    },
    legal: {
      title: "Droit & professions réglementées",
      description:
        "Une recherche plus rapide, une confidentialité stricte et des sources vérifiables.",
    },
    education: {
      title: "Éducation & formation",
      description:
        "Intégrer l’IA pour vos équipes et vos apprenants, de la conception à la diffusion.",
    },
    finance: {
      title: "Finance & FinTech",
      description:
        "Des interfaces sécurisées et conformes, à la hauteur de la confiance de vos clients.",
    },
    communication: {
      title: "Communication & événementiel",
      description:
        "Expériences éditoriales, campagnes et plateformes événementielles, mesurées de bout en bout.",
    },
  },
  pages: {
    "/": {
      eyebrow: brand,
      title: "La transformation IA, de la stratégie à la production",
    },
    "/expertise": { eyebrow: brand, title: "Expertises" },
    "/expertise/advise": { eyebrow: "Expertises", title: "Conseiller" },
    "/expertise/build": { eyebrow: "Expertises", title: "Construire" },
    "/expertise/operate": { eyebrow: "Expertises", title: "Opérer" },
    "/expertise/train": { eyebrow: "Expertises", title: "Former" },
    "/expertise/invest": { eyebrow: "Expertises", title: "Investir" },
    "/sovereignty": { eyebrow: "Entreprise", title: "Souveraineté" },
    "/products": { eyebrow: brand, title: "Produits" },
    "/industries": { eyebrow: brand, title: "Secteurs" },
    "/industries/healthcare": { eyebrow: "Secteurs", title: "Santé" },
    "/industries/industry": { eyebrow: "Secteurs", title: "Industrie 4.0" },
    "/industries/public-sector": {
      eyebrow: "Secteurs",
      title: "Secteur public",
    },
    "/industries/smb": { eyebrow: "Secteurs", title: "PME & indépendants" },
    "/industries/legal": {
      eyebrow: "Secteurs",
      title: "Droit & professions réglementées",
    },
    "/industries/education": {
      eyebrow: "Secteurs",
      title: "Éducation & formation",
    },
    "/industries/finance": { eyebrow: "Secteurs", title: "Finance & FinTech" },
    "/industries/communication": {
      eyebrow: "Secteurs",
      title: "Communication & événementiel",
    },
    "/work": { eyebrow: brand, title: "Réalisations" },
    "/academy": { eyebrow: brand, title: "Academy" },
    "/insights": { eyebrow: "Entreprise", title: "Ressources" },
    "/about": { eyebrow: "Entreprise", title: "À propos" },
    "/contact": { eyebrow: "Entreprise", title: "Contact" },
    "/legal-notice": { eyebrow: brand, title: "Mentions légales" },
    "/privacy": { eyebrow: brand, title: "Politique de confidentialité" },
  },
  home: {
    hero: {
      eyebrow: "Cabinet de transformation IA, Europe & Afrique",
      title: "Réinventer l’entreprise avec l’IA.",
      lead: "De la stratégie à la production, nous construisons des systèmes IA utiles, gouvernés et réellement utilisés par vos équipes.",
      primaryCta: "Prendre rendez-vous",
      secondaryCta: "Découvrir nos expertises",
      partnersLabel: "Partenaires technologiques",
    },
    proofs: [
      {
        value: 600,
        suffix: "+",
        label: "organisations accompagnées",
        icon: "building",
      },
      { value: 5, label: "pôles, du conseil aux produits", icon: "layers" },
      { value: 2, label: "continents, Europe et Afrique", icon: "globe" },
      {
        value: 1000,
        suffix: "+",
        label: "professionnels formés",
        icon: "graduation",
      },
      {
        value: 96,
        suffix: "\u202f%",
        label: "de satisfaction des participants",
        icon: "smile",
      },
    ],
    plunge: "Au-delà du pilote. Jusqu’au système.",
    method: {
      eyebrow: "Notre méthode",
      steps: [
        {
          title: "Diagnostiquer",
          text: "Comprendre vos priorités, vos données et vos contraintes avant d’écrire la moindre ligne de code.",
          well: "checklist",
        },
        {
          title: "Construire",
          text: "Prototyper vite, sécuriser l’architecture et intégrer l’IA au fonctionnement réel de vos métiers.",
          well: "prototype",
        },
        {
          title: "Déployer",
          text: "Passer du pilote à l’usage quotidien, avec une gouvernance et des indicateurs clairs.",
          well: "curve",
        },
        {
          title: "Opérer",
          text: "Maintenir, améliorer et transmettre les compétences à vos équipes.",
          well: "runbook",
        },
      ],
    },
    practices: {
      eyebrow: "Ce que nous faisons",
      title: "Une seule chaîne de valeur. Cinq pôles.",
      lead: "Nous ne nous arrêtons pas aux recommandations. La même équipe conseille, construit, opère, forme, et transforme ce qu’elle apprend en produits.",
      link: "Découvrir",
    },
    products: {
      eyebrow: "Produits",
      title: "Des produits nés du terrain.",
      lead: "Chaque problème résolu deux fois devient un actif réutilisable. Six produits et hubs, déjà en usage.",
      cardLink: "Voir le produit",
      allLink: "Tous les produits",
      spotlight: {
        jurisis: {
          promise: "La recherche juridique, entièrement sourcée.",
          figures: [
            {
              before: "jusqu’à",
              value: 70,
              suffix: "\u202f%",
              label: "de temps de recherche en moins",
            },
            { value: 100, suffix: "\u202f%", label: "de réponses sourcées" },
          ],
        },
        indibot: {
          promise: "Chaque demande, qualifiée.",
          figures: [
            {
              value: 60,
              suffix: "\u202f%",
              label: "des demandes qualifiées automatiquement",
            },
            { before: "disponible", value: "24\u00a0h/24, 7\u00a0j/7" },
          ],
        },
        formia: {
          promise: "Des programmes certifiants, conçus en quelques heures.",
          figures: [
            {
              before: "jusqu’à",
              value: 80,
              suffix: "\u202f%",
              label: "de temps de conception en moins",
            },
            { value: 4, suffix: "\u00a0h", label: "pour un programme complet" },
          ],
        },
      },
    },
    industries: {
      eyebrow: "Secteurs",
      title: "Pensé pour les environnements exigeants.",
    },
    sovereignty: {
      eyebrow: "Souveraineté & confiance",
      title: "La performance, sans dépendance invisible.",
      lead: "Ni paranoïa, ni naïveté. Nous cartographions vos dépendances, mesurons le risque et vous aidons à arbitrer, usage par usage, entre hyperscalers et solutions souveraines.",
      problems: [
        "Dépendance aux fournisseurs et aux hyperscalers",
        "Des données hors de votre juridiction",
        "Le Shadow AI, utilisé sans contrôle",
        "Une conformité gérée en silos\u00a0: AI Act, RGPD, NIS2",
      ],
      cta: "Découvrir notre approche",
    },
    values: {
      eyebrow: "Nos exigences",
      title: "Ce qui nous engage.",
      items: [
        {
          title: "Concret",
          text: "Nous livrons des systèmes, pas seulement des recommandations.",
        },
        {
          title: "Souverain",
          text: "Nous protégeons vos données, vos choix technologiques et votre autonomie.",
        },
        {
          title: "Mesurable",
          text: "Une valeur observable, en temps, en qualité, en risque ou en revenu.",
        },
        {
          title: "Transmissible",
          text: "Nous formons vos équipes pour que la compétence reste chez vous.",
        },
      ],
    },
    academy: {
      eyebrow: "Academy",
      title: "L’adoption ne se décrète pas, elle se forme.",
      lead: "Des parcours concrets, construits sur des cas réels, pour les dirigeants, les managers et les équipes techniques. Animés par des praticiens également consultants en mission.",
      figures: [
        { value: 1000, suffix: "+", label: "professionnels formés" },
        { value: "20–30\u202f%", label: "d’efficacité opérationnelle gagnée" },
        {
          value: 96,
          suffix: "\u202f%",
          label: "de satisfaction des participants",
        },
        { value: 6, label: "domaines de formation" },
      ],
      cta: "Découvrir l’Academy",
      caption: "Illustration générée par IA. Lieu et personnes fictifs.",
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
