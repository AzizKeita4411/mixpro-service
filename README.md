# MIXPRO-SERVICE — site vitrine officiel

Site vitrine **100 % statique** de MIXPRO-SERVICE : développement logiciel, intelligence artificielle, automatisation, réseaux informatiques, conseil technologique et formation.

> **Pas de backend, pas de base de données, pas de Supabase / Firebase, pas d’espace d’administration, pas de route API.**  
> Tout le contenu institutionnel vit dans `src/content/` et se modifie directement dans le code. Le build produit un dossier `out/` de fichiers HTML, CSS, JS et images, déployable sur n’importe quel hébergement statique.

---

## 1. Fiche technique

| Élément | Choix |
| --- | --- |
| Framework | Next.js 16.5.3 (App Router, export statique `output: "export"`) |
| Langage | TypeScript 5.9 |
| Styles | Tailwind CSS v4 (tokens dans `src/app/globals.css`) |
| Animations | Framer Motion 15 + animations CSS |
| Icônes | Lucide React + SVG de marques faits main (`SocialIcons.tsx`) |
| Polices | Auto-hébergées via `@fontsource-variable` (Sora, Manrope, JetBrains Mono) — aucun appel à Google Fonts |
| Images | Fichiers locaux dans `public/images/` (optimisation Next désactivée : `images.unoptimized`) |
| Rendu | 40 pages générées statiquement, `trailingSlash: true` (URL en `/`) |
| Mesure d’audience | Aucune par défaut ; Plausible Analytics optionnel et sans cookie |

### Identité visuelle — scène sombre cinématographique

L’ensemble du site est conçu sur une **scène sombre premium** : fond quasi noir `#04070f`, dégradés bleu nuit, halos orange discrets et motifs techniques animés (maillages de nœuds, orbites, circuits, grilles de données, code) dessinés en SVG/CSS.

- **Fond global** : `SiteBackdrop` (`src/components/ui/TechBackdrop.tsx`), monté une seule fois dans le layout `(site)`.
- **Fonds de section** : `TechBackdrop` (7 variantes : `network`, `orbit`, `grid`, `circuit`, `data`, `code`, `aurora`), avec une `seed` par section pour un rendu stable entre le serveur et le client. Il accepte `sticky` pour rester visible pendant le défilement d’une section longue.
- **Héros de pages internes** : `PageHero` superpose un voile dégradé (scrim) à gauche du motif pour que le texte reste parfaitement lisible tout en laissant le motif visible à droite.
- **Cartes** : `glass-card` (fond translucide, flou léger, liseré clair) — les motifs restent perceptibles en transparence.

### Palette

- Bleu nuit institutionnel : `#14213D` (déclinaison `navy-50` → `navy-950`, `navy-950` = `#070d1b`)
- Orange accent : `#F2933A` (déclinaison `accent-50` → `accent-800`)
- Fond de scène : `#04070f` ; `mist` = `#0c1730`
- Tokens sémantiques (pensés pour la scène sombre) : `ink` = `#f3f6fd` (texte principal), `ink-soft` = `#a9b8d4` (texte secondaire), `line` = `white/10` (séparateurs)
- `color-scheme: dark`, `themeColor` et manifest PWA sur `#04070f`

> Accessibilité : l’orange `#F2933A` (`accent-500`) est réservé aux grands textes, aux libellés techniques et aux boutons sur fond sombre. Les boutons orange portent un texte bleu nuit (`navy-950`). Le contraste du texte courant est assuré par `ink` / `ink-soft` sur les fonds sombres.

---

## 2. Démarrage

Prérequis : **Node.js ≥ 20.9** et npm.

```bash
npm install          # installe les dépendances
npm run dev          # serveur de développement → http://localhost:3000
npm run build        # génère le site statique dans ./out
npm run preview      # prévisualise ./out → http://localhost:4173
npm run lint         # analyse ESLint
npm run typecheck    # vérification TypeScript
```

Le build enchaîne automatiquement le script `postbuild` `scripts/flatten-segment-exports.mjs` (voir § 8). Le script `scripts/serve-out.mjs` reproduit localement le comportement d’un hébergement statique : redirection vers les URL avec slash final, en-têtes de cache et page `404.html` pour les adresses inconnues.

---

## 3. Configuration (variables d’environnement)

Copiez `.env.example` en `.env.local`, puis renseignez ce que vous souhaitez. **Toutes les variables sont optionnelles** : le site fonctionne sans aucune configuration.

