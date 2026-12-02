# CalmTechnology-Website (`v0.1.0 — Foundation`)

Site Web statique officiel de **CalmTechnology**, consacré au développement de systèmes embarqués, ESP32, Arduino, intelligence artificielle, interfaces vocales et logiciels open source.

- **Organisation GitHub** : https://github.com/calmtechnology-ch
- **URL de déploiement cible** : https://calmtechnology-ch.github.io/
- **Dépôt GitHub Pages cible** : `calmtechnology-ch.github.io`

## Stack technique

- **Astro** (génération 100 % statique)
- **TypeScript** (configuration stricte)
- **HTML / CSS** (palette bleu nuit, gris et turquoise, modes clair/sombre, design responsive)
- **JavaScript natif minimal** (changement de thème et menu mobile uniquement)
- **Markdown** via Astro Content Collections (articles bilingues FR/EN, gestion des brouillons)
- **JSON** (métadonnées des projets dans `src/data/projects/*.json`)
- **pnpm** + **GitHub Actions** + **GitHub Pages**

Aucun framework frontend lourd (pas de React/Vue), aucun backend, aucune base de données, aucun Docker, aucune API IA.

## Prérequis

- Node.js `>= 20` (testé avec Node `v24.14.0`)
- pnpm (testé avec `pnpm v11.3.0`)

## Commandes principales

```powershell
# Installer les dépendances
pnpm install

# Lancer le serveur de développement (http://localhost:4321)
pnpm dev

# Vérifier les types TypeScript et les schémas Astro
pnpm check

# Construire le site statique de production dans dist/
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

## Documentation

- [ARCHITECTURE.md](ARCHITECTURE.md) — Architecture technique, routage bilingue et schémas de données.
- [USER_GUIDE.md](USER_GUIDE.md) — Guide d'utilisation et de navigation du site.
- [PUBLISHING_GUIDE.md](PUBLISHING_GUIDE.md) — Guide pratique pour ajouter un projet, rédiger un article, traduire et publier.
- [TEST_PLAN.md](TEST_PLAN.md) — Plan de validation et résultats des vérifications.
- [CHANGELOG.md](CHANGELOG.md) — Historique des versions.
