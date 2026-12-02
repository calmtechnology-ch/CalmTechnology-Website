---
name: calmtechnology-publish
description: >-
  Prépare et contrôle des articles techniques bilingues (FR/EN) pour CalmTechnology-Website
  à partir d'un texte ou document source fourni par l'utilisateur, en mode brouillon (draft: true),
  sans jamais inventer de résultats techniques ni exécuter git push automatiquement.
---

# Skill `calmtechnology-publish`

Ce skill local au projet **CalmTechnology-Website** guide l'agent Antigravity dans la préparation rigoureuse d'articles techniques Markdown (français et anglais) conformes au schéma Astro Content Collections (`src/content.config.ts`).

---

## 1. Règles impératives et garde-fous

- **Ne jamais inventer** de contenu technique, de mesures de performance, de résultats de tests matériels ou de captures d'écran d'applications.
- **Préserver le contenu technique original** et l'intention éditoriale de l'auteur.
- **Toujours créer les fichiers en mode brouillon (`draft: true`)** avant validation explicite de l'utilisateur.
- **Ne jamais exécuter `git push` automatiquement** et ne jamais publier sans confirmation explicite.
- **Confidentialité absolue** : ce dépôt GitHub (`calmtechnology-ch.github.io`) est **public**. Un fichier portant `draft: true` reste visible dans le code source du dépôt s'il est commité. Refuser d'intégrer des clés API, mots de passe, identifiants, documents privés ou informations relatives à des projets confidentiels.
- **Illustrations** : n'utiliser que des illustrations originales, fournies par l'utilisateur ou dont les droits d'utilisation sont établis. Renseigner systématiquement `imageAlt` si `image` est défini.

---

## 2. Procédure en 14 étapes

Lorsqu'un utilisateur demande de préparer un article avec `calmtechnology-publish`, exécuter les étapes suivantes dans l'ordre :

### Étape 1 — Recevoir le texte ou document source
- Accepter un texte collé directement dans le chat, un fichier Markdown/texte local fourni par l'utilisateur, ou des notes structurées.
- Si aucun texte source n'est fourni, **ne pas inventer l'article** : demander le document source ou proposer d'initialiser un brouillon vide à partir de `templates/article-template-fr.md` / `templates/article-template-en.md`.

### Étape 2 — Préserver le contenu technique original
- Conserver fidèlement les faits, commandes, extraits de code, schémas et conclusions de l'auteur.
- Corriger uniquement l'orthographe, la mise en forme Markdown et la hiérarchie des titres (`##`, `###`, sans `#` H1 dans le corps).

### Étape 3 — Préparer l'article Markdown conforme au schéma Astro
Respecter strictement le schéma Zod défini dans `src/content.config.ts` :

```yaml
---
title: "Titre de l'article"
description: "Résumé concis (140 à 160 caractères)"
date: YYYY-MM-DD
lang: "fr" # ou "en"
translationId: "slug-commun-fr-en"
category: "VoiceKit" # ou "ESP32", "IA embarquée", "Architecture", etc.
tags: ["tag1", "tag2"]
image: null # ou "/images/articles/nom-image.png"
imageAlt: null # obligatoire si image est renseigné
draft: true
---
```

Emplacement des fichiers :
- Français : `src/content/articles/fr/<slug-fr>.md`
- Anglais : `src/content/articles/en/<slug-en>.md`

### Étape 4 — Préparer la traduction (FR ↔ EN) si demandée ou nécessaire
- Si l'utilisateur fournit une version française et souhaite une version anglaise (ou inversement), produire une traduction technique fidèle et naturelle, sans ajouter d'affirmations absentes de l'original.
- Si l'utilisateur ne souhaite qu'une seule langue, ne créer que cette langue (Astro n'émettra aucun `hreflang` artificiel tant que la traduction n'existe pas).

### Étape 5 — Générer un `translationId` cohérent
- Format recommandé : minuscules, tirets, sans accents ni espaces (ex. `voicekit-getting-started`).
- Vérifier que le `translationId` n'entre pas en collision avec un autre article existant et qu'il est **strictement identique** entre la version FR et la version EN.

### Étape 6 — Préparer les métadonnées éditoriales
- `title` : clair, informatif, sans préfixe superflu.
- `description` : 140 à 160 caractères, utilisable tel quel pour SEO / Open Graph.
- `date` : date au format ISO `YYYY-MM-DD`.
- `category` et `tags` : cohérents avec le vocabulaire CalmTechnology.

### Étape 7 — Identifier les illustrations nécessaires
- Lister les schémas, photos matérielles ou diagrammes utiles à la compréhension de l'article.
- Si des images manquent, lister précisément ce que l'utilisateur doit fournir dans `public/images/articles/` et laisser `image: null` en attendant.
- Ne jamais inventer de capture d'écran d'application.

### Étape 8 — Vérifier les liens
- Contrôler que tous les liens internes pointent vers des routes valides (`/fr/...`, `/en/...`, `/images/...`).
- Signaler tout lien externe cassé, ambigu ou pointant vers un dépôt privé/inaccessible.

### Étape 9 — Contrôler les affirmations techniques
- Repérer toute affirmation non sourcée (chiffres de latence, consommation, compatibilité matérielle, résultats de tests) et demander confirmation à l'auteur si elle ne figure pas dans le texte source ou dans un dépôt public vérifié.

### Étape 10 — Rechercher les informations confidentielles
- Exécuter le script de contrôle du skill :
  ```powershell
  node .agents/skills/calmtechnology-publish/scripts/check_article.mjs <chemin-du-fichier.md>
  ```
- Vérifier l'absence de clés API (`AIza...`, `sk-...`, `ghp_...`), mots de passe, adresses IP privées sensibles, noms de projets confidentiels ou secrets.

### Étape 11 — Créer les fichiers en mode brouillon
- Enregistrer le ou les fichiers Markdown avec **`draft: true`**.

### Étape 12 — Exécuter les vérifications locales
- Exécuter :
  ```powershell
  pnpm check
  pnpm build
  ```
- Confirmer que :
  - `pnpm check` retourne 0 erreur.
  - `pnpm build` réussit sans erreur.
  - Le brouillon (`draft: true`) est bien **exclu** du dossier `dist/` et du `dist/sitemap.xml`.

### Étape 13 — Présenter un rapport de préparation
Fournir un résumé structuré à l'utilisateur contenant :
- Fichiers créés (liens cliquables),
- `translationId` et métadonnées retenues,
- Illustrations requises ou validées,
- Résultat du contrôle des liens, des affirmations techniques et de la confidentialité,
- Résultat de `check_article.mjs`, `pnpm check` et `pnpm build`,
- Commandes pour prévisualiser le brouillon en local (`pnpm dev`).

### Étape 14 — Demander validation avant publication
- Demander explicitement à l'utilisateur s'il approuve le contenu avant de passer `draft: false`.
- Rappeler que la publication sur GitHub Pages reste une action manuelle (`git add`, `git commit`, `git push`) exécutée uniquement par l'utilisateur ou après validation explicite.
