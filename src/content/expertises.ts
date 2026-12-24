export type ExpertisePoleId = "dev" | "ia" | "conseil" | "reseaux";

export type Expertise = {
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  pole: ExpertisePoleId;
  icon: string;
  tagline: string;
  summary: string;
  description: string[];
  services: string[];
  applications: string[];
  technologies: string[];
  method: { title: string; text: string }[];
  faq: { question: string; answer: string }[];
  relatedSolution?: { slug: string; label: string };
};

export type Pole = {
  id: ExpertisePoleId;
  number: string;
  title: string;
  shortDescription: string;
  icon: string;
  illustration: "code" | "ai" | "compass" | "network";
  expertiseSlugs: string[];
  href: string;
};

export const poles: Pole[] = [
  {
    id: "dev",
    number: "01",
    title: "Développement Full Stack",
    shortDescription:
      "Création de sites web, applications web et mobiles, plateformes SaaS et logiciels sur mesure.",
    icon: "code",
    illustration: "code",
    expertiseSlugs: [
      "developpement-web-full-stack",
      "applications-mobiles",
      "logiciels-saas",
    ],
    href: "/expertises#developpement-web-full-stack",
  },
  {
    id: "ia",
    number: "02",
    title: "Intelligence artificielle & automatisation",
    shortDescription:
      "Intégration de l’IA, automatisation des processus, assistants intelligents et optimisation des activités professionnelles.",
    icon: "ai",
    illustration: "ai",
    expertiseSlugs: ["intelligence-artificielle", "automatisation"],
    href: "/expertises#intelligence-artificielle",
  },
  {
    id: "conseil",
    number: "03",
    title: "Conseil informatique",
    shortDescription:
      "Audit, accompagnement, transformation numérique, assistance technique et stratégie informatique pour tous les secteurs d’activité.",
    icon: "compass",
    illustration: "compass",
    expertiseSlugs: ["conseil-informatique"],
    href: "/expertises#conseil-informatique",
  },
  {
    id: "reseaux",
    number: "04",
    title: "Réseaux & infrastructures",
    shortDescription:
      "Installation, configuration, maintenance et optimisation des réseaux informatiques, infrastructures et systèmes.",
    icon: "network",
    illustration: "network",
    expertiseSlugs: [
      "reseaux-informatiques",
      "administration-systemes",
      "maintenance-informatique",
      "cybersecurite",
    ],
    href: "/expertises#reseaux-informatiques",
  },
];