> Les variables `NEXT_PUBLIC_*` sont **figées au moment du build** (`npm run build`) et donc publiques. N’y mettez jamais de secret (clé d’API privée, mot de passe…). Après toute modification, relancez `npm run build`.

| Variable | Rôle | Valeur par défaut | État |
| --- | --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | URL publique du site (canonical, OG, sitemap, robots) | `https://www.mixpro-service.com` | À adapter au domaine réel |
| `NEXT_PUBLIC_CONTACT_EMAIL` | E-mail affiché et utilisé par le formulaire | `contact@mixpro-service.com` | **Valeur par défaut sur le domaine du site — à confirmer** |
| `NEXT_PUBLIC_CONTACT_PHONE` | Téléphone affiché | *(vide)* | Volontairement vide |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Numéro WhatsApp (format international sans `+` ni espaces, ex. `2250102030405`) | *(vide)* | Volontairement vide |
| `NEXT_PUBLIC_CONTACT_ADDRESS` | Adresse postale | *(vide)* | Volontairement vide |
| `NEXT_PUBLIC_CONTACT_FORM_ENDPOINT` | URL d’un service de formulaire externe compatible JSON | *(vide)* | Volontairement vide |
| `NEXT_PUBLIC_SOCIAL_LINKEDIN` | Page LinkedIn | *(vide)* | Volontairement vide |
| `NEXT_PUBLIC_SOCIAL_FACEBOOK` | Page Facebook | *(vide)* | Volontairement vide |
| `NEXT_PUBLIC_SOCIAL_INSTAGRAM` | Compte Instagram | *(vide)* | Volontairement vide |
| `NEXT_PUBLIC_SOCIAL_X` | Compte X (Twitter) | *(vide)* | Volontairement vide |
| `NEXT_PUBLIC_SOCIAL_GITHUB` | Organisation / compte GitHub | *(vide)* | Volontairement vide |
| `NEXT_PUBLIC_SOCIAL_YOUTUBE` | Chaîne YouTube | *(vide)* | Volontairement vide |
| `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` | Domaine Plausible Analytics (ex. `mixpro-service.com`) | *(vide)* | Désactivé par défaut |

Les mêmes valeurs peuvent être saisies directement dans `src/content/site.ts` (objet `siteConfig`), qui reste la source de vérité si aucune variable n’est définie.

### Ce qui est volontairement vide (à compléter par MIXPRO-SERVICE)

Aucune coordonnée, aucun chiffre et aucune information légale n’ont été inventés. Les champs suivants sont **intentionnellement laissés vides** et l’interface s’adapte (masquage ou mention « à compléter ») :

- **Coordonnées** : téléphone, WhatsApp, adresse postale, réseaux sociaux.
- **Formulaire** : `NEXT_PUBLIC_CONTACT_FORM_ENDPOINT` (sans lui, le formulaire bascule sur WhatsApp s’il est configuré, sinon sur la messagerie du visiteur via `mailto:`).
- **Mentions légales** (`siteConfig.legal` dans `src/content/site.ts`) : `registration` (RCCM / SIRET / immatriculation), `capital`, `address` (siège social), `hostName`, `hostAddress`, `hostPhone` (hébergeur), `jurisdiction` (droit applicable). Sur la page Mentions légales, ces éléments apparaissent en surbrillance « à compléter » et un encadré l’explique honnêtement.
- **Analytics** : `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` (aucun script de suivi chargé par défaut).
- **E-mail** : `contact@mixpro-service.com` est une valeur par défaut construite sur le domaine du site ; remplacez-la par l’adresse réellement relevée.

### Modifier les textes légaux

Les trois documents (mentions légales, politique de confidentialité, conditions générales) sont générés depuis `src/content/legal.ts`. La date de dernière mise à jour est la constante `LEGAL_UPDATED_AT`. Les champs vides de `siteConfig.legal` y sont remplacés automatiquement par « à compléter ».

---

## 4. Le formulaire de contact

Le formulaire est **entièrement côté client** : aucune donnée n’est stockée sur le site. Il collecte **Nom complet**, **E-mail**, **Téléphone** (optionnel), **Entreprise / organisation** (optionnel), **Service recherché**, **Description du projet**, avec case de consentement, validation en français, piège anti-robot (honeypot) et messages accessibles.

Trois modes d’acheminement, par ordre de priorité :

