# Guide utilisateur — CalmTechnology-Website (`v0.1.0.1`)

Ce guide présente en français, de manière simple et concrète, comment consulter, tester en local et utiliser **CalmTechnology-Website** au quotidien.

---

## 1. Naviguer sur le site

La barre supérieure donne accès aux 8 rubriques principales :

- **Accueil / Home** : présentation de CalmTechnology, mise en avant du projet phare **VoiceKit**, vue des 4 catégories, aperçu des projets et articles récents.
- **Projets / Projects** : catalogue complet des projets publics avec filtres rapides par catégorie.
- **Bibliothèques / Libraries** : bibliothèques C++ et modules embarqués réutilisables (ex. `VoiceKit`).
- **Outils / Development Tools** : cadres méthodologiques, skills techniques et outils d'exploration.
- **Applications** : applications embarquées autonomes sur M5Stack CoreS3 (ex. `VoiceJournal`).
- **Expérimentations / Experiments** : prototypes, moteurs de règles locaux et bancs d'essai audio.
- **Articles** : articles techniques rédigés en Markdown (FR et EN).
- **À propos / About** : démarche technique, axes de travail et lien vers `github.com/calmtechnology-ch`.

### Changer de langue (FR / EN)
- Cliquez sur le bouton **`EN`** ou **`FR`** en haut à droite.
- Sur une page standard, vous basculez sur la page équivalente dans l'autre langue.
- Sur un article, si la traduction existe (même `translationId`), vous accédez directement à l'article traduit ; sinon, à la liste des articles de l'autre langue.

### Changer de thème (clair / sombre)
- Le site s'adapte automatiquement à la préférence de votre système (`prefers-color-scheme`).
- Cliquez sur l'icône lune/soleil pour basculer manuellement. Votre choix est mémorisé localement dans le navigateur (`localStorage`), sans cookie ni suivi.

### Consultation sur mobile
- Sur écran étroit, le menu se replie derrière le bouton hamburger en haut à droite.
- Les blocs de code et les tableaux Markdown défilent horizontalement dans leur propre zone sans déformer la page.

---

## 2. Lancer et tester le site en local (Windows / PowerShell)

Ouvrez un terminal PowerShell dans le dossier du projet :

```powershell
# 1. Installer les dépendances (première fois ou après mise à jour)
pnpm install --frozen-lockfile

# 2. Lancer le serveur local en mode développement (affiche aussi les brouillons draft: true)
pnpm dev
```

Ouvrez ensuite **`http://localhost:4321/`** dans votre navigateur (redirection automatique vers `/fr/`).

### Tester le rendu exact de production (sans les brouillons)

```powershell
pnpm check
pnpm build
pnpm preview
```

Ouvrez ensuite l'adresse affichée dans le terminal (par défaut `http://localhost:4321/`).

---

## 3. Rédiger et préparer un article

Pour préparer un nouvel article technique à partir de vos notes ou d'un texte existant :

1. Utilisez le skill local **`calmtechnology-publish`** dans Antigravity (voir les exemples de prompts dans [SKILL_USER_GUIDE.md](SKILL_USER_GUIDE.md)).
2. Ou copiez manuellement l'un des modèles `templates/article-template-fr.md` / `templates/article-template-en.md` dans `src/content/articles/fr/` ou `src/content/articles/en/`.
3. Conservez **`draft: true`** pendant toute la phase de relecture locale (`pnpm dev`).
4. Passez **`draft: false`** uniquement lorsque vous décidez de rendre l'article publiable.

---

## 4. Règle essentielle de confidentialité

Le dépôt GitHub **`calmtechnology-ch.github.io`** est **public**.

- Un article avec `draft: true` n'est **pas généré sur le site public**, mais **son fichier reste lisible dans le dépôt GitHub** dès qu'il est commité et poussé.
- Un projet avec `"public": false` n'est **pas généré sur le site public**, mais **son fichier JSON reste lisible dans le dépôt GitHub**.
- Ne placez **jamais** dans ce dépôt de clés API, identifiants, documents privés, brouillons confidentiels ou informations sur des projets privés sans autorisation. Conservez tout contenu confidentiel en dehors de ce dépôt.

---

## 5. Publier une mise à jour en ligne

La publication sur `https://calmtechnology-ch.github.io/` est toujours volontaire et manuelle. Consultez [PUBLISHING_GUIDE.md](PUBLISHING_GUIDE.md) pour la procédure pas à pas.
