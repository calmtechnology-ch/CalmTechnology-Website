# Guide utilisateur — CalmTechnology-Website

Ce guide décrit l'utilisation courante du site **CalmTechnology-Website** pour les visiteurs et pour la consultation en local.

## 1. Navigation sur le site

La barre de navigation supérieure donne accès aux 8 sections principales :

- **Accueil / Home** : présentation générale, compteurs par domaine, aperçu des projets et articles récents.
- **Projets / Projects** : catalogue complet des projets publics avec filtres rapides par catégorie.
- **Bibliothèques / Libraries** : bibliothèques embarquées et modules réutilisables.
- **Outils / Development Tools** : frameworks méthodologiques, skills et outils d'exploration.
- **Applications** : applications embarquées autonomes (notamment sur M5Stack CoreS3).
- **Expérimentations / Experiments** : prototypes, moteurs locaux et bancs d'essai.
- **Articles** : articles techniques et démonstrations au format Markdown.
- **À propos / About** : démarche technique, axes de travail et lien vers l'organisation GitHub.

## 2. Changement de langue (FR / EN)

- Cliquez sur le bouton **`EN`** ou **`FR`** dans l'en-tête pour basculer entre la version française et la version anglaise.
- Sur une page standard, vous restez sur la page équivalente dans l'autre langue.
- Sur un article, si une traduction existe (même `translationId`), le site vous redirige directement vers l'article traduit ; sinon, vers la liste des articles de l'autre langue.

## 3. Mode clair et sombre

- Par défaut, le site s'adapte à la préférence de votre système d'exploitation (`prefers-color-scheme`).
- Cliquez sur l'icône lune/soleil dans l'en-tête pour basculer manuellement entre les modes clair et sombre.
- Votre choix est mémorisé localement dans le navigateur (`localStorage`) sans aucun cookie de suivi.

## 4. Affichage mobile

- Sur écran étroit (mobile et tablette), la navigation se replie automatiquement dans un menu accessible via le bouton hamburger en haut à droite.
- Les grilles de cartes et les blocs de code s'adaptent automatiquement (défilement horizontal propre sur les blocs de code longs).

## 5. Consultation locale

```powershell
pnpm install
pnpm dev
```

Ouvrez ensuite `http://localhost:4321/` dans votre navigateur (redirection automatique vers `http://localhost:4321/fr/`).
