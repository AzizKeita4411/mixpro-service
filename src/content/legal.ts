import { siteConfig } from "./site";

export const LEGAL_UPDATED_AT = "23 décembre 2026";

export type LegalSection = {
  title: string;
  paragraphs?: string[];
  list?: string[];
};

const c = siteConfig.contact;
const l = siteConfig.legal;

export const incompleteMark = "à compléter";

export function getPublisherLine() {
  const parts = [`${siteConfig.legalName}`, `représentée par ${l.publisher}, ${l.publisherRole}`];
  return parts.join(", ");
}

export function getContactLine() {
  const items = [`E-mail : ${c.email}`];
  if (c.phone) items.push(`Téléphone : ${c.phone}`);
  if (c.address) items.push(`Adresse : ${c.address}`);
  return items;
}

export function getPrivacySections(): LegalSection[] {
  return [
    {
      title: "1. Préambule",
      paragraphs: [
        `${siteConfig.name} accorde une importance particulière à la protection de votre vie privée et de vos données personnelles. La présente politique de confidentialité décrit quelles données sont collectées lorsque vous utilisez le site ${siteConfig.url.replace(/^https?:\/\//, "")}, pourquoi elles le sont et comment vous pouvez exercer vos droits.`,
        "Ce site est un site vitrine : il ne comporte ni espace membre, ni base de données clients, ni cookie publicitaire.",
      ],
    },
    {
      title: "2. Responsable du traitement",
      paragraphs: [
        `Le responsable du traitement des données est ${siteConfig.legalName}, ${getPublisherLine().split(", ").slice(1).join(", ")}.`,
        ...getContactLine(),
      ],
    },
    {
      title: "3. Données collectées et finalités",
      paragraphs: [
        "Lorsque vous utilisez le formulaire de contact, les informations suivantes peuvent être collectées :",
      ],
      list: [
        "identité : nom et prénom ;",
        "coordonnées : adresse e-mail, numéro de téléphone ;",
        "informations professionnelles : nom de l’entreprise, secteur d’activité ;",
        "objet de la demande : service recherché et description du projet.",
      ],
    },
    {
      title: "4. Finalités et bases légales",
      paragraphs: [
        "Ces données sont utilisées uniquement pour répondre à votre demande, préparer un éventuel échange ou une proposition commerciale, et assurer le suivi de la relation. Le traitement repose sur votre consentement, exprimé lors de l’envoi du formulaire, et sur l’intérêt légitime de MIXPRO-SERVICE à répondre aux sollicitations qui lui sont adressées.",
        "Les données ne sont ni vendues, ni louées, ni utilisées à des fins de prospection non sollicitée.",
      ],
    },
    {
      title: "5. Acheminement des messages et destinataires",
      paragraphs: [
        "Selon la configuration du site et le moyen que vous choisissez, votre message peut être acheminé :",
      ],
      list: [
        "via un service de formulaire externe (par exemple Formspree ou Web3Forms) ;",
        "via WhatsApp, si vous choisissez ce canal (service opéré par Meta) ;",
        "via votre logiciel de messagerie, si le formulaire ouvre un e-mail prérempli.",
      ],
    },
    {
      title: "6. Durée de conservation",
      paragraphs: [
        "Les demandes reçues sont conservées pendant une durée maximale de 36 mois à compter du dernier échange, sauf obligation légale ou demande contraire de votre part. Passé ce délai, elles sont supprimées.",
      ],
    },
    {
      title: "7. Cookies et mesure d’audience",
      paragraphs: [
        "Le site n’utilise aucun cookie publicitaire ni traceur tiers à des fins de profilage. Les polices de caractères sont auto-hébergées et aucune ressource de suivi n’est chargée par défaut.",
        "Si une solution de mesure d’audience respectueuse de la vie privée et sans cookie (par exemple Plausible Analytics) est activée par MIXPRO-SERVICE, seules des statistiques agrégées et anonymes de fréquentation sont produites.",
      ],
    },
    {
      title: "8. Vos droits",
      paragraphs: [
        "Conformément à la réglementation applicable en matière de protection des données, vous disposez d’un droit d’accès, de rectification, d’effacement, de limitation, d’opposition et, le cas échéant, de portabilité de vos données.",
        `Pour exercer ces droits, adressez votre demande à ${c.email}. Vous pouvez également introduire une réclamation auprès de l’autorité de protection des données compétente dans votre pays.`,
      ],
    },
    {
      title: "9. Sécurité",
      paragraphs: [
        "MIXPRO-SERVICE met en œuvre des mesures techniques et organisationnelles raisonnables pour protéger les informations transmises contre l’accès non autorisé, la perte ou la divulgation. Le site est diffusé en HTTPS et aucune donnée n’est stockée sur un serveur du site.",
        "Nous vous invitons à ne jamais transmettre de données sensibles (santé, données bancaires, identifiants confidentiels) via le formulaire de contact.",
      ],
    },
    {
      title: "10. Mineurs",
      paragraphs: [
        "Le site s’adresse à un public professionnel et n’est pas destiné aux mineurs. Si vous êtes mineur, nous vous invitons à ne pas transmettre de données personnelles sans l’autorisation de votre représentant légal.",
      ],
    },
    {
      title: "11. Modification de la politique",
      paragraphs: [
        `La présente politique peut être mise à jour pour refléter des évolutions du site ou de la réglementation. Dernière mise à jour : ${LEGAL_UPDATED_AT}.`,
      ],
    },
  ];
}

