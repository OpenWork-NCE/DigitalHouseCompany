/*
 * Textes juridiques provisoires : ils doivent être relus par un juriste
 * avant la mise en ligne. Les données de l’entreprise viennent de
 * src/config/legal.ts ; un champ vide y retire sa ligne ici.
 */
import { legal } from "@/config/legal";
import type { ArticleBlock, LegalContent } from "@/content/types";

// French typography: U+00A0 before ":", U+202F before ";", "?", "!" and "%".
const UPDATED = "2026-09-26";
const address = `${legal.address.street}, ${legal.address.postalCode} ${legal.address.locality}, ${legal.address.country.fr}`;

const publisher: ArticleBlock[] = [
  {
    type: "p",
    text: `Ce site est édité par ${legal.companyName}${legal.legalForm ? `, ${legal.legalForm}` : ""}, inscrite à la Banque-Carrefour des Entreprises sous le numéro ${legal.enterpriseNumber} (TVA ${legal.vat}), dont le siège est établi ${address}.`,
  },
];

export const legalContent: LegalContent = {
  notice: {
    title: "Mentions légales",
    description:
      "Éditeur, hébergement, propriété intellectuelle et droit applicable du site de Digital House Company, cabinet établi à Bruxelles, en Belgique.",
    updated: UPDATED,
    sections: [
      { id: "editeur", title: "Éditeur", blocks: publisher },
      {
        id: "contact",
        title: "Contact",
        blocks: [
          {
            type: "list",
            items: [`E-mail : ${legal.email}`, `Téléphone : ${legal.phone}`],
          },
        ],
      },
      ...(legal.publicationManager
        ? [
            {
              id: "publication",
              title: "Responsable de la publication",
              blocks: [
                {
                  type: "p" as const,
                  text: `La personne responsable de la publication est ${legal.publicationManager}.`,
                },
              ],
            },
          ]
        : []),
      {
        id: "hebergement",
        title: "Hébergement",
        blocks: [
          {
            type: "p",
            text: `Le site est hébergé par ${legal.host.name}, ${legal.host.address} (${legal.host.website.replace("https://", "")}).`,
          },
        ],
      },
      {
        id: "propriete-intellectuelle",
        title: "Propriété intellectuelle",
        blocks: [
          {
            type: "p",
            text: `Les contenus de ce site (textes, visuels, mise en page) ainsi que les marques et logos de ${legal.companyName} sont protégés par le droit de la propriété intellectuelle. Toute reproduction ou réutilisation sans autorisation écrite préalable est interdite.`,
          },
          {
            type: "p",
            text: "Les marques et noms de produits tiers cités sur ce site appartiennent à leurs titulaires respectifs et ne sont utilisés qu’à des fins d’identification.",
          },
          {
            type: "p",
            text: "Certaines illustrations sont générées par intelligence artificielle. Elles sont signalées comme telles, et les lieux et personnes qu’elles montrent sont fictifs.",
          },
        ],
      },
      {
        id: "liens-externes",
        title: "Liens externes",
        blocks: [
          {
            type: "p",
            text: `Ce site contient des liens vers d’autres sites. ${legal.companyName} n’exerce aucun contrôle sur leur contenu et décline toute responsabilité à leur égard.`,
          },
        ],
      },
      {
        id: "droit-applicable",
        title: "Droit applicable et juridiction",
        blocks: [
          {
            type: "p",
            text: "Ce site et les présentes mentions sont régis par le droit belge. Tout litige s’y rapportant relève de la compétence des tribunaux de Bruxelles.",
          },
        ],
      },
    ],
  },
  privacy: {
    title: "Politique de confidentialité",
    description:
      "Comment Digital House Company collecte, utilise et protège vos données personnelles, qui les traite, et comment exercer vos droits au titre du RGPD.",
    updated: UPDATED,
    sections: [
      {
        id: "responsable",
        title: "Responsable du traitement",
        blocks: [
          {
            type: "p",
            text: `Le responsable du traitement des données personnelles collectées sur ce site est ${legal.companyName}, ${address}, numéro d’entreprise ${legal.enterpriseNumber}. Pour toute question relative à vos données, écrivez à ${legal.email}.`,
          },
        ],
      },
      {
        id: "donnees",
        title: "Données collectées",
        blocks: [
          {
            type: "list",
            items: [
              "Formulaire de contact : vos nom, adresse e-mail, entreprise, numéro de téléphone (facultatif), le sujet choisi et votre message.",
              "Prise de rendez-vous : si vous autorisez les contenus externes et affichez l’agenda, la réservation est gérée par Brevo, qui reçoit les informations que vous y saisissez.",
              "Mesure d’audience, uniquement avec votre consentement : Vercel Web Analytics et Speed Insights enregistrent des pages vues et des mesures de performance anonymes, sans cookie.",
              "Suivi des erreurs : Sentry reçoit des rapports techniques lorsqu’une erreur survient. Ils ne contiennent jamais les données saisies dans le formulaire de contact.",
              "Protection contre les robots : Cloudflare Turnstile vérifie que le formulaire est utilisé par une personne. Il traite des données techniques sur votre navigateur et votre connexion.",
            ],
          },
        ],
      },
      {
        id: "finalites",
        title: "Finalités",
        blocks: [
          {
            type: "list",
            items: [
              "Répondre à votre demande et en assurer le suivi.",
              "Organiser un rendez-vous que vous réservez.",
              "Protéger le site et le formulaire contre les abus.",
              "Mesurer l’audience et les performances du site, et corriger les erreurs.",
            ],
          },
        ],
      },
      {
        id: "bases-legales",
        title: "Bases légales",
        blocks: [
          {
            type: "p",
            text: "Nous traitons les données que vous nous transmettez par le formulaire de contact ou l’agenda pour prendre, à votre demande, des mesures précontractuelles, et sur la base de notre intérêt légitime à répondre aux personnes qui nous contactent. La sécurité, la protection contre les robots et le suivi des erreurs reposent sur notre intérêt légitime à exploiter un site sûr et fiable. La mesure d’audience et l’agenda Brevo reposent sur votre consentement, que vous pouvez retirer à tout moment.",
          },
        ],
      },
      {
        id: "conservation",
        title: "Durées de conservation",
        blocks: [
          {
            type: "p",
            text: "Les demandes de contact sont conservées trois ans après notre dernier échange, puis supprimées. La mesure d’audience est agrégée et ne vous identifie pas. Les rapports d’erreur ne sont conservés que le temps nécessaire à la correction du problème, dans la limite des durées de notre prestataire.",
          },
        ],
      },
      {
        id: "destinataires",
        title: "Destinataires et sous-traitants",
        blocks: [
          {
            type: "p",
            text: "Vos données ne sont accessibles qu’aux membres de l’équipe de Digital House Company qui en ont besoin. Nous faisons appel aux prestataires suivants, qui traitent des données pour notre compte :",
          },
          {
            type: "list",
            items: [
              "Vercel : hébergement, mesure d’audience et de performance ;",
              "Resend : envoi des e-mails du formulaire de contact ;",
              "Cloudflare : protection contre les robots (Turnstile) ;",
              "Brevo : prise de rendez-vous ;",
              "Sentry : suivi des erreurs.",
            ],
          },
          {
            type: "p",
            text: "Nous ne vendons pas vos données et ne les partageons pas à des fins publicitaires.",
          },
        ],
      },
      {
        id: "transferts",
        title: "Transferts hors de l’Union européenne",
        blocks: [
          {
            type: "p",
            text: "Certains de ces prestataires sont établis hors de l’Union européenne, principalement aux États-Unis. Selon le prestataire, ces transferts reposent sur le cadre de protection des données UE–États-Unis (Data Privacy Framework), lorsque le prestataire y est certifié, ou sur les clauses contractuelles types adoptées par la Commission européenne.",
          },
        ],
      },
      {
        id: "cookies",
        title: "Cookies et traceurs",
        blocks: [
          {
            type: "p",
            text: "Lors de votre première visite, un bandeau vous permet de refuser ou d’accepter les traceurs facultatifs, aussi simplement l’un que l’autre. Rien de facultatif ne s’active avant votre choix. Vous pouvez le modifier à tout moment via « Paramètres des cookies », en bas de chaque page.",
          },
          {
            type: "list",
            items: [
              "Essentiels, toujours actifs : votre langue (cookie NEXT_LOCALE, un an), votre thème (enregistré dans votre navigateur), votre choix de consentement (cookie dhc-consent, six mois), un repère pour l’animation d’ouverture (le temps de la session) et la protection du formulaire de contact contre les robots (Cloudflare Turnstile).",
              "Mesure d’audience, avec votre consentement : Vercel Web Analytics et Speed Insights. Ils ne déposent aucun cookie et ne vous suivent pas d’un site à l’autre.",
              "Contenus externes, avec votre consentement : l’agenda de réservation Brevo, sur la page contact. Une fois chargé, Brevo peut déposer ses propres cookies, selon sa propre politique.",
            ],
          },
          {
            type: "p",
            text: "Votre choix est conservé six mois ; nous vous le redemandons ensuite. Si votre navigateur envoie un signal Global Privacy Control, tout ce qui est facultatif reste désactivé, sauf si vous en décidez autrement.",
          },
        ],
      },
      {
        id: "droits",
        title: "Vos droits",
        blocks: [
          {
            type: "p",
            text: "Vous disposez d’un droit d’accès à vos données, de rectification, d’effacement, d’opposition à leur traitement, de limitation de ce traitement et de portabilité.",
          },
          {
            type: "p",
            text: `Pour exercer ces droits, écrivez à ${legal.email}. Nous vous répondrons dans un délai d’un mois. En cas de doute raisonnable, nous pourrons vous demander de justifier de votre identité.`,
          },
        ],
      },
      {
        id: "reclamation",
        title: "Réclamation",
        blocks: [
          {
            type: "p",
            text: `Si vous estimez que vos données ne sont pas traitées conformément à la loi, vous pouvez introduire une réclamation auprès de l’${legal.authority.name.fr}, ${legal.authority.address}, Belgique (${legal.authority.website.replace("https://", "")}, ${legal.authority.email}).`,
          },
        ],
      },
      {
        id: "modifications",
        title: "Modifications de cette politique",
        blocks: [
          {
            type: "p",
            text: "Nous pouvons mettre à jour cette politique pour tenir compte de l’évolution du site ou de la loi. La date de la dernière mise à jour figure en haut de la page.",
          },
        ],
      },
    ],
  },
};
