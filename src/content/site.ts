/**
 * ─────────────────────────────────────────────────────────────
 *  CONFIGURATION GÉNÉRALE DU SITE — MIXPRO-SERVICE
 *  Toutes les informations institutionnelles du site sont
 *  centralisées ici et dans les fichiers du dossier src/content.
 *  Modifiez ce fichier pour mettre à jour vos coordonnées.
 * ─────────────────────────────────────────────────────────────
 */

const rawSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.mixpro-service.com";

export const siteConfig = {
  name: "MIXPRO-SERVICE",
  shortName: "MIXPRO",
  legalName: "MIXPRO-SERVICE",
  slogan: "L’innovation technologique au service de vos ambitions.",
  url: rawSiteUrl.replace(/\/+$/, ""),
  locale: "fr_FR",
  language: "fr",
  description:
    "MIXPRO-SERVICE accompagne les entreprises, les entrepreneurs et les institutions dans leur transformation numérique : développement Full Stack, intelligence artificielle, conseil informatique et réseaux.",
  foundingRegion: "Afrique",

  founder: {
    name: "Abdou Aziz Keita",
    role: "Fondateur de MIXPRO-SERVICE",
    initials: "AK",
    // Photo officielle du fondateur, déposée dans /public/images.
    photo: "/images/fondateur.jpg",
  },

  /**
   * COORDONNÉES — À PERSONNALISER
   * Les champs laissés vides ne sont pas affichés sur le site
   * (aucune coordonnée n’est inventée). Renseignez-les ici ou
   * via les variables d’environnement NEXT_PUBLIC_* équivalentes.
   */
  contact: {
    // Adresse e-mail professionnelle affichée et utilisée par le formulaire.
    email:
      process.env.NEXT_PUBLIC_CONTACT_EMAIL || "contact@mixpro-service.com",
    // Téléphone au format international, ex. « +225 01 02 03 04 05 ».
    phone: process.env.NEXT_PUBLIC_CONTACT_PHONE || "",
    /**
     * Numéro WhatsApp au format international SANS « + » ni espaces,
     * ex. « 2250102030405 ». Le bouton WhatsApp n’apparaît que si ce
     * champ est renseigné.
     */
    whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "",
    address: process.env.NEXT_PUBLIC_CONTACT_ADDRESS || "",
    /**
     * URL d’un service de formulaire externe compatible JSON
     * (Formspree : https://formspree.io/f/xxxxxxx, Web3Forms, Basin…).
     * Si ce champ est vide, le formulaire bascule automatiquement sur
     * WhatsApp (si configuré) puis sur l’e-mail (mailto).
     */
    formEndpoint: process.env.NEXT_PUBLIC_CONTACT_FORM_ENDPOINT || "",
  },

  /**
   * RÉSEAUX SOCIAUX — À PERSONNALISER
   * Seuls les liens renseignés sont affichés.
   */
  social: {
    linkedin: process.env.NEXT_PUBLIC_SOCIAL_LINKEDIN || "",
    facebook: process.env.NEXT_PUBLIC_SOCIAL_FACEBOOK || "",
    instagram: process.env.NEXT_PUBLIC_SOCIAL_INSTAGRAM || "",
    x: process.env.NEXT_PUBLIC_SOCIAL_X || "",
    github: process.env.NEXT_PUBLIC_SOCIAL_GITHUB || "",
    youtube: process.env.NEXT_PUBLIC_SOCIAL_YOUTUBE || "",
  },

  /**
   * INFORMATIONS LÉGALES — À PERSONNALISER
   * Les valeurs vides sont signalées « à compléter » sur les pages légales.
   */
  legal: {
    publisher: "Abdou Aziz Keita",
    publisherRole: "Fondateur de MIXPRO-SERVICE",
    registration: "",
    capital: "",
    address: "",
    hostName: "",
    hostAddress: "",
    hostPhone: "",
    jurisdiction: "",
  },

  /**
   * Mesure d’audience respectueuse de la vie privée (optionnelle).
   * Renseignez un domaine Plausible pour activer le script sans cookie.
   */
  analytics: {
    plausibleDomain: process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN || "",
  },
} as const;

export type SiteConfig = typeof siteConfig;

export const navigation = [
  { label: "Accueil", href: "/" },
  { label: "À propos", href: "/a-propos" },
  { label: "Expertises", href: "/expertises" },
  { label: "Solutions", href: "/solutions" },
  { label: "Réalisations", href: "/realisations" },
  { label: "Academy", href: "/academy" },
] as const;

export const footerNavigation = [
  { label: "Accueil", href: "/" },
  { label: "À propos", href: "/a-propos" },
  { label: "Nos expertises", href: "/expertises" },
  { label: "Nos solutions", href: "/solutions" },
  { label: "Nos réalisations", href: "/realisations" },
  { label: "MixPro Academy", href: "/academy" },
  { label: "Actualités", href: "/actualites" },
  { label: "Contact", href: "/contact" },
] as const;

export const legalLinks = [
  { label: "Mentions légales", href: "/mentions-legales" },
  { label: "Politique de confidentialité", href: "/politique-de-confidentialite" },
  { label: "Conditions générales", href: "/conditions-generales" },
] as const;

/** Technologies mises en avant dans le bandeau défilant. */
export const technologies = [
  "Next.js",
  "React",
  "TypeScript",
  "Node.js",
  "PostgreSQL",
  "Tailwind CSS",
  "Python",
  "Docker",
  "Linux",
  "API REST",
  "Automatisation",
  "Intelligence artificielle",
] as const;