1. **Service de formulaire externe** — si `NEXT_PUBLIC_CONTACT_FORM_ENDPOINT` est renseigné. Le formulaire envoie un `POST` JSON (`name`, `email`, `phone`, `company`, `service`, `message`, `_replyto`, `_subject`, `page`) et considère toute réponse HTTP 2xx comme un succès.
   - **Formspree** : `https://formspree.io/f/xxxxxxxx`
   - **Web3Forms** : `https://api.web3forms.com/submit` (ajoutez votre `access_key` dans la charge utile si votre fournisseur l’exige — voir `ContactForm.tsx`).
   - **Basin** : `https://usebasin.com/f/xxxxxxxx`
2. **WhatsApp** — si aucun endpoint n’est configuré mais que `NEXT_PUBLIC_WHATSAPP_NUMBER` l’est : ouverture de `wa.me` dans un nouvel onglet avec le message prérempli. Le bouton WhatsApp n’apparaît **que** si le numéro est renseigné (en-tête, menu mobile, pied de page, CTA, pages détail).
3. **Messagerie du visiteur** — sinon : ouverture de `mailto:` prérempli vers l’e-mail configuré.

En cas d’échec du service externe, un message d’erreur s’affiche, les réponses sont conservées et des solutions de repli (WhatsApp ou e-mail) sont proposées.

**Préremplissage par l’URL** : les liens `?service=<slug>&secteur=<slug>&parcours=<slug>` (utilisés par les pages Expertises, Secteurs, Academy) présélectionnent le service et préfixent la description.

> Si vous changez de fournisseur de formulaire, pensez à autoriser son domaine dans la Content-Security-Policy (`connect-src` et `form-action`) de `public/_headers` et de `nginx.conf.example`.

---

## 5. Modifier les contenus

Tout le contenu éditorial est centralisé dans `src/content/`. Aucune base de données, aucune interface d’administration : on modifie le fichier TypeScript, puis on relance `npm run build`.

| Fichier | Contenu |
| --- | --- |
| `src/content/site.ts` | Nom, slogan, URL, coordonnées, réseaux sociaux, informations légales, fondateur (nom, rôle, photo), navigation, technologies |
| `src/content/expertises.ts` | 4 pôles et 10 domaines d’expertise (description, prestations, applications concrètes, technologies, méthode, FAQ, solution liée) |
| `src/content/solutions.ts` | 5 produits : KOPAR, FACTURO, OMNIA AI, Gestion Colombophile Sénégal (en ligne) et LIFELINK (concept en développement) — statut, catégorie, visuel, fiche, points clés, filtres |
| `src/content/sectors.ts` | 10 secteurs d’activité |
| `src/content/process.ts` | 4 étapes de la méthode, 5 raisons, chiffres clés (04 pôles, 10 expertises, 05 produits dont 4 en ligne, 10 secteurs) |
| `src/content/academy.ts` | 5 parcours, 3 formats, méthode pédagogique, FAQ |
| `src/content/about.ts` | Histoire, mission, vision, 6 valeurs, 4 piliers d’approche, engagement africain |
| `src/content/posts.ts` | 3 articles d’actualité (Markdown léger, rendu par `src/lib/markdown.tsx`) |
| `src/content/legal.ts` | Mentions légales, politique de confidentialité, conditions générales |

### Règles éditoriales à respecter

