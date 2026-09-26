import type { InsightsContent } from "@/content/types";

// French typography: U+00A0 before ":", U+202F before ";", "?", "!" and "%".
export const insights: InsightsContent = {
  hub: {
    eyebrow: "Ressources",
    title: "Les enseignements du terrain.",
    lead: "Analyses, guides et actualités sur l’IA, la data, la cybersécurité et la souveraineté.",
  },
  home: {
    eyebrow: "Ressources",
    title: "Depuis le terrain.",
    cta: "Toutes les ressources",
  },
  articles: {
    "new-website": {
      title: "Un nouveau site pour un nouveau chapitre",
      lead: "Digital House Company dévoile un site à l’image du cabinet qu’elle est devenue : une seule équipe, cinq pôles, de la stratégie à la production.",
      blocks: [
        {
          type: "p",
          text: "Digital House Company a un nouveau site. Il reflète ce que le cabinet est devenu : un cabinet indépendant de transformation IA, ancré entre l’Europe et l’Afrique, qui accompagne les organisations de la stratégie à la production.",
        },
        { type: "h2", text: "Une seule équipe, cinq pôles" },
        {
          type: "p",
          text: "Le site s’organise autour de nos cinq pôles : Conseiller, Construire, Opérer, Former et Investir. Chacun a sa propre page, avec ses pratiques, ses formats de mission et ses produits associés, pour voir précisément comment nous travaillons et par où commencer.",
        },
        { type: "h2", text: "Des produits nés du terrain" },
        {
          type: "p",
          text: "Jurisis, Indibot et FormIA, ainsi que nos hubs ouverts ia4africa, Figmani et UXDesign.cm, disposent désormais de pages dédiées qui expliquent le problème qu’ils résolvent, leur fonctionnement et à qui ils s’adressent.",
        },
        { type: "h2", text: "La souveraineté au premier plan" },
        {
          type: "p",
          text: "Notre approche de la souveraineté et de la confiance a désormais sa propre page : les risques que nous rencontrons le plus souvent, les leviers que nous activons pour y répondre, et la démarche en cinq étapes que nous suivons avec nos clients.",
        },
        { type: "h2", text: "En anglais et en français" },
        {
          type: "p",
          text: "Le site est disponible en anglais et en français, pour accompagner nos clients en Europe, en Afrique et au-delà.",
        },
        {
          type: "p",
          text: "Nous serions ravis d’avoir votre avis, et de parler de votre prochain projet.",
        },
      ],
    },
    "generative-ai-smbs": {
      title: "IA générative en PME : par où commencer ?",
      lead: "L’IA générative est dans toutes les conversations. Pour une PME, la vraie question est de savoir comment l’adopter concrètement, une étape après l’autre.",
      blocks: [
        {
          type: "p",
          text: "L’IA générative est partout : dans la presse, dans les argumentaires des éditeurs, dans les comités de direction. Pour le dirigeant d’une PME, la question est plus terre à terre. Par où commencer, et comment s’assurer que l’effort sera rentable ? Notre réponse tient en trois idées : partir du travail que votre équipe fait déjà chaque jour, commencer petit, et investir dans les personnes autant que dans les outils.",
        },
        { type: "h2", text: "1. Identifier les tâches répétitives" },
        {
          type: "p",
          text: "Commencez par dresser la liste des tâches textuelles répétitives de votre entreprise. C’est sur elles que l’IA générative apporte les gains les plus rapides, et elles sont rarement difficiles à trouver :",
        },
        {
          type: "list",
          items: [
            "les réponses aux e-mails types et aux demandes récurrentes des clients ;",
            "la rédaction et la réécriture des descriptions de produits et de services ;",
            "les synthèses de réunions et d’appels.",
          ],
        },
        {
          type: "p",
          text: "Pourquoi celles-là d’abord ? Parce qu’elles sont fréquentes, faciles à décrire et faciles à vérifier. Votre équipe sait à quoi ressemble une bonne réponse : elle peut juger le résultat tout de suite. Le risque est faible, le temps gagné se voit, et ces premiers résultats donnent la confiance nécessaire pour la suite.",
        },
        {
          type: "p",
          text: "Gardez une liste courte : trois ou quatre tâches suffisent pour démarrer. Pour chacune, notez qui s’en charge aujourd’hui, à quelle fréquence, et à quoi ressemble un bon résultat. Ce sera votre point de départ, et l’étalon de tout ce qui suivra.",
        },
        { type: "h2", text: "2. Outiller une équipe pilote" },
        {
          type: "p",
          text: "Inutile de déployer l’IA dans toute l’entreprise d’un coup. Une équipe pilote est un meilleur point de départ : quelques personnes motivées, qui travaillent sur les tâches identifiées, avec un périmètre clair et un calendrier court.",
        },
        {
          type: "p",
          text: "Donnez à cette équipe des outils éprouvés plutôt que la dernière nouveauté, et soignez la qualité des prompts. Un prompt bien rédigé, testé sur des cas réels et partagé entre collègues, vaut plus qu’un nouvel outil que personne ne sait utiliser. Une bibliothèque commune de prompts éprouvés transforme un savoir-faire individuel en actif d’équipe, et évite à chacun de repartir d’une page blanche.",
        },
        {
          type: "p",
          text: "Le pilote sert aussi à apprendre ce qui ne fonctionne pas : des tâches qui demandent plus de contexte que prévu, des résultats qui exigent une relecture systématique, des habitudes plus difficiles à changer qu’on ne le pensait. Ces enseignements font partie de la valeur : ils montrent où l’IA aide, et où elle doit rester en retrait.",
        },
        { type: "h2", text: "3. Former, puis généraliser" },
        {
          type: "p",
          text: "L’adoption durable passe par la formation. L’accès à un outil ne suffit pas : il faut comprendre ce qu’il sait faire et ce qu’il ne sait pas faire, savoir formuler une bonne demande, et relire ce qu’il produit avant que cela n’arrive chez un client.",
        },
        {
          type: "p",
          text: "C’est pourquoi nos ateliers sont pratiques. Les participants travaillent sur leurs propres tâches et leurs propres documents, et repartent avec des prompts et des routines réutilisables dès le lendemain. L’objectif : transformer les curieux en utilisateurs quotidiens.",
        },
        {
          type: "p",
          text: "Une fois que l’équipe pilote a pris de nouvelles habitudes et que les gains sont visibles, étendez la démarche à d’autres équipes et à d’autres tâches, en vous appuyant sur les prompts, les règles et les enseignements déjà rassemblés.",
        },
        { type: "h2", text: "Par où commencer cette semaine" },
        {
          type: "p",
          text: "Listez vos tâches textuelles répétitives, choisissez une petite équipe pilote et planifiez une première session de formation. Si vous souhaitez être accompagné à l’une de ces étapes, du choix des premiers cas d’usage à la formation de vos équipes, nous serons heureux de vous aider.",
        },
      ],
    },
    "cybersecurity-five-habits": {
      title:
        "Cybersécurité : 5 gestes qui protègent déjà 80 % des organisations",
      lead: "La majorité des incidents de sécurité exploitent des négligences élémentaires. Voici cinq gestes à mettre en place dès aujourd’hui, bien avant tout investissement lourd.",
      blocks: [
        {
          type: "p",
          text: "Quand une organisation subit un incident de sécurité, la cause est rarement une attaque sophistiquée. La majorité des incidents exploitent des négligences élémentaires : un mot de passe réutilisé d’un service à l’autre, un système laissé sans mises à jour, une sauvegarde que personne n’a jamais essayé de restaurer. La bonne nouvelle, c’est que ces faiblesses sont aussi les plus simples à corriger. Voici les cinq gestes que nous recommandons de mettre en place dès aujourd’hui.",
        },
        {
          type: "h2",
          text: "1. L’authentification multifacteur sur tous les comptes critiques",
        },
        {
          type: "p",
          text: "Un mot de passe seul ne suffit plus. Activez l’authentification multifacteur sur tous les comptes critiques : messagerie, outils financiers, consoles d’administration, services cloud. Si un mot de passe fuite, le second facteur continue de s’interposer entre l’attaquant et vos données. Commencez par les comptes dont la compromission serait la plus grave, puis étendez-la à tout le monde.",
        },
        {
          type: "h2",
          text: "2. Les mises à jour automatiques des systèmes et logiciels",
        },
        {
          type: "p",
          text: "Les mises à jour corrigent des failles connues, et chaque report laisse ouverte une porte que les attaquants connaissent déjà. Activez les mises à jour automatiques des systèmes d’exploitation, des navigateurs et des logiciels métier partout où c’est possible, et surveillez les appareils et les applications qui ne se mettent pas à jour seuls.",
        },
        { type: "h2", text: "3. Des sauvegardes réellement testées" },
        {
          type: "p",
          text: "Une sauvegarde jamais restaurée n’est pas une sauvegarde. Sauvegarder ne représente que la moitié du travail ; l’autre moitié consiste à vérifier régulièrement que vous pouvez récupérer vos données, en combien de temps, et sans rien perdre. Gardez au moins une copie hors de portée de vos systèmes quotidiens, pour qu’un incident sur votre réseau ne puisse pas l’atteindre aussi.",
        },
        {
          type: "h2",
          text: "4. Un gestionnaire de mots de passe pour toute l’équipe",
        },
        {
          type: "p",
          text: "Un gestionnaire de mots de passe permet à chacun d’utiliser des mots de passe longs et uniques sans avoir à les retenir. Il supprime le réflexe de réutiliser le même mot de passe partout, et facilite la gestion des accès partagés, comme leur retrait lorsqu’une personne quitte l’équipe.",
        },
        { type: "h2", text: "5. La sensibilisation au phishing" },
        {
          type: "p",
          text: "La première ligne de défense est humaine. Beaucoup d’attaques commencent par un message : un e-mail, un SMS ou un appel qui pousse quelqu’un à cliquer, à payer ou à se connecter. Formez vos équipes à reconnaître les signaux, à prendre un temps avant d’agir, et à signaler ce qui paraît suspect sans crainte d’être blâmées.",
        },
        { type: "h2", text: "L’essentiel, en une liste" },
        {
          type: "list",
          items: [
            "Authentification multifacteur sur tous les comptes critiques.",
            "Mises à jour automatiques des systèmes et logiciels.",
            "Sauvegardes testées régulièrement.",
            "Un gestionnaire de mots de passe pour toute l’équipe.",
            "Une sensibilisation au phishing pour tous.",
          ],
        },
        {
          type: "p",
          text: "Aucun de ces gestes n’exige un gros budget, et ensemble ils ferment les portes par lesquelles passent la plupart des incidents. L’étape suivante consiste à savoir où en est votre propre organisation. Notre audit de sécurité identifie vos vulnérabilités réelles et les priorise, pour que vous sachiez quoi corriger en premier.",
        },
      ],
    },
    "jurisis-updates": {
      title: "Jurisis s’enrichit : réponses sourcées et base élargie",
      lead: "Jurisis, notre assistant IA pour les professionnels du droit, continue de progresser. Deux évolutions se distinguent : chaque réponse cite désormais ses sources, et la base documentaire couvre de nouveaux domaines du droit.",
      blocks: [
        {
          type: "p",
          text: "Jurisis est l’assistant IA que nous avons conçu pour les professionnels du droit. Il les aide à rechercher, analyser et organiser des contenus juridiques, et il continue de progresser grâce aux retours de celles et ceux qui l’utilisent au quotidien. Cette mise à jour apporte deux évolutions qui comptent pour un usage professionnel.",
        },
        { type: "h2", text: "Des réponses systématiquement sourcées" },
        {
          type: "p",
          text: "Chaque réponse cite désormais ses sources. L’utilisateur peut vérifier immédiatement la base légale de ce qu’il lit, sans interrompre son travail pour la chercher ailleurs.",
        },
        {
          type: "p",
          text: "Pour un professionnel du droit, ce n’est pas un confort. Une réponse qui ne peut être rattachée à un texte, à une décision ou à une référence ne peut pas servir dans une note, un avis ou un dossier. Le sourçage est une exigence non négociable pour un usage professionnel, et il est désormais intégré à chaque réponse.",
        },
        {
          type: "p",
          text: "Cela change aussi la façon de travailler avec l’assistant. Plutôt que de prendre une réponse pour acquise, l’utilisateur ouvre la source, la lit dans son contexte et se forge son propre avis. L’IA accélère la recherche ; le professionnel garde le jugement.",
        },
        { type: "h2", text: "Une base documentaire élargie" },
        {
          type: "p",
          text: "La couverture s’étend à de nouveaux domaines du droit, et la base de connaissances est mise à jour en continu. La version actuelle couvre le droit belge, et l’architecture peut être étendue à d’autres juridictions sur demande.",
        },
        {
          type: "p",
          text: "Une base plus large, c’est moins d’impasses : davantage de questions trouvent une réponse pertinente, et davantage de réponses s’appuient sur les bons textes. La mise à jour continue permet à l’assistant de suivre le droit qu’il décrit, au lieu de le figer à une date donnée.",
        },
        { type: "h2", text: "Ce qui change au quotidien" },
        {
          type: "p",
          text: "Cabinets d’avocats, directions juridiques et professions réglementées utilisent Jurisis pour les mêmes tâches quotidiennes, avec désormais davantage d’appui :",
        },
        {
          type: "list",
          items: [
            "rechercher dans une base documentaire juridique ;",
            "préparer une note ou une synthèse juridique ;",
            "qualifier et classer des documents ;",
            "explorer des contenus réglementaires.",
          ],
        },
        {
          type: "p",
          text: "Dans chaque cas, la réponse arrive avec ses sources, et le périmètre couvert continue de s’étendre.",
        },
        { type: "h2", text: "La confidentialité dès la conception" },
        {
          type: "p",
          text: "Le travail juridique touche à des informations sensibles, et Jurisis est conçu en conséquence. Son architecture est pensée pour la confidentialité : aucun partage de données entre utilisateurs et un hébergement conforme au RGPD.",
        },
        { type: "h2", text: "À découvrir sur vos propres cas" },
        {
          type: "p",
          text: "La meilleure façon de juger un assistant est de le tester sur les questions que vous traitez réellement. Venez avec quelques questions réelles de votre pratique : un dossier récent, un point réglementaire que vous avez dû creuser, une note préparée le mois dernier. Demandez une démo : nous vous montrerons comment Jurisis retrouve les textes, les cite et vous aide à structurer la réponse, sur vos propres cas d’usage.",
        },
      ],
    },
  },
};
