import type { WorkContent } from "@/content/types";

// French typography: U+00A0 before ":", U+202F before ";", "?", "!" and "%".
export const work: WorkContent = {
  hub: {
    eyebrow: "Réalisations",
    title: "Des projets concrets, des résultats mesurables.",
    lead: "Une sélection de nos accompagnements : IA, data, automatisation, plateformes et transformation opérationnelle.",
    engagement:
      "Chaque mission doit laisser une capacité durable : du temps gagné, un risque réduit, un meilleur pilotage, un service plus fluide ou un produit réutilisable. Nous documentons les choix, les dépendances, les limites et les prochaines étapes, pour que le résultat ne disparaisse pas après la livraison.",
    call: {
      title: "Votre projet pourrait être le prochain.",
      text: "Dites-nous où vous voulez aller. Nous vous montrons comment y arriver.",
    },
  },
  home: {
    eyebrow: "Réalisations",
    title: "Des preuves, pas des promesses.",
    cta: "Toutes les réalisations",
  },
  projects: {
    "les-ecuadors": {
      client: "Les Ecuadors",
      shortTitle: "Transformation numérique",
      title:
        "Un écosystème digital complet pour une maison belge haut de gamme.",
      lead: "La transformation numérique d’une entreprise belge de parfums haut de gamme et de décoration pop art, de la vente en ligne à la formation interne.",
      location: "Belgique",
      challenge:
        "Réunir la vente en ligne, la relation client et la gestion interne dans un système cohérent, et donner à l’équipe les compétences pour le faire vivre.",
      deliverables: [
        "Boutique en ligne",
        "CRM et gestion client",
        "Comptabilité et reporting",
        "Infrastructure cloud et sécurité",
        "Marketing digital",
        "Formation interne",
      ],
      outcome:
        "Un écosystème digital complet : vente en ligne, gestion client, reporting, et une équipe qui a monté en compétence.",
      scope: ["E-commerce", "CRM", "Cloud", "Cybersécurité"],
    },
    jurisis: {
      client: "Jurisis",
      shortTitle: "Plateforme IA LegalTech",
      title:
        "Rendre l’information juridique belge plus claire et plus exploitable.",
      lead: "La conception d’une plateforme IA LegalTech qui rend l’information juridique belge plus accessible, plus claire et plus exploitable, pour les citoyens comme pour les professionnels du droit.",
      location: "Belgique",
      challenge:
        "L’information juridique est dense et dispersée. La plateforme devait donner des réponses fiables, toujours reliées à leurs sources, sans compromettre la confidentialité.",
      deliverables: [
        "Génération augmentée par la recherche (RAG) sur les sources juridiques",
        "Citations systématiques",
        "Analyse et structuration documentaire",
        "Confidentialité dès la conception",
      ],
      outcome:
        "Une recherche juridique augmentée, une structuration documentaire et une assistance IA pour les métiers du droit.",
      scope: ["IA", "LLM", "RAG", "LegalTech"],
    },
    "hyla-shop": {
      client: "Hyla Shop",
      shortTitle: "Commerce et pédagogie produit",
      title: "Un e-commerce qui informe, et qui convertit.",
      lead: "Une plateforme e-commerce et d’information pour les produits Hyla de purification de l’air et de nettoyage des surfaces en Belgique.",
      location: "Belgique",
      challenge:
        "Ce sont des produits qu’il faut expliquer avant de les vendre. La plateforme devait créer la compréhension et la confiance avant de demander l’achat.",
      deliverables: [
        "Plateforme e-commerce",
        "Contenus pédagogiques sur les produits",
        "Recommandations personnalisées",
        "Parcours UX orientés conversion",
        "Formation de l’équipe à l’IA générative",
      ],
      outcome:
        "Un commerce allié à des contenus pédagogiques, qui crée la confiance et la conversion, avec une équipe formée à l’IA générative.",
      scope: ["E-commerce", "Pédagogie produit", "UX", "IA générative"],
    },
    "ecole-du-numerique": {
      client: "École du Numérique",
      shortTitle: "Plateforme EdTech",
      title:
        "Une plateforme de formation pour les compétences numériques d’aujourd’hui.",
      lead: "Une plateforme de formation intensive en technologie, IA, cybersécurité, no-code, data et marketing digital.",
      challenge:
        "Transformer un large catalogue de formations intensives en parcours clairs et accessibles.",
      deliverables: [
        "Conception et développement de la plateforme",
        "Parcours de formation structurés",
        "Un catalogue couvrant six domaines",
        "Une UX pensée pour l’apprenant",
      ],
      outcome:
        "Une plateforme EdTech complète, avec des parcours structurés et accessibles.",
      scope: ["EdTech", "Plateforme de formation", "UX"],
    },
    "black-history-month": {
      client: "Black History Month Aachen",
      shortTitle: "Plateforme événementielle",
      title:
        "Une plateforme pour un mois d’événements, et la communauté qui les fait vivre.",
      lead: "Une plateforme pour promouvoir, organiser et valoriser les événements du Mois de l’histoire des Noirs à Aix-la-Chapelle.",
      location: "Aix-la-Chapelle, Allemagne",
      challenge:
        "Beaucoup d’événements, beaucoup d’organisateurs, un seul public. Le programme avait besoin d’un lieu unique et d’un lien direct avec sa communauté.",
      deliverables: [
        "Plateforme événementielle et programmation",
        "Site éditorial",
        "Newsletter",
        "Animation de la communauté",
      ],
      outcome:
        "Une plateforme événementielle qui fédère la communauté, avec une newsletter et une programmation complète.",
      scope: [
        "Plateforme événementielle",
        "Éditorial",
        "Newsletter",
        "Communauté",
      ],
    },
  },
};