- **Réalisations en ligne** (statut `live`) : **KOPAR** ([kopar.site](https://kopar.site)), **FACTURO** ([facturo.azizkeita4411.workers.dev](https://facturo.azizkeita4411.workers.dev/)), **OMNIA AI** ([omnia-ai.azizkeita4411.workers.dev](https://omnia-ai.azizkeita4411.workers.dev/)) et **Gestion Colombophile Sénégal** ([gestion-colombophile-senegal.azizkeita4411.workers.dev](https://gestion-colombophile-senegal.azizkeita4411.workers.dev/)). Leurs informations proviennent uniquement de leurs sites officiels respectifs. Chaque produit en ligne relève de ses propres conditions d’utilisation ; le site MIXPRO-SERVICE ne facture ni n’héberge ces services.
- **LIFELINK** est le seul **concept en développement** (statut `concept`) : toujours le présenter comme tel, sans promesse de date de lancement ni de fonctionnalité.
- **Ne pas inventer** de références clients, témoignages, statistiques, diplômes, certifications, coordonnées, délais de réponse ou promesses de service. Les chiffres affichés (04 / 10 / 05 / 10) sont des compteurs internes au site.
- **MixPro Academy** est un espace de formation et de transmission de compétences pratiques ; aucun diplôme d’État ni certification officielle n’est délivré à ce jour (la mention figure sur le site).

### Ajouter un domaine d’expertise, un produit ou un article

- **Expertise** : ajouter un objet dans `src/content/expertises.ts` (le slug doit être unique et cohérent avec `expertiseSlugs` du pôle). La page `/expertises/<slug>/`, le menu ancré, le sitemap et les JSON-LD sont générés automatiquement.
- **Produit / projet** : ajouter un objet dans `src/content/solutions.ts` avec `kind: "realisation"` ou `"concept"`, `status: "live"` ou `"concept"`. Les pages `/solutions/<slug>/` et `/realisations/<slug>/` sont générées automatiquement. Un visuel est attendu dans `public/images/`.
- **Article** : ajouter un objet dans `src/content/posts.ts` (`slug`, `title`, `excerpt`, `date` au format `AAAA-MM-JJ`, `category`, `accent`, `author`, `readingTime`, contenu Markdown). Le rendu Markdown gère `##`, `###`, listes, citations, gras, code inline et liens.

### Identité visuelle

- **Logo** : composant `src/components/ui/Logo.tsx` (emblème circulaire bleu nuit, anneau dégradé bleu → orange, monogramme « M » blanc + « P » orange, wordmark MIX / PRO / SERVICE). L’icône du site est `src/app/icon.svg` (copiée dans `public/icon.svg`).
- **Photo du fondateur** : `public/images/fondateur.jpg` (photo officielle d’Abdou Aziz Keita, 871 × 1080). Pour la remplacer, déposez un portrait au même format ou ajustez `width` / `height` / `object-position` dans `src/app/(site)/a-propos/page.tsx`.
- **Images des produits** (`public/images/`) :
  - `kopar-og.png` — visuel officiel KOPAR (1200 × 630, affiché en `contain`) ;
  - `facturo-cover.jpg`, `omnia-ai-cover.jpg`, `colombophile-cover.jpg` — captures de la page d’accueil de chaque produit en ligne (1440 × 900, JPEG) ;
  - `lifelink-cover.svg` — illustration conceptuelle de LIFELINK (1200 × 750).
  - Les dimensions, le mode d’ajustement (`coverFit`) et la légende de chaque visuel sont déclarés dans `src/content/solutions.ts` (`coverWidth`, `coverHeight`, `coverFit`, `coverCaption`).
- **Image de partage (Open Graph)** : `public/og-image.png` (1200 × 630), utilisée par défaut pour toutes les pages.
- **Icônes PWA / Apple** : `public/icons/icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `apple-touch-icon.png` (générées à partir de l’emblème).

---

## 6. Arborescence des pages

| URL | Page |
| --- | --- |
| `/` | Accueil : hero, bandeau technologies, 4 pôles, solutions, 5 raisons, 10 secteurs, méthode, réalisations filtrables, Academy, CTA |
| `/a-propos/` | Histoire, mission & vision, fondateur (photo + biographie), 6 valeurs, approche, engagement africain |
| `/expertises/` | 10 domaines détaillés en blocs ancrés avec navigation collante (scroll-spy) + FAQ |
| `/expertises/<slug>/` | Fiche complète d’un domaine (prestations, applications, méthode, FAQ, technologies, solution liée) — 10 pages |
| `/solutions/` | Catalogue des 5 produits (KOPAR, FACTURO, OMNIA AI, Gestion Colombophile Sénégal en ligne ; LIFELINK en concept) |
| `/solutions/<slug>/` | Fiche produit / concept (visuel légendé, statut, fiche signalétique, points clés, expertise liée) — 5 pages |
| `/realisations/` | KOPAR mis en avant + catalogue filtrable par catégorie et par nature (réalisations en ligne / concept en développement) |
| `/realisations/<slug>/` | Fiche projet (même contenu que la fiche solution, canonicalisée vers `/solutions/<slug>/`) — 5 pages |
| `/academy/` | Formats, 5 parcours, méthode pédagogique, FAQ |
| `/actualites/` | Journal (3 articles) |
| `/actualites/<slug>/` | Article + suggestions de lecture — 3 pages |
| `/contact/` | Formulaire, coordonnées directes, déroulé, FAQ |
| `/mentions-legales/` | Mentions légales |
| `/politique-de-confidentialite/` | Politique de confidentialité |
| `/conditions-generales/` | Conditions générales d’utilisation |
| `404.html` | Page introuvable personnalisée (servie automatiquement en cas d’URL inconnue) |

Fichiers générés : `sitemap.xml`, `robots.txt`, `manifest.webmanifest`, `icon.svg`.

---

## 7. SEO & accessibilité

- **Métadonnées par page** via `buildMetadata()` (`src/lib/seo.ts`) : titre, description, mots-clés, canonical, Open Graph, Twitter Card, image 1200 × 630.
- **JSON-LD** : `Organization`, `WebSite` (layout racine), `WebPage` / `CollectionPage` / `AboutPage` / `ContactPage`, `Service`, `CreativeWork`, `Blog`, `BlogPosting`, `FAQPage`, `BreadcrumbList` (fil d’Ariane), `ItemList` (parcours Academy).
- **Sémantique** : un seul `<h1>` par page, sections et articles balisés, `aria-current`, `aria-expanded`, onglets et filtres accessibles au clavier, lien d’évitement « Aller au contenu », labels associés aux champs, messages d’erreur en `role="alert"`.
- **Animations** : respect de `prefers-reduced-motion` (Framer Motion et CSS).
- **Polices auto-hébergées** : aucun appel externe (RGPD-friendly, pas de consentement cookies nécessaire).

---

## 8. Déploiement

Le dossier à publier est **`out/`** (créé par `npm run build`). Les URL se terminent par un slash (`/expertises/`).

### Cloudflare Pages

- Commande de build : `npm run build`
- Répertoire de sortie : `out`
- Variables : ajoutez les `NEXT_PUBLIC_*` dans *Settings → Environment variables* (production **et** preview) avant le build.
- `public/_headers` est copié dans `out/` et appliqué automatiquement (sécurité, CSP, cache).

### Netlify

- Build command : `npm run build` — Publish directory : `out`
- Même fichier `_headers` reconnu nativement. Variables d’environnement dans *Site configuration → Environment variables*.

### Vercel

- Import du dépôt, framework détecté automatiquement (Next.js). L’export statique fonctionne sans configuration supplémentaire ; ajoutez les variables `NEXT_PUBLIC_*`.

### VPS Linux (Nginx)

```bash
npm ci
npm run build
sudo rsync -a --delete out/ /var/www/mixpro-service/
# Copiez nginx.conf.example vers /etc/nginx/sites-available/mixpro-service
# (ajustez root /var/www/mixpro-service et server_name), activez le site, puis :
sudo nginx -t && sudo systemctl reload nginx
sudo certbot --nginx -d mixpro-service.com -d www.mixpro-service.com
```

`nginx.conf.example` inclut : compression gzip, cache long pour `/_next/static/`, en-têtes de sécurité, CSP et gestion du 404.

> **Correctif Windows (automatique).** Avec Next.js 16.5.3 sur Windows, l’export statique écrit les charges utiles de préchargement RSC dans des sous-dossiers imbriqués (`out/<route>/__next.<segment>/…`) au lieu de fichiers plats (`out/<route>/__next.<segment>.<route>.__PAGE__.txt`). En production, ces requêtes tombaient en 404. Le script `scripts/flatten-segment-exports.mjs`, déclaré en `postbuild`, aplatit ces fichiers après chaque `npm run build` ; il ne fait rien sur Linux/macOS. Si vous déployez avec une autre commande que `npm run build`, pensez à exécuter `node scripts/flatten-segment-exports.mjs` après l’export.

### Docker

```bash
docker build \
  --build-arg NEXT_PUBLIC_SITE_URL=https://www.mixpro-service.com \
  --build-arg NEXT_PUBLIC_CONTACT_FORM_ENDPOINT=https://formspree.io/f/xxxxxxxx \
  -t mixpro-service .
docker run -d --name mixpro-service -p 8080:80 --restart unless-stopped mixpro-service
```

L’image finale est basée sur `nginx:alpine` et sert le site statique (pas de Node en production). Les variables `NEXT_PUBLIC_*` doivent être passées en `--build-arg`.

### Après la mise en ligne

1. Vérifiez que `NEXT_PUBLIC_SITE_URL` correspond au domaine réellement utilisé (sinon canonical, OG et sitemap pointeront vers le mauvais domaine).
2. Déclarez `sitemap.xml` dans Google Search Console / Bing Webmaster Tools.
3. Testez le formulaire de contact (envoi réel) et les liens `mailto:` / WhatsApp.
4. Complétez les champs légaux et coordonnées listés au § 3.

---

## 9. Sécurité & vie privée

- Aucune base de données, aucun cookie, aucun traceur par défaut.
- Aucun script tiers chargé, sauf Plausible Analytics si `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` est renseigné (sans cookie).
- `public/_headers` et `nginx.conf.example` définissent : `Content-Security-Policy`, `Strict-Transport-Security`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy`.
- La CSP autorise `'unsafe-inline'` pour les scripts et styles, car l’export statique de Next.js injecte de petits scripts en ligne sans nonce. Si vous ajoutez un service (formulaire, analytics, police externe), mettez la CSP à jour en conséquence.
- Les URL externes configurées (réseaux sociaux, endpoint de formulaire) sont validées (`safeExternalUrl`) pour n’accepter que `http(s)`.
- Le contenu Markdown des articles est rendu sans injection de HTML brut.

---

## 10. Structure du projet

```text
mixpro/
├─ public/
│  ├─ _headers                 # En-têtes Cloudflare Pages / Netlify (CSP, cache…)
│  ├─ icon.svg                 # Icône vectorielle du site
│  ├─ og-image.png             # Image de partage 1200 × 630
│  ├─ icons/                   # Icônes PWA & Apple
│  └─ images/                  # fondateur.jpg, kopar-og.png, facturo-cover.jpg, omnia-ai-cover.jpg, colombophile-cover.jpg, lifelink-cover.svg
├─ scripts/
│  ├─ flatten-segment-exports.mjs  # postbuild : aplatit les payloads RSC (correctif Windows)
│  └─ serve-out.mjs                # Serveur de prévisualisation du dossier out/
├─ src/
│  ├─ app/
│  │  ├─ (site)/               # Toutes les pages publiques + layout, template, header, footer
│  │  ├─ layout.tsx            # Racine : polices, métadonnées globales, JSON-LD
│  │  ├─ not-found.tsx         # Page 404 personnalisée
│  │  ├─ icon.svg, robots.ts, sitemap.ts, manifest.ts
│  │  └─ globals.css           # Tokens Tailwind v4, classes utilitaires, animations
│  ├─ components/
│  │  ├─ contact/              # ContactForm (client)
│  │  ├─ expertises/           # ExpertisesNav (scroll-spy)
│  │  ├─ home/                 # Sections de la page d’accueil
│  │  ├─ layout/               # Header, Footer, BackToTop, Analytics
│  │  ├─ legal/                # LegalPage (gabarit des pages légales)
│  │  ├─ posts/                # PostCard
│  │  ├─ sections/             # CtaSection, PortfolioGrid
│  │  ├─ seo/                  # JsonLd
│  │  ├─ solutions/            # ProductCard, ProductDetail
│  │  └─ ui/                   # Button, Logo, PageHero (scrim), TechBackdrop (SiteBackdrop + motifs), Reveal, Accordion, Icon, SocialIcons…
│  ├─ content/                 # TOUT le contenu éditorial (voir § 5)
│  └─ lib/                     # seo.ts, utils.ts, markdown.tsx
├─ Dockerfile / .dockerignore
├─ nginx.conf.example
├─ next.config.ts
├─ eslint.config.mjs
├─ postcss.config.mjs
├─ tsconfig.json
├─ .env.example
└─ README.md
```

---

## 11. Points de vigilance avant mise en production

- [ ] Remplacer `NEXT_PUBLIC_SITE_URL` par le domaine définitif.
- [ ] Confirmer (ou remplacer) l’adresse `contact@mixpro-service.com`.
- [ ] Configurer au moins un canal fiable pour le formulaire : endpoint externe, WhatsApp ou boîte e-mail relevée.
- [ ] Compléter `siteConfig.legal` (immatriculation, siège, hébergeur, juridiction).
- [ ] Ajouter téléphone, WhatsApp, adresse et réseaux sociaux si souhaité.
- [ ] Vérifier les textes légaux avec un conseil compétent (le contenu fourni est un modèle de base, sans garantie juridique).
- [ ] Remplacer ou valider la photo du fondateur et les visuels produits.
- [ ] Tester le site sur mobile, tablette et ordinateur (menu, filtres, formulaire, 404).
- [ ] Mettre à jour la CSP si vous utilisez un autre service de formulaire ou un autre outil d’analyse.

---

© MIXPRO-SERVICE. Tous droits réservés. — « L’innovation technologique au service de vos ambitions. »
