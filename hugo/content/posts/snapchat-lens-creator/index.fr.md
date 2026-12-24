---
post_kind: article
title: "Mes lentilles Snapchat ont été jouées 14 millions de fois"
date: 2023-02-16T12:00:00-05:00
lastmod: 2026-12-24T12:00:00-05:00
description: "J'ai créé 42 lentilles Snapchat entre 2017 et 2020, pour le plaisir et pour des clients Fiverr. On y joue encore longtemps après mon arrêt."
translationKey: snapchat-lens-creator
topic: maker
tags:
  - Snapchat
  - Lens Studio
  - AR
  - Side Project
images:
  - images/lens-insights-february-2023.png
image_alt: "Lens Insights de Snapchat en février 2023 : 6,21 millions de lectures, 12,11 millions de vues et les lentilles les plus jouées, dont Face Ghosting et BIG SMILE"
show_hero: false
---

J'ai créé ma dernière lentille Snapchat en 2020. Quand j'ai regardé les statistiques en février 2023, mes lentilles avaient été jouées 6,21 millions de fois. En octobre 2026, la même page affichait 14,07 millions. Tout a commencé en 2017, pour le plaisir, et c'est devenu 42 lentilles, une petite activité sur Fiverr, un outil repris par d'autres créateurs et un appel de Snapchat.

<!--more-->

![Page Lens Insights de Snapchat en février 2023, avec le total des lectures, un graphique quotidien et les lentilles les plus jouées](./images/lens-insights-february-2023.png "La page Lens Insights en février 2023. Les visages sont le mien.")

## Des chiffres qui ont continué de monter

Une lecture, c'est quelqu'un qui ouvre la lentille. Une vue, c'est quelqu'un qui voit le résultat, souvent dans le snap d'un ami. C'est pourquoi il y a plus de vues que de lectures.

| Total cumulatif | Février 2023 | Octobre 2026 |
| --- | --- | --- |
| Lectures | 6,21 millions | 14,07 millions |
| Vues | 12,11 millions | 20,48 millions |
| Partages | 616 400 | 712 900 |
| Favoris | 6 893 | 10 250 |

Quelques lentilles font l'essentiel du total. En 2023, [Go Crazy Facetime](https://lens.snap.com/experience/5f5c0865-026f-4453-af59-b7cd592ebece) comptait à elle seule environ 2,93 millions de lectures, Face Ghosting 1,24 million et [BIG SMILE](https://lens.snap.com/experience/fa538826-5448-4420-9390-b775b823eb5c) 520 000. À elles trois, elles font 4,69 millions, environ les trois quarts du total, et les 39 autres se partagent le reste.

Je ne m'explique pas tout à fait la croissance qui a suivi. Le graphique de la capture montre environ deux cents lectures par jour ordinaire, ce qui ne donne pas près de huit millions en moins de quatre ans. Certaines lentilles sont peut-être revenues par vagues, ou Snapchat compte peut-être autrement aujourd'hui.

Le calcul est court. De la mi-février 2023 à octobre 2026, il y a environ 1 330 jours. À 200 lectures par jour, ça donne 266 000. L'augmentation réelle est de 7,86 millions, soit près de 5 900 par jour en moyenne, une trentaine de fois plus.

Le tableau cache un deuxième changement. Jusqu'en 2023, il y avait presque deux vues par lecture. Depuis, les lentilles ont gagné 7,86 millions de lectures et 8,37 millions de vues, donc à peu près une pour une. Les gens envoient peut-être le résultat à moins d'amis ou, encore une fois, c'est peut-être le compte qui a changé.

## Un visage, une idée

Les lentilles qui ont marché se décrivent en une phrase. BIG SMILE étire votre sourire beaucoup trop loin. [Old School Paint](https://lens.snap.com/experience/880efb0b-515a-4fc6-b160-5d88fc7965d0) met votre visage dans la fenêtre d'un logiciel de dessin des années 1990. [Half Life Face](https://lens.snap.com/experience/37a9a4d6-9e42-4476-af95-1327e472cf3a) et [Scared Hamster](https://lens.snap.com/experience/b32900f3-428d-45cc-bada-0a7515ce2e68) portent bien leur nom, et [ETS HELMET](https://lens.snap.com/experience/2ef5605f-dd55-4b48-b279-b8e22ff61263) était pour mon école de génie. Les liens ouvrent les lentilles dans le navigateur si vous autorisez la caméra.

Je les construisais dans Lens Studio, l'éditeur gratuit de Snapchat, qui s'occupe du suivi du visage. Il me restait l'idée, le dessin et le rythme. J'ai aussi vendu le même travail sur Fiverr et créé des lentilles pour des clients.

Le suivi du visage, c'est le programme qui retrouve les yeux, le nez et la bouche dans chaque image de la caméra, plusieurs fois par seconde. Quand vous tournez la tête, le dessin tourne avec vous, et la personne qui crée la lentille n'a pas à écrire cette partie.

Elles n'ont pas toutes vu le jour. Certaines ont été refusées à la révision de Snapchat, d'autres par le client. Un refus me servait d'exercice pour la suivante.

{{< diagram "article-path" "La plupart des étapes concernent l'idée et le dessin. Le script n'intervient que si quelque chose doit bouger." >}}

## Le script repris par d'autres créateurs

Dans Lens Studio, les effets animés se font avec une séquence d'images PNG à fond transparent. Ma source était en général une vidéo ou un GIF, parfois tourné sur fond vert, et découper tout ça en images à la main est un travail lent.

En février 2019, j'ai écrit un script Python pour le faire : on lui donne une vidéo, il enlève le vert et produit un PNG transparent par image. Je l'ai mis sur GitHub sous le nom de [GreenScreenVideotoAlphaPNGs]({{< ref "/projects/notes/greenscreenvideotoalphapngs/index.fr.md" >}}), et d'autres créateurs de lentilles se sont mis à l'utiliser.

Un extrait de trois secondes à 30 images par seconde, c'est 90 images, donc 90 découpages soignés autour du sujet. Chaque PNG produit garde aussi le degré de transparence de chaque pixel. Là où il y avait du vert, on voit la caméra, et un chien qui danse, filmé devant un drap, se retrouve à danser sur votre tête.

Voici le même calcul sur un dessin. La chemise est blanche et, sur ce vert, les réglages habituels la changent en fantôme. Essayez de la réparer avec le deuxième curseur.

{{< try "greenscreen" >}}

## Un appel de Snapchat

À un moment, Snapchat m'a téléphoné pour savoir ce que je pensais de Lens Studio, en recueillant l'avis de gens qui s'en servaient. J'avais commencé à créer des lentilles pour m'amuser, et voilà que l'entreprise me demandait comment améliorer son propre outil.

Quand j'ai écrit sur le sujet pour la première fois, en 2023, je regardais du côté de Meta Spark pour la suite. Meta a depuis [fermé cette plateforme](https://spark.meta.com/blog/meta-spark-announcement/) aux créateurs externes, avec les effets qu'ils y avaient faits. Une expérience ultérieure suivait le corps entier avec une [Kinect et p5.js]({{< ref "/posts/kinectron-p5-sketch-gif/index.fr.md" >}}), pour un cours. Les lentilles Snapchat, elles, tournent encore, six ans après la dernière.
