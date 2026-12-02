---
title: "[Démo] Bienvenue sur CalmTechnology — Fondation v0.1.0"
description: "Article de démonstration présentant l'architecture statique, bilingue et maintenable du site CalmTechnology."
date: 2026-12-01
lang: "fr"
translationId: "demo-welcome-calmtechnology"
category: "Démonstration"
tags: ["demo", "astro", "architecture", "open-source"]
draft: false
---

> **Article de démonstration** : ce contenu illustre la mise en page des articles techniques sur CalmTechnology-Website (`v0.1.0 — Foundation`). Il est destiné à être remplacé ou complété par des publications éditoriales réelles.

## Objectif de cette fondation

Le site **CalmTechnology** repose sur une architecture volontairement sobre :

- **Génération statique avec Astro** : zéro serveur backend, zéro base de données et déploiement direct sur GitHub Pages.
- **Métadonnées JSON pour les projets** : l'ajout d'une fiche projet s'effectue par simple ajout d'un fichier dans `src/data/projects/`.
- **Content Collections Markdown** : chaque article est typé, validé au moment du build et relié à sa traduction via `translationId`.

## Exemple de bloc de code technique

Voici un exemple minimal de configuration `platformio.ini` illustrant le rendu typographique et la coloration syntaxique en modes clair et sombre :

```ini
[env:m5stack-cores3]
platform = espressif32
board = m5stack-cores3
framework = arduino
monitor_speed = 115200
build_flags =
  -DBOARD_HAS_PSRAM
```

## Prochaines étapes éditoriales

1. Compléter les fiches projets au fur et à mesure de la publication officielle des dépôts sur GitHub.
2. Publier des articles techniques sur ESP32-S3, l'audio embarqué et les méthodologies d'ingénierie.
3. Conserver les brouillons avec `draft: true` jusqu'à leur validation finale.