export function getLegalSections(): LegalSection[] {
  return [
    {
      title: "1. Éditeur du site",
      paragraphs: [
        `Le présent site est édité par ${siteConfig.legalName}, entreprise technologique spécialisée dans le développement Full Stack, l’intelligence artificielle, le conseil informatique et les réseaux.`,
        `Responsable de la publication : ${l.publisher}, ${l.publisherRole}.`,
        `Immatriculation / identification légale : ${l.registration || incompleteMark}.`,
        `Siège social : ${l.address || incompleteMark}.`,
      ],
      list: getContactLine(),
    },
    {
      title: "2. Hébergement",
      paragraphs: [
        "Le site est un site vitrine statique, hébergé sur une infrastructure cloud ou un serveur dédié.",
        `Hébergeur : ${l.hostName || incompleteMark}.`,
        `Adresse : ${l.hostAddress || incompleteMark}.`,
        `Téléphone : ${l.hostPhone || incompleteMark}.`,
      ],
    },
    {
      title: "3. Propriété intellectuelle",
      paragraphs: [
        `L’ensemble des éléments du site (textes, identité visuelle, logo MIXPRO-SERVICE, illustrations, interface, code source) est la propriété de ${siteConfig.name}, sauf mention contraire. Toute reproduction, représentation, adaptation ou exploitation, totale ou partielle, sans autorisation écrite préalable est interdite.`,
        "Les noms et visuels des produits KOPAR, FACTURO, OMNIA AI, Gestion Colombophile Sénégal et LIFELINK sont présentés à titre informatif. Les visuels de KOPAR, FACTURO, OMNIA AI et Gestion Colombophile Sénégal proviennent de leurs sites officiels respectifs (kopar.site, facturo.azizkeita4411.workers.dev, omnia-ai.azizkeita4411.workers.dev et gestion-colombophile-senegal.azizkeita4411.workers.dev). Les autres marques et logos cités appartiennent à leurs propriétaires respectifs.",
      ],
    },
    {
      title: "4. Liens externes",
      paragraphs: [
        "Le site peut contenir des liens vers des sites tiers, notamment kopar.site, facturo.azizkeita4411.workers.dev, omnia-ai.azizkeita4411.workers.dev et gestion-colombophile-senegal.azizkeita4411.workers.dev. MIXPRO-SERVICE n’exerce aucun contrôle sur ces sites et décline toute responsabilité quant à leur contenu ou à leurs pratiques.",
      ],
    },
    {
      title: "5. Données personnelles",
      paragraphs: [
        "Le traitement des données personnelles est décrit dans la politique de confidentialité, accessible depuis le pied de page du site.",
      ],
    },
    {
      title: "6. Droit applicable",
      paragraphs: [
        `Les présentes mentions légales sont régies par le droit applicable au siège de l’éditeur (${l.jurisdiction || incompleteMark}). En cas de difficulté, une solution amiable sera recherchée en priorité avant toute action judiciaire.`,
        `Pour toute question relative au site : ${c.email}.`,
      ],
    },
  ];
}

