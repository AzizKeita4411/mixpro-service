export type ProcessStep = {
  number: string;
  title: string;
  shortTitle: string;
  text: string;
  deliverables: string[];
  illustration: "listen" | "advise" | "build" | "launch";
};

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Écoute et analyse du besoin",
    shortTitle: "Écoute & analyse",
    text: "Nous prenons le temps de comprendre votre activité, vos objectifs, vos contraintes et vos outils existants. Cette étape permet de cerner le vrai problème avant de parler de solution.",
    deliverables: [
      "Entretien de cadrage",
      "Synthèse du besoin",
      "Premiers repères techniques",
    ],
    illustration: "listen",
  },
  {
    number: "02",
    title: "Conseil et proposition de solution",
    shortTitle: "Conseil & proposition",
    text: "Nous vous présentons une solution claire et argumentée : périmètre, étapes, technologies, limites et budget. Vous choisissez en toute connaissance de cause, sans jargon inutile.",
    deliverables: [
      "Note de cadrage",
      "Proposition technique",
      "Estimation et planning",
    ],
    illustration: "advise",
  },
  {
    number: "03",
    title: "Conception et développement",
    shortTitle: "Conception & développement",
    text: "Nous concevons puis développons votre solution par itérations courtes. Vous suivez l’avancement, testez les livrables et validez chaque étape avec nous.",
    deliverables: [
      "Architecture et maquettes",
      "Développement itératif",
      "Tests et recette",
    ],
    illustration: "build",
  },
  {
    number: "04",
    title: "Déploiement, suivi et accompagnement",
    shortTitle: "Déploiement & suivi",
    text: "Nous mettons votre solution en production, formons vos équipes et assurons le suivi. Vous n’êtes pas livré à vous-même : nous restons disponibles pour faire évoluer l’outil.",
    deliverables: [
      "Mise en production",
      "Formation et documentation",
      "Suivi et améliorations",
    ],
    illustration: "launch",
  },
];

export type Reason = {
  number: string;
  title: string;
  text: string;
  icon: string;
};

export const reasons: Reason[] = [
  {
    number: "01",
    title: "Innovation continue",
    text: "Nous suivons activement l’évolution des technologies — intelligence artificielle, cloud, automatisation — et n’intégrons une nouveauté que lorsqu’elle apporte un bénéfice concret à votre projet.",
    icon: "sparkles",
  },
  {
    number: "02",
    title: "Accompagnement personnalisé",
    text: "Un interlocuteur qui connaît votre projet, des échanges réguliers et des explications claires à chaque étape : vous savez toujours où en est votre projet et pourquoi chaque choix est fait.",
    icon: "handshake",
  },
  {
    number: "03",
    title: "Solutions sur mesure",
    text: "Pas de solution générique imposée. Nous partons de vos processus, de vos contraintes et de votre budget pour construire l’outil qui vous correspond réellement.",
    icon: "puzzle",
  },
  {
    number: "04",
    title: "Expertise multidisciplinaire",
    text: "Développement, données, intelligence artificielle, réseaux, sécurité et conseil : une même équipe couvre l’ensemble de votre chaîne technologique, sans multiplier les prestataires.",
    icon: "layers",
  },
  {
    number: "05",
    title: "Technologies modernes",
    text: "Nous choisissons des technologies éprouvées, maintenables et indépendantes des modes : vos solutions restent performantes, compréhensibles et faciles à faire évoluer.",
    icon: "cpu",
  },
];

/** Repères factuels affichés sur la page À propos (aucune statistique inventée). */
export const companyFigures = [
  { value: "04", label: "pôles d’expertise complémentaires" },
  { value: "10", label: "domaines d’expertise détaillés" },
  { value: "05", label: "produits propres, dont quatre disponibles en ligne" },
  { value: "10", label: "secteurs d’activité accompagnés" },
];
