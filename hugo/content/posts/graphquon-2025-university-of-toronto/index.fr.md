---
title: "Deux ans de GraphQuon, du site web au podium"
date: 2025-11-15T10:00:00-05:00
lastmod: 2026-12-25T12:00:00-05:00
description: "J'ai aidé à accueillir GraphQuon 2024 à l'ÉTS et refait son site web, puis présenté Where to Wear? à Toronto en 2025. Diapositives incluses."
translationKey: graphquon-2025-university-of-toronto
topic: graphics
post_kind: conference
aliases:
  - /posts/graphquon-2024-ets/
tags:
  - Conference
  - GraphQuon
  - Infographie
  - ÉTS
images:
  - images/graphquon-2025-badge.webp
image_alt: "Badge GraphQuon 2025 au nom d'Antoine, École de Technologie Supérieure, avec la silhouette de Toronto, au-dessus d'un bord de métal rayé"
image_caption: "Mon badge de 2025 au-dessus d'un bord de métal rayé. La présentation portait justement sur les rayures."
---

GraphQuon est un atelier où les laboratoires d'infographie du Québec et de l'Ontario se montrent des travaux en cours avant la date limite de SIGGRAPH. En novembre 2024, j'étais du côté des hôtes à Montréal et je m'occupais du site web. Un an plus tard, je présentais à Toronto.

<!--more-->

## Montréal, 2024 : accueillir, un horaire à la fois

L'édition 2024 a eu lieu les 9 et 10 novembre à l'ÉTS. Ma part du travail était le site de l'événement, hébergé sur GitHub Pages. Je l'ai réécrit en composants web et j'ai déplacé tout le programme dans un seul fichier JSON. Un changement de dernière minute touche ainsi des données plutôt que du balisage. Je lui ai aussi donné un arrière-plan 3D, de circonstance pour un public d'infographie.

JSON est un format de texte simple pour les listes de faits. Une ligne du programme ressemble à ceci dans [le fichier](https://github.com/GRAPHQUON/graphquon.github.io/blob/main/2024/schedule.json) :

```json
{ "time": "09:00 - 09:20", "name": "Opening" }
```

La page lit le fichier et en tire l'horaire affiché. Si l'ouverture est décalée de dix minutes, quelqu'un change l'heure entre les guillemets. Personne n'a à chercher le bon endroit dans la mise en page, ni à risquer de la briser la veille.

Essayez sur un petit programme. Décalez toute la journée, puis voyez ce que fait une seule virgule oubliée.

{{< try "jsonprog" >}}

Le fichier échange un risque contre un autre. Personne ne peut plus briser la mise en page, mais une faute de frappe peut vider la page : l'habitude à garder est d'ouvrir la page une fois après chaque changement.

Cinq de mes demandes de fusion ont été acceptées dans [le dépôt du site](https://github.com/GRAPHQUON/graphquon.github.io/pulls?q=is%3Apr+author%3Aantoinebou12+is%3Amerged). Leurs dates racontent la vie de n'importe quel site d'événement : la réécriture en octobre, le nouvel horaire le 2 novembre, les commanditaires le 5, puis une petite correction pour les téléphones la veille de l'ouverture. La dernière, le 19, a ajouté les prix à l'horaire. Le [site de 2024](https://graphquon.github.io/2024/) est toujours en ligne.

![L'auditorium de l'ÉTS entre deux séances : plancher orange, rangées de chaises blanches, scène et lutrin éclairé](images/ets-auditorium-2024.webp "L'auditorium de l'ÉTS pendant GraphQuon 2024.")

Entre deux séances, j'ai discuté avec Masha Shugrina, de NVIDIA, l'une des deux conférencières invitées, de [Diffusion Texture Painting](https://research.nvidia.com/labs/toronto-ai/DiffusionTexturePainting/) : un pinceau qui peint sur un objet 3D avec un modèle de diffusion et fond un matériau dans le suivant. Ma propre recherche portait sur la façon dont une texture devrait changer avec le temps, alors la conversation tombait bien.

## Toronto, 2025 : Where to Wear?

L'édition suivante se tenait à l'[Université de Toronto](https://www.dgp.toronto.edu/graphquon/) les 15 et 16 novembre 2025. J'y ai présenté *Where to Wear?*, préparé avec mon directeur de recherche, Sheldon Andrews.

![Diapositive titre : Where to Wear?, Antoine Boucher, Sheldon Andrews, ÉTS, à côté d'un gros plan de surface rayée](images/where-to-wear-title.webp "La première diapositive.")

J'ai commencé par des objets qu'on a chez soi. Les rayures d'un bol à mélanger tournent en rond. Celles d'un plat à lasagne suivent des lignes. La deuxième diapositive le dit en une phrase : chaque surface a une biographie écrite par le frottement.

![L'intérieur d'un bol à mélanger pâle couvert de fines rayures circulaires](images/mixing-bowl-scratches.jpg "Le bol à mélanger des diapositives. Ses rayures suivent le mouvement du brassage.")

Venait ensuite la question pour une salle d'infographistes : une simulation peut-elle écrire cette biographie toute seule, pendant qu'elle tourne ? La présentation suit les étapes. Quand deux corps se touchent, on compare leur dureté, et seul le plus mou s'use. On trouve la zone exacte du contact. On calcule à quelle vitesse elle glisse et à quel point la friction tire. On ajoute le résultat à la texture.

Une texture, ici, est l'image enroulée autour d'un objet 3D, comme du papier autour d'un cadeau. Écrire dedans change l'apparence de l'objet et laisse sa forme tranquille.

{{< diagram "article-wear" "On se pose les mêmes questions pour chacun des deux corps, pendant que la simulation tourne." >}}

Le bol et le plat suivent cette liste. Une cuillère glisse en rond, alors les marques sont courbes. Un couteau glisse tout droit, alors elles suivent des lignes. Les marques gardent la trace de l'endroit du contact et de son sens.

![Un cube gris avec des rayures sombres et orientées, concentrées au milieu de chaque face](images/worn-cube-render.webp "Un cube usé, tiré de la diapositive de conclusion.")

## La question qui est revenue

GraphQuon existe pour les commentaires, et ceux que j'ai reçus portaient sur la preuve. Comment valider ce genre d'usure sur de vraies choses, des vêtements par exemple, au lieu de rester en simulation ?

Les diapositives contenaient un début de réponse : un capteur GelSight, un banc qui frotte des échantillons contre un abrasif et un atlas d'états d'usure entre lesquels interpoler.

Un capteur GelSight est un coussinet souple et enduit, avec des lumières et une caméra derrière. On le presse sur une surface et il épouse chaque rayure : la caméra photographie le relief, et la couleur du matériau ne gêne plus. La comparaison devient équitable : frotter un vrai échantillon un nombre connu de fois, presser le capteur dessus, puis demander le même frottement à la simulation et placer les deux images côte à côte.

Le sujet méritait plus de place et il l'a eue. Les échantillons mesurés sont une partie entière du [mémoire que j'ai soutenu l'été suivant]({{< ref "/posts/thesis-wear-texture-space/index.fr.md" >}}).

![Deux personnes en manteau d'hiver dans un stationnement du centre-ville de Toronto la nuit, avec la Tour CN éclairée en rouge](images/toronto-cn-tower-night.webp "Centre-ville de Toronto, novembre 2025.")

## Les diapositives

La présentation compte 28 diapositives et garde ses vidéos d'origine, ce qui explique son poids.

{{< deck src="graphquon-final.pptx" title="GraphQuon 2025 : Where to Wear?" label="Télécharger les diapositives GraphQuon (.pptx)" size="~116 Mo" viewer="false" >}}
