export type AcademyProgram = {
  slug: string;
  number: string;
  name: string;
  icon: string;
  level: string;
  summary: string;
  description: string;
  objectives: string[];
  audience: string;
};

export const academyPrograms: AcademyProgram[] = [
  {
    slug: "developpement-web",
    number: "01",
    name: "Développement web",
    icon: "code",
    level: "Débutant à intermédiaire",
    summary:
      "Apprendre à concevoir et développer des sites web modernes, des bases HTML/CSS au développement d’applications avec JavaScript.",
    description:
      "Un parcours progressif pour comprendre le fonctionnement du web et acquérir les gestes essentiels du développement : structurer une page, styliser une interface, manipuler des données et publier un projet en ligne.",
    objectives: [
      "Structurer une page avec HTML et la mettre en forme avec CSS",
      "Créer des interfaces adaptées aux mobiles (responsive design)",
      "Programmer avec JavaScript : variables, fonctions, événements, DOM",
      "Découvrir les bases du développement front-end moderne",
      "Mettre un projet en ligne et adopter de bonnes pratiques",
    ],
    audience:
      "Débutants, étudiants, entrepreneurs et professionnels souhaitant créer ou comprendre des sites web.",
  },
  {
    slug: "developpement-avec-ia",
    number: "02",
    name: "Développement avec l’intelligence artificielle",
    icon: "ai",
    level: "Intermédiaire",
    summary:
      "Utiliser l’IA comme un véritable copilote de développement et intégrer des briques d’IA dans ses propres applications.",
    description:
      "L’IA transforme la manière de concevoir des logiciels. Ce parcours montre comment l’utiliser efficacement pour apprendre, coder plus vite et résoudre des problèmes, puis comment intégrer des modèles et des assistants dans une application réelle.",
    objectives: [
      "Comprendre ce que l’IA générative sait faire — et ce qu’elle ne sait pas faire",
      "Utiliser l’IA pour concevoir, écrire, relire et corriger du code",
      "Concevoir des instructions (prompts) efficaces et vérifiables",
      "Découvrir l’intégration d’API de modèles dans une application",
      "Adopter les bons réflexes : qualité, sécurité et confidentialité des données",
    ],
    audience:
      "Développeurs débutants ou confirmés, étudiants en informatique et porteurs de projets techniques.",
  },
  {
    slug: "informatique-generale",
    number: "03",
    name: "Informatique générale",
    icon: "laptop",
    level: "Tous niveaux",
    summary:
      "Maîtriser les fondamentaux d’un ordinateur, des systèmes, des réseaux et de la sécurité au quotidien.",
    description:
      "Beaucoup de difficultés informatiques viennent d’un manque de bases. Ce parcours donne les repères essentiels pour utiliser sereinement un ordinateur, comprendre son environnement numérique et réagir face aux incidents courants.",
    objectives: [
      "Comprendre le matériel, le système d’exploitation et l’organisation des fichiers",
      "Utiliser les outils bureautiques et la messagerie professionnelle",
      "Comprendre les bases d’un réseau et d’une connexion internet",
      "Adopter les bons réflexes de sécurité et de sauvegarde",
      "Savoir diagnostiquer et décrire un problème informatique",
    ],
    audience:
      "Particuliers, nouveaux utilisateurs, employés administratifs et équipes non techniques.",
  },
  {
    slug: "outils-numeriques",
    number: "04",
    name: "Outils numériques",
    icon: "blocks",
    level: "Tous niveaux",
    summary:
      "Tirer le meilleur des outils du quotidien pour gagner en organisation, en visibilité et en productivité.",
    description:
      "Documents partagés, formulaires, tableaux de bord, visioconférence, gestion des tâches : les outils numériques sont nombreux. Ce parcours aide à choisir les bons, à les utiliser efficacement et à les faire collaborer entre eux.",
    objectives: [
      "Organiser ses documents et son travail dans le cloud",
      "Créer des formulaires et collecter des données proprement",
      "Construire des tableaux de bord simples pour suivre son activité",
      "Collaborer efficacement en ligne avec son équipe",
      "Découvrir les principes de l’automatisation sans coder",
    ],
    audience:
      "Entrepreneurs, associations, PME, équipes administratives et toute personne souhaitant s’organiser mieux.",
  },
  {
    slug: "initiation-aux-technologies",
    number: "05",
    name: "Initiation aux technologies",
    icon: "rocket",
    level: "Débutant",
    summary:
      "Comprendre les grandes technologies qui transforment le monde : web, cloud, données, intelligence artificielle et cybersécurité.",
    description:
      "Un parcours de culture technologique pour celles et ceux qui veulent comprendre sans coder : ce qui se cache derrière le web, le cloud, les données, l’IA ou la cybersécurité, et comment ces technologies transforment les métiers.",
    objectives: [
      "Comprendre le fonctionnement d’internet, du web et du cloud",
      "Découvrir ce qu’est une donnée, une base de données et un algorithme",
      "Comprendre les usages et les limites de l’intelligence artificielle",
      "Identifier les principales menaces et les bons réflexes de cybersécurité",
      "Repérer les opportunités du numérique dans son secteur d’activité",
    ],
    audience:
      "Curieux, étudiants, entrepreneurs, décideurs et équipes souhaitant monter en culture numérique.",
  },
];

