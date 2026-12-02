# CalmTechnology-Website (`v0.1.0.1 — Publication Readiness`)

Site Web statique officiel de **CalmTechnology**, consacré au développement de systèmes embarqués, ESP32, Arduino, intelligence artificielle, interfaces vocales et logiciels open source.

- **Compte GitHub** : https://github.com/calmtechnology-ch
- **Site de production** : https://calmtechnology-ch.github.io/
- **Dépôt GitHub Pages** : `https://github.com/calmtechnology-ch/calmtechnology-ch.github.io`

## Stack technique

- **Astro** (génération 100 % statique)
- **TypeScript** (configuration stricte)
- **HTML / CSS** (palette bleu nuit, gris et turquoise, contrastes WCAG AA, modes clair/sombre, design responsive)
- **JavaScript natif minimal** (changement de thème et menu mobile uniquement)
- **Markdown** via Astro Content Collections (articles bilingues FR/EN, exclusion stricte des brouillons en production)
- **JSON** (métadonnées vérifiées des projets dans `src/data/projects/*.json`)
- **SEO intégré** (`sitemap.xml` sans brouillons, `robots.txt`, URL canoniques, Open Graph, cartes sociales, `hreflang` strict)
- **pnpm** + **GitHub Actions** + **GitHub Pages**

Aucun framework frontend lourd (pas de React/Vue), aucun backend, aucune base de données, aucun Docker, aucun suivi publicitaire ni cookie de traçage.

## Prérequis

- Node.js `>= 20` (vérifié avec Node `v24.14.0`)
- pnpm (vérifié avec `pnpm v11.3.0`)

## Commandes principales

```powershell
# Installer les dépendances de façon reproductible
pnpm install --frozen-lockfile

# Lancer le serveur de développement (http://localhost:4321) — affiche les brouillons
pnpm dev

# Vérifier les types TypeScript et les schémas Astro
pnpm check

# Construire le site statique de production dans dist/ (exclut draft: true et public: false)
pnpm build

# Prévisualiser le build de production localement
pnpm preview
```

## Pages disponibles (FR et EN)

| Page | URL Français | URL Anglais |
| :--- | :--- | :--- |
| Accueil / Home | `/fr/` | `/en/` |
| Projets / Projects | `/fr/projects/` | `/en/projects/` |
| Bibliothèques / Libraries | `/fr/libraries/` | `/en/libraries/` |
| Outils / Development Tools | `/fr/tools/` | `/en/tools/` |
| Applications | `/fr/applications/` | `/en/applications/` |
| Expérimentations / Experiments | `/fr/experiments/` | `/en/experiments/` |
| Articles | `/fr/articles/` | `/en/articles/` |
| À propos / About | `/fr/about/` | `/en/about/` |

## Skill éditorial local

Le dépôt inclut le skill Antigravity **`.agents/skills/calmtechnology-publish/`** pour préparer, traduire et contrôler les nouveaux articles techniques en mode brouillon (`draft: true`) sans jamais exécuter de `git push` automatique. Consultez [SKILL_USER_GUIDE.md](SKILL_USER_GUIDE.md).

## Documentation et rapports

- [USER_GUIDE.md](USER_GUIDE.md) — Guide d'utilisation et de consultation du site (FR).
- [PUBLISHING_GUIDE.md](PUBLISHING_GUIDE.md) — Guide pratique pour gérer projets, articles, traductions, confidentialité et publication manuelle.
- [SKILL_USER_GUIDE.md](SKILL_USER_GUIDE.md) — Guide d'utilisation du skill `calmtechnology-publish` avec exemples de prompts.
- [ARCHITECTURE.md](ARCHITECTURE.md) — Architecture technique, schémas Zod, SEO et routage bilingue.
- [TEST_PLAN.md](TEST_PLAN.md) — Plan de validation `WEB-001` à `WEB-020`.
- [CHANGELOG.md](CHANGELOG.md) — Historique des versions.
- [reports/INITIAL_AUDIT.md](reports/INITIAL_AUDIT.md) — Audit initial `v0.1.0` -> `v0.1.0.1`.
- [reports/PROJECT_CATALOG_AUDIT.md](reports/PROJECT_CATALOG_AUDIT.md) — Audit des 12 projets contre GitHub.
- [reports/VALIDATION_REPORT.md](reports/VALIDATION_REPORT.md) — Résultats des tests `WEB-001` à `WEB-020`.
- [reports/RELEASE_READINESS.md](reports/RELEASE_READINESS.md) — Évaluation de préparation à la publication.
