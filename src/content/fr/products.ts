import type { ProductsContent } from "@/content/types";

// French typography: U+00A0 before ":", U+202F before ";", "?", "!" and "%".
const demoText = (name: string) =>
  `Un premier échange, sans engagement. Nous analysons votre besoin et vous montrons ce que ${name} peut faire pour votre organisation.`;

export const productPages: ProductsContent = {
  hub: {
    eyebrow: "Produits",
    title: "Nos produits naissent des besoins clients.",
    lead: "Nous conseillons, intégrons et opérons. Puis nous transformons ce que le marché répète en produits, accélérateurs et plateformes réutilisables.",
    philosophy: {
      title: "Le conseil nourrit la R&D. La R&D renforce le conseil.",
      text: "Chaque produit est pensé comme un actif de transformation : plus proche des usages, plus rapide à déployer, et capable de servir plusieurs marchés sans repartir de zéro. Nos produits ne remplacent pas le conseil. Ils l’augmentent, en transformant ce que nous apprenons sur le terrain en accélérateurs réutilisables, maintenables et mesurables.",
    },
  },
  pages: {
    formia: {
      category: "Copilote des formateurs",
      title: "Des programmes certifiants, conçus en quelques heures.",
      lead: "FormIA transforme vos objectifs pédagogiques en programmes structurés. Le formateur garde la main : il pilote, ajuste et valide.",
      problem:
        "Concevoir un programme de formation certifiant prend du temps : objectifs, séquences, supports, évaluations, et l’adaptation de l’ensemble à chaque public.",
      solution:
        "FormIA génère des programmes cohérents à partir de vos objectifs, prêts à être affinés et validés par le formateur.",
      kpis: [
        {
          before: "jusqu’à",
          value: 80,
          suffix: "\u202f%",
          label: "de temps de conception en moins",
        },
        { value: 4, suffix: "\u00a0h", label: "pour un programme complet" },
        { before: "Trame compatible", value: "Qualiopi" },
      ],
      features: [
        {
          title: "Programmes structurés",
          text: "Objectifs, séquences, durées et évaluations, générés de façon cohérente.",
        },
        {
          title: "Conformité",
          text: "Une trame alignée sur les exigences des parcours certifiants.",
        },
        {
          title: "Personnalisation",
          text: "Adaptés au public, au secteur, au niveau et à la durée.",
        },
        {
          title: "Gain de temps",
          text: "Des heures de préparation économisées à chaque session.",
        },
      ],
      useCases: [
        "Produire un programme certifiant complet en un temps record",
        "Adapter un parcours existant à un nouveau public ou secteur",
        "Produire les livrables exigés par les financeurs (OPCO, CPF)",
        "Structurer une académie interne multi-parcours",
      ],
      audience: [
        "Organismes de formation",
        "Formateurs indépendants",
        "Services RH et L&D",
      ],
      faq: [
        {
          question: "FormIA remplace-t-il le formateur ?",
          answer:
            "Non. FormIA produit une base structurée que le formateur valide, enrichit et personnalise. Le formateur reste aux commandes.",
        },
        {
          question: "Les programmes sont-ils compatibles Qualiopi ?",
          answer:
            "La trame générée suit les attendus des parcours certifiants : objectifs, prérequis, modalités, évaluation et durées.",
        },
        {
          question: "Peut-on adapter un programme à un secteur précis ?",
          answer:
            "Oui. Vous précisez le secteur, le niveau du public et vos contraintes métier, et FormIA génère un programme contextualisé.",
        },
      ],
      cta: {
        title: "Prêt à découvrir FormIA ?",
        text: demoText("FormIA"),
      },
    },
    jurisis: {
      category: "LegalTech",
      title: "La recherche juridique, entièrement sourcée.",
      lead: "Jurisis aide les professionnels du droit à rechercher, analyser, organiser et exploiter plus efficacement leurs contenus juridiques, avec une IA qui cite toujours ses sources.",
      problem:
        "Les professionnels du droit passent un temps considérable à rechercher, analyser et organiser des contenus juridiques. Les outils génériques manquent de sources vérifiables et de garanties de confidentialité.",
      solution:
        "Un assistant conçu pour le travail juridique : recherche augmentée, structuration documentaire et assistance métier, chaque réponse étant reliée à sa source.",
      kpis: [
        {
          before: "jusqu’à",
          value: 70,
          suffix: "\u202f%",
          label: "de temps de recherche en moins",
        },
        { value: 100, suffix: "\u202f%", label: "de réponses sourcées" },
        { value: "RGPD", label: "dès la conception" },
      ],
      features: [
        {
          title: "Recherche juridique augmentée",
          text: "Explorer rapidement une base documentaire juridique, avec des réponses sourcées.",
        },
        {
          title: "Analyse et structuration documentaire",
          text: "Qualifier des documents, préparer des notes et des synthèses.",
        },
        {
          title: "Assistance IA aux métiers du droit",
          text: "Une aide à l’analyse de dossiers et à l’exploration réglementaire.",
        },
        {
          title: "Traçabilité et confidentialité",
          text: "Des réponses gouvernées et une attention stricte à la confidentialité des données.",
        },
      ],
      useCases: [
        "Rechercher dans une base documentaire juridique",
        "Préparer une note ou une synthèse juridique",
        "Qualifier et classer des documents",
        "Analyser des dossiers complexes",
        "Explorer des contenus réglementaires",
      ],
      audience: [
        "Cabinets d’avocats et études",
        "Directions juridiques",
        "Professions réglementées",
      ],
      faq: [
        {
          question: "Les réponses sont-elles fiables ?",
          answer:
            "Chaque réponse cite ses sources avec des références précises : l’utilisateur peut vérifier immédiatement la base légale.",
        },
        {
          question: "Mes données sont-elles protégées ?",
          answer:
            "L’architecture est pensée pour la confidentialité : aucun partage de données entre utilisateurs et un hébergement conforme au RGPD.",
        },
        {
          question: "Jurisis couvre-t-il uniquement le droit belge ?",
          answer:
            "La version actuelle couvre le droit belge. L’architecture peut être étendue à d’autres juridictions sur demande.",
        },
      ],
      cta: {
        title: "Prêt à découvrir Jurisis ?",
        text: demoText("Jurisis"),
      },
    },
    indibot: {
      category: "Assistant IA d’interaction",
      title: "Chaque demande, qualifiée.",
      lead: "Indibot fluidifie les échanges, qualifie les demandes et automatise les interactions répétitives, pour que vos équipes se concentrent sur celles qui comptent.",
      problem:
        "Les organisations perdent du temps à qualifier les demandes à la main, à répéter les mêmes réponses et à orienter les conversations vers le bon interlocuteur.",
      solution:
        "Un assistant IA qui structure les échanges avec vos clients, prospects et usagers : il collecte les bonnes informations, répond aux questions récurrentes et passe la main à un humain quand il le faut.",
      kpis: [
        {
          value: 60,
          suffix: "\u202f%",
          label: "des demandes qualifiées automatiquement",
        },
        {
          before: "disponible",
          value: "24 h/24, 7 j/7",
          label: "sans intervention",
        },
        { value: 3, suffix: "×", label: "plus de leads qualifiés" },
      ],
      features: [
        {
          title: "Qualification automatique",
          text: "Qualifier les demandes et collecter des informations structurées.",
        },
        {
          title: "Conversation guidée",
          text: "Des échanges fluides qui orientent vers le bon service ou le bon canal.",
        },
        {
          title: "Automatisation",
          text: "Automatiser les interactions répétitives, avec un relais humain à tout moment.",
        },
        {
          title: "Polyvalent",
          text: "Accueil digital, support de premier niveau, événements ou formation.",
        },
      ],
      useCases: [
        "Qualifier les prospects sur un site web",
        "Accueillir et orienter les visiteurs",
        "Assurer un support de premier niveau, à toute heure",
        "Collecter les informations avant un rendez-vous",
        "Assister un événement ou une formation",
      ],
      audience: [
        "PME et organisations",
        "Sites web et portails",
        "Équipes commerciales et support",
      ],
      faq: [
        {
          question: "Indibot peut-il être adapté à mon métier ?",
          answer:
            "Oui. Les scénarios de conversation sont configurés selon votre activité, vos services et votre ton.",
        },
        {
          question: "Que se passe-t-il si le bot ne sait pas répondre ?",
          answer:
            "Indibot peut transférer la conversation à un humain à tout moment, avec le contexte déjà collecté.",
        },
        {
          question: "Combien de temps faut-il pour le déployer ?",
          answer:
            "Un premier bot fonctionnel peut être en ligne en quelques jours. Les scénarios avancés prennent deux à quatre semaines.",
        },
      ],
      cta: { title: "Prêt à découvrir Indibot ?", text: demoText("Indibot") },
    },
    ia4africa: {
      category: "Plateforme de référence",
      title: "La référence de l’IA en Afrique.",
      lead: "Analyses, cas d’usage et ressources sur l’IA, ses usages et la souveraineté numérique à l’échelle du continent.",
      problem:
        "L’IA en Afrique manque de repères pratiques et fiables : usages, souveraineté, données, compétences, infrastructures et conditions réelles de déploiement.",
      solution:
        "ia4africa.org rassemble analyses, cas d’usage et ressources pour accompagner les institutions et les entreprises africaines.",
      kpis: [
        { value: 54, label: "pays africains couverts" },
        { value: 200, suffix: "+", label: "cas d’usage documentés" },
        { value: 2, label: "continents, Afrique et Europe" },
      ],
      features: [
        {
          title: "Analyses de référence",
          text: "Un regard opérationnel sur l’IA, ses usages et la souveraineté en Afrique.",
          icon: "book-open",
        },
        {
          title: "Cas d’usage",
          text: "Des exemples concrets, secteur par secteur.",
          icon: "lightbulb",
        },
        {
          title: "Transfert de compétences",
          text: "Formation et accompagnement des institutions.",
          icon: "graduation-cap",
        },
        {
          title: "Souveraineté des données",
          text: "Vers la maîtrise des infrastructures et des données.",
          icon: "database",
        },
      ],
      useCases: [
        "Cartographier les initiatives IA par pays et par secteur",
        "Analyser les conditions de déploiement de l’IA en Afrique",
        "Des ressources pour la formation et le transfert de compétences",
        "Une référence pour les politiques publiques et la gouvernance de l’IA",
      ],
      audience: [
        "Institutions africaines",
        "Entreprises panafricaines",
        "Acteurs de la formation",
      ],
      faq: [
        {
          question: "ia4africa est-il un produit commercial ?",
          answer:
            "C’est une plateforme de référence ouverte. Les prestations associées, comme la formation, le conseil et l’accompagnement, sont assurées par Digital House.",
        },
        {
          question: "Le contenu est-il mis à jour ?",
          answer:
            "Oui. Les analyses et les cas d’usage sont actualisés régulièrement, au fil des évolutions du marché africain.",
        },
      ],
      cta: {
        title: "Explorer ia4africa.org",
        text: "Une plateforme ouverte, avec l’accompagnement de Digital House quand vous en avez besoin.",
        visit: "Visiter ia4africa.org",
      },
    },
    figmani: {
      category: "Hub design & prototypage",
      title: "De meilleures interfaces, construites ensemble.",
      lead: "Figmani.be est un hub de ressources consacré au design d’interface, à Figma, aux composants, aux design systems et à la collaboration entre designers et développeurs.",
      problem:
        "Les équipes produit et design manquent de ressources structurées pour bien collaborer, construire leurs UI kits et documenter leurs design systems.",
      solution:
        "Un hub de ressources pratiques sur le design d’interface et Figma, pour les designers, les développeurs et les équipes produit.",
      features: [
        {
          title: "Ressources Figma",
          text: "Templates, composants et variants prêts à l’emploi.",
          icon: "component",
        },
        {
          title: "Design systems et tokens",
          text: "Documenter et structurer des design systems.",
          icon: "palette",
        },
        {
          title: "Workflow design–développement",
          text: "Les bonnes pratiques de collaboration entre designers et développeurs.",
          icon: "git-merge",
        },
        {
          title: "Documentation d’interface",
          text: "Guides et conventions pour des interfaces cohérentes.",
          icon: "book-open",
        },
      ],
      useCases: [
        "Former les équipes design et produit à Figma",
        "Structurer un UI kit réutilisable",
        "Créer des composants et des variants",
        "Documenter un design system",
        "Améliorer la collaboration entre design et développement",
      ],
      audience: [
        "Designers UI/UX",
        "Équipes produit",
        "Développeurs front-end",
      ],
      faq: [
        {
          question: "Figmani propose-t-il des formations ?",
          answer:
            "Oui. Des formations Figma sont proposées par Digital House Academy, du niveau débutant au niveau avancé.",
        },
        {
          question: "Les ressources sont-elles gratuites ?",
          answer:
            "Le hub éditorial est en accès libre. Les prestations de design system et d’accompagnement UI sont sur devis.",
        },
      ],
      cta: {
        title: "Explorer Figmani.be",
        text: "Des ressources libres, et un accompagnement expert quand votre équipe en a besoin.",
        visit: "Visiter Figmani.be",
      },
    },
    "uxdesign-cm": {
      category: "Hub éditorial UX",
      title: "La culture UX, pensée pour l’Afrique centrale.",
      lead: "Un hub éditorial et pédagogique consacré à l’UX, au design d’expérience et aux bonnes pratiques d’interface, pour les professionnels du numérique en Afrique francophone.",
      problem:
        "Les professionnels du numérique en Afrique francophone manquent de contenus pédagogiques adaptés à leur contexte pour monter en compétence en UX.",
      solution:
        "UXDesign.cm publie des articles, des ressources pédagogiques et des analyses sur la culture UX et les bonnes pratiques d’interface.",
      features: [
        {
          title: "Articles UX et design",
          text: "Des contenus éditoriaux sur la stratégie UX et les bonnes pratiques.",
          icon: "newspaper",
        },
        {
          title: "Ressources pédagogiques",
          text: "Des supports pour former les équipes et diffuser la culture design.",
          icon: "graduation-cap",
        },
        {
          title: "Culture design francophone",
          text: "Des contenus adaptés aux marchés africains et francophones.",
          icon: "globe",
        },
        {
          title: "Culture produit",
          text: "Design systems, veille et analyses pour les équipes numériques.",
          icon: "layers",
        },
      ],
      useCases: [
        "Former et acculturer les équipes à l’UX",
        "Assurer une veille design et produit",
        "Fournir des supports pédagogiques aux équipes numériques",
        "Publier des analyses UX",
        "Renforcer son autorité éditoriale",
      ],
      audience: [
        "Professionnels du numérique",
        "Équipes design en Afrique",
        "Écoles et centres de formation",
      ],
      faq: [
        {
          question: "UXDesign.cm est-il réservé au marché africain ?",
          answer:
            "Ses contenus sont adaptés aux marchés africains et francophones, mais les bonnes pratiques UX sont universelles.",
        },
        {
          question: "Proposez-vous des audits UX ?",
          answer:
            "Oui. Digital House réalise des audits UX dans le cadre de ses missions de design et d’accompagnement produit.",
        },
      ],
      cta: {
        title: "Explorer UXDesign.cm",
        text: "Des contenus ouverts, et des audits UX menés par Digital House.",
        visit: "Visiter UXDesign.cm",
      },
    },
  },
};
