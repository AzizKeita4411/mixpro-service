export type ProductCategoryKey = "saas" | "ia" | "plateforme";
export type ProductKind = "realisation" | "concept";
export type ProductStatus = "live" | "development";

export type Product = {
  slug: string;
  name: string;
  category: string;
  categoryKey: ProductCategoryKey;
  kind: ProductKind;
  status: ProductStatus;
  statusLabel: string;
  tagline: string;
  description: string;
  longDescription: string[];
  url: string | null;
  urlLabel: string;
  cover: string;
  coverAlt: string;
  coverWidth: number;
  coverHeight: number;
  coverFit: "contain" | "cover";
  coverCaption: string;
  logo: "kopar" | "facturo" | "omnia" | "colombophile" | "lifelink";
  accent: "emerald" | "orange" | "sky" | "violet";
  facts: { label: string; value: string }[];
  /** Chapeau affiché au-dessus des points clés (produits en ligne). */
  highlightsIntro?: string;
  highlights: { title: string; text: string }[];
  sheet: string[];
  note: string;
  featured: boolean;
};

export const productCategories: { key: ProductCategoryKey; label: string }[] = [
  { key: "saas", label: "SaaS" },
  { key: "ia", label: "Intelligence artificielle" },
  { key: "plateforme", label: "Plateforme web" },
];

/**
 * PRODUITS & RÉALISATIONS
 * Seules les informations confirmées sont publiées.
 * Produits en ligne : KOPAR (source : kopar.site), FACTURO
 * (facturo.azizkeita4411.workers.dev), OMNIA AI (omnia-ai.azizkeita4411.workers.dev)
 * et Gestion Colombophile Sénégal (gestion-colombophile-senegal.azizkeita4411.workers.dev).
 * LIFELINK est un concept en développement, clairement identifié comme tel.
 */