export const academyFormats = [
  {
    title: "Ateliers pratiques",
    text: "Des sessions courtes et concrètes, centrées sur la manipulation d’outils réels et sur des cas pratiques issus de votre quotidien.",
    icon: "pencil",
  },
  {
    title: "Parcours accompagnés",
    text: "Un itinéraire progressif, avec des objectifs clairs, des exercices réguliers et des retours personnalisés sur vos réalisations.",
    icon: "route",
  },
  {
    title: "Programmes sur mesure",
    text: "Un contenu adapté à votre niveau, à votre métier et à vos outils : pour un particulier, une équipe ou une organisation.",
    icon: "settings",
  },
];

export const academyMethod = [
  {
    number: "01",
    title: "Diagnostic de départ",
    text: "Nous évaluons votre niveau, vos objectifs et vos contraintes afin de construire un parcours réellement adapté.",
  },
  {
    number: "02",
    title: "Parcours progressif",
    text: "Les notions sont introduites dans un ordre logique, avec des objectifs accessibles à chaque étape.",
  },
  {
    number: "03",
    title: "Pratique guidée",
    text: "On apprend en faisant : exercices, mini-projets et mise en situation accompagnée, avec des retours réguliers.",
  },
  {
    number: "04",
    title: "Autonomie durable",
    text: "L’objectif final est que vous sachiez utiliser vos nouvelles compétences seul, et continuer à progresser.",
  },
];

export const academyFaq = [
  {
    question: "Faut-il un niveau technique pour commencer ?",
    answer:
      "Non. Les parcours « Initiation aux technologies », « Outils numériques » et « Informatique générale » sont accessibles sans aucune connaissance technique. Les parcours de développement sont progressifs et précisent leur niveau requis.",
  },
  {
    question: "Les formations sont-elles disponibles à distance ?",
    answer:
      "Les modalités (présentiel, à distance ou mixte) sont définies avec vous selon votre localisation et vos contraintes. Contactez-nous pour en discuter.",
  },
  {
    question: "Proposez-vous des programmes pour les entreprises et les organisations ?",
    answer:
      "Oui. Nous concevons des programmes sur mesure pour les équipes : outils numériques, culture technologique, intelligence artificielle ou sensibilisation à la cybersécurité.",
  },
  {
    question: "Délivrez-vous des certificats ou des diplômes ?",
    answer:
      "MixPro Academy est un espace de formation et de transmission de compétences pratiques. Nous ne délivrons pas de diplôme d’État et ne communiquons pas de certification officielle à ce jour.",
  },
];
