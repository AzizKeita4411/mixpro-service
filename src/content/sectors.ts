export type Sector = {
  slug: string;
  number: string;
  name: string;
  icon: string;
  summary: string;
  description: string;
  answers: string[];
};

export const sectors: Sector[] = [
  {
    slug: "commerce-distribution",
    number: "01",
    name: "Commerce et distribution",
    icon: "store",
    summary: "Des outils de gestion, de vente et de relation client adaptés au rythme du comptoir.",
    description:
      "Boutiques, supérettes, grossistes et distributeurs cumulent les opérations quotidiennes : ventes, stock, crédits clients, dépenses. Nous concevons des solutions qui simplifient ces opérations sans alourdir le travail des équipes, comme KOPAR, notre logiciel de gestion commerciale.",
    answers: [
      "Logiciel de gestion commerciale (caisse, stock, clients, rapports)",
      "Site vitrine ou boutique en ligne présentant clairement vos produits",
      "Automatisation des relances clients et du suivi des échéances",
      "Installation et sécurisation du réseau du point de vente",
    ],
  },
  {
    slug: "education-formation",
    number: "02",
    name: "Éducation et formation",
    icon: "graduation",
    summary: "Des plateformes et des outils numériques au service des apprentissages.",
    description:
      "Écoles, universités, centres de formation et formateurs indépendants ont besoin d’outils fiables pour communiquer, gérer les inscriptions et enrichir leurs pratiques pédagogiques. Nous concevons des solutions adaptées aux réalités du terrain, y compris avec des connexions limitées.",
    answers: [
      "Site institutionnel et espace d’inscription en ligne",
      "Plateforme de cours, de ressources et de suivi des apprenants",
      "Équipement et administration du réseau informatique de l’établissement",
      "Formation des enseignants et des équipes aux outils numériques",
    ],
  },
  {
    slug: "sante-services-medicaux",
    number: "03",
    name: "Santé et services médicaux",
    icon: "heart",
    summary: "Des outils fiables et discrets pour la gestion et la relation patients.",
    description:
      "Cabinets, cliniques et centres de santé manipulent des données sensibles et doivent rester concentrés sur les soins. Nous proposons des solutions sobres et sécurisées : gestion des rendez-vous, dossiers administratifs, site de présentation et protection des accès.",
    answers: [
      "Site professionnel et prise de rendez-vous en ligne",
      "Outils de gestion des patients et de l’activité du cabinet",
      "Sécurisation des postes, des sauvegardes et des accès distants",
      "Maintenance et assistance informatique du parc",
    ],
  },
  {
    slug: "batiment-construction",
    number: "04",
    name: "Bâtiment et construction",
    icon: "hardhat",
    summary: "Un suivi de chantier et une gestion documentaire enfin centralisés.",
    description:
      "Entreprises de BTP, promoteurs et artisans coordonnent de nombreux intervenants, devis, plannings et documents. Le numérique permet de réduire les allers-retours et de garder une trace fiable de chaque étape d’un projet.",
    answers: [
      "Plateforme de suivi de chantiers, de devis et de situations de travaux",
      "Application mobile pour les équipes terrain (photos, comptes rendus)",
      "Automatisation des relances, des factures et des tableaux de bord",
      "Site vitrine présentant vos réalisations et vos compétences",
    ],
  },
  {
    slug: "transport-logistique",
    number: "05",
    name: "Transport et logistique",
    icon: "truck",
    summary: "Une visibilité en temps réel sur les tournées, les stocks et les livraisons.",
    description:
      "Transporteurs, loueurs et plateformes logistiques doivent coordonner véhicules, chauffeurs, marchandises et clients. Nous concevons des outils mobiles et des tableaux de bord qui rendent l’activité plus lisible et plus réactive.",
    answers: [
      "Application de gestion des tournées et des livraisons",
      "Suivi des véhicules, des interventions et des coûts d’exploitation",
      "Portail client pour suivre une expédition",
      "Automatisation de la facturation et du reporting",
    ],
  },
  {
    slug: "agriculture",
    number: "06",
    name: "Agriculture",
    icon: "sprout",
    summary: "Des outils simples, mobiles et utiles jusque dans les zones peu connectées.",
    description:
      "Exploitations, coopératives et entreprises agroalimentaires gèrent des données dispersées : parcelles, récoltes, intrants, ventes, membres. Nous concevons des solutions légères, pensées pour être utilisées sur le terrain, même avec une connexion limitée.",
    answers: [
      "Application mobile de suivi des parcelles, des récoltes et des stocks",
      "Plateforme de gestion des coopératives et de leurs membres",
      "Site vitrine et catalogue pour valoriser vos produits",
      "Automatisation des rapports et des échanges avec les partenaires",
    ],
  },
  {
    slug: "finance-gestion",
    number: "07",
    name: "Finance et gestion",
    icon: "chart",
    summary: "Des processus fiables, traçables et sécurisés pour vos données financières.",
    description:
      "Institutions de microfinance, cabinets de gestion, assurances et services financiers ont des exigences élevées de fiabilité, de traçabilité et de confidentialité. Nous construisons des outils robustes, avec des droits d’accès stricts et des sauvegardes maîtrisées.",
    answers: [
      "Portails clients et tableaux de bord de gestion",
      "Outils de suivi des dossiers, des échéances et des remboursements",
      "Sécurisation des systèmes, des accès et des sauvegardes",
      "Automatisation des rapports réglementaires et de gestion",
    ],
  },
  {
    slug: "organisations-associations",
    number: "08",
    name: "Organisations et associations",
    icon: "users",
    summary: "Des outils accessibles pour gagner en visibilité et en efficacité.",
    description:
      "ONG, associations, fondations et organisations professionnelles ont besoin de présenter leur mission, de gérer leurs adhérents et de rendre compte de leurs activités. Nous proposons des solutions adaptées à leurs moyens et à leurs équipes.",
    answers: [
      "Site institutionnel et espace de présentation des projets",
      "Gestion des adhérents, des cotisations et des événements",
      "Collecte et suivi de données de terrain",
      "Formation des équipes aux outils numériques",
    ],
  },
  {
    slug: "entrepreneuriat",
    number: "09",
    name: "Entrepreneuriat",
    icon: "rocket",
    summary: "Un partenaire technologique pour transformer une idée en produit.",
    description:
      "Porteurs de projets, startups et indépendants doivent avancer vite avec des moyens maîtrisés. Nous les accompagnons de la validation de l’idée au lancement du produit, en priorisant ce qui apporte réellement de la valeur.",
    answers: [
      "Cadrage du projet et choix des technologies adaptées",
      "Développement d’un MVP puis d’un produit complet",
      "Site vitrine professionnel pour lancer votre activité",
      "Accompagnement technique et conseils pour grandir",
    ],
  },
  {
    slug: "administration-services",
    number: "10",
    name: "Administration et services",
    icon: "building",
    summary: "Des services numériques accessibles, fiables et sécurisés.",
    description:
      "Collectivités, services publics et administrations locales souhaitent offrir des services en ligne simples et fiables aux usagers. Nous concevons des portails clairs, accessibles et sécurisés, tout en renforçant les compétences des équipes internes.",
    answers: [
      "Portails de services en ligne et formulaires dématérialisés",
      "Sites institutionnels accessibles et bien référencés",
      "Interconnexion sécurisée des sites et des services",
      "Formation des agents et accompagnement au changement",
    ],
  },
];
