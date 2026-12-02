# Architecture — CalmTechnology-Website (`v0.1.0.1`)

## 1. Principes directeurs

- **Statique pur** : génération HTML/CSS/JS/XML statique via Astro (`output: 'static'`), hébergée sans serveur sur GitHub Pages (`https://calmtechnology-ch.github.io/`).
- **Zéro framework frontend** : pas de React, Vue ou Svelte ; uniquement des composants `.astro`, du CSS moderne avec variables personnalisées et un script natif minimal (~20 lignes) pour le thème clair/sombre et le menu mobile.
- **Séparation données / présentation** : les projets sont stockés en JSON (`src/data/projects/`) et les articles en Markdown (`src/content/articles/`).
- **Transparence et confidentialité** :
  - Tout projet avec `"public": false` est exclu de la génération du site.
  - Tout article avec `draft: true` est exclu des builds de production (`import.meta.env.PROD`) et du `sitemap.xml`.
  - **Attention** : le dépôt GitHub étant public, `draft: true` et `public: false` ne masquent pas les fichiers dans le code source Git — aucun secret ni contenu confidentiel ne doit y être stocké.

## 2. Arborescence du projet

```text
CalmTechnology-Website/
├── .agents/
│   └── skills/
│       └── calmtechnology-publish/   # Skill local Antigravity + script check_article.mjs
├── .github/
│   └── workflows/
│       └── deploy.yml                # Déploiement GitHub Pages (withastro/action@v6)
├── public/
│   ├── .nojekyll                     # Désactive Jekyll sur GitHub Pages
│   ├── favicon.svg                   # Emblème SVG CalmTechnology
│   └── robots.txt                    # Règles d'indexation et lien sitemap.xml
├── reports/
│   ├── INITIAL_AUDIT.md
│   ├── PROJECT_CATALOG_AUDIT.md
│   ├── VALIDATION_REPORT.md
│   └── RELEASE_READINESS.md
├── templates/
│   ├── article-template-fr.md        # Modèle réutilisable d'article FR
│   └── article-template-en.md        # Modèle réutilisable d'article EN
├── src/
│   ├── components/
│   │   ├── ArticleCard.astro         # Carte d'aperçu d'article
│   │   ├── CategoryPageView.astro    # Vue réutilisable pour les 4 catégories
│   │   ├── Footer.astro              # Pied de page
│   │   ├── Header.astro              # Navigation, sélecteur FR/EN, thème, menu mobile
│   │   └── ProjectCard.astro         # Carte projet (version, licence, validation, GitHub)
│   ├── content/
│   │   └── articles/
│   │       ├── fr/                   # Articles Markdown en français
│   │       └── en/                   # Articles Markdown en anglais
│   ├── data/
│   │   └── projects/                 # Un fichier JSON par projet (*.json)
│   ├── i18n/
│   │   └── ui.ts                     # Dictionnaires FR/EN et utilitaires de routage
│   ├── layouts/
│   │   └── BaseLayout.astro          # Gabarit HTML, SEO/OG/hreflang strict, anti-FOUC
│   ├── lib/
│   │   └── content.ts                # Requêtes typées (projets publics, spotlight, articles)
│   ├── pages/
│   │   ├── index.astro               # Redirection statique / -> /fr/
│   │   ├── 404.astro                 # Page 404 bilingue (noindex)
│   │   ├── sitemap.xml.ts            # Générateur statique de sitemap XML sans brouillons
│   │   └── [lang]/
│   │       ├── index.astro           # Accueil (Hero + Spotlight VoiceKit + Domaines + Projets + Articles)
│   │       ├── projects.astro
│   │       ├── libraries.astro
│   │       ├── tools.astro
│   │       ├── applications.astro
│   │       ├── experiments.astro
│   │       ├── about.astro
│   │       └── articles/
│   │           ├── index.astro
│   │           └── [slug].astro
│   ├── styles/
│   │   └── global.css                # Système de design WCAG AA clair/sombre, responsive
│   └── content.config.ts             # Schémas Astro Content Collections (Zod)
├── astro.config.mjs
├── package.json
├── pnpm-lock.yaml
└── tsconfig.json
```