export function getTermsSections(): LegalSection[] {
  return [
    {
      title: "1. Objet",
      paragraphs: [
        `Les présentes conditions générales définissent les modalités d’utilisation du site ${siteConfig.name}. En accédant au site, vous acceptez sans réserve les conditions ci-après.`,
      ],
    },
    {
      title: "2. Accès au site",
      paragraphs: [
        "Le site est accessible gratuitement, 24 heures sur 24 et 7 jours sur 7, sous réserve des interruptions nécessaires à la maintenance ou à des causes indépendantes de la volonté de l’éditeur. MIXPRO-SERVICE ne saurait être tenue responsable des interruptions ou des indisponibilités.",
      ],
    },
    {
      title: "3. Nature des informations publiées",
      paragraphs: [
        "Les contenus présentés sur le site (expertises, solutions, réalisations, formations, actualités) sont fournis à titre d’information et peuvent évoluer. Ils ne constituent ni une offre contractuelle, ni un engagement de résultat.",
        "Toute prestation fait l’objet d’une proposition écrite préalable (devis ou convention) précisant le périmètre, les livrables, les délais, les conditions financières et les responsabilités de chaque partie. Seule cette proposition, une fois acceptée, engage les parties.",
      ],
    },
    {
      title: "4. Produits et concepts",
      paragraphs: [
        "KOPAR, FACTURO, OMNIA AI et Gestion Colombophile Sénégal sont des produits en ligne disponibles sur leurs sites officiels respectifs (kopar.site, facturo.azizkeita4411.workers.dev, omnia-ai.azizkeita4411.workers.dev et gestion-colombophile-senegal.azizkeita4411.workers.dev). Chacun est soumis à ses propres conditions d’utilisation et à sa propre politique de confidentialité.",
        "LIFELINK est présenté comme un concept en développement. Sa présence sur le site ne constitue pas une promesse de disponibilité, de fonctionnalité ou de date de lancement.",
      ],
    },
    {
      title: "5. Propriété intellectuelle",
      paragraphs: [
        "Tous les éléments du site sont protégés par le droit de la propriété intellectuelle. Toute reproduction non autorisée est interdite. Les marques et logos tiers cités appartiennent à leurs propriétaires respectifs.",
      ],
    },
    {
      title: "6. Responsabilité",
      paragraphs: [
        "MIXPRO-SERVICE s’efforce d’assurer l’exactitude et la mise à jour des informations diffusées, sans pouvoir garantir qu’elles soient exemptes d’erreurs ou d’omissions. L’éditeur ne peut être tenu responsable des dommages directs ou indirects résultant de l’utilisation du site ou de l’impossibilité d’y accéder.",
        "Les liens hypertextes vers des sites tiers sont fournis pour votre commodité ; MIXPRO-SERVICE n’en contrôle pas le contenu.",
      ],
    },
    {
      title: "7. Données personnelles",
      paragraphs: [
        "Les traitements de données mis en œuvre via le site sont décrits dans la politique de confidentialité, que vous êtes invité à consulter.",
      ],
    },
    {
      title: "8. Modification des conditions",
      paragraphs: [
        `MIXPRO-SERVICE se réserve le droit de modifier les présentes conditions à tout moment. La version applicable est celle en vigueur à la date de votre consultation. Dernière mise à jour : ${LEGAL_UPDATED_AT}.`,
      ],
    },
    {
      title: "9. Droit applicable et litiges",
      paragraphs: [
        `Les présentes conditions sont soumises au droit applicable au siège de l’éditeur (${l.jurisdiction || incompleteMark}). En cas de litige, les parties s’efforceront de trouver une solution amiable avant toute action judiciaire.`,
      ],
    },
  ];
}
