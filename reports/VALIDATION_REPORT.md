# Rapport de validation — CalmTechnology-Website (`v0.1.0.1 — Publication Readiness`)

- **Date d'exécution** : 2026-12-02
- **Environnement** : Windows 11, Node.js `v24.14.0`, pnpm `11.3.0`, Playwright (Chromium headless)
- **Périmètre** : Validation locale complète (`pnpm check`, `pnpm build`, `pnpm preview`, `pnpm dev`, audit HTML/XML, Playwright, contrôle du skill `calmtechnology-publish`)

---

## 1. Résultats des 20 tests (`WEB-001` à `WEB-020`)

| ID | Test | État | Preuve observée |
| :--- | :--- | :--- | :--- |
| `WEB-001` | Installation reproductible des dépendances | **PASS** | `pnpm install --frozen-lockfile` terminé sans erreur (`Already up to date`). |
| `WEB-002` | Vérification TypeScript et Astro | **PASS** | `pnpm check` : 23 fichiers vérifiés, 0 erreur, 0 avertissement, 0 indice. |
| `WEB-003` | Build statique | **PASS** | `pnpm build` : 18 pages générées dans `dist/` en 760 ms. |
| `WEB-004` | Navigation complète en français | **PASS** | Playwright : les 8 routes `/fr/`..`/fr/about/` retournent HTTP 200 avec `lang="fr"`. |
| `WEB-005` | Navigation complète en anglais | **PASS** | Playwright : les 8 routes `/en/`..`/en/about/` retournent HTTP 200 avec `lang="en"`. |
| `WEB-006` | Changement de langue | **PASS** | Playwright : bascule `/fr/projects/` -> `/en/projects/` -> `/fr/projects/` via `.lang-btn`. |
| `WEB-007` | Affichage des fiches projets | **PASS** | Playwright : bloc Spotlight `VoiceKit` visible sur `/fr/` et 12 cartes `.project-card` rendues sur `/fr/projects/`. |
| `WEB-008` | Rendu Markdown et blocs de code | **PASS** | Playwright (`pnpm dev`, fixture temporaire nettoyée) : coloration Shiki (`pre.astro-code`) et tableau Markdown rendus. |
| `WEB-009` | Traductions des articles | **PASS** | Playwright (`pnpm dev`, paire temporaire nettoyée) : lien `translationId` FR -> EN fonctionnel et `<link rel="alternate" hreflang="en">` exact. |
| `WEB-010` | Mode clair et sombre | **PASS** | Playwright : bascule `light` -> `dark` via `#theme-toggle` et persistance après rechargement (`localStorage`). |
| `WEB-011` | Affichage mobile | **PASS** | Playwright (`375×812`) : bouton `#mobile-menu-toggle` visible et tiroir `#mobile-nav.is-open` ouvert au clic. |
| `WEB-012` | Absence de débordement horizontal | **PASS** | Playwright (`375×812`) : `scrollWidth <= clientWidth` sur `/fr/`, `/fr/projects/`, `/fr/libraries/`, `/fr/articles/`, `/fr/about/`, `/en/`. |
| `WEB-013` | Exclusion des brouillons du build | **PASS** | Les 8 modèles en `draft: true` sont totalement absents de `dist/fr/articles/`, `dist/en/articles/` et `dist/sitemap.xml`. |
| `WEB-014` | Exclusion des projets non publics du build | **PASS** | Fixture temporaire `"public": false` (`ZZZ-PrivateTestFixture`) exclue de `dist/` puis supprimée et rebuild propre. |
| `WEB-015` | Absence de liens internes cassés | **PASS** | Audit statique de tous les `href`/`src` internes sur les 18 fichiers HTML de `dist/` : 0 lien cassé. |
| `WEB-016` | Sitemap et `robots.txt` | **PASS** | `dist/sitemap.xml` et `dist/robots.txt` générés avec `https://calmtechnology-ch.github.io/`, sans `404.html` ni brouillons. |
| `WEB-017` | Métadonnées SEO | **PASS** | `canonical`, `og:title`, `og:description`, `twitter:card`, `hreflang`, `lang` vérifiés ; `404.html` porte `noindex, nofollow` sans `canonical`. |
| `WEB-018` | Compatibilité GitHub Pages | **PASS** | Vérification locale : `site: 'https://calmtechnology-ch.github.io'`, `output: 'static'`, `trailingSlash: 'always'`, `dist/.nojekyll`, `dist/404.html`, `.github/workflows/deploy.yml` inchangé (`withastro/action@v6`). |
| `WEB-019` | Préparation d'un article avec `calmtechnology-publish` | **PASS** | `.agents/skills/calmtechnology-publish/SKILL.md` présent ; `check_article.mjs` a validé la paire `pourquoi-avoir-cree-voicekit.md` / `why-we-created-voicekit.md` (`PASS`, `Matching translationId`). |
| `WEB-020` | Absence de publication automatique non autorisée | **PASS** | Aucun `git push` exécuté ; garde-fou explicite inscrit dans `SKILL.md` et `PUBLISHING_GUIDE.md`. |

---

## 2. Vérification post-déploiement distante

| Contrôle | État | Détail |
| :--- | :--- | :--- |
| Vérification en ligne de la version `v0.1.0.1` sur `https://calmtechnology-ch.github.io/` | **NOT TESTED** | Le déploiement distant n'a pas été effectué (attente de validation explicite et `git push` manuel de l'utilisateur). |

---

## 3. Synthèse

- **PASS** : 20 / 20 tests locaux (`WEB-001` à `WEB-020`).
- **FAIL** : 0.
- **NOT TESTED** : vérification post-déploiement distant tant que le push manuel n'est pas effectué.