## 3. Modèles de données

### Collection `projects` (`src/data/projects/*.json`)

| Champ | Type | Obligatoire | Rôle |
| :--- | :--- | :--- | :--- |
| `id` | `string` | Oui | Identifiant unique du projet |
| `name` | `string` | Oui | Nom affiché du projet |
| `description_fr` | `string` | Oui | Description en français |
| `description_en` | `string` | Oui | Description en anglais |
| `category` | `'libraries' \| 'tools' \| 'applications' \| 'experiments'` | Oui | Catégorie de classement |
| `hardware` | `string[]` | Non (`[]`) | Cartes ou matériels cibles |
| `technologies` | `string[]` | Non (`[]`) | Langages, frameworks, protocoles |
| `version` | `string \| null` | Non (`null`) | Version documentée vérifiée ou `null` |
| `status` | `'active' \| 'prototype' \| 'experimental' \| 'archived' \| 'unknown'` | Non (`'unknown'`) | État vérifié du projet |
| `license` | `string \| null` | Non (`null`) | Licence vérifiée (ex. `"MIT"`) ou `null` |
| `validation_fr` | `string \| null` | Non (`null`) | Résumé factuel de validation (FR) ou `null` |
| `validation_en` | `string \| null` | Non (`null`) | Résumé factuel de validation (EN) ou `null` |
| `githubUrl` | `string \| null` | Non (`null`) | URL GitHub publique vérifiée uniquement |
| `image` | `string \| null` | Non (`null`) | Chemin d'image facultative |
| `featured` | `boolean` | Non (`false`) | Met le projet en avant (ex. VoiceKit sur l'accueil) |
| `public` | `boolean` | Non (`false`) | `true` pour exposer la fiche sur le site généré |

### Collection `articles` (`src/content/articles/{fr,en}/*.md`)

| Champ | Type | Obligatoire | Rôle |
| :--- | :--- | :--- | :--- |
| `title` | `string` | Oui | Titre de l'article (rendu en `<h1>`) |
| `description` | `string` | Oui | Résumé et balises `meta description` / Open Graph |
| `date` | `Date` | Oui | Date de publication (`YYYY-MM-DD`) |
| `lang` | `'fr' \| 'en'` | Oui | Langue de l'article |
| `translationId` | `string` | Oui | Clé identique partagée entre la version FR et EN |
| `category` | `string` | Oui | Catégorie éditoriale |
| `tags` | `string[]` | Non (`[]`) | Mots-clés |
| `image` | `string \| null` | Non | Image d'en-tête facultative |
| `imageAlt` | `string \| null` | Non | Texte alternatif de l'image d'en-tête |
| `draft` | `boolean` | Non (`false`) | Exclu en production et du sitemap si `true` |

## 4. Routage bilingue, SEO et thèmes

- **Routage** : toutes les pages sont générées sous `/fr/...` et `/en/...` avec `trailingSlash: 'always'`.
- **SEO & `hreflang` strict** : `BaseLayout.astro` n'émet les balises `<link rel="alternate" hreflang="...">` et `og:locale:alternate` que lorsque `hasTranslation` est vrai (pages standards bilingues et articles possédant une traduction publiée). La page `404.html` porte `noindex, nofollow` sans balise `canonical`.
- **Sitemap XML** : `src/pages/sitemap.xml.ts` génère `/sitemap.xml` à la compilation à partir de `Astro.site` (`https://calmtechnology-ch.github.io/`), sans aucun brouillon.
- **Mode clair / sombre** : script synchrone anti-FOUC dans `<head>`, stockage local uniquement (`localStorage('ct-theme')`), coloration syntaxique Shiki duale (`github-light` / `github-dark`).
