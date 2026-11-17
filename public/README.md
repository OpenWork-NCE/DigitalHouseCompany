# Assets Digital House Company

Sélection web servie depuis `/`. Le détail source, usage, thème, format et dimensions est dans `brand/manifest-selection.json`, et le site référence chaque fichier dans `src/lib/brand/assets.ts` (vérifié par `pnpm check:assets` avant chaque build).

Couleurs : accent `#6C3BFF`, noir `#121212`, blanc `#F7F7F5`. Jetons dans `brand/tokens.json`, dégradés dans `brand/gradients.css`.

`light` et `dark` sont les versions couleur. `white` se pose sur fond sombre, `black` sur fond clair. Les fonds, héros et couvertures n’intègrent ni logo ni titre : le texte reste en HTML. Les diagrammes annotés et les interfaces de méthode font exception.

## Logos : `brand/logos`

SVG uniquement. Ne pas modifier la géométrie, les proportions ni les couleurs.

- `logo-horizontal-{light,dark,white,black}.svg` : marque horizontale
- `logo-symbol-{light,dark,white,black}.svg` : symbole seul

Les variantes violet, photo, une couleur, verticales et logotype ne sont pas ici.

### Produits : `brand/logos/products`

Six signatures, canevas 1024×1024, marges déjà normalisées. Même largeur CSS pour les six, sans recadrage. `light` sur fond clair, `dark` sur fond sombre. La géométrie est identique entre les deux thèmes.

`formia`, `jurisis`, `indibot`, `ia4africa`, `figmani`, `uxdesign`, chacun en `{produit}-light.svg` et `{produit}-dark.svg`.

FormIA et ia4africa sont des signatures génériques. Indibot associe le pictogramme fourni à un nom composé. Jurisis, Figmani et UXDesign viennent des originaux, vectorisés : ce ne sont pas des masters officiels. Ne pas modifier les couleurs ni les proportions. Le nom et la description du produit restent en HTML.

## Icônes : `icons`

- Favicon du monogramme DHC complet : `favicon.svg`, `favicon.ico`, `favicon-16.png` à `favicon-128.png`. Ne pas le remplacer par un pictogramme carré.
- `apple-touch-icon.png`
- Application : `application-{light,dark}-{192,512}.png`. `site.webmanifest` référence les icônes claires 192 et 512.

## Polices : `brand/fonts`

- `BricolageGrotesque-Variable.ttf` : titres, graisse 800
- `HostGrotesk-Variable.ttf` : corps
- `IBMPlexSans-Variable.ttf` : marque
- `EduAustraliaVICWANTHand-Variable.ttf` : texte spécial

Licences OFL dans `brand/fonts/licenses`.

## Fonds : `brand/backgrounds`

Sans logo. Le site pose le logo par-dessus.

- Desktop 1920×1080 : `desktop/{minimal,gradient,abstract}-{light,dark}.svg`
- Mobile 1080×1920 : `mobile/{minimal,gradient,abstract}-{light,dark}.svg`

## Visuels

Chaque famille existe en `desktop-{light,dark}.svg` (paysage) et `mobile-{light,dark}.svg` (carré, composition centrée). Le site utilise la version carrée dans les héros en deux colonnes, les vignettes des secteurs et les cartes des méga-menus.

- `brand/abstracts/{famille}/` : `ai-neural-flow`, `data-grid`, `sovereign-architecture`, `europe-africa-nodes`, `transformation-layers`. Desktop 1600×900, mobile 800×800.
- `brand/heroes/{slug}/` : `homepage`, `product`, `api`, `security`, `confidential-computing`, `transformation`. Desktop 2560×1080, mobile 1200×1200.
- `brand/pages/poles/{slug}/` : `conseiller`, `construire`, `former`, `investir`, `operer`. Desktop 1600×900, mobile 1200×1200.
- `brand/pages/secteurs/{slug}/` : `communication`, `droit`, `education`, `finance`, `industrie`, `pme`, `public`, `sante`. Mêmes formats.
- `brand/pages/pages-marque/{slug}/` : `academy`, `a-propos`, `produits`. Mêmes formats.

Les héros et les visuels de pages n’ont ni texte ni logo. Le SVG embarque l’image, au même canevas.

### Accueil : `brand/heroes/homepage`

Le héros de l’accueil fait alterner trois images 16:9 en fondu, chacune avec son gros plan (macro) pour la plongée au défilement.

- Atelier Humain : `large-{light,dark}-{960,1920,3840}.webp` et `macro-{light,dark}-{960,1920,3840}.webp`. La série ne fournit qu’un cadre 1920×1080 ; ce même fichier occupe les trois largeurs pour que le srcset reste sur cette image.
- `architecture-confiance/` et `matiere-connectee/` : le site utilise les copies WebP de leurs PNG, `accueil-{light,dark}-{960,1920}.webp` et `macro-{light,dark}-{960,1920}.webp`. Les PNG d’origine (`accueil-`, `macro-`) et les versions carrées `{light,dark}-{1254,960,640}.webp` restent disponibles.