export const products: Product[] = [
  {
    slug: "kopar",
    name: "KOPAR",
    category: "SaaS · Gestion commerciale",
    categoryKey: "saas",
    kind: "realisation",
    status: "live",
    statusLabel: "En ligne",
    tagline: "La gestion simple de votre commerce.",
    description:
      "Logiciel SaaS de gestion commerciale destiné aux boutiques et commerces : caisse, stock, ventes à crédit, dépenses et rapports, en FCFA.",
    longDescription: [
      "KOPAR est notre logiciel SaaS de gestion commerciale conçu pour les boutiques et les commerces. Caisse, stock, ventes à crédit, dépenses et rapports sont réunis dans une seule application, en FCFA, utilisable sur ordinateur comme sur téléphone.",
      "KOPAR est le nouveau nom de SamaBusiness : l’application, les comptes et les données restent les mêmes. Le produit est disponible en ligne sur kopar.site, avec une formule d’essai gratuite de 30 jours proposée aux nouvelles boutiques.",
    ],
    url: "https://kopar.site",
    urlLabel: "Visiter kopar.site",
    cover: "/images/kopar-og.png",
    coverAlt:
      "KOPAR — visuel officiel du logiciel de gestion commerciale pour les commerces",
    coverWidth: 1200,
    coverHeight: 630,
    coverFit: "contain",
    coverCaption: "Visuel officiel du produit — source : kopar.site",
    logo: "kopar",
    accent: "emerald",
    facts: [
      { label: "Catégorie", value: "SaaS · Gestion commerciale" },
      { label: "Statut", value: "En ligne" },
      { label: "Public", value: "Boutiques et commerces" },
      { label: "Devise", value: "FCFA (XOF)" },
      { label: "Accès", value: "Navigateur · Ordinateur, tablette, téléphone" },
      { label: "Site officiel", value: "kopar.site" },
    ],
    highlightsIntro:
      "Les fonctions essentielles réunies dans une seule application, accessibles sur ordinateur comme sur téléphone.",
    highlights: [
      {
        title: "Caisse",
        text: "Enregistrez une vente, choisissez le mode de paiement — espèces, Wave, Orange Money ou vos propres modes — et imprimez un reçu au format ticket 80 mm.",
      },
      {
        title: "Stock",
        text: "Chaque vente met à jour le stock. Réceptions, pertes et inventaires sont enregistrés avec leur motif et les seuils d’alerte sont personnalisables.",
      },
      {
        title: "Clients et dettes",
        text: "Chaque crédit est rattaché à un client, avec son acompte, son échéance, ses remboursements et le reste à payer.",
      },
      {
        title: "Rapports",
        text: "Chiffre d’affaires, marge brute, dépenses et bénéfice estimé sur la période de votre choix, avec export CSV des ventes, dépenses et stock.",
      },
      {
        title: "Équipe et rôles",
        text: "Propriétaire, gérant, caissier ou gestionnaire de stock : chaque membre accède uniquement à ce qui le concerne.",
      },
      {
        title: "Multi-boutique",
        text: "Selon la formule choisie, gérez jusqu’à trois boutiques avec un tableau de bord groupé et le transfert de stock entre points de vente.",
      },
    ],
    sheet: [
      "Application web accessible depuis un navigateur, sans installation",
      "Utilisable sur ordinateur, tablette et téléphone",
      "Installable sur l’écran d’accueil du téléphone",
      "Caisse utilisable hors connexion après une première ouverture en ligne",
      "Reçus au format ticket 80 mm",
      "Export CSV des ventes, des dépenses et du stock",
    ],
    note: "KOPAR est un produit en ligne. Les informations présentées sont issues de son site officiel, kopar.site.",
    featured: true,
  },
  {
    slug: "facturo",
    name: "FACTURO",
    category: "SaaS · Devis, factures et paiements",
    categoryKey: "saas",
    kind: "realisation",
    status: "live",
    statusLabel: "En ligne",
    tagline: "La facturation qui coule de source.",
    description:
      "Logiciel SaaS de facturation destiné aux indépendants, PME et groupes multi-sociétés : devis, factures, paiements, relances et rapports, en FCFA et en plusieurs devises.",
    longDescription: [
      "FACTURO est notre logiciel SaaS de facturation. Devis, factures, paiements, relances et rapports sont réunis dans un seul espace, en FCFA et en plusieurs devises (euro, dollar) avec conversion automatique.",
      "Votre client accepte un devis : il devient une facture numérotée, avec TVA et remises, sans rien ressaisir. L’inscription est gratuite, en moins d’une minute et sans carte bancaire, avec trois formules annuelles — Essentiel, Pro et Entreprise — payables en une fois ou par tranches d’un ou deux mois. Une application Android et iOS est annoncée « bientôt ».",
    ],
    url: "https://facturo.azizkeita4411.workers.dev/",
    urlLabel: "Ouvrir FACTURO",
    cover: "/images/facturo-cover.jpg",
    coverAlt:
      "FACTURO — capture de la page d’accueil du logiciel de facturation : « La facturation qui coule de source. »",
    coverWidth: 1440,
    coverHeight: 900,
    coverFit: "cover",
    coverCaption:
      "Capture de la page d’accueil du produit — source : facturo.azizkeita4411.workers.dev",
    logo: "facturo",
    accent: "sky",
    facts: [
      { label: "Catégorie", value: "SaaS · Devis, factures et paiements" },
      { label: "Statut", value: "En ligne" },
      { label: "Public", value: "Indépendants, PME, groupes multi-sociétés" },
      { label: "Devises", value: "FCFA, euro, dollar" },
      { label: "Accès", value: "Navigateur · Ordinateur et téléphone" },
      { label: "Site officiel", value: "facturo.azizkeita4411.workers.dev" },
    ],
    highlightsIntro:
      "Devis, factures, paiements, relances et rapports réunis dans un même espace, sur ordinateur comme sur téléphone.",
    highlights: [
      {
        title: "Du devis à la facture",
        text: "Votre client accepte le devis : il devient une facture numérotée, avec TVA et remises, sans rien ressaisir.",
      },
      {
        title: "Paiements suivis",
        text: "Mobile Money, virement, espèces : chaque franc est tracé. Les relances des impayés évitent que les retards ne passent entre les gouttes.",
      },
      {
        title: "Multi-devises",
        text: "FCFA, euro, dollar : facturez dans plusieurs devises avec conversion automatique.",
      },
      {
        title: "PDF et e-mail",
        text: "Une facture élégante, exportée en PDF professionnel et envoyée par e-mail en un geste.",
      },
      {
        title: "Plusieurs entreprises, une seule équipe",
        text: "Passez d’une société à l’autre, invitez vos collaborateurs et donnez à chacun les bons droits — administrateur, comptable, commercial ou lecture seule. Les données restent strictement séparées.",
      },
      {
        title: "Rapports et tableaux de bord",
        text: "Chiffre d’affaires, encaissements et retards se lisent d’un coup d’œil, sur ordinateur comme sur téléphone.",
      },
    ],
    sheet: [
      "Application en ligne, accessible depuis un navigateur sans installation",
      "Utilisable sur ordinateur et sur téléphone",
      "Devis et factures illimités dès la formule Essentiel",
      "Export PDF professionnel des documents",
      "Trois devises : FCFA, euro et dollar",
      "Application Android et iOS annoncée prochainement",
    ],
    note: "FACTURO est un produit en ligne. Les informations présentées sont issues de son site officiel, facturo.azizkeita4411.workers.dev. L’application mobile Android et iOS est annoncée « bientôt ».",
    featured: true,
  },
  {
    slug: "omnia-ai",
    name: "OMNIA AI",
    category: "Intelligence artificielle · Agents IA",
    categoryKey: "ia",
    kind: "realisation",
    status: "live",
    statusLabel: "En ligne",
    tagline: "Vos agents IA, réunis.",
    description:
      "Plateforme d’agents IA en ligne : connectez vos comptes, rédigez et publiez vos contenus, et automatisez vos tâches sans code — chaque action sensible restant soumise à votre accord.",
    longDescription: [
      "OMNIA AI est notre plateforme d’agents IA en ligne. Elle réunit vos agents et vos automatisations dans un même espace : connectez vos comptes — e-mails, réseaux sociaux, outils —, demandez en langage naturel et OMNIA AI prépare puis exécute la tâche après votre accord.",
      "Le service aide à rédiger des publications, à connecter ses comptes de réseaux sociaux (LinkedIn, Facebook, Instagram, TikTok) et à publier ou programmer des contenus. Chaque action sensible vous est soumise avant d’être lancée, et le compte se crée en quelques secondes sur omnia-ai.azizkeita4411.workers.dev.",
    ],
    url: "https://omnia-ai.azizkeita4411.workers.dev/",
    urlLabel: "Ouvrir OMNIA AI",
    cover: "/images/omnia-ai-cover.jpg",
    coverAlt:
      "OMNIA AI — capture de la page d’accueil : « Connectez vos comptes. Automatisez le reste. »",
    coverWidth: 1440,
    coverHeight: 900,
    coverFit: "cover",
    coverCaption:
      "Capture de la page d’accueil du produit — source : omnia-ai.azizkeita4411.workers.dev",
    logo: "omnia",
    accent: "orange",
    facts: [
      { label: "Catégorie", value: "Intelligence artificielle · Agents IA" },
      { label: "Statut", value: "En ligne" },
      { label: "Domaine", value: "Assistants IA et automatisations sans code" },
      { label: "Réseaux", value: "LinkedIn, Facebook, Instagram, TikTok" },
      { label: "Accès", value: "Navigateur · Compte en ligne" },
      { label: "Site officiel", value: "omnia-ai.azizkeita4411.workers.dev" },
    ],
    highlightsIntro:
      "Un assistant qui agit, des automatisations sans code et un contrôle conservé sur chaque action sensible.",
    highlights: [
      {
        title: "Un assistant qui agit",
        text: "Demandez en langage naturel : OMNIA AI prépare la tâche et l’exécute après votre accord.",
      },
      {
        title: "Automatisations sans code",
        text: "Reliez vos e-mails, vos réseaux sociaux et vos outils en quelques clics.",
      },
      {
        title: "Vous gardez le contrôle",
        text: "Chaque action sensible vous est soumise avant d’être lancée.",
      },
      {
        title: "Rédaction de publications",
        text: "Rédigez vos publications et préparez vos contenus dans un espace unique.",
      },
      {
        title: "Réseaux sociaux connectés",
        text: "Connectez vos comptes LinkedIn, Facebook, Instagram et TikTok pour publier ou programmer vos contenus.",
      },
      {
        title: "Vos agents, réunis",
        text: "Retrouvez vos agents et vos automatisations au même endroit, accessibles depuis votre navigateur.",
      },
    ],
    sheet: [
      "Plateforme d’agents IA en ligne, accessible depuis un navigateur",
      "Création de compte en quelques secondes (prénom, nom, e-mail, mot de passe)",
      "Rédaction, publication et programmation de contenus",
      "Connexion de comptes LinkedIn, Facebook, Instagram et TikTok",
      "Automatisations sans code entre e-mails, réseaux sociaux et outils",
      "Actions sensibles soumises à votre accord avant exécution",
    ],
    note: "OMNIA AI est un produit en ligne. Les informations présentées sont issues de son site officiel, omnia-ai.azizkeita4411.workers.dev.",
    featured: true,
  },
  {
    slug: "gestion-colombophile-senegal",
    name: "Gestion Colombophile Sénégal",
    category: "Plateforme web · Colombophilie",
    categoryKey: "plateforme",
    kind: "realisation",
    status: "live",
    statusLabel: "En ligne",
    tagline: "La colombophilie, une passion qui unit !",
    description:
      "Plateforme de gestion des associations colombophiles et des concours de pigeons voyageurs au Sénégal : espace par association, rôles attribués par celle-ci, résultats officiels publiés et consultation publique sans compte.",
    longDescription: [
      "Gestion Colombophile Sénégal est notre plateforme dédiée aux associations colombophiles et aux concours de pigeons voyageurs au Sénégal. Chaque association dispose de son espace : ses membres créent leur compte avec l’adresse e-mail invitée par l’association, reçoivent un e-mail de vérification et se voient attribuer leur rôle par l’association.",
      "Seuls les classements officiels publiés sont affichés publiquement, sans qu’aucune coordonnée personnelle des colombophiles ne soit publiée, et les résultats restent consultables sans compte. L’application est par ailleurs prête à fonctionner sans connexion.",
    ],
    url: "https://gestion-colombophile-senegal.azizkeita4411.workers.dev/",
    urlLabel: "Ouvrir la plateforme",
    cover: "/images/colombophile-cover.jpg",
    coverAlt:
      "Gestion Colombophile Sénégal — capture de la page de connexion de la plateforme colombophile",
    coverWidth: 1440,
    coverHeight: 900,
    coverFit: "cover",
    coverCaption:
      "Capture de la page d’accueil du produit — source : gestion-colombophile-senegal.azizkeita4411.workers.dev",
    logo: "colombophile",
    accent: "violet",
    facts: [
      { label: "Catégorie", value: "Plateforme web · Colombophilie" },
      { label: "Statut", value: "En ligne" },
      { label: "Public", value: "Associations colombophiles et passionnés au Sénégal" },
      { label: "Compte", value: "Inscription sur invitation de l’association" },
      { label: "Résultats", value: "Consultation publique sans compte" },
      { label: "Accès", value: "Navigateur · Fonctionne sans connexion" },
      {
        label: "Site officiel",
        value: "gestion-colombophile-senegal.azizkeita4411.workers.dev",
      },
    ],
    highlightsIntro:
      "Un espace par association, des résultats officiels publiés en toute clarté et une application utilisable sans connexion.",
    highlights: [
      {
        title: "Espace par association",
        text: "Chaque membre crée son compte avec l’adresse e-mail transmise par son association, puis reçoit un e-mail de vérification.",
      },
      {
        title: "Rôles attribués par l’association",
        text: "Chaque compte reçoit son rôle de l’association, qui garde la main sur les accès à son espace.",
      },
      {
        title: "Résultats officiels publiés",
        text: "Seuls les classements officiels publiés sont affichés, sans qu’aucune coordonnée personnelle des colombophiles ne soit publiée.",
      },
      {
        title: "Consultation publique",
        text: "Les résultats publiés sont consultables par tous sans compte, depuis une page dédiée.",
      },
      {
        title: "Fonctionne sans connexion",
        text: "L’application est prête à fonctionner sans connexion.",
      },
      {
        title: "Mot de passe oublié",
        text: "Une procédure par e-mail permet de choisir un nouveau mot de passe en cas d’oubli.",
      },
    ],
    sheet: [
      "Plateforme web dédiée aux associations colombophiles et aux concours de pigeons voyageurs au Sénégal",
      "Création de compte avec l’adresse e-mail invitée par l’association, suivie d’un e-mail de vérification",
      "Rôles et accès attribués par l’association",
      "Publication des classements officiels uniquement",
      "Consultation des résultats publics sans compte",
      "Application prête à fonctionner sans connexion",
    ],
    note: "Gestion Colombophile Sénégal est un produit en ligne. Les informations présentées sont issues de son site officiel, gestion-colombophile-senegal.azizkeita4411.workers.dev.",
    featured: true,
  },
  {
    slug: "lifelink",
    name: "LIFELINK",
    category: "Plateforme · Recrutement",
    categoryKey: "plateforme",
    kind: "concept",
    status: "development",
    statusLabel: "Concept en développement",
    tagline: "Une plateforme mondiale de recrutement et de mise en relation professionnelle.",
    description:
      "Plateforme mondiale de recrutement et de mise en relation professionnelle, en cours de développement chez MIXPRO-SERVICE.",
    longDescription: [
      "LIFELINK est un projet de plateforme mondiale de recrutement et de mise en relation professionnelle.",
      "En cours de développement, LIFELINK n’est pas encore ouvert au public. Ses fonctionnalités et ses modalités d’accès seront communiquées lors de son lancement.",
    ],
    url: null,
    urlLabel: "",
    cover: "/images/lifelink-cover.svg",
    coverAlt: "LIFELINK — illustration abstraite d’un réseau professionnel mondial connecté",
    coverWidth: 1200,
    coverHeight: 750,
    coverFit: "cover",
    coverCaption: "Illustration conceptuelle — projet en développement",
    logo: "lifelink",
    accent: "sky",
    facts: [
      { label: "Catégorie", value: "Plateforme · Recrutement" },
      { label: "Statut", value: "Concept en développement" },
      { label: "Portée", value: "Mondiale" },
      { label: "Disponibilité", value: "Non communiquée" },
    ],
    highlights: [
      {
        title: "Recrutement",
        text: "Le recrutement constitue le cœur de la plateforme et de la valeur apportée aux organisations.",
      },
      {
        title: "Mise en relation",
        text: "LIFELINK vise à rapprocher les talents et les organisations à la recherche de compétences.",
      },
      {
        title: "Portée mondiale",
        text: "La plateforme est pensée dès sa conception pour un usage international.",
      },
    ],
    sheet: [
      "Plateforme mondiale de recrutement et de mise en relation professionnelle",
      "Conçue et développée par MIXPRO-SERVICE",
      "Concept en développement — ouvert au public prochainement",
    ],
    note: "LIFELINK est un concept en développement. Il ne s’agit pas encore d’une plateforme ouverte au public.",
    featured: true,
  },
];

export const productsBySlug = Object.fromEntries(
  products.map((product) => [product.slug, product]),
) as Record<string, Product>;

export const projectFilters = [
  { key: "all", label: "Tous les projets" },
  ...productCategories.map((category) => ({
    key: category.key,
    label: category.label,
  })),
];
