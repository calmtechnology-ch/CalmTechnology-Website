# Changelog

Toutes les modifications notables de **CalmTechnology-Website** sont documentées dans ce fichier.

Le format suit [Keep a Changelog](https://keepachangelog.com/fr/1.1.0/) et le versionnement sémantique ([SemVer](https://semver.org/)).

## [0.1.0.1] — 2026-12-02 — Publication Readiness

### Ajouté

- **Mise en avant de VoiceKit** sur la page d'accueil (FR et EN) avec version vérifiée (`0.6.7.2`), licence (`MIT`), matériel cible, technologies et résumé de validation documenté.
- **Référencement naturel (SEO)** :
  - Génération statique de `/sitemap.xml` (`src/pages/sitemap.xml.ts`) listant uniquement les pages publiques et les articles publiés (exclusion stricte des brouillons et de `404.html`).
  - Fichier `public/robots.txt` pointant vers `https://calmtechnology-ch.github.io/sitemap.xml`.
  - Métadonnées Open Graph (`og:*`, `article:published_time`), cartes sociales (`twitter:*`), attributs `lang`, URL canoniques et `noindex, nofollow` sur `404.html`.
- **Gestion éditoriale** :
  - Modèles réutilisables `templates/article-template-fr.md` et `templates/article-template-en.md`.
  - 8 modèles préparatoires en mode brouillon (`draft: true`, exclus du build de production) pour les 4 articles planifiés (FR et EN), dans l'attente des textes originaux de l'auteur.
- **Skill local Antigravity `calmtechnology-publish`** (`.agents/skills/calmtechnology-publish/SKILL.md` et `scripts/check_article.mjs`) ainsi que son guide utilisateur `SKILL_USER_GUIDE.md`.
- **Rapports d'ingénierie** : `reports/INITIAL_AUDIT.md`, `reports/PROJECT_CATALOG_AUDIT.md`, `reports/VALIDATION_REPORT.md`, `reports/RELEASE_READINESS.md`.

### Modifié

- **Catalogue de projets** : audit complet des 12 fiches contre `https://github.com/calmtechnology-ch`. Mise à jour vérifiée de `VoiceKit` (`0.6.7.2`, `active`, `MIT`), `VoiceJournal` (`0.3.0`, `active`, `MIT`) et `CalmTechnology-DevToolkit` (`0.1.0.1`, `active`, `MIT`). Les 9 projets sans dépôt GitHub public restent strictement sans URL ni licence inventée (`null` / `unknown`).
- **Schéma de contenu** (`src/content.config.ts`) : ajout des champs optionnels `license`, `validation_fr`, `validation_en`, `featured` sur `projects` et `imageAlt` sur `articles`.
- **Présentation graphique** : amélioration de la lisibilité des cartes projets (suppression de la double mention de version, affichage licence et validation), contraste mode clair renforcé (`#0f766e` conforme WCAG AA), défilement horizontal autonome sur les tableaux Markdown en mobile.
- **Documentation** : mise à jour de `README.md`, `ARCHITECTURE.md`, `USER_GUIDE.md`, `PUBLISHING_GUIDE.md`, `TEST_PLAN.md` et `package.json` (`0.1.0+1`), avec rappel explicite de confidentialité concernant la visibilité publique du dépôt GitHub.

### Corrigé

- Correction des balises `hreflang` dans `BaseLayout.astro` : les liens `rel="alternate" hreflang="..."` ne sont désormais émis qu'entre véritables traductions (`hasTranslation`), et plus sur les articles non traduits ni sur `404.html`.

### Supprimé

- Suppression des 5 articles de démonstration (`demo-*`) des contenus de `src/content/articles/`.

---

## [0.1.0] — 2026-12-02 — Foundation

### Ajouté

- Initialisation du projet statique **Astro** + **TypeScript** + **pnpm**.
- Architecture bilingue **français (`fr`) / anglais (`en`)** dès la première version avec redirection statique racine `/` vers `/fr/` et page `404.html`.
- Identité visuelle sobre et technique (bleu nuit, gris, turquoise), responsive mobile/tablette/bureau, modes **clair et sombre** sans flash au chargement.
- Ensemble des pages requises : Home, Projects, Libraries, Development Tools, Applications, Experiments, Articles et About.
- Gestion des projets par fichiers JSON individuels (`src/data/projects/*.json`) validés par schéma Zod, avec filtrage strict sur `public: true`.
- 12 fiches projets initiales renseignées uniquement à partir de données vérifiées.
- Gestion des articles techniques via Astro Content Collections (`src/content/articles/`), gestion des traductions par `translationId` et exclusion automatique des brouillons (`draft: true`) en production.
- Workflow GitHub Actions (`.github/workflows/deploy.yml`) conforme à la documentation officielle Astro (`withastro/action@v6`) pour GitHub Pages (`https://calmtechnology-ch.github.io/`).
- Documentation initiale : `README.md`, `CHANGELOG.md`, `ARCHITECTURE.md`, `USER_GUIDE.md`, `PUBLISHING_GUIDE.md`, `TEST_PLAN.md`.