export const expertises: Expertise[] = [
  {
    slug: "developpement-web-full-stack",
    number: "01",
    title: "Développement Web Full Stack",
    shortTitle: "Développement Full Stack",
    pole: "dev",
    icon: "code",
    tagline: "Des sites et des plateformes web rapides, robustes et pensés pour durer.",
    summary:
      "Sites web professionnels, applications métiers et interfaces sur mesure : nous concevons l’ensemble de la chaîne, de l’expérience utilisateur jusqu’au serveur et à la base de données.",
    description: [
      "Un site web ou une application n’est pas seulement une vitrine : c’est un outil de travail qui doit inspirer confiance, convertir les visiteurs et simplifier les opérations quotidiennes. Nous concevons des interfaces claires, accessibles et rapides, adossées à une architecture serveur solide et évolutive.",
      "De la définition du besoin au déploiement, MIXPRO-SERVICE prend en charge le front-end, le back-end, les bases de données et les API. Chaque brique est choisie pour sa fiabilité, sa maintenabilité et sa capacité à accompagner votre croissance.",
    ],
    services: [
      "Sites vitrines et sites institutionnels premium",
      "Applications web métiers et portails clients",
      "Développement d’API et d’interfaces d’administration",
      "Boutiques en ligne et espaces de vente sur mesure",
      "Refonte, optimisation des performances et accessibilité",
      "Maintenance évolutive et accompagnement technique",
    ],
    applications: [
      "Un site vitrine qui présente clairement votre activité et génère des demandes qualifiées.",
      "Une plateforme de gestion interne pour centraliser commandes, clients, stocks ou interventions.",
      "Un portail client permettant de suivre un dossier, une commande ou une demande en ligne.",
      "Une boutique en ligne connectée à vos outils de gestion et de paiement.",
      "Un tableau de bord qui rassemble vos indicateurs clés en temps réel.",
    ],
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "Tailwind CSS",
      "API REST",
      "Docker",
    ],
    method: [
      {
        title: "Cadrage",
        text: "Nous clarifions les objectifs, les utilisateurs, les contenus et les contraintes techniques avant d’écrire la moindre ligne de code.",
      },
      {
        title: "Conception",
        text: "Architecture, arborescence, maquettes et parcours utilisateurs sont validés avec vous pour aligner le produit sur vos attentes.",
      },
      {
        title: "Développement",
        text: "Nous construisons par itérations courtes, avec des points d’avancement réguliers et des livrables testables.",
      },
      {
        title: "Mise en ligne",
        text: "Déploiement, tests, optimisation des performances, formation de vos équipes et suivi après lancement.",
      },
    ],
    faq: [
      {
        question: "Quel est le délai pour créer un site web professionnel ?",
        answer:
          "Le délai dépend du périmètre : un site vitrine structuré se réalise généralement en quelques semaines, une application métier demande davantage d’itérations. Un calendrier précis vous est proposé après le cadrage.",
      },
      {
        question: "Puis-je faire évoluer mon site après la mise en ligne ?",
        answer:
          "Oui. Nous concevons des bases maintenables et documentées, et nous proposons un accompagnement pour les évolutions, les nouvelles fonctionnalités et la maintenance.",
      },
      {
        question: "Le site sera-t-il adapté aux mobiles et bien référencé ?",
        answer:
          "Chaque réalisation est pensée « mobile first », avec une structure sémantique, des performances soignées et les fondamentaux du référencement technique intégrés dès la conception.",
      },
    ],
  },
  {
    slug: "applications-mobiles",
    number: "02",
    title: "Applications mobiles",
    shortTitle: "Applications mobiles",
    pole: "dev",
    icon: "smartphone",
    tagline: "Vos services à portée de main, sur Android comme sur iOS.",
    summary:
      "Nous concevons des applications mobiles fluides et utiles : gestion terrain, relation client, réservation, livraison ou services aux citoyens.",
    description: [
      "Le smartphone est devenu le premier point de contact avec vos clients et vos équipes. Une application mobile bien pensée doit être rapide, intuitive et fonctionner dans les conditions réelles de vos utilisateurs.",
      "MIXPRO-SERVICE vous accompagne de l’idée à la publication : cadrage des fonctionnalités, design de l’expérience mobile, développement, connexion à vos systèmes existants et accompagnement après le lancement.",
    ],
    services: [
      "Conception de l’expérience et de l’interface mobile",
      "Développement d’applications pour Android et iOS",
      "Connexion à vos API, bases de données et services tiers",
      "Notifications, authentification et espaces utilisateurs sécurisés",
      "Intégration de fonctionnalités d’intelligence artificielle",
      "Accompagnement à la publication et à la maintenance",
    ],
    applications: [
      "Une application de prise de commandes ou de réservation pour vos clients.",
      "Un outil mobile pour les équipes terrain : tournées, livraisons, inventaires, interventions.",
      "Une application de fidélité ou de suivi de compte pour vos clients réguliers.",
      "Une application de formation ou d’information pour vos collaborateurs ou vos adhérents.",
      "Une application de gestion de demandes avec suivi de statut et notifications.",
    ],
    technologies: [
      "React Native",
      "Expo",
      "TypeScript",
      "API REST",
      "Notifications push",
      "Stockage local",
      "Android",
      "iOS",
    ],
    method: [
      {
        title: "Définition du produit",
        text: "Nous priorisons les fonctionnalités qui apportent réellement de la valeur et définissons le parcours utilisateur principal.",
      },
      {
        title: "Prototypage",
        text: "Les écrans clés sont maquettés et testés avant le développement pour valider la simplicité d’usage.",
      },
      {
        title: "Développement itératif",
        text: "Vous testez l’application au fur et à mesure sur de vrais appareils, avec des ajustements continus.",
      },
      {
        title: "Lancement et suivi",
        text: "Nous préparons la mise en ligne, accompagnons la prise en main et assurons les évolutions nécessaires.",
      },
    ],
    faq: [
      {
        question: "Développez-vous pour Android et iOS en même temps ?",
        answer:
          "Nous privilégions les technologies cross-platform lorsque le projet s’y prête, afin de livrer les deux plateformes avec une base de code unique, plus rapide à maintenir.",
      },
      {
        question: "Mon application peut-elle fonctionner avec mes outils existants ?",
        answer:
          "Oui, dès lors que vos outils exposent une API ou une interface d’échange. Nous étudions la connexion à vos systèmes lors du cadrage technique.",
      },
      {
        question: "Puis-je démarrer avec un périmètre réduit ?",
        answer:
          "C’est même recommandé. Nous définissons ensemble une première version utile, que nous enrichissons ensuite selon les retours de vos utilisateurs.",
      },
    ],
  },
  {
    slug: "logiciels-saas",
    number: "03",
    title: "Logiciels SaaS",
    shortTitle: "Logiciels SaaS",
    pole: "dev",
    icon: "layers",
    tagline: "Des produits logiciels multi-clients, pensés pour être commercialisés.",
    summary:
      "Conception et développement de plateformes SaaS : architecture multi-locataires, espaces d’administration, abonnements et tableaux de bord.",
    description: [
      "Le modèle SaaS permet de transformer une expertise métier en produit logiciel accessible par abonnement. C’est l’approche que nous appliquons à nos propres produits, dont KOPAR (gestion commerciale) et FACTURO (devis et factures).",
      "Nous concevons des plateformes capables de servir de nombreux clients depuis une même base de code, avec des espaces isolés, des rôles utilisateurs, une facturation et des outils de pilotage. L’objectif : un produit fiable, évolutif et rentable à exploiter.",
    ],
    services: [
      "Architecture multi-locataires et gestion des espaces clients",
      "Développement des modules métiers et des tableaux de bord",
      "Gestion des comptes, des rôles et des permissions",
      "Intégration de solutions de paiement et d’abonnement",
      "Portails d’administration et outils de support client",
      "Stratégie d’hébergement, de déploiement et de supervision",
    ],
    applications: [
      "KOPAR : logiciel SaaS de gestion commerciale destiné aux boutiques et commerces (kopar.site).",
      "FACTURO : logiciel SaaS de devis, factures et paiements pour indépendants, PME et groupes multi-sociétés (facturo.azizkeita4411.workers.dev).",
      "Une plateforme de gestion métier proposée par abonnement à vos clients professionnels.",
      "Un outil collaboratif sectoriel : écoles, cliniques, cabinets, associations.",
      "Un service en ligne avec espaces clients, abonnements et paiements récurrents.",
      "Un tableau de bord d’activité accessible à vos équipes et à vos partenaires.",
    ],
    technologies: [
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "API REST",
      "Docker",
      "Redis",
      "Stripe / Mobile Money",
      "CI/CD",
    ],
    method: [
      {
        title: "Vision produit",
        text: "Nous cadrons le problème résolu, les utilisateurs cibles, le modèle économique et les fonctions indispensables au lancement.",
      },
      {
        title: "Architecture",
        text: "Nous définissons une structure multi-locataires, sécurisée et évolutive, adaptée à votre modèle d’abonnement.",
      },
      {
        title: "Construction du MVP",
        text: "Nous livrons rapidement une version utilisable en conditions réelles, puis nous itérons selon les retours du terrain.",
      },
      {
        title: "Industrialisation",
        text: "Supervision, sauvegardes, facturation, support et amélioration continue : le produit est prêt à passer à l’échelle.",
      },
    ],
    faq: [
      {
        question: "Qu’est-ce qu’un MVP et pourquoi commencer par là ?",
        answer:
          "Un MVP (produit minimum viable) regroupe les fonctionnalités essentielles pour résoudre le problème principal de vos premiers utilisateurs. Il permet de valider le produit rapidement, avec un investissement maîtrisé.",
      },
      {
        question: "Pouvez-vous reprendre un produit SaaS existant ?",
        answer:
          "Oui. Nous réalisons d’abord un audit technique du code et de l’architecture, puis nous proposons un plan de reprise : corrections, sécurisation, nouvelles fonctionnalités ou refonte progressive.",
      },
      {
        question: "Comment sont gérés l’hébergement et les mises à jour ?",
        answer:
          "Nous privilégions des infrastructures conteneurisées et reproductibles, compatibles avec les principaux hébergeurs cloud ou avec vos propres serveurs, afin de rester indépendant d’une plateforme unique.",
      },
    ],
    relatedSolution: { slug: "kopar", label: "Découvrir KOPAR" },
  },
  {
    slug: "intelligence-artificielle",
    number: "04",
    title: "Intelligence artificielle",
    shortTitle: "Intelligence artificielle",
    pole: "ia",
    icon: "ai",
    tagline: "Mettre l’IA au service de vos équipes, avec des cas d’usage concrets.",
    summary:
      "Assistants intelligents, recherche documentaire, analyse de données et intégration de modèles d’IA dans vos outils métiers.",
    description: [
      "L’intelligence artificielle n’a de valeur que si elle résout un problème réel. Nous commençons donc toujours par identifier les tâches qui méritent d’être assistées : recherche d’information, rédaction, qualification de demandes, synthèse ou analyse.",
      "Nous intégrons ensuite des briques d’IA fiables et maîtrisées dans vos applications et vos processus, avec une attention particulière à la qualité des réponses, à la confidentialité des données et à la validation humaine.",
    ],
    services: [
      "Audit des opportunités et cadrage des cas d’usage IA",
      "Assistants intelligents et agents conversationnels métiers",
      "Recherche et synthèse documentaire assistées par IA",
      "Extraction et structuration automatiques de données",
      "Intégration de modèles d’IA dans vos applications existantes",
      "Cadrage des bonnes pratiques : données, sécurité et supervision",
    ],
    applications: [
      "Un assistant interne capable de répondre aux questions de vos équipes à partir de vos documents.",
      "Un outil qui résume un dossier, un contrat ou un compte rendu en quelques secondes.",
      "Un système qui classe et qualifie les demandes entrantes avant traitement par vos équipes.",
      "Une aide à la rédaction de réponses, de contenus ou de comptes rendus, validés par un humain.",
      "L’analyse d’images ou de documents pour accélérer la saisie et le contrôle.",
    ],
    technologies: [
      "Python",
      "API de modèles de langage",
      "Recherche augmentée (RAG)",
      "Bases vectorielles",
      "Traitement de données",
      "Automatisation",
      "API REST",
    ],
    method: [
      {
        title: "Cadrage du cas d’usage",
        text: "Nous choisissons un problème précis, mesurable, avec un bénéfice clair pour vos équipes.",
      },
      {
        title: "Prototype",
        text: "Un prototype rapide est testé sur vos données réelles afin de vérifier la pertinence et la qualité des résultats.",
      },
      {
        title: "Intégration",
        text: "La brique d’IA est intégrée à vos outils, avec des garde-fous et une validation humaine lorsque c’est nécessaire.",
      },
      {
        title: "Suivi et amélioration",
        text: "Nous suivons l’usage réel, ajustons les instructions et améliorons progressivement le système.",
      },
    ],
    faq: [
      {
        question: "Mes données sont-elles en sécurité si j’utilise l’IA ?",
        answer:
          "La confidentialité fait partie intégrante de la conception : choix des fournisseurs, minimisation des données transmises, hébergement, journalisation et cloisonnement des accès sont étudiés avec vous.",
      },
      {
        question: "L’IA peut-elle se tromper ?",
        answer:
          "Oui, aucun système d’IA n’est infaillible. C’est pourquoi nous concevons des dispositifs avec des sources vérifiables, des limites claires et une validation humaine pour les tâches sensibles.",
      },
      {
        question: "Faut-il de grosses quantités de données pour commencer ?",
        answer:
          "Pas nécessairement. De nombreux cas d’usage utiles démarrent avec les documents et les outils que vous utilisez déjà. Nous évaluons la faisabilité lors de l’audit.",
      },
    ],
    relatedSolution: {
      slug: "omnia-ai",
      label: "Découvrir OMNIA AI",
    },
  },
  {
    slug: "automatisation",
    number: "05",
    title: "Automatisation des entreprises",
    shortTitle: "Automatisation",
    pole: "ia",
    icon: "workflow",
    tagline: "Moins de tâches répétitives, plus de temps pour ce qui compte.",
    summary:
      "Nous connectons vos outils et automatisons vos processus : demandes entrantes, devis, relances, rapports, synchronisation de données et notifications.",
    description: [
      "Dans beaucoup d’entreprises, l’information circule encore à la main : copier-coller entre logiciels, relances oubliées, tableaux mis à jour manuellement. Ces tâches coûtent du temps et créent des erreurs.",
      "Nous cartographions vos processus, identifions les étapes automatisables et mettons en place des flux fiables qui connectent vos outils. Vos équipes gardent la maîtrise et se concentrent sur les décisions à forte valeur ajoutée.",
    ],
    services: [
      "Cartographie et analyse de vos processus métiers",
      "Conception de flux de travail automatisés",
      "Connexion entre vos logiciels, formulaires et bases de données",
      "Relances, notifications et rapports automatiques",
      "Synchronisation et fiabilisation des données",
      "Intégration de briques d’intelligence artificielle dans les flux",
    ],
    applications: [
      "Chaque nouvelle demande de contact est enregistrée, qualifiée et orientée automatiquement vers la bonne personne.",
      "Les factures, devis ou bons de livraison sont générés et envoyés sans ressaisie.",
      "Les relances clients et les rappels d’échéance partent automatiquement aux bons moments.",
      "Les données de vente sont consolidées chaque jour dans un tableau de bord unique.",
      "Les dossiers entrants sont classés et pré-traités avant validation par vos équipes.",
    ],
    technologies: [
      "n8n",
      "Make",
      "Zapier",
      "API REST",
      "Webhooks",
      "Python",
      "Google Workspace",
      "Solutions métiers",
    ],
    method: [
      {
        title: "Observation",
        text: "Nous écoutons vos équipes et documentons le processus tel qu’il fonctionne aujourd’hui, étape par étape.",
      },
      {
        title: "Priorisation",
        text: "Nous sélectionnons les automatisations au meilleur rapport impact / effort et définissons des indicateurs simples.",
      },
      {
        title: "Mise en œuvre",
        text: "Les flux sont construits, testés et documentés, avec des alertes en cas d’anomalie.",
      },
      {
        title: "Transfert",
        text: "Vos équipes sont formées à l’utilisation et au suivi des automatisations, que nous ajustons dans le temps.",
      },
    ],
    faq: [
      {
        question: "Faut-il changer tous nos logiciels pour automatiser ?",
        answer:
          "Non. L’automatisation consiste justement à relier vos outils existants entre eux. Nous ne remplaçons un logiciel que lorsqu’il constitue un frein majeur.",
      },
      {
        question: "Par quel processus commencer ?",
        answer:
          "Par celui qui est le plus répétitif, le plus source d’erreurs ou le plus générateur de retard. Un premier flux bien choisi permet d’obtenir un bénéfice visible rapidement.",
      },
      {
        question: "Que se passe-t-il si une automatisation échoue ?",
        answer:
          "Chaque flux est conçu avec des journaux, des alertes et des procédures de reprise. Vous savez ce qui s’est passé et pouvez corriger sans bloquer l’activité.",
      },
    ],
  },
  {
    slug: "conseil-informatique",
    number: "06",
    title: "Conseil informatique",
    shortTitle: "Conseil informatique",
    pole: "conseil",
    icon: "compass",
    tagline: "Des choix technologiques éclairés, alignés sur vos objectifs.",
    summary:
      "Audit, stratégie numérique, assistance à maîtrise d’ouvrage et accompagnement des équipes pour tous les secteurs d’activité.",
    description: [
      "Investir dans le numérique sans boussole expose à des dépenses inutiles et à des outils mal adaptés. Notre rôle de conseil est de vous aider à prendre les bonnes décisions : ce qu’il faut digitaliser, dans quel ordre, avec quels outils et quels moyens.",
      "Nous travaillons avec les dirigeants, les équipes opérationnelles et les prestataires existants pour construire une feuille de route réaliste, sécuriser vos projets et faire monter vos équipes en compétence.",
    ],
    services: [
      "Audit de l’existant : outils, processus, infrastructures et sécurité",
      "Schéma directeur et feuille de route de transformation numérique",
      "Aide au choix des logiciels, hébergements et prestataires",
      "Assistance à maîtrise d’ouvrage et pilotage de projets",
      "Accompagnement au changement et formation des équipes",
      "Assistance technique et résolution de problèmes ponctuels",
    ],
    applications: [
      "Un diagnostic complet de votre organisation numérique, avec des recommandations priorisées.",
      "Une feuille de route claire pour équiper, sécuriser et connecter vos équipes.",
      "Le choix objectif d’un logiciel de gestion adapté à votre métier et à votre budget.",
      "Le pilotage d’un projet numérique avec vos prestataires, en défendant vos intérêts.",
      "La formation de vos collaborateurs aux bons usages et aux réflexes de sécurité.",
    ],
    technologies: [
      "Audit",
      "Cadrage",
      "Benchmark",
      "Pilotage de projet",
      "Conduite du changement",
      "Documentation",
      "Formation",
    ],
    method: [
      {
        title: "Écoute",
        text: "Nous comprenons votre activité, vos contraintes, vos équipes et vos objectifs à court et moyen terme.",
      },
      {
        title: "Diagnostic",
        text: "Nous analysons l’existant, identifions les forces, les risques et les opportunités d’amélioration.",
      },
      {
        title: "Recommandations",
        text: "Nous remettons un plan concret, priorisé et chiffrable, avec des scénarios clairement expliqués.",
      },
      {
        title: "Accompagnement",
        text: "Nous restons à vos côtés pour la mise en œuvre, le suivi et l’ajustement de la feuille de route.",
      },
    ],
    faq: [
      {
        question: "Mon entreprise est petite : le conseil informatique est-il utile ?",
        answer:
          "Oui. Une TPE ou un commerce peut perdre un temps considérable avec des outils mal choisis. Un accompagnement ciblé et pragmatique suffit souvent à améliorer l’organisation.",
      },
      {
        question: "Travaillez-vous avec nos prestataires actuels ?",
        answer:
          "Bien sûr. Nous pouvons coordonner les différents intervenants, formaliser les besoins et vérifier que les livrables correspondent à vos attentes.",
      },
      {
        question: "Le conseil débouche-t-il obligatoirement sur un projet ?",
        answer:
          "Non. Vous restez libre de mettre en œuvre les recommandations en interne, avec vos prestataires ou avec nous. L’objectif est d’abord que vous fassiez le bon choix.",
      },
    ],
  },
  {
    slug: "reseaux-informatiques",
    number: "07",
    title: "Réseaux informatiques",
    shortTitle: "Réseaux informatiques",
    pole: "reseaux",
    icon: "network",
    tagline: "Une infrastructure réseau fiable, couvrante et prête à grandir.",
    summary:
      "Étude, installation, configuration et optimisation de vos réseaux : LAN, Wi-Fi professionnel, routage, VPN et interconnexion de sites.",
    description: [
      "Un réseau instable ou mal sécurisé pénalise toute l’activité : connexions qui coupent, débits insuffisants, imprimantes inaccessibles, accès distants non maîtrisés. Un réseau bien conçu est au contraire un socle invisible et fiable.",
      "Nous concevons votre architecture réseau à partir de vos usages réels, puis nous installons, configurons et documentons les équipements. Nous veillons à la performance, à la disponibilité et à la sécurité de bout en bout.",
    ],
    services: [
      "Étude et conception de l’architecture réseau",
      "Installation et configuration de switches, routeurs et bornes Wi-Fi",
      "Câblage structuré et réorganisation des locaux techniques",
      "Création de VLAN, segmentation et contrôle des accès",
      "VPN et accès distant sécurisé pour les équipes et les sites",
      "Interconnexion multi-sites, supervision et documentation",
    ],
    applications: [
      "Un réseau local fiable pour un bureau, un commerce, une école ou un établissement de santé.",
      "Une couverture Wi-Fi professionnelle avec un réseau dédié aux invités, isolé du réseau interne.",
      "L’interconnexion sécurisée de plusieurs agences ou sites distants.",
      "Un accès distant chiffré pour les collaborateurs en déplacement ou en télétravail.",
      "La remise à niveau d’un réseau existant devenu lent, désordonné ou vulnérable.",
    ],
    technologies: [
      "Switching",
      "Routage",
      "VLAN",
      "Wi-Fi professionnel",
      "VPN",
      "Pare-feu",
      "Supervision",
      "Câblage structuré",
    ],
    method: [
      {
        title: "Audit du site",
        text: "Visite des locaux, inventaire des équipements, analyse des usages et des points de dysfonctionnement.",
      },
      {
        title: "Conception",
        text: "Plan d’adressage, topologie, choix du matériel et schéma d’implantation adaptés à vos besoins et à votre budget.",
      },
      {
        title: "Déploiement",
        text: "Installation, configuration, tests de débit et de couverture, mise en service progressive sans interrompre l’activité.",
      },
      {
        title: "Exploitation",
        text: "Documentation remise, supervision, maintenance et accompagnement pour les évolutions futures.",
      },
    ],
    faq: [
      {
        question: "Pouvez-vous intervenir sur un réseau existant ?",
        answer:
          "Oui. Nous réalisons un état des lieux, corrigeons les problèmes prioritaires et proposons un plan d’amélioration progressif, sans tout remettre en cause inutilement.",
      },
      {
        question: "Quel matériel faut-il prévoir ?",
        answer:
          "Cela dépend de la surface, du nombre d’utilisateurs et des usages. Nous recommandons des équipements adaptés à votre budget et restons indépendants des marques.",
      },
      {
        question: "Le Wi-Fi peut-il être séparé du réseau interne ?",
        answer:
          "Oui, c’est une bonne pratique : un réseau invités isolé protège vos données internes tout en offrant un accès internet à vos visiteurs.",
      },
    ],
  },
  {
    slug: "administration-systemes",
    number: "08",
    title: "Administration des systèmes",
    shortTitle: "Administration systèmes",
    pole: "reseaux",
    icon: "server",
    tagline: "Des serveurs disponibles, à jour, sauvegardés et supervisés.",
    summary:
      "Installation, administration et supervision de vos serveurs et services : Linux, Windows Server, virtualisation, sauvegardes et cloud.",
    description: [
      "Les serveurs hébergent vos données, vos applications et vos services essentiels. Ils exigent une administration rigoureuse : mises à jour maîtrisées, sauvegardes testées, droits d’accès clairs et supervision continue.",
      "MIXPRO-SERVICE installe, configure et administre vos systèmes, sur site comme dans le cloud. Nous vous aidons à construire une infrastructure résiliente, documentée et capable de supporter la croissance de votre activité.",
    ],
    services: [
      "Installation et administration de serveurs Linux et Windows",
      "Virtualisation et conteneurisation (Proxmox, Docker, machines virtuelles)",
      "Stratégie de sauvegarde, réplication et tests de restauration",
      "Gestion des comptes, des droits et des accès",
      "Supervision, alertes et maintenance des mises à jour",
      "Messagerie professionnelle, partage de fichiers et services web",
    ],
    applications: [
      "Un serveur de fichiers sécurisé pour centraliser et partager les documents de l’entreprise.",
      "Une infrastructure virtualisée qui regroupe plusieurs services sur un équipement maîtrisé.",
      "Une politique de sauvegarde fiable, avec restaurations testées régulièrement.",
      "L’hébergement de vos applications métiers ou de vos sites sur vos propres serveurs.",
      "Une messagerie et des outils collaboratifs professionnels à votre nom de domaine.",
    ],
    technologies: [
      "Linux",
      "Windows Server",
      "Proxmox",
      "Docker",
      "Nginx",
      "PostgreSQL",
      "Sauvegardes",
      "Supervision",
    ],
    method: [
      {
        title: "Inventaire",
        text: "Recensement des serveurs, services, données critiques et niveaux de criticité de chaque élément.",
      },
      {
        title: "Architecture",
        text: "Choix d’une architecture adaptée : sur site, cloud ou hybride, avec sauvegardes et plan de reprise.",
      },
      {
        title: "Mise en service",
        text: "Installation, sécurisation de base, migration des services et vérification complète avant ouverture.",
      },
      {
        title: "Supervision",
        text: "Surveillance des ressources et des services, mises à jour planifiées, rapports et assistance en cas d’incident.",
      },
    ],
    faq: [
      {
        question: "Faut-il un serveur pour une petite structure ?",
        answer:
          "Pas toujours. Pour quelques postes, des services cloud bien choisis suffisent. Nous vous conseillons honnêtement selon vos besoins réels, votre budget et vos contraintes de confidentialité.",
      },
      {
        question: "À quelle fréquence faut-il sauvegarder ses données ?",
        answer:
          "Cela dépend de la criticité des données. La règle est de définir une fréquence et de vérifier régulièrement que les sauvegardes sont réellement restaurables.",
      },
      {
        question: "Proposez-vous une externalisation complète de l’administration ?",
        answer:
          "Oui, nous pouvons administrer tout ou partie de votre infrastructure, avec un périmètre, des responsabilités et des engagements clairement définis dans une convention.",
      },
    ],
  },
  {
    slug: "maintenance-informatique",
    number: "09",
    title: "Maintenance et assistance informatique",
    shortTitle: "Maintenance & assistance",
    pole: "reseaux",
    icon: "wrench",
    tagline: "Un parc informatique entretenu, des équipes dépannées rapidement.",
    summary:
      "Maintenance préventive et curative, assistance à distance ou sur site, installation de postes de travail et gestion de votre parc.",
    description: [
      "Pannes à répétition, postes lents, logiciels obsolètes, imprimantes capricieuses : la maintenance informatique consiste à prévenir ces désagréments autant qu’à les résoudre rapidement lorsqu’ils surviennent.",
      "Nous proposons une assistance réactive et pédagogique à vos équipes, ainsi qu’un suivi organisé de votre parc : inventaire, mises à jour, contrôles périodiques et recommandations d’amélioration.",
    ],
    services: [
      "Assistance et dépannage à distance ou sur site",
      "Maintenance préventive et curative des postes de travail",
      "Installation, configuration et fiabilisation des postes",
      "Diagnostic matériel, remplacement et recommandations d’achat",
      "Gestion du parc : inventaire, mises à jour, licences et sauvegardes",
      "Accompagnement des utilisateurs et bonnes pratiques",
    ],
    applications: [
      "Un interlocuteur technique dédié pour vos collaborateurs, sans recruter en interne.",
      "La remise en état et la sécurisation de postes de travail lents ou infectés.",
      "L’installation complète de nouveaux postes, prêts à l’emploi, avec vos logiciels.",
      "Le suivi régulier de votre parc informatique et l’anticipation des remplacements.",
      "L’assistance ponctuelle pour un commerce, une école ou une association.",
    ],
    technologies: [
      "Windows",
      "Linux",
      "Google Workspace",
      "Microsoft 365",
      "Sauvegardes",
      "Antivirus",
      "Diagnostic matériel",
      "Support à distance",
    ],
    method: [
      {
        title: "Prise de contact",
        text: "Nous qualifions l’incident ou le besoin, par téléphone, WhatsApp ou messagerie, et définissons l’urgence.",
      },
      {
        title: "Diagnostic",
        text: "Nous identifions rapidement l’origine du problème et proposons la solution la plus adaptée, avec une estimation claire.",
      },
      {
        title: "Intervention",
        text: "Résolution à distance ou sur site, avec remise en service et vérification complète du poste.",
      },
      {
        title: "Prévention",
        text: "Nous consignons l’intervention et recommandons des actions pour éviter que le problème ne se reproduise.",
      },
    ],
    faq: [
      {
        question: "Intervenez-vous à distance ?",
        answer:
          "Oui, une grande partie des incidents se résout à distance, rapidement et sans déplacement. Les interventions sur site sont privilégiées pour les problèmes matériels ou réseau.",
      },
      {
        question: "Sous quel délai intervenez-vous ?",
        answer:
          "Les délais dépendent du type de demande et de votre localisation. Ils sont précisés dans la proposition d’assistance ou le contrat de maintenance.",
      },
      {
        question: "Puis-je bénéficier d’une assistance ponctuelle ?",
        answer:
          "Oui. Vous pouvez solliciter une intervention ponctuelle ou opter pour un accompagnement récurrent avec des passages préventifs planifiés.",
      },
    ],
  },
  {
    slug: "cybersecurite",
    number: "10",
    title: "Cybersécurité et bonnes pratiques",
    shortTitle: "Cybersécurité",
    pole: "reseaux",
    icon: "shield",
    tagline: "Protéger vos données, vos accès et votre continuité d’activité.",
    summary:
      "Audit de sécurité, durcissement des systèmes, sauvegardes fiables et sensibilisation de vos équipes aux bonnes pratiques.",
    description: [
      "Les menaces informatiques visent toutes les tailles d’organisations : hameçonnage, rançongiciels, vol d’identifiants, accès distants mal protégés. La cybersécurité n’est pas un produit que l’on installe, c’est une démarche continue et proportionnée à vos risques.",
      "Nous évaluons votre niveau de sécurité, corrigeons les vulnérabilités prioritaires et mettons en place des règles simples et applicables au quotidien. L’objectif : réduire durablement votre exposition sans alourdir le travail de vos équipes.",
    ],
    services: [
      "Audit de sécurité des postes, serveurs, réseaux et usages",
      "Durcissement des systèmes, des accès et des équipements réseau",
      "Authentification renforcée, gestion des mots de passe et des permissions",
      "Politique de sauvegarde et plan de reprise d’activité",
      "Sensibilité et formation des équipes aux bons réflexes",
      "Assistance en cas d’incident et recommandations de remédiation",
    ],
    applications: [
      "Un état des lieux clair de votre sécurité, avec des actions classées par priorité.",
      "La protection des accès à distance et des comptes sensibles de l’entreprise.",
      "La mise en place de sauvegardes isolées pour limiter l’impact d’un rançongiciel.",
      "La réduction du risque d’hameçonnage grâce à des règles simples et à la sensibilisation.",
      "La mise en conformité progressive avec les bonnes pratiques de protection des données.",
    ],
    technologies: [
      "Pare-feu",
      "VPN",
      "Authentification multifacteur",
      "Gestion des correctifs",
      "Sauvegardes 3-2-1",
      "Segmentation réseau",
      "Analyse de risques",
      "Sensibilisation",
    ],
    method: [
      {
        title: "Évaluation",
        text: "Nous identifions vos actifs critiques, vos vulnérabilités visibles et les scénarios de menace les plus probables.",
      },
      {
        title: "Priorisation",
        text: "Les mesures sont classées par urgence et par effort : d’abord les protections à fort impact et faible coût.",
      },
      {
        title: "Remédiation",
        text: "Configuration des protections, sauvegardes, mises à jour et règles d’usage, avec vérification de leur efficacité.",
      },
      {
        title: "Sensibilisation",
        text: "Vos équipes adoptent les bons réflexes, et nous prévoyons des revues régulières pour tenir le niveau de sécurité.",
      },
    ],
    faq: [
      {
        question: "Notre structure est-elle vraiment une cible ?",
        answer:
          "Les attaques sont souvent automatisées et ne ciblent pas spécifiquement une entreprise : elles exploitent des faiblesses courantes. Toute organisation qui détient des données ou de l’argent est concernée.",
      },
      {
        question: "La cybersécurité coûte-t-elle cher ?",
        answer:
          "Beaucoup de mesures essentielles sont peu coûteuses : sauvegardes, mises à jour, mots de passe robustes, double authentification, sensibilisation. Nous priorisons celles qui réduisent le plus le risque.",
      },
      {
        question: "Que faire en cas d’attaque ou de suspicion ?",
        answer:
          "Isolez les équipements concernés, ne payez pas et ne supprimez pas les preuves. Contactez-nous rapidement pour un diagnostic et une remise en sécurité méthodique.",
      },
    ],
  },
];

export const expertisesBySlug = Object.fromEntries(
  expertises.map((expertise) => [expertise.slug, expertise]),
) as Record<string, Expertise>;

export const polesById = Object.fromEntries(
  poles.map((pole) => [pole.id, pole]),
) as Record<ExpertisePoleId, Pole>;

export function getExpertisesByPole(poleId: ExpertisePoleId) {
  return poles
    .find((pole) => pole.id === poleId)!
    .expertiseSlugs.map((slug) => expertisesBySlug[slug]);
}
