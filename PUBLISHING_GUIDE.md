# Guide de publication — CalmTechnology-Website (`v0.1.0.1`)

Ce guide explique pas à pas comment faire évoluer le catalogue de projets, préparer des articles bilingues et publier manuellement une nouvelle version sur **GitHub Pages** (`https://calmtechnology-ch.github.io/`).

---

## 1. Avertissement de confidentialité (dépôt public)

Le dépôt `https://github.com/calmtechnology-ch/calmtechnology-ch.github.io` est **public** :

- Un article marqué **`draft: true`** reste **visible dans le code source du dépôt GitHub** s'il est commité.
- Une fiche projet marquée **`"public": false`** reste **visible dans le code source du dépôt GitHub** si elle est commitée.
- Ces deux indicateurs contrôlent **uniquement la génération du site statique (`dist/`) et du `sitemap.xml`**.

**Ne jamais stocker dans ce dépôt :**
- Clés API (`AIza...`, `sk-...`, etc.), jetons GitHub ou identifiants.
- Mots de passe Wi-Fi ou paramètres privés.
- Documents privés ou brouillons réellement confidentiels.
- Informations relatives à des projets privés sans autorisation explicite.

Conservez tout contenu confidentiel dans un dossier local en dehors de ce dépôt Git.

---

## 2. Ajouter ou mettre à jour un projet

Aucune modification des composants Astro n'est nécessaire.

1. Créez ou éditez un fichier JSON dans `src/data/projects/<id-du-projet>.json` (minuscules et tirets).
2. Utilisez la structure suivante :

```json
{
  "id": "mon-projet",
  "name": "MonProjet",
  "description_fr": "Description factuelle vérifiée en français.",
  "description_en": "Verified factual description in English.",
  "category": "libraries",
  "hardware": ["M5Stack CoreS3", "ESP32-S3"],
  "technologies": ["C++17", "PlatformIO"],
  "version": "0.1.0",
  "status": "active",
  "license": "MIT",
  "validation_fr": "Résumé factuel des tests vérifiés (ou null).",
  "validation_en": "Factual summary of verified tests (or null).",
  "githubUrl": "https://github.com/calmtechnology-ch/MonProjet",
  "image": null,
  "featured": false,
  "public": true
}
```

### Règles de rigueur
- **Catégories autorisées** : `"libraries"`, `"tools"`, `"applications"`, `"experiments"`.
- **États autorisés** : `"active"`, `"prototype"`, `"experimental"`, `"archived"`, `"unknown"`.
- **Aucune invention** : si une information n'est pas vérifiable publiquement, laissez `null` (`version`, `license`, `validation_fr`, `validation_en`, `githubUrl`) et `"status": "unknown"`.
- **Illustrations** : n'utilisez que des images originales ou libres de droits placées dans `public/images/projects/`. N'inventez jamais de captures d'écran.

---

## 3. Préparer un nouvel article technique (FR / EN)

### Méthode recommandée — Utiliser le skill `calmtechnology-publish`
Consultez [SKILL_USER_GUIDE.md](SKILL_USER_GUIDE.md) pour préparer l'article (et sa traduction éventuelle) à partir de votre texte source, en mode `draft: true`, avec contrôle automatique des métadonnées et des secrets.

### Méthode manuelle — Utiliser les modèles réutilisables
1. Copiez `templates/article-template-fr.md` vers `src/content/articles/fr/<slug-fr>.md`.
2. Pour une traduction anglaise, copiez `templates/article-template-en.md` vers `src/content/articles/en/<slug-en>.md` en conservant **exactement le même `translationId`**.
3. Renseignez `imageAlt` dès que `image` est défini.
4. N'utilisez pas de titre `#` (H1) dans le corps Markdown : le H1 est généré à partir du champ `title`.
5. Vérifiez l'article avec le script du skill :
   ```powershell
   node .agents/skills/calmtechnology-publish/scripts/check_article.mjs `
     src/content/articles/fr/<slug-fr>.md `
     src/content/articles/en/<slug-en>.md
   ```
6. Relisez le rendu en local avec `pnpm dev`.
7. Lorsque le texte est validé, passez `draft: false`.

---

## 4. Vérifications locales obligatoires avant publication

Avant tout commit ou push, exécutez :

```powershell
pnpm install --frozen-lockfile
pnpm check
pnpm build
pnpm preview
```

Vérifiez :
- `pnpm check` : 0 erreur, 0 avertissement.
- `pnpm build` : génération propre dans `dist/`, présence de `dist/sitemap.xml` et `dist/robots.txt`.
- Aucun brouillon (`draft: true`) ni projet `"public": false` présent dans `dist/` ou `dist/sitemap.xml`.
- Aucune donnée confidentielle dans `git status` / `git diff`.

---

## 5. Publier manuellement sur GitHub Pages

Aucun `git push` n'est jamais exécuté automatiquement. Pour publier une version validée :

```powershell
# 1. Inspecter les fichiers modifiés
git status

# 2. Ajouter les fichiers validés
git add .

# 3. Créer un commit explicite
git commit -m "chore(release): CalmTechnology-Website v0.1.0.1 publication readiness"

# 4. Pousser sur main pour déclencher .github/workflows/deploy.yml
git push origin main
```

Le workflow GitHub Actions **Deploy to GitHub Pages** (`withastro/action@v6`) construit et déploie alors le site sur `https://calmtechnology-ch.github.io/`. Vous pouvez aussi déclencher un déploiement manuel depuis **GitHub → Actions → Deploy to GitHub Pages → Run workflow**.
