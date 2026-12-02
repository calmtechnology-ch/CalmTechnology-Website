# Plan de test — CalmTechnology-Website (`v0.1.0.1 — Publication Readiness`)

Ce document définit les 20 critères de validation (`WEB-001` à `WEB-020`) requis pour la version **`v0.1.0.1 — Publication Readiness`**.

Les résultats d'exécution détaillés sont consignés dans [reports/VALIDATION_REPORT.md](reports/VALIDATION_REPORT.md).

## Matrice des 20 tests

| ID | Nom du test | Méthode de vérification | Critère d'acceptation |
| :--- | :--- | :--- | :--- |
| `WEB-001` | Installation reproductible des dépendances | `pnpm install --frozen-lockfile` | Succès sans modification du lockfile |
| `WEB-002` | Vérification TypeScript et Astro | `pnpm check` | 0 erreur, 0 avertissement |
| `WEB-003` | Build statique | `pnpm build` | Sortie complète dans `dist/` sans erreur |
| `WEB-004` | Navigation complète en français | Playwright sur les 8 routes `/fr/*` (`pnpm preview`) | HTTP 200 et `<html lang="fr">` sur toutes les routes |
| `WEB-005` | Navigation complète en anglais | Playwright sur les 8 routes `/en/*` (`pnpm preview`) | HTTP 200 et `<html lang="en">` sur toutes les routes |
| `WEB-006` | Changement de langue | Playwright : clic `.lang-btn` FR -> EN -> FR | Redirection vers la page équivalente |
| `WEB-007` | Affichage des fiches projets | Playwright sur `/fr/` (Spotlight VoiceKit) et `/fr/projects/` | Spotlight VoiceKit visible + 12 cartes projets rendues |
| `WEB-008` | Rendu Markdown et blocs de code | Playwright en `pnpm dev` sur article de test Markdown + C++ + tableau | Bloc Shiki (`pre.astro-code`) et tableau rendus |
| `WEB-009` | Traductions des articles | Playwright en `pnpm dev` sur paire FR/EN partageant `translationId` | Bannière de traduction + `hreflang` exacts vers la traduction |
| `WEB-010` | Mode clair et sombre | Playwright : clic `#theme-toggle` + rechargement de page | Bascule `data-theme` et persistance `localStorage` |
| `WEB-011` | Affichage mobile | Playwright en viewport `375×812` | Menu hamburger visible et fonctionnel |
| `WEB-012` | Absence de débordement horizontal | Playwright (`scrollWidth <= clientWidth`) sur 6 pages à `375px` | 0 débordement horizontal |
| `WEB-013` | Exclusion des brouillons du build | Inspection de `dist/fr/articles/`, `dist/en/articles/` et `dist/sitemap.xml` | 0 brouillon (`draft: true`) présent |
| `WEB-014` | Exclusion des projets non publics du build | Build temporaire avec fixture `"public": false` puis suppression | 0 référence au projet privé dans `dist/` |
| `WEB-015` | Absence de liens internes cassés | Audit de tous les `href`/`src` internes dans `dist/**/*.html` | 0 lien interne cassé |
| `WEB-016` | Sitemap et `robots.txt` | Inspection de `dist/sitemap.xml` et `dist/robots.txt` | URL `https://calmtechnology-ch.github.io/`, pas de `404` ni brouillons |
| `WEB-017` | Métadonnées SEO | Inspection HTML (`canonical`, `og:*`, `twitter:*`, `hreflang`, `lang`, `404 noindex`) | Toutes les balises attendues présentes et exactes |
| `WEB-018` | Compatibilité GitHub Pages | Vérification `astro.config.mjs`, `.nojekyll`, `404.html`, `.github/workflows/deploy.yml` | Configuration statique conforme (déploiement live séparé) |
| `WEB-019` | Préparation d'un article avec `calmtechnology-publish` | Vérification de `.agents/skills/calmtechnology-publish/SKILL.md` et exécution de `check_article.mjs` | Skill conforme, contrôle frontmatter/secrets/`translationId` réussi |
| `WEB-020` | Absence de publication automatique non autorisée | Vérification `git status` + garde-fous du skill | Aucun `git push` exécuté automatiquement |

## Règle de notation stricte

Chaque test utilise exclusivement l'un des trois états : **`PASS`**, **`FAIL`** ou **`NOT TESTED`**. Aucun test non exécuté ne peut être déclaré `PASS`.
