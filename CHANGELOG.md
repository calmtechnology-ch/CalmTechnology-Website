# Changelog

Toutes les modifications notables de **CalmTechnology-Website** sont documentées dans ce fichier.

Le format suit [Keep a Changelog](https://keepachangelog.com/fr/1.1.0/) et le versionnement sémantique ([SemVer](https://semver.org/)).

## [0.1.0] — 2026-12-02 — Foundation

### Ajouté

- Initialisation du projet statique **Astro** + **TypeScript** + **pnpm**.
- Architecture bilingue **français (`fr`) / anglais (`en`)** dès la première version avec redirection statique racine `/` vers `/fr/` et page `404.html`.
- Identité visuelle sobre et technique (bleu nuit, gris, turquoise), responsive mobile/tablette/bureau, modes **clair et sombre** sans flash au chargement.
- Ensemble des pages requises : Home, Projects, Libraries, Development Tools, Applications, Experiments, Articles et About.
- Gestion des projets par fichiers JSON individuels (`src/data/projects/*.json`) validés par schéma Zod, avec filtrage strict sur `public: true`.
- 12 fiches projets initiales renseignées uniquement à partir de données vérifiées (aucune version, licence ou URL non vérifiée inventée).
- Gestion des articles techniques via Astro Content Collections (`src/content/articles/`), gestion des traductions par `translationId` et exclusion automatique des brouillons (`draft: true`) en production.
- 2 articles de démonstration en français + leurs 2 traductions en anglais, ainsi qu'un brouillon de test exclu en production.
- Workflow GitHub Actions (`.github/workflows/deploy.yml`) conforme à la documentation officielle Astro (`withastro/action@v6`) pour GitHub Pages (`https://calmtechnology-ch.github.io/`).
- Documentation complète : `README.md`, `CHANGELOG.md`, `ARCHITECTURE.md`, `USER_GUIDE.md`, `PUBLISHING_GUIDE.md`, `TEST_PLAN.md`.
