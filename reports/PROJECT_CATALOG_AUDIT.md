# Audit du catalogue de projets — CalmTechnology-Website (`v0.1.0.1`)

- **Date de l'audit** : 2026-12-02
- **Méthode** : Consultation directe de l'API publique GitHub (`https://api.github.com/users/calmtechnology-ch/repos?per_page=100`), des tags, des releases et des fichiers `README.md` des dépôts accessibles publiquement, croisée avec les fiches existantes dans `src/data/projects/*.json`.
- **Règle appliquée** : Aucune information inventée. Toute donnée absente ou issue d'un dépôt non public reste `null` ou `unknown`.

---

## 1. Dépôts publics détectés sur `github.com/calmtechnology-ch`

À la date du 2026-12-02, 6 dépôts publics sont exposés sur le compte `calmtechnology-ch` :

1. `calmtechnology-ch` (dépôt de profil GitHub)
2. `calmtechnology-ch.github.io` (ce site Web)
3. `VoiceKit` (public, MIT)
4. `VoiceJournal` (public, MIT)
5. `CalmTechnology-DevToolkit` (public, MIT)
6. `CoreS3-DebugMonitor` (public, MIT — hors périmètre des 12 fiches demandées pour v0.1.0.1, signalé ici pour mémoire)

---

## 2. Synthèse des 12 projets du catalogue

| Projet | Catégorie | Dépôt GitHub public | Version documentée | État | Licence | Validation documentée |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **VoiceKit** | `libraries` | Oui (`calmtechnology-ch/VoiceKit`) | `0.6.7.2` *(tag max `v0.6.2.1`)* | `active` | `MIT` *(+ ESP-SR tiers)* | Oui (tests natifs C++17, 11 exemples PlatformIO, MAT-01..08 v0.6.7.1) |
| **CoreS3-AudioCapture** | `libraries` | Non accessible publiquement | `0.1.0` *(fiche v0.1.0, non revérifiable sur GitHub)* | `unknown` | `null` | `null` |
| **CalmTechnology-EmbeddedSkills** | `tools` | Non accessible publiquement | `null` | `unknown` | `null` | `null` |
| **CalmTechnology-DevToolkit** | `tools` | Oui (`calmtechnology-ch/CalmTechnology-DevToolkit`) | `0.1.0.1` *(tag `v0.1.0`)* | `active` | `MIT` | Cadre documentaire (QG-01..QG-06, pas de runtime) |
| **CalmTechnology-ProjectExplorer** | `tools` | Non accessible publiquement | `0.1.0` *(fiche v0.1.0, non revérifiable sur GitHub)* | `unknown` | `null` | `null` |
| **VoxS3** | `applications` | Non accessible publiquement | `null` | `unknown` | `null` | `null` |
| **VoiceJournal** | `applications` | Oui (`calmtechnology-ch/VoiceJournal`) | `0.3.0` *(tag max `v0.2.1`, desc. GitHub `v0.1.0`)* | `active` | `MIT` | Oui (646 tests natifs C++17, 21/21 benchmark PC, mémoire ESP32-S3 mesurée) |
| **CoreS3-EnviroVoice** | `applications` | Non accessible publiquement | `null` | `unknown` | `null` | `null` |
| **CoreS3-IFTTT** | `applications` | Non accessible publiquement | `null` | `unknown` | `null` | `null` |
| **CoreS3-Experimenter** | `experiments` | Non accessible publiquement | `null` | `unknown` | `null` | `null` |
| **CoreS3-RuleBot** | `experiments` | Non accessible publiquement | `null` | `unknown` | `null` | `null` |
| **AtomS3R-AudioTest** | `experiments` | Non accessible publiquement | `null` | `unknown` | `null` | `null` |

---

## 3. Détail par projet et sources consultées