La zone de gauche des trois images est laissée libre pour le texte.

## Formes, motifs, overlays

- `brand/forms/{liaison,portique,arc-ouvert,strate}.svg` : formes propriétaires. Jamais comme logo.
- `brand/patterns/{liaisons,portiques,data-lattice,dhc-monogramme}.svg` : tuiles violet à répéter entières.
- `brand/overlays/{grid,lignes-digitales,reseau,verre}-on-{light,dark}.svg`
- Sombre seulement : `mesh-on-dark.svg`, `halo-on-dark.svg`, `glow-produit-on-dark.svg`
- Grain 256×256, à ne pas agrandir : `grain-on-light.png` (grain noir), `grain-on-dark.png` (grain blanc)

## Cartes, diagrammes et tracés

- `brand/maps/map-europe-afrique-{light,dark}.svg` : vue régionale avec arc, 800×800.
- `brand/diagrams/learning-loop-{light,dark}.svg` : schéma annoté, 1400×900.
- `brand/diagrams/sovereignty-process-{light,dark}.svg` : schéma annoté, 1800×600.

### Dérivés : `brand/maps/derived`

`map-europe-afrique-{light,dark}.svg` : copies des cartes ci-dessus dont on a retiré uniquement les deux mots vectorisés « Europe » et « Afrique » (les nœuds `<path aria-label="Europe">` et `<path aria-label="Afrique">`). Rien d’autre ne change : géométrie, couleurs, arc, pastilles et viewBox sont identiques. Le site pose ces libellés en HTML, dans la langue du visiteur, aux positions des mots retirés. Les originaux restent intacts.

Attention au cadrage : le contenu de la carte est dessiné sous un zoom (`translate(400 400) scale(3) translate(-440 -355)`) que `traces/brussels-yaounde-arc.svg` n’applique pas. Pour superposer l’arc à la carte, appliquer le même transform à la trace.

### Tracés : `brand/traces`

Les traits seuls, fond transparent, `fill="none"`, `data-draw="true"`. Les insérer dans le DOM pour DrawSVG ; un `<img>` ne donne pas accès aux paths. Conserver le viewBox.

- `learning-loop.svg` : 5 liaisons de la boucle, 1400×900, superposables au schéma
- `sovereignty-links.svg` : 4 liaisons courtes entre les cartes, 1800×600
- `sovereignty-path.svg` : ligne continue alternative, 1800×600. Ne pas la superposer aux cartes.
- `brussels-yaounde-arc.svg` : arc seul, même cadrage 800×800 que la carte
- `symbol-contours.svg` : 5 contours exacts du symbole, trait violet. Ne remplace pas le logo.
- `symbol-preload.svg` : 5 contours exacts du symbole pour un préchargement. Terminer sur le logo officiel.

## Méthode, Academy, articles, illustrations

Interfaces et couvertures en SVG, en clair et en sombre. Ce ne sont pas des captures ni des contrôles cliquables.

- `brand/method/{checklist,prototype,curve,runbook}-{light,dark}.svg` : 960×720. Données fictives.
- `brand/academy/{intelligence-artificielle,data-analytics,cloud-devops,automation-no-code,cyber-conformite,experience-transformation}-{light,dark}.svg` : 1600×1000. Distinct du visuel de page `pages/pages-marque/academy`.
- `brand/articles/{lancement-nouveau-site,ia-generative-pme,cybersecurite-5-gestes,jurisis-nouveautes,souverainete-numerique,formation-adoption}-{light,dark}.svg` : 1600×900, sans titre. Zone calme indicative : x 6 à 32 %, y 22 à 70 %. Les deux derniers sont des couvertures génériques.
- `brand/photos/{office-brussels,office-yaounde,academy-brussels,academy-yaounde}-{1536,960,640}.webp` : illustrations générées, cadrage 3:2, cinq personnes. Légende publique : « Illustration générée par IA. Lieu et personnes fictifs. » Ne pas les présenter comme l’équipe, les locaux ou un reportage. Éviter un recadrage qui coupe un visage.

## Réalisations : `work/{slug}`

L’image d’origine (`original.{ext}`) et ses copies WebP à 960, 1600 et à la largeur d’origine, jamais au-delà (`{width}.webp`).

## Mise à jour du logo — 14 novembre 2026

Les signatures, icônes, motif DHC, contours et préchargement proviennent du bundle `DHC-Brand-2026-11-14`. Les noms de destination restent identiques. Les nouveaux canevas sont 1389,93 × 261 (horizontal) et 853,773 × 261 (symbole). Le PNG email est régénéré à 480 × 90. Les autres compositions sans signature DHC restent en place.

Rapport exhaustif : `docs/brand-update-2026-11-14/` à la racine du projet.
