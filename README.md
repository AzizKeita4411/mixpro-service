# Mix Pro Service — Site web

**Livrable Phase 1** : site vitrine complet, autonome, prêt à publier.
Un seul fichier : `index.html`. Aucune dépendance à installer.

---

## Ce qui est livré et fonctionne

| Élément | État |
|---|---|
| 9 pages (Accueil, À propos, Services, Direction, Réalisations, Tarifs, Blog, Devis, Contact) | ✅ routage par URL `#/page` |
| 12 fiches service détaillées (bénéfices, technologies, déroulement, FAQ) | ✅ en modale |
| Générateur de devis avec calcul en direct + export PDF imprimable | ✅ référence auto `MPS-2026-XXXX` |
| Bilingue Français / Anglais | ✅ bascule instantanée, 0 clé manquante |
| Mode sombre / clair | ✅ |
| Fond animé « maillage réseau » réagissant au curseur | ✅ Canvas natif |
| Filtres réalisations, recherche blog, compteurs animés, révélation au défilement | ✅ |
| Grille tarifaire 4 packs + FAQ | ✅ |
| Carte Mbour, WhatsApp flottant, formulaire de contact | ✅ |
| SEO : meta, Open Graph, Schema.org `ProfessionalService` | ✅ |
| Accessibilité : focus clavier visible, `prefers-reduced-motion` respecté | ✅ |
| Responsive mobile / tablette / desktop | ✅ |

## Mise en ligne immédiate

1. Déposer `index.html` sur Vercel, Netlify ou n'importe quel hébergement mutualisé.
2. Pointer le nom de domaine.

C'est tout — pas de build, pas de serveur.

---

## Points à valider par la direction avant publication

- **Chiffres du bandeau statistiques** : 127 projets / 64 clients / 7 ans / 92 % de renouvellement sont des **valeurs à confirmer ou corriger**.
- **Réalisations** : les 8 projets sont décrits de façon générique (« Groupe scolaire privé, Mbour »). À remplacer par de vraies références, avec accord écrit des clients cités.
- **Doublon de titre** : Abdoul Aziz Keïta et Moussa Théodore Diouf portent tous deux le titre de COO dans la source. À arbitrer (ex. COO / Directeur des opérations terrain).
- **Adresse e-mail** : `azizkeita4411@gmail.com` est une adresse personnelle. Une adresse `contact@mixproservice.sn` renforcerait nettement la crédibilité commerciale.
- **Tarifs** : les montants en FCFA sont des ordres de grandeur cohérents avec le marché sénégalais, à valider avant publication.
- **Logo** : le monogramme MPS remplace le logo. Fournir le fichier vectoriel pour substitution.

---

## Phase 2 — Backend et tableau de bord (à lancer sur validation)

Ce qui figure au cahier des charges et ne peut pas vivre dans un fichier statique :

- Migration vers **Next.js + TypeScript + Tailwind**
- **PostgreSQL + Prisma** : services, portfolio, articles, demandes de devis, clients, factures
- **Firebase Auth** pour l'accès administrateur, **Firebase Storage** pour les médias
- Tableau de bord : gestion services, portfolio, blog, messages, devis, utilisateurs, statistiques, factures, newsletter, notifications
- **EmailJS / Resend** pour l'envoi réel des formulaires
- Génération PDF côté serveur, paiement en ligne, système de tickets, chat IA, prise de rendez-vous
- Three.js / React Three Fiber pour le hero 3D si la direction le souhaite au-delà du maillage actuel

Charge estimée Phase 2 : 6 à 8 semaines de développement.

---

Document préparé pour la Direction Générale de POWER CORPORATION SA.
