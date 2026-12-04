---
title: "Pourquoi avoir créé VoiceKit ?"
description: "Retour sur la création de VoiceKit, une bibliothèque open source pour intégrer la voix et les services d'intelligence artificielle au M5Stack CoreS3."
date: 2026-12-04
lang: "fr"
translationId: "why-voicekit"
category: "VoiceKit"
tags: ["voicekit", "architecture", "esp32-s3", "audio", "m5stack"]
image: "/images/articles/why-voicekit.webp"
imageAlt: "Pourquoi avoir créé VoiceKit ?"
draft: false
---

## Pourquoi développer une nouvelle bibliothèque alors que des solutions existent déjà ?

Au départ, mon objectif n'était pas de créer une bibliothèque supplémentaire pour ESP32. Je voulais expérimenter une autre manière d'interagir avec les systèmes embarqués : utiliser la voix pour accéder à des informations, dialoguer avec une intelligence artificielle et commander des fonctions matérielles.

Le M5Stack CoreS3 constitue une plateforme intéressante pour ces expériences. Il réunit un ESP32-S3, des microphones, un haut-parleur et un écran tactile dans un appareil compact.

Mais disposer du matériel nécessaire ne suffit pas. Il faut encore faire fonctionner ensemble la capture audio, la restitution sonore, la communication réseau et l'intelligence artificielle.

## Le véritable problème : l'intégration

Il existe déjà des bibliothèques audio, des outils de reconnaissance vocale et des exemples de connexion aux services d'IA. Je ne cherchais pas à les remplacer.

La difficulté que j'ai rencontrée était de réunir ces éléments dans une application embarquée cohérente. Une démonstration capable de prononcer une phrase n'est pas encore une application capable de gérer une conversation, une interruption ou une perte de connexion Wi-Fi.

Au cours de mes expérimentations, j'ai notamment travaillé sur la fin de lecture des réponses audio, la validation des enregistrements, les interactions tactiles et la reconnexion réseau. Ces problèmes reviennent d'une application à l'autre.

L'idée de VoiceKit est née de ce constat : pourquoi reconstruire ces mécanismes chaque fois que je souhaite expérimenter une nouvelle application vocale ?

## Une bibliothèque plutôt qu'un assistant vocal unique

VoiceKit est une bibliothèque C++17 destinée au M5Stack CoreS3. Elle fournit une interface commune pour exploiter Google Gemini Live et OpenAI Realtime, gérer les échanges audio et construire des interactions vocales.

Je souhaitais séparer les mécanismes techniques de la fonction propre à chaque application. Une station environnementale, un carnet vocal et un assistant conversationnel n'ont pas les mêmes objectifs, mais peuvent partager une partie de leur infrastructure audio et réseau.

Les exemples et applications du dépôt illustrent cette approche, depuis la synthèse vocale jusqu'aux conversations en temps réel.

## La voix doit rester sous le contrôle de l'utilisateur

Une interface vocale ne devient pas automatiquement naturelle parce qu'elle utilise une intelligence artificielle. Il faut aussi pouvoir comprendre quand l'appareil écoute, quand il répond et comment interrompre une interaction.

VoiceKit propose notamment une interaction Push-to-Talk en deux clics : le premier démarre l'écoute, le second termine l'enregistrement. Une validation locale permet de rejeter le silence, et une commande STOP permet d'interrompre la réponse.

Cette approche n'est pas entièrement mains libres. Elle privilégie une interaction explicite. La détection locale d'un mot de réveil constitue une autre piste, encore expérimentale dans VoiceKit.

## Intelligence artificielle dans le cloud, logique locale dans l'appareil

VoiceKit utilise des services d'IA distants pour les conversations avancées. Cela permet d'exploiter des capacités linguistiques que le microcontrôleur ne fournit pas lui-même.

Cette architecture implique cependant une connexion Internet, des clés API, une dépendance aux fournisseurs et des coûts éventuels liés à leur utilisation. Il est important de tenir compte aussi de la transmission des données vocales.

Tout ne doit pas pour autant être confié à un modèle distant. VoiceKit comprend un registre d'outils locaux permettant d'exécuter des actions déterministes sur l'appareil. La logique matérielle peut ainsi rester locale lorsque l'application le permet.

L'objectif est de combiner ces deux approches plutôt que de les opposer.

## Du prototype à un système réutilisable

Le développement de VoiceKit m'a également conduit à accorder davantage d'importance aux tests sur le matériel réel. Une compilation réussie ne garantit pas que le microphone, le haut-parleur, les commandes tactiles et les connexions réseau fonctionneront correctement ensemble.

La bibliothèque dispose aujourd'hui de tests natifs, de procédures de compilation des exemples et d'une documentation de validation matérielle. Ces éléments facilitent la détection des régressions lors des évolutions du projet.

VoiceKit conserve des limites : le CoreS3 est sa seule plateforme officiellement supportée, les conversations cloud nécessitent une connexion réseau et certaines fonctions restent expérimentales.

## Pourquoi partager VoiceKit en open source ?

VoiceKit est avant tout le résultat d'expérimentations. Le rendre accessible permet à d'autres développeurs d'examiner son fonctionnement, de reproduire les exemples, d'adapter la bibliothèque et de comprendre les choix techniques qui ont guidé sa conception.

Le projet est publié sous licence MIT, avec des conditions distinctes pour certains composants tiers.

Je ne prétends pas proposer une solution universelle aux interfaces vocales embarquées. Je souhaite disposer d'une base réutilisable pour explorer de nouvelles applications et partager ce que j'apprends au cours de leur développement.

Pour moi, l'intérêt de l'intelligence artificielle embarquée ne réside pas uniquement dans la possibilité de converser avec un appareil. Il réside aussi dans les nouvelles formes d'interaction que la voix rend possibles avec des objets du quotidien.

## Code source et documentation

- [VoiceKit sur GitHub](https://github.com/calmtechnology-ch/VoiceKit)

*Cet article présente les motivations et les choix de conception du projet. Il ne constitue pas un tutoriel d'installation.*
