# Audit initial — CalmTechnology-Website (`v0.1.0` -> `v0.1.0.1`)

- **Date de l'audit** : 2026-12-02
- **Branche Git** : `main` (propre, à jour avec `origin/main`, commit `f3fd646`)
- **Dépôt distant** : `https://github.com/calmtechnology-ch/calmtechnology-ch.github.io.git`
- **Site de production** : `https://calmtechnology-ch.github.io/`
- **Environnement vérifié** : Windows 11, Node.js `v24.14.0`, pnpm `11.3.0`

---

## 1. Documentation et fichiers examinés

Tous les documents de référence et fichiers sources ont été lus :

- Documentation : `README.md`, `ARCHITECTURE.md`, `USER_GUIDE.md`, `PUBLISHING_GUIDE.md`, `TEST_PLAN.md`, `CHANGELOG.md`.
- Configuration : `package.json`, `pnpm-lock.yaml`, `pnpm-workspace.yaml`, `astro.config.mjs`, `tsconfig.json`, `.github/workflows/deploy.yml`, `.gitignore`.
- Sources Astro : `src/content.config.ts`, `src/lib/content.ts`, `src/i18n/ui.ts`, `src/layouts/BaseLayout.astro`, `src/styles/global.css`, les 5 composants (`Header`, `Footer`, `ProjectCard`, `ArticleCard`, `CategoryPageView`) et l'ensemble des pages (`index.astro`, `404.astro`, `src/pages/[lang]/*.astro`, `src/pages/[lang]/articles/*.astro`).
- Contenus : 12 fiches JSON dans `src/data/projects/` et 5 fichiers Markdown de démonstration dans `src/content/articles/`.

---

## 2. Vérification de l'environnement, du build et des dépendances

| Vérification | Commande | Résultat |
| :--- | :--- | :--- |
| Installation reproductible | `pnpm install --frozen-lockfile` | Succès (228 ms, `Already up to date`) |
| Vérification TypeScript / Astro | `pnpm check` | Succès — 22 fichiers, 0 erreur, 0 avertissement, 0 indice |
| Build statique | `pnpm build` | Succès — 22 pages générées dans `dist/` en 870 ms |
| Workflow GitHub Pages | `.github/workflows/deploy.yml` | Présent et opérationnel (`withastro/action@v6`, `actions/deploy-pages@v4`) |

Dépendances actuelles (`package.json`) :
- Production : `astro` (`^7.4.14`)
- Développement : `@astrojs/check` (`^0.9.12`), `typescript` (`^5.9.3`)
- Aucun framework frontend lourd, aucun backend, aucune base de données, aucun Docker.

---

## 3. Analyse de sécurité et confidentialité

Un scan lexical de l'ensemble des fichiers sources (hors `node_modules/`, `.git/`, `dist/`, `.astro/`) a été effectué pour détecter d'éventuelles clés API, jetons, mots de passe ou clés privées.

- **Résultat** : **aucune information confidentielle détectée** dans le code source, les données JSON ou les articles Markdown (les seules occurrences correspondantes proviennent de noms de paquets dans `pnpm-lock.yaml` et du mot-clé `id-token: write` standard de GitHub Actions dans `deploy.yml`).
- **Point d'attention documentaire** : `PUBLISHING_GUIDE.md` et `USER_GUIDE.md` ne précisent pas encore explicitement que le dépôt GitHub est public et que les fichiers marqués `draft: true` ou `"public": false` restent visibles dans le code source Git. Ce point devra être clarifié.

---

## 4. Anomalies et écarts identifiés avant v0.1.0.1

| ID | Gravité | Catégorie | Description |
| :--- | :--- | :--- | :--- |
| AUD-01 | Moyenne | SEO | Absence de `sitemap.xml` et de `robots.txt`. |
| AUD-02 | Moyenne | SEO | Métadonnées Open Graph (`og:*`) et de partage social (`twitter:*`) absentes de `BaseLayout.astro`. |
| AUD-03 | Haute | SEO / i18n | `BaseLayout.astro` émet systématiquement `<link rel="alternate" hreflang="...">` même lorsqu'un article n'a pas de traduction réelle (il pointe alors vers `/en/articles/` ou `/fr/articles/`). De même, la page `404.astro` émet des balises `canonical` et `hreflang` sans `noindex`. |
| AUD-04 | Moyenne | Catalogue | Les 12 fiches projets ont toutes `"status": "unknown"`, aucun champ `license` ni d'information de validation documentée, et 9 fiches sur 12 ont `"githubUrl": null`. Un audit réel contre GitHub est requis. |
| AUD-05 | Moyenne | UI / Accueil | La page d'accueil affiche les 6 premiers projets par ordre alphabétique (`allProjects.slice(0, 6)`) : **VoiceKit** n'apparaît pas sur la page d'accueil. |
| AUD-06 | Faible | UI / Accessibilité | En mode clair, `--accent: #0d9488` sur fond blanc (`#ffffff`) offre un ratio de contraste de `3.74:1`, inférieur au seuil WCAG AA (`4.5:1`) pour les liens texte courants. |
| AUD-07 | Faible | UI / Responsive | Les tableaux Markdown (`.prose table`) ne disposent pas de défilement horizontal autonome sur petits écrans mobiles (`375px`), créant un risque de débordement horizontal. |
| AUD-08 | Faible | UI / Cartes | `ProjectCard.astro` affiche la version deux fois (en badge `vX.Y.Z` et dans la ligne `Version`). |
| AUD-09 | Moyenne | Éditorial | 4 articles de démonstration (`demo-*`) sont encore publiés en production ; aucun modèle réutilisable n'est fourni pour les futurs articles. |
| AUD-10 | Moyenne | Outillage | Le skill local `calmtechnology-publish` et son guide `SKILL_USER_GUIDE.md` n'existent pas encore. |

---

## 5. Conclusion de l'audit initial

La fondation `v0.1.0` est saine, rapide à construire et conforme aux contraintes statiques GitHub Pages. Les améliorations de la version `v0.1.0.1 — Publication Readiness` peuvent être appliquées de manière incrémentale sans réécriture ni modification du workflow de déploiement `.github/workflows/deploy.yml`.
