export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  accent: "orange" | "violet" | "emerald";
  date: string;
  readingTime: string;
  author: string;
  content: string;
};

export const posts: Post[] = [
  {
    slug: "kopar-gestion-commerciale-boutiques-commerces",
    title: "KOPAR : une gestion commerciale pensée pour les boutiques et les commerces",
    excerpt:
      "Caisse, stock, ventes à crédit, dépenses et rapports : retour sur la vision de KOPAR, notre logiciel SaaS de gestion commerciale désormais en ligne.",
    category: "Produit",
    accent: "emerald",
    date: "2026-11-18",
    readingTime: "4 min",
    author: "Équipe MIXPRO-SERVICE",
    content: `Chez MIXPRO-SERVICE, nous concevons des outils numériques à partir de situations réelles. **KOPAR** en est l’illustration la plus aboutie : un logiciel SaaS de gestion commerciale destiné aux boutiques et aux commerces, disponible en ligne sur [kopar.site](https://kopar.site).

## Un constat de terrain

Tenir une boutique demande déjà beaucoup d’énergie. Entre le comptoir, les clients, les fournisseurs et les imprévus, la gestion quotidienne repose souvent sur un cahier, une calculatrice et beaucoup de mémoire.

Très vite, plusieurs difficultés apparaissent :

- les crédits clients s’accumulent et les relances sont oubliées ;
- une rupture de stock est découverte au moment où le client demande le produit ;
- le soir, il est difficile de savoir ce que la journée a réellement rapporté ;
- les encaissements en espèces, par Wave ou par Orange Money se mélangent.

KOPAR est né pour répondre à ces situations très concrètes, avec une application accessible depuis un navigateur, sur ordinateur comme sur téléphone.

## Ce que fait KOPAR aujourd’hui

KOPAR réunit dans une seule application les fonctions essentielles de la gestion d’un commerce :

- **La caisse** : recherche d’un produit, ajout au panier, choix du mode de paiement, enregistrement de la vente, déduction du stock et impression d’un reçu au format ticket 80 mm.
- **Le stock** : entrées, sorties, pertes, inventaires et seuils d’alerte, avec l’historique des mouvements par produit.
- **Les clients et les dettes** : solde de chaque client, acompte, échéance, remboursements partiels et reste à payer.
- **Les rapports** : chiffre d’affaires, marge brute, dépenses et bénéfice estimé sur la période de votre choix, avec export CSV.
- **L’équipe** : des rôles distincts — propriétaire, gérant, caissier, gestionnaire de stock — pour que chacun accède à ce qui le concerne.
- **Le multi-boutique** : selon la formule choisie, jusqu’à trois points de vente avec un tableau de bord groupé.

Les montants, les reçus et les rapports sont exprimés en **FCFA**, avec une interface entièrement en français. L’application s’installe sur l’écran d’accueil du téléphone, et la caisse peut continuer à fonctionner hors connexion après une première ouverture en ligne.

## Une approche produit, pas seulement un projet

KOPAR illustre notre façon de travailler : partir d’un usage réel, construire une première version utile, puis l’améliorer au contact des utilisateurs. Un logiciel de gestion n’a de valeur que s’il est réellement utilisé au quotidien, y compris dans les moments de forte affluence.

C’est aussi la raison pour laquelle nous avons choisi un modèle SaaS : des mises à jour continues, aucun logiciel à installer, et une tarification accessible avec une formule d’essai gratuite de 30 jours pour les nouvelles boutiques.

## Découvrir KOPAR

KOPAR est le nouveau nom de SamaBusiness : l’application, les comptes et les données restent les mêmes. Pour découvrir les fonctionnalités en détail, les formules et les conditions d’inscription, rendez-vous sur [kopar.site](https://kopar.site).

Vous souhaitez échanger sur un projet de logiciel de gestion ou de plateforme SaaS ? [Parlons-en](/contact/).`,
  },
  {
    slug: "intelligence-artificielle-en-entreprise-par-ou-commencer",
    title: "Intelligence artificielle en entreprise : par où commencer sans se tromper",
    excerpt:
      "L’IA est partout dans les discours. Pour autant, par où commencer lorsqu’on dirige une PME, un commerce ou une organisation ? Nos repères pour choisir un premier cas d’usage utile.",
    category: "Intelligence artificielle",
    accent: "orange",
    date: "2026-10-09",
    readingTime: "5 min",
    author: "Équipe MIXPRO-SERVICE",
    content: `L’intelligence artificielle suscite autant d’enthousiasme que d’interrogations. Entre les démonstrations spectaculaires et les promesses de transformation complète, il n’est pas toujours facile de savoir ce que l’IA peut réellement apporter à une organisation.

Notre conviction est simple : **l’IA n’a de valeur que si elle résout un problème concret**. Voici quelques repères pour aborder le sujet sereinement.

## Partir du problème, pas de la technologie

La question n’est pas « comment utiliser l’IA ? », mais « quelles tâches coûtent du temps, génèrent des erreurs ou retardent nos clients ? ». Les bons candidats sont souvent des activités répétitives et documentaires :

- rechercher une information dans une documentation dispersée ;
- résumer un dossier, un contrat ou un compte rendu ;
- classer et qualifier des demandes entrantes ;
- rédiger une première version d’une réponse ou d’un contenu ;
- extraire des données utiles de documents ou d’images.

Dans chacun de ces cas, l’IA ne remplace pas le jugement humain : elle accélère la préparation du travail et laisse la décision à vos équipes.

## Choisir un premier cas d’usage mesurable

Mieux vaut un seul cas d’usage bien choisi que cinq projets lancés en même temps. Pour le sélectionner, posez-vous quelques questions simples :

- Le problème est-il fréquent et bien identifié ?
- Le bénéfice attendu est-il observable (temps gagné, délais réduits, erreurs évitées) ?
- Les données nécessaires sont-elles disponibles et de qualité suffisante ?
- Une erreur de l’IA aurait-elle des conséquences graves ? Si oui, une validation humaine est indispensable.

Un premier projet réussi crée la confiance et permet d’envisager sereinement les suivants.

## Protéger ses données

L’intégration de l’IA soulève des questions légitimes de confidentialité. Avant de transmettre des informations à un modèle, il faut vérifier :

- quelles données sont réellement nécessaires au traitement ;
- où elles sont hébergées et comment elles sont conservées ;
- si le fournisseur les utilise pour entraîner ses modèles ;
- qui, en interne, peut accéder aux outils et aux résultats.

Les réponses à ces questions doivent guider le choix des outils au moins autant que leurs performances.

## Garder l’humain dans la boucle

Un système d’IA peut se tromper, parfois avec assurance. Pour les tâches sensibles — engagements commerciaux, décisions financières, informations médicales ou juridiques —, une validation humaine reste indispensable. Il faut aussi prévoir des garde-fous : sources consultables, traçabilité des échanges et possibilité de corriger le résultat.

## Commencer petit, itérer

La démarche que nous recommandons chez MIXPRO-SERVICE est progressive :

1. **Cadrer** un cas d’usage précis et mesurable.
2. **Prototyper** rapidement sur vos données réelles.
3. **Évaluer** la qualité des résultats et l’adhésion des équipes.
4. **Intégrer** la brique d’IA dans vos outils quotidiens.
5. **Suivre** l’usage et améliorer le système dans le temps.

L’intelligence artificielle n’est pas une baguette magique : c’est un ensemble d’outils puissants qui donnent le meilleur d’eux-mêmes lorsqu’ils sont intégrés avec méthode, prudence et proximité avec le terrain.

Vous souhaitez identifier un premier cas d’usage de l’IA dans votre activité ? [Échangeons sur votre projet](/contact/?service=intelligence-artificielle).`,
  },
  {
    slug: "cybersecurite-reflexes-essentiels-tpe-pme",
    title: "Cybersécurité : les réflexes essentiels pour les TPE et PME",
    excerpt:
      "Pas besoin d’un budget illimité pour réduire considérablement les risques numériques. Voici les gestes prioritaires que nous recommandons à toute organisation.",
    category: "Cybersécurité",
    accent: "violet",
    date: "2026-09-17",
    readingTime: "4 min",
    author: "Équipe MIXPRO-SERVICE",
    content: `Beaucoup de dirigeants pensent que leur structure est « trop petite pour intéresser les attaquants ». C’est une erreur fréquente. La plupart des incidents ne visent pas une entreprise en particulier : ils exploitent automatiquement des faiblesses courantes — un mot de passe réutilisé, un logiciel non mis à jour, une sauvegarde jamais testée.

La bonne nouvelle : **quelques réflexes simples réduisent considérablement le risque**. Les voici, classés par priorité.

## 1. Renforcer les accès

La grande majorité des intrusions commence par un identifiant compromis. Activez l’**authentification à deux facteurs** sur les boîtes e-mail, les espaces bancaires et les outils métiers. Utilisez des mots de passe longs et uniques, idéalement gérés par un gestionnaire de mots de passe. Ne partagez jamais un compte entre plusieurs personnes : chaque utilisateur doit avoir le sien.

## 2. Mettre à jour régulièrement

Les mises à jour corrigent des failles de sécurité connues. Activez les mises à jour automatiques pour les systèmes d’exploitation, les navigateurs, les logiciels métiers et les équipements réseau. Un poste laissé sans mise à jour pendant des mois est une porte ouverte.

## 3. Sauvegarder selon la règle 3-2-1

Une sauvegarde n’est utile que si elle peut être restaurée. Appliquez la règle **3-2-1** : au moins trois copies de vos données, sur deux supports différents, dont une copie hors ligne ou délocalisée. Testez régulièrement la restauration : c’est le seul moyen de savoir que vos sauvegardes fonctionnent vraiment.

## 4. Appliquer le principe du moindre privilège

Chaque collaborateur n’a besoin que des accès nécessaires à son travail. Un stagiaire ou un prestataire n’a pas à accéder aux mêmes dossiers que le dirigeant. Lorsqu’une personne quitte l’organisation, ses comptes doivent être désactivés le jour même.

## 5. Sensibiliser les équipes

La plupart des attaques par hameçonnage exploitent la confiance et l’urgence : un faux message de la banque, un faux fournisseur, une prétendue facture impayée. Apprenez à vos équipes à vérifier l’adresse de l’expéditeur, à ne pas cliquer sur les liens suspects et à signaler tout message douteux. Mieux vaut un signalement de trop qu’un clic de trop.

## 6. Préparer la réaction

Que faire si un poste est infecté ou si un compte est compromis ? Ayez une conduite à tenir simple : isoler l’appareil du réseau, changer les mots de passe concernés depuis un autre appareil sain, ne pas payer de rançon, conserver les preuves et appeler un professionnel. Réagir vite limite l’ampleur des dégâts.

## Et ensuite ?

Une fois ces réflexes en place, un **audit de sécurité** permet d’aller plus loin : revue des accès, configuration des équipements, segmentation du réseau, politique de sauvegarde et plan de reprise. La cybersécurité n’est pas un projet ponctuel : c’est une hygiène de tous les instants.

Vous souhaitez évaluer le niveau de sécurité de votre organisation ? [Demandez un diagnostic](/contact/?service=cybersecurite).`,
  },
];

export const postsBySlug = Object.fromEntries(
  posts.map((post) => [post.slug, post]),
) as Record<string, Post>;

export function formatPostDate(isoDate: string) {
  return new Intl.DateTimeFormat("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${isoDate}T12:00:00Z`));
}
