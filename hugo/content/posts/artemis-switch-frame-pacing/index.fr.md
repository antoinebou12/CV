---
post_kind: article
title: "Où attend une image diffusée vers une Nintendo Switch"
date: 2026-10-20T10:00:00-04:00
lastmod: 2026-12-24T12:00:00-05:00
description: "Suivre une image de mon PC à une Nintendo Switch, le bogue de cadence que j'ai écrit moi-même, et ce que l'écran 400x240 d'une New 3DS oblige à sacrifier."
translationKey: artemis-switch-frame-pacing
topic: maker
project_docs: artemis-switch
aliases:
  - /posts/handheld-streaming-homebrew/
  - /posts/sm64coopdx-switch-new3ds-port/
tags:
  - Nintendo Switch
  - Nintendo 3DS
  - C++
  - Graphics
  - Homebrew
images:
  - images/artemis-performance.png
image_alt: "Panneau de performance d'Artemis-Switch : 12,0 Mbps, réception 1,07 ms, décodage 1,02 ms, rendu 15,54 ms"
show_hero: false
---

Le 10 août 2026, deux jours après avoir créé mon fork de Moonlight-Switch, je diffusais mon PC vers une Nintendo Switch et j'ai ouvert le panneau de performance. Recevoir une image prenait 1,07 ms et la décoder, 1,02 ms. Le rendu en prenait 15,54, presque toute la durée d'une image à 60 images par seconde (16,7 ms). Le panneau ne pouvait pas dire où une image avait attendu. J'en ai donc suivi une du réseau jusqu'à l'écran, puis j'ai tenté le même trajet sur une console beaucoup plus petite.

<!--more-->

