# Plan de test — CalmTechnology-Website (`v0.1.0 — Foundation`)

Ce document définit les 12 critères de validation requis pour la version `0.1.0 — Foundation` et consigne les procédures de vérification.

## Matrice de validation

| # | Critère | Méthode de vérification | Attendu |
| :--- | :--- | :--- | :--- |
| 1 | Installation des dépendances | `pnpm install` | Succès sans erreur, `pnpm-lock.yaml` généré |
| 2 | Démarrage du serveur de développement | `pnpm dev` | Serveur actif sur `localhost:4321`, réponse HTTP 200 |
| 3 | Navigation entre les pages | Parcours de toutes les routes FR et EN | Les 8 pages principales + détail d'articles chargent en HTTP 200 |
| 4 | Affichage des fiches projets | Inspection de `/fr/projects/`, `/en/projects/` et des 4 catégories | Les 12 fiches projets JSON s'affichent avec métadonnées vérifiées |
| 5 | Affichage des articles Markdown | Inspection de `/fr/articles/`, `/en/articles/` et des pages `[slug]` | Titres, métadonnées, tableaux et blocs de code Shiki rendus |
| 6 | Changement de langue | Clic sur le bouton `EN` / `FR` sur pages et articles | Bascule vers la page équivalente ou l'article traduit (`translationId`) |
| 7 | Mode clair et sombre | Clic sur le bouton thème + inspection `data-theme` et `localStorage` | Bascule immédiate, persistance au rechargement, blocs de code lisibles |
| 8 | Affichage mobile | Test en viewport mobile (`375×812`) | Menu hamburger fonctionnel, grille 1 colonne, aucun débordement horizontal |
| 9 | Exclusion des brouillons en production | `pnpm build` + recherche de `demo-brouillon-non-publie` dans `dist/` | Aucune page ni référence au brouillon dans `dist/` |
| 10 | Construction statique sans erreur | `pnpm check` + `pnpm build` | 0 erreur, 0 avertissement, sortie complète dans `dist/` |
| 11 | Absence de liens internes cassés | Audit automatique de tous les `href` et `src` internes dans `dist/**/*.html` | 0 lien interne cassé |
| 12 | Compatibilité GitHub Pages | Vérification `astro.config.mjs`, `public/.nojekyll`, `404.html`, `.github/workflows/deploy.yml` | URL `https://calmtechnology-ch.github.io`, pas de `base`, workflow `withastro/action@v6` |

## Commandes de test reproductibles

```powershell
# Vérification des types et schémas
pnpm check

# Build de production
pnpm build

# Serveur de développement
pnpm dev
```
