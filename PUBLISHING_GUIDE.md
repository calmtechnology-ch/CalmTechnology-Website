# Guide de publication — CalmTechnology-Website

Ce guide explique pas à pas comment faire évoluer le contenu et publier une nouvelle version du site sur **GitHub Pages** (`https://calmtechnology-ch.github.io/`).

---

## 1. Ajouter ou modifier un projet

Aucune modification des composants graphiques n'est nécessaire.

1. Créez un fichier JSON dans `src/data/projects/<id-du-projet>.json` (en minuscules avec tirets).
2. Remplissez les champs suivants :

```json
{
  "id": "mon-nouveau-projet",
  "name": "MonNouveauProjet",
  "description_fr": "Description vérifiée en français.",
  "description_en": "Verified description in English.",
  "category": "libraries",
  "hardware": ["M5Stack CoreS3", "ESP32-S3"],
  "technologies": ["C++17", "PlatformIO"],
  "version": "0.1.0",
  "status": "active",
  "githubUrl": "https://github.com/calmtechnology-ch/MonNouveauProjet",
  "image": null,
  "public": true
}
```

### Règles importantes

- **Catégories autorisées** : `"libraries"`, `"tools"`, `"applications"`, `"experiments"`.
- **États autorisés** : `"active"`, `"prototype"`, `"experimental"`, `"archived"`, `"unknown"`.
- **Informations non vérifiées** : mettez `"version": null`, `"status": "unknown"`, `"githubUrl": null`.
- **Confidentialité** : laissez `"public": false` tant que le projet ne doit pas apparaître sur le site public. Ne renseignez `githubUrl` que pour un dépôt réellement public.
- **Image facultative** : placez l'image dans `public/images/projects/` et référencez-la via `"/images/projects/mon-image.png"`.

---

## 2. Rédiger un nouvel article technique

1. Créez un fichier Markdown dans `src/content/articles/fr/mon-article.md` (ou `en/` pour l'anglais).
2. Ajoutez l'en-tête YAML (frontmatter) :

```markdown
---
title: "Titre de l'article"
description: "Résumé court affiché dans la carte et les métadonnées."
date: 2026-12-10
lang: "fr"
translationId: "mon-article-2026"
category: "ESP32"
tags: ["esp32-s3", "audio", "platformio"]
draft: true
---

Contenu de l'article en Markdown...
```

3. **Mode brouillon** : tant que `draft: true` est présent, l'article est visible en local avec `pnpm dev`, mais **automatiquement exclu** du site de production généré par `pnpm build`.
4. Pour publier l'article, passez simplement `draft: false`.

---

## 3. Ajouter une traduction d'article

1. Créez le fichier correspondant dans l'autre dossier de langue, par exemple `src/content/articles/en/my-article.md`.
2. Utilisez **exactement le même `translationId`** que l'article original :

```markdown
---
title: "Article Title"
description: "Short summary shown on the card and meta description."
date: 2026-12-10
lang: "en"
translationId: "mon-article-2026"
category: "ESP32"
tags: ["esp32-s3", "audio", "platformio"]
draft: false
---

English content...
```

Le lien entre les deux versions (bannière dans l'article + bouton `FR/EN` dans l'en-tête) est créé automatiquement lors du build.

---

## 4. Vérifier localement avant publication

Exécutez toujours ces trois vérifications avant de pousser vos changements :

```powershell
pnpm check
pnpm build
pnpm preview
```

Vérifiez :
- 0 erreur TypeScript / schéma Zod (`pnpm check`).
- Build statique réussi (`pnpm build`).
- Aucun brouillon (`draft: true`) ni projet privé (`"public": false`) dans `dist/`.

---

## 5. Publier une nouvelle version sur GitHub Pages

### Première configuration du dépôt GitHub

1. Créez le dépôt public `calmtechnology-ch.github.io` dans l'organisation `calmtechnology-ch`.
2. Dans GitHub : **Settings → Pages → Build and deployment → Source**, sélectionnez **GitHub Actions**.
3. Liez votre dépôt local et poussez la branche `main` (uniquement après validation manuelle) :

```powershell
git init
git branch -M main
git add .
git commit -m "feat: initial CalmTechnology-Website v0.1.0 foundation"
git remote add origin https://github.com/calmtechnology-ch/calmtechnology-ch.github.io.git
git push -u origin main
```

### Publications suivantes

1. Mettez à jour `package.json` (champ `version`), `CHANGELOG.md` et le pied de page si nécessaire.
2. Validez localement avec `pnpm check && pnpm build`.
3. Effectuez un commit et poussez sur `main` : le workflow `.github/workflows/deploy.yml` construit et déploie automatiquement le site vers `https://calmtechnology-ch.github.io/`.
4. Vous pouvez aussi déclencher un déploiement manuel depuis l'onglet **Actions → Deploy to GitHub Pages → Run workflow**.