![Panneau de performance d'Artemis-Switch : débit 12,0 Mbps, signal Wi-Fi complet, réception 1,07 ms, décodage 1,02 ms, rendu 15,54 ms](./images/artemis-performance.png "Le panneau le 10 août 2026, en pleine diffusion.")

## Ce qui existait déjà

L'essentiel de la machine n'est pas de moi. [Moonlight-Switch](https://github.com/XITRIX/Moonlight-Switch), de XITRIX, avait déjà l'interface, le protocole de diffusion Moonlight, le décodage vidéo matériel et un moteur de rendu. Du côté du PC, c'est Sunshine ou Apollo qui capture le bureau et l'envoie en vidéo compressée.

Ma première contribution à ce projet était petite. En mars 2026, il ne compilait plus avec la chaîne d'outils Switch du moment. La [demande de fusion #286](https://github.com/XITRIX/Moonlight-Switch/pull/286) l'a corrigé dans quatre fichiers : de l'arithmétique sur des pointeurs sans type, un appel à FFmpeg déconseillé, et un `#elif` sans condition qui aurait dû être un `#else`. Elle a été fusionnée deux jours plus tard.

[Artemis-Switch]({{< ref "/projects/notes/artemis-switch/index.fr.md" >}}), mon fork, a commencé en août. Il ajoute une mise à l'échelle et une netteté adaptées à l'écran de la Switch, des profils de diffusion enregistrés et un menu qui s'ouvre par-dessus l'image pour envoyer des raccourcis clavier au PC. Il comptait 46 étoiles sur GitHub en décembre 2026.

![Menu rapide d'Artemis-Switch : clavier, raccourcis de fenêtre, raccourcis de l'hôte, commandes du serveur et souris](./images/artemis-quick-menu.png "Le menu par-dessus l'image : déplacer une fenêtre du PC sans quitter le divan.")

## Quatre repères par image

Une image décodée ne va pas directement à l'écran. Elle entre dans une courte file, et le moteur de rendu en choisit une quand il est prêt à dessiner. Le panneau mesurait les deux côtés de cette file et rien de ce qui se passait dedans.

Pourquoi une file ? Le Wi-Fi livre les images de façon irrégulière, alors que l'écran en veut une à un rythme constant. Une courte attente cache la différence, et c'est aussi un délai entre le pouce et l'image. Décider combien de temps retenir chaque image, c'est ce qu'on appelle la cadence. Si le Wi-Fi lui-même est le maillon faible, il vaut mieux commencer par [le mesurer pièce par pièce]({{< ref "/posts/home-wifi-audit-with-claude/index.fr.md" >}}).

Le compromis se sent bien ci-dessous. Augmentez l'attente voulue jusqu'à ce que les marques orange disparaissent, puis regardez l'âge que l'image a pris. Allez-y lentement : pendant un moment rien ne change, parce qu'une attente ne compte que lorsqu'elle atteint le prochain battement de l'écran.

{{< try "pacing" >}}

Deux jours après cette capture, j'ai fusionné une télémétrie qui marque chaque image quatre fois : quand ses données sont arrivées, quand elle est décodée, quand elle est choisie et quand elle est dessinée. Le temps entre « décodée » et « choisie » est l'attente que je ne voyais pas. Le panneau l'affiche maintenant à côté des autres, avec le total de l'arrivée au dessin. Ce total ne couvre que la Switch. L'encodage sur le PC, le trajet en Wi-Fi et l'écran lui-même s'ajoutent.

{{< diagram "article-stamps" "Les quatre repères et le temps qui les sépare. L'attente dans la file est la partie que personne ne voyait avant." >}}

Le même changement a rebâti le mode à faible latence autour de deux règles. N'afficher que l'image la plus récente, et la retenir jusqu'à une échéance calculée d'après la durée récente du dessin.

## L'image la plus récente, qui n'arrivait jamais

Chaque règle était raisonnable. Ensemble, dans l'ordre où je les avais écrites, elles pouvaient figer l'écran.

Le code commençait par jeter tout sauf l'image la plus récente, puis vérifiait si l'échéance de celle-ci était venue. Supposons qu'une image attende et soit presque due. Une autre arrive. Celle qui attendait est jetée, et la nouvelle a une échéance plus tardive : on n'affiche donc rien encore. Puis une autre arrive. Les images continuent d'entrer et l'écran continue de montrer une vieille image.

La [correction](https://github.com/antoinebou12/Artemis-Switch/blob/main/app/src/streaming/LowLatencyFrameSelection.hpp), le 16 septembre, inverse les deux étapes. C'est l'échéance de la plus ancienne image qui décide quand on peut afficher, et la file ne saute à la plus récente qu'ensuite :

```cpp
// Commentaires abrégés
const bool backlogged = queue.size() - 1 > targetBufferedFrames;
if (!backlogged && now < queue.front().timeEstimate - lead) {
    return false;            // pas encore : on garde tout
}
while (queue.size() > 1) {   // c'est l'heure : sauter à la plus récente
    dropFrame(queue.front());
    queue.pop_front();
}
return true;
```

Voici les deux ordres côte à côte, avec des nombres ronds inventés : une image arrive toutes les 17 ms et doit s'afficher 20 ms après son arrivée.

| Temps | Ce qui se passe | Jeter, puis vérifier | Vérifier, puis jeter |
| --- | --- | --- | --- |
| 0 ms | L'image A arrive, due à 20 | Attend 20 | Attend 20 |
| 17 ms | L'image B arrive, due à 37 | Jette A, attend 37 | Garde A et B |
| 20 ms | A est due | Rien à montrer, A n'est plus là | Montre B, la plus récente |
| 34 ms | L'image C arrive, due à 54 | Jette B, attend 54 | Garde C |
| 51 ms | L'image D arrive, due à 71 | Jette C, attend 71 | Garde C et D |
| 54 ms | C est due | Rien à montrer, C n'est plus là | Montre D, la plus récente |

Avec le premier ordre, l'écran est toujours à 20 ms de montrer quelque chose.

Raccourcissez l'attente sous 17 ms et les deux ordres donnent le même résultat. C'est ainsi que l'erreur pouvait passer inaperçue.

{{< try "freeze" >}}

Si trop d'images s'accumulent, l'échéance est ignorée pour qu'un rendu bloqué puisse se rattraper. Un test rejoue maintenant cette séquence exacte à 60 et à 30 images par seconde, avec une horloge simulée. J'aurais dû l'écrire avant la fonction, puisqu'il ne demande ni console ni réseau. Ce qui me manque encore, c'est une mesure de latence avant et après, prise sur une vraie Switch.

## La même diffusion sur un écran de 400x240

C'est avec la New Nintendo 3DS que les choses se corsent. [Artemis-N3DS]({{< ref "/projects/notes/artemis-n3ds/index.fr.md" >}}) est mon fork de [moonlight-N3DS, de zoeyjodon](https://github.com/zoeyjodon/moonlight-N3DS), la version que la plupart des gens devraient regarder en premier. La New 3DS a un décodeur H.264 matériel. La 3DS d'origine doit décoder en logiciel et y perd des images.

L'écran du haut fait 400 pixels sur 240. Le profil à faible latence demande donc exactement cette taille au PC, à 60 images par seconde et 1 Mbps. La capture de la Switch plus haut tournait à 12. Un menu dessiné par-dessus l'image en cacherait presque tout : la vidéo garde l'écran du haut et le reste descend sur celui du bas, soit la manette, la souris, le clavier, le zoom et les statistiques.

Cet écran a aussi un coût. Redessiner du texte prend du temps à la vidéo, alors il est rafraîchi bien moins souvent que l'image. Quand la console prend du retard, les images périmées sont sautées, le même choix que sur la Switch.

## Quand le jeu tourne sur la console

L'étape suivante était de se passer du PC. [sm64coopdx](https://github.com/coop-deluxe/sm64coopdx), de la Coop Deluxe Team, est une version coopérative en ligne du portage PC de Super Mario 64. Le moteur multijoueur et ses mods Lua sont leur travail. [Mon fork]({{< ref "/projects/notes/sm64coopdx-switch-n3ds/index.fr.md" >}}) ajoute la couche qui parle à la console, pour la Switch puis la New 3DS : l'affichage, les commandes, le son et les fils d'exécution. Il ne contient aucune donnée du jeu : il faut votre propre copie légale de la ROM nord-américaine.

Le plus beau bogue du projet était sur la 3DS. La version installée mourait au démarrage avec « Citro3D could not start », Citro3D étant la bibliothèque graphique. Les émulateurs la faisaient tourner. Le même programme lancé depuis le Homebrew Launcher aussi.

La cause était un seul réglage du paquet, qui demandait la mémoire de la 3DS d'origine : 64 Mo, dont le jeu occupait déjà environ 63. Il ne restait rien pour le graphisme. Les émulateurs ignorent ce réglage et le lanceur fournit le sien, si bien que seule une vraie console pouvait montrer le problème. La version 0.0.3 demande la configuration de la New 3DS, 124 Mo, et un test vérifie maintenant le paquet.

Sur la plupart des puces graphiques, un jeu peut exécuter son propre petit programme pour colorer chaque pixel. Ce programme s'appelle un nuanceur de pixels, et beaucoup d'effets en dépendent.

La puce graphique n'a pas de nuanceurs de pixels programmables. Le rendu traduit donc les effets courants du jeu vers les étages fixes de la puce, et compte les dessins qu'il ne peut pas reproduire au lieu de les cacher. La cible est de 30 images par seconde, stables. Mes propres notes de portage disent encore de ne pas le qualifier de jouable avant qu'il passe une liste de vérifications sur une vraie console, du son qui ne coupe jamais à une séance de 30 minutes sans que la mémoire grossisse.

## Si votre diffusion semble en retard

Un panneau qui affiche 12 Mbps et un signal complet peut encore cacher le délai qu'on sent dans le pouce. Regardez le temps entre *décodée* et *choisie* avant de toucher au débit. Un débit plus bas donne des images plus légères, et il ne change rien pour une image déjà rendue sur la console, qui attend son tour.
