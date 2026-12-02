# Architecture — CalmTechnology-Website (`v0.1.0`)

## 1. Principes directeurs

- **Statique pur** : génération HTML/CSS/JS statique via Astro (`output: 'static'`), hébergée sans serveur sur GitHub Pages.
- **Zéro framework frontend** : pas de React, Vue ou Svelte ; uniquement des composants `.astro`, du CSS moderne avec variables personnalisées et un script natif minimal (~20 lignes) pour le thème clair/sombre et le menu mobile.
- **Séparation données / présentation** : les projets sont stockés en JSON (`src/data/projects/`) et les articles en Markdown (`src/content/articles/`). L'ajout de contenu ne nécessite aucune modification de composant graphique.
- **Sécurité et transparence** :
  - Tout projet avec `"public": false` est exclu au moment de la génération.
  - Les dépôts non publics ne reçoivent aucune URL GitHub inventée (`"githubUrl": null`).
  - Tout article avec `draft: true` est exclu des builds de production (`import.meta.env.PROD`).

## 2. Arborescence du projet

```text
CalmTechnology-Website/
├── .github/
│   └── workflows/
│       └── deploy.yml                # Déploiement GitHub Pages (withastro/action@v6)
├── public/
│   ├── .nojekyll                     # Désactive le traitement Jekyll sur GitHub Pages
│   └── favicon.svg                   # Emblème SVG CalmTechnology
├── src/
│   ├── components/
│   │   ├── ArticleCard.astro         # Carte d'aperçu d'article
│   │   ├── CategoryPageView.astro    # Vue réutilisable pour les 4 pages de catégories
│   │   ├── Footer.astro              # Pied de page
│   │   ├── Header.astro              # Navigation, sélecteur de langue, thème, menu mobile
│   │   └── ProjectCard.astro         # Carte projet alimentée par JSON
│   ├── content/
│   │   └── articles/
│   │       ├── fr/                   # Articles Markdown en français
│   │       └── en/                   # Articles Markdown en anglais
│   ├── data/
│   │   └── projects/                 # Un fichier JSON par projet (*.json)
│   ├── i18n/
│   │   └── ui.ts                     # Dictionnaires FR/EN et utilitaires de routage
│   ├── layouts/
│   │   └── BaseLayout.astro          # Gabarit HTML, SEO/hreflang, script anti-FOUC
│   ├── lib/
│   │   └── content.ts                # Requêtes typées (projets publics, articles publiés)
│   ├── pages/
│   │   ├── index.astro               # Redirection statique / -> /fr/
│   │   ├── 404.astro                 # Page 404 bilingue
│   │   └── [lang]/
│   │       ├── index.astro           # Home
│   │       ├── projects.astro        # Projects
│   │       ├── libraries.astro       # Libraries
│   │       ├── tools.astro           # Development Tools
│   │       ├── applications.astro    # Applications
│   │       ├── experiments.astro     # Experiments
│   │       ├── about.astro           # About
│   │       └── articles/
│   │           ├── index.astro       # Liste des articles
│   │           └── [slug].astro      # Page détail d'article Markdown
│   ├── styles/
│   │   └── global.css                # Système de design (clair/sombre, responsive, prose)
│   └── content.config.ts             # Schémas Astro Content Collections (Zod)
├── astro.config.mjs                  # Configuration Astro (site, static, i18n, Shiki)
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
| `version` | `string \| null` | Non (`null`) | Version vérifiée ou `null` |
| `status` | `'active' \| 'prototype' \| 'experimental' \| 'archived' \| 'unknown'` | Non (`'unknown'`) | État du projet |
| `githubUrl` | `string \| null` | Non (`null`) | URL GitHub publique vérifiée uniquement |
| `image` | `string \| null` | Non (`null`) | Chemin d'image facultative |
| `public` | `boolean` | Non (`false`) | `true` pour exposer la fiche sur le site public |

### Collection `articles` (`src/content/articles/{fr,en}/*.md`)

| Champ | Type | Obligatoire | Rôle |
| :--- | :--- | :--- | :--- |
| `title` | `string` | Oui | Titre de l'article |
| `description` | `string` | Oui | Résumé et balise meta description |
| `date` | `Date` | Oui | Date de publication (`YYYY-MM-DD`) |
| `lang` | `'fr' \| 'en'` | Oui | Langue de l'article |
| `translationId` | `string` | Oui | Clé partagée entre la version FR et EN |
| `category` | `string` | Oui | Catégorie éditoriale |
| `tags` | `string[]` | Non (`[]`) | Mots-clés |
| `image` | `string` | Non | Image d'en-tête facultative |
| `draft` | `boolean` | Non (`false`) | Exclu en production si `true` |

## 4. Routage bilingue et thèmes

- **Routage** : toutes les pages sont générées sous `/fr/...` et `/en/...` avec `trailingSlash: 'always'` pour une compatibilité directe avec GitHub Pages.
- **Traduction d'articles** : sur `/fr/articles/<slug>/`, le bouton de langue et la bannière d'article pointent automatiquement vers l'article anglais portant le même `translationId` (ou vers `/en/articles/` si aucune traduction publiée n'existe).
- **Mode clair / sombre** : un script synchrone dans `<head>` applique `data-theme="dark" | "light"` avant le premier rendu en lisant `localStorage('ct-theme')` ou `prefers-color-scheme`. Les blocs de code Shiki utilisent les thèmes duaux `github-light` et `github-dark`.