### 3.1. VoiceKit (Vérifié sur GitHub)
- **Sources** : `https://api.github.com/repos/calmtechnology-ch/VoiceKit`, `https://api.github.com/repos/calmtechnology-ch/VoiceKit/tags`, `https://raw.githubusercontent.com/calmtechnology-ch/VoiceKit/main/README.md`
- **Visibilité** : Public (`https://github.com/calmtechnology-ch/VoiceKit`)
- **Version** : `0.6.7.2` documentée dans `README.md` (dernier tag Git `v0.6.2.1` ; la note du README indique que le tag `v0.6.7.2` n'est pas encore publié).
- **État** : `active` (socle TTS/STT/Realtime/PTT/VAD/NVS/ToolRegistry stable ; WakeWord et ContinuousSTT documentés comme expérimentaux).
- **Matériel** : `M5Stack CoreS3`, `ESP32-S3` (seul le M5Stack CoreS3 est officiellement supporté).
- **Technologies** : `C++17`, `PlatformIO`, `Arduino`, `LVGL 9`, `M5Unified`, `Google Gemini Live`, `OpenAI Realtime`.
- **Licence** : `MIT` (hors composants tiers `ESP-SR / WakeNet` soumis à la licence Espressif).
- **Validation documentée** : Tests natifs C++17 (`tests/run_tests.bat`), validation PlatformIO des 11 exemples officiels, compilation d'un projet consommateur externe, validation matérielle CoreS3 (référence v0.6.7.1 MAT-01 à MAT-08 et 8 scénarios de bascule fournisseur).
- **Corrections apportées à `voicekit.json`** : mise à jour de `version` (`null` -> `"0.6.7.2"`), `status` (`"unknown"` -> `"active"`), ajout de `license` (`"MIT"`), `featured: true`, technologies complétées (`PlatformIO`, `M5Unified`), et résumé de validation vérifié.

### 3.2. VoiceJournal (Vérifié sur GitHub)
- **Sources** : `https://api.github.com/repos/calmtechnology-ch/VoiceJournal`, `https://api.github.com/repos/calmtechnology-ch/VoiceJournal/tags`, `https://raw.githubusercontent.com/calmtechnology-ch/VoiceJournal/main/README.md`
- **Visibilité** : Public (`https://github.com/calmtechnology-ch/VoiceJournal`)
- **Version** : `0.3.0` documentée dans `README.md` (dernier tag Git `v0.2.1` ; la description courte du dépôt GitHub mentionne encore `v0.1.0`).
- **État** : `active`
- **Matériel** : `M5Stack CoreS3`, `ESP32-S3`
- **Technologies** : `C++17`, `PlatformIO`, `Arduino`, `LVGL 9`, `M5Unified`, `LittleFS`, `VoiceKit`, `OpenAI Realtime`, `Google Gemini Live`
- **Licence** : `MIT`
- **Validation documentée** : 646 tests unitaires natifs C++17 réussis à 100 %, 21/21 cas du jeu de données contextuel sur simulateur PC, empreinte mémoire ESP32-S3 mesurée (RAM 47,0 %, Flash 39,1 %).
- **Corrections apportées à `voicejournal.json`** : mise à jour de `version` (`"0.1.0"` -> `"0.3.0"`), `status` (`"unknown"` -> `"active"`), description mise à jour (NLU local, LittleFS, LVGL 9, OpenAI Realtime & Gemini Live), ajout de `license` (`"MIT"`) et résumé de validation vérifié.

### 3.3. CalmTechnology-DevToolkit (Vérifié sur GitHub)
- **Sources** : `https://api.github.com/repos/calmtechnology-ch/CalmTechnology-DevToolkit`, `https://api.github.com/repos/calmtechnology-ch/CalmTechnology-DevToolkit/tags`, `https://raw.githubusercontent.com/calmtechnology-ch/CalmTechnology-DevToolkit/main/README.md`
- **Visibilité** : Public (`https://github.com/calmtechnology-ch/CalmTechnology-DevToolkit`)
- **Version** : `0.1.0.1` (`Version 0.1.0.1 — Corrective` dans `README.md`, tag Git `v0.1.0`).
- **État** : `active`
- **Matériel** : `[]` (méthodologie agnostique incluant des profils ESP32, CoreS3, Web, Electron, Python).
- **Technologies** : `Markdown`, `Engineering Methodology`, `Antigravity Skills`
- **Licence** : `MIT`
- **Validation documentée** : Cadre méthodologique documentaire sans logiciel exécutable (8 skills, 7 workflows, 12 modèles, 6 profils, 6 portes qualité QG-01..QG-06).
- **Corrections apportées à `calmtechnology-devtoolkit.json`** : mise à jour de `status` (`"unknown"` -> `"active"`), ajout de `license` (`"MIT"`), ajout du résumé documentaire.

### 3.4. Projets sans dépôt GitHub public accessible (9 projets)

Les 9 projets suivants ne figurent pas parmi les dépôts publics de `https://github.com/calmtechnology-ch` à la date de l'audit :

- **CoreS3-AudioCapture** (`libraries`)
- **CalmTechnology-EmbeddedSkills** (`tools`)
- **CalmTechnology-ProjectExplorer** (`tools`)
- **VoxS3** (`applications`)
- **CoreS3-EnviroVoice** (`applications`)
- **CoreS3-IFTTT** (`applications`)
- **CoreS3-Experimenter** (`experiments`)
- **CoreS3-RuleBot** (`experiments`)
- **AtomS3R-AudioTest** (`experiments`)

Conformément aux règles éditoriales strictes :
- `githubUrl` reste `null`.
- `license` reste `null`.
- `status` reste `"unknown"` (aucune assimilation automatique à un projet validé ou actif sans preuve publique vérifiée).
- `validation_fr` et `validation_en` restent `null`.
- Les descriptions factuelles déjà présentes en v0.1.0 sont conservées sans ajout spéculatif.

---

## 4. Points de vigilance pour l'utilisateur

1. **Décalages de version sur GitHub** :
   - Sur `VoiceKit`, le `README.md` indique `v0.6.7.2` alors que le dernier tag Git publié est `v0.6.2.1`.
   - Sur `VoiceJournal`, le `README.md` indique `v0.3.0`, le dernier tag Git est `v0.2.1` et la description du dépôt GitHub indique encore `v0.1.0`.
2. **Dépôt public supplémentaire détecté** : `CoreS3-DebugMonitor` est public sous licence MIT sur `calmtechnology-ch`, mais n'a pas été ajouté automatiquement car hors périmètre des 12 fiches demandées.
3. **Visibilité des 9 projets non publics sur GitHub** : leurs fiches restent affichées sur le site (`"public": true`) avec la mention explicite « Dépôt public non disponible » et « État non vérifié ». Si certains de ces projets ne doivent pas être mentionnés publiquement, il suffira de passer `"public": false` (tout en sachant que le fichier JSON reste visible dans le dépôt Git public — voir section Confidentialité).
