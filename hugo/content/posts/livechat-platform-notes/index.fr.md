---
title: "Choisir un clavardage pour une boutique en ligne bilingue"
date: 2020-09-15T10:00:00-04:00
lastmod: 2026-12-25T12:00:00-05:00
description: "3CX, ManyChat, Kommunicate et Chatwoot ajoutent tous une bulle de clavardage à un site. Comment j’ai choisi pour une boutique bilingue."
translationKey: livechat-platform-notes
post_kind: article
topic: platform
tags:
  - Live Chat
  - Chatbot
  - Customer Support
  - Open Source
images:
  - images/chatwoot-inbox.png
image_alt: "Page de réglages de Chatwoot listant des boîtes pour Telegram, Line, WhatsApp, Messenger et le clavardage web"
show_hero: false
---

En 2020, je travaillais sur le site d’une boutique qui vend en français et en anglais, et l’équipe avait besoin d’un clavardage, d’un robot et d’un outil avec lequel ses agents pourraient vraiment travailler. Quatre produits promettaient une bulle de clavardage sur le site. C’étaient en fait quatre sortes de produits différentes, et c’est en comprenant laquelle était laquelle que le choix s’est fait.

<!--more-->

## Quatre produits derrière la même bulle

3CX est un système téléphonique. Il gère les postes, le routage des appels et les réunions, et son clavardage web arrive chez les mêmes agents qui répondent au téléphone.

ManyChat est un outil de marketing. Il automatise des conversations sur Instagram et Facebook pour recueillir des contacts et mener des campagnes. Il est bon pour lancer des conversations, et n’a jamais été pensé comme un service de soutien.

Kommunicate fait passer le robot en premier. Il répond à ce qu’il peut, puis transfère la conversation à une personne. L’entreprise héberge le tout, donc il n’y a rien à exploiter soi-même.

Chatwoot est une boîte de réception partagée. Le clavardage du site, les courriels et les messageries arrivent dans une seule liste qu’une équipe peut se répartir. Le cœur est à code ouvert, sous licence MIT, et on peut payer la version hébergée ou l’installer sur son propre serveur.

![Page de réglages de Chatwoot listant des boîtes pour Telegram, Line, le clavardage web, WhatsApp et Messenger](images/chatwoot-inbox.png "Chatwoot traite chaque canal comme une boîte de réception. Capture du projet, interface de 2024.")

Côte à côte, les quatre donnent ceci :

| Produit | Ce qu’il est d’abord | Le plus fort quand | À éviter si |
| --- | --- | --- | --- |
| 3CX | Un système téléphonique | Les mêmes personnes répondent aux appels et au clavardage | Les demandes durent plusieurs jours |
| ManyChat | Un outil de marketing | On mène des campagnes sur les réseaux sociaux | Il vous faut un service de soutien |
| Kommunicate | Un robot, puis une personne | Beaucoup de questions reviennent | Vous voulez l’héberger vous-même |
| Chatwoot | Une boîte de réception partagée | Une équipe se répartit plusieurs canaux | Personne ne peut s’occuper d’un serveur et vous ne voulez pas payer l’hébergement |

## Ce dont l’équipe avait besoin

Je les ai comparés à partir de quatre questions. Combien de temps faudrait-il pour former les personnes qui répondent ? Pourraient-elles travailler dans les deux langues ? Qui s’occuperait du serveur ? Et à qui appartiendrait le robot, au soutien ou au marketing ?

Aucun produit ne gagnait partout. ManyChat est conçu pour les campagnes, et notre problème était de répondre à des questions. Chatwoot offrait le plus de contrôle, mais l’héberger veut dire prendre en charge les sauvegardes, les mises à jour et la sécurité, et c’est un vrai travail pour une équipe dont le métier est de vendre.

## Pourquoi le système téléphonique a gagné

L’entreprise payait déjà 3CX. Ajouter son clavardage n’amenait ni nouveau fournisseur ni deuxième écran à surveiller, et les personnes qui connaissaient les clients seraient celles qui répondent. J’ai configuré le clavardage sur le site de la boutique et ajouté un robot 3CX pour les questions simples, afin que les clients puissent d’abord se débrouiller seuls.

{{< sequence title="Une question sur le site de la boutique" >}}
actors: Client | Robot | Personne à la boutique
Client -> Robot: Pose une question
Robot --> Client: Répond si elle est simple
Robot -> Personne à la boutique: Sinon, la transmet
Personne à la boutique --> Client: Répond, en français ou en anglais
{{< /sequence >}}

Il y avait un prix à payer. Un système téléphonique avec un clavardage est moins bon qu’un vrai outil de soutien pour suivre une demande sur plusieurs jours, et plus difficile à relier à autre chose. Pour cette équipe, avoir le moins de choses nouvelles à apprendre comptait davantage.

## Si vous choisissez aujourd’hui

Je poserais les mêmes quatre questions aujourd’hui, et une autre avant elles : qu’est-ce que vous payez déjà ? En lisant de haut en bas, le premier oui indique où je commencerais à regarder.

{{< diagram "article-choice" "Une première direction seulement. Essayez le produit avec les personnes qui répondront avant de signer quoi que ce soit." >}}

Pour une boutique comme celle-ci, mais sans système téléphonique, je commencerais par Chatwoot. Vérifiez les prix et les canaux sur le site de chaque fournisseur, parce que les deux changent souvent. Si vous l’hébergez vous-même, [un proxy inverse]({{< ref "/posts/reverse-proxy-infrastructure/index.fr.md" >}}) peut lui donner une adresse et un certificat. Puis envoyez au clavardage une vraie question dans chaque langue, tard le soir. Ce que devient ce message jusqu’au matin vous en dira plus que la liste des fonctions.

Voici ce test en petit. Déplacez l’heure, changez la question, puis désactivez le bot.

{{< try "nightchat" >}}

La dernière case coûte une phrase dans les réglages, et elle aide dans tous les cas où le bot ne peut rien. Elle mérite d’être écrite avant de configurer le moindre bot.
