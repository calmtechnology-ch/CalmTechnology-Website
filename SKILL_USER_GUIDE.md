# Guide utilisateur du Skill `calmtechnology-publish`

Ce guide explique comment utiliser le skill local **`calmtechnology-publish`** dans **Antigravity** pour préparer, vérifier et publier de nouveaux articles techniques bilingues (FR/EN) sur **CalmTechnology-Website**.

---

## 1. Installation et découverte automatique

Le skill est déjà intégré au dépôt du site à l'emplacement standard des skills locaux Antigravity :

```text
.agents/skills/calmtechnology-publish/
├── SKILL.md                   # Instructions éditoriales et garde-fous
└── scripts/
    └── check_article.mjs      # Contrôle automatique du frontmatter, des secrets et des images
```

Aucune installation manuelle supplémentaire n'est nécessaire : dès que vous ouvrez le workspace `CalmTechnology-Website` dans Antigravity, le skill `calmtechnology-publish` est découvert automatiquement.

---

## 2. Ce que fait le skill (et ce qu'il ne fait jamais)

### Fonctions prises en charge
1. Accepte un texte brut, des notes ou un fichier source que vous fournissez.
2. Préserve fidèlement votre contenu technique et votre intention.
3. Met en forme l'article en Markdown conforme au schéma Astro (`src/content.config.ts`).
4. Prépare la traduction française ou anglaise si vous le demandez.
5. Génère un `translationId` identique pour relier automatiquement les versions FR et EN.
6. Prépare les métadonnées éditoriales (`title`, `description`, `date`, `category`, `tags`, `imageAlt`).
7. Liste les illustrations à fournir sans inventer de captures d'écran.
8. Vérifie les liens, la hiérarchie des titres et les affirmations techniques.
9. Recherche d'éventuelles informations confidentielles (clés API, mots de passe, jetons).
10. Crée toujours les fichiers en mode brouillon (**`draft: true`**).
11. Exécute les vérifications locales (`check_article.mjs`, `pnpm check`, `pnpm build`).
12. Vous présente un rapport de préparation et **attend votre validation explicite**.

### Limites de sécurité garanties
- **N'invente jamais** de résultats techniques, de mesures ou de tests matériels.
- **N'exécute jamais `git push`** automatiquement.
- **Ne publie jamais** un article sans votre accord explicite (`draft: true` par défaut).

---

## 3. Rappel important sur la confidentialité

Le dépôt GitHub `calmtechnology-ch.github.io` est **public**.

- Un article marqué `draft: true` est **exclu du site généré (`dist/`)**, mais **son fichier Markdown reste visible dans le code source Git** dès qu'il est commité et poussé.
- Ne confiez jamais au dépôt public des clés API, identifiants, documents privés ou brouillons réellement confidentiels : gardez ces documents en dehors du dépôt Git.

---

## 4. Exemples de prompts simples à copier-coller

### Exemple 1 — Préparer un article FR + traduction EN à partir d'un texte collé
```text
Utilise le skill calmtechnology-publish.
Prépare un nouvel article en français et sa traduction en anglais à partir du texte ci-dessous.
Crée les fichiers en mode brouillon (draft: true) et présente-moi le rapport de préparation avant toute publication.

[Coller votre texte ici]
```

### Exemple 2 — Intégrer un fichier Markdown existant (ex. un des 4 articles VoiceKit)
```text
Utilise calmtechnology-publish.
Intègre le texte du fichier "C:\chemin\vers\mon-article.md" dans le brouillon existant
src/content/articles/fr/pourquoi-avoir-cree-voicekit.md et prépare sa traduction anglaise dans
src/content/articles/en/why-we-created-voicekit.md.
Laisse draft: true et exécute les vérifications locales.
```

### Exemple 3 — Préparer un article dans une seule langue
```text
Utilise calmtechnology-publish.
Prépare uniquement la version française de cet article technique en mode brouillon, sans traduction anglaise pour l'instant.
```

### Exemple 4 — Rendre publiable un brouillon déjà validé
```text
J'ai relu et validé les brouillons FR et EN de l'article "<nom-de-l-article>".
Passe draft à false, exécute pnpm check et pnpm build, mais ne fais pas de git push.
```

---

## 5. Utilisation manuelle du script de contrôle

Vous pouvez aussi lancer le script de contrôle du skill directement dans PowerShell :

```powershell
# Vérifier un article seul
node .agents/skills/calmtechnology-publish/scripts/check_article.mjs src/content/articles/fr/mon-article.md

# Vérifier une paire FR + EN (contrôle aussi la correspondance du translationId)
node .agents/skills/calmtechnology-publish/scripts/check_article.mjs `
  src/content/articles/fr/mon-article.md `
  src/content/articles/en/my-article.md
```

---

## 6. Prévisualiser un brouillon localement

Les brouillons (`draft: true`) apparaissent uniquement en mode développement local :

```powershell
pnpm dev
```

Ouvrez ensuite `http://localhost:4321/fr/articles/` (ou `/en/articles/`) pour relire votre article dans le navigateur en mode clair, sombre et mobile.
