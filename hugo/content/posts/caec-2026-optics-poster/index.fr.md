---
title: "Deuxième en optique, avec une affiche sur les rayures"
date: 2026-03-30T14:30:00-04:00
lastmod: 2026-12-26T12:00:00-05:00
description: "Mon affiche sur l'usure en temps réel a pris la 2e place en optique au CAÉC 2026, à l'ÉTS. Déplacez une lampe pour voir pourquoi une rayure y a sa place."
translationKey: caec-2026-optics-poster
topic: graphics
post_kind: conference
tags:
  - Conference
  - CAÉC
  - ÉTS
  - Infographie
  - Optique
images:
  - images/scratches-two-lamps.webp
image_alt: "La même surface grise deux fois : presque unie sous une lampe au plafond, couverte de rayures nettes sous une lampe basse"
image_caption: "Les mêmes rayures deux fois. À gauche, la lampe est au-dessus. À droite, elle est basse et sur le côté. Image tirée de la démo plus bas."
---

Le 30 mars 2026, j'étais debout à côté d'une affiche sur les rayures, au CAÉC, le congrès annuel des étudiantes et étudiants en recherche de l'ÉTS. Elle a pris la deuxième place en optique. Ma recherche est en infographie, alors la catégorie mérite une explication, et l'explication est plutôt belle.

<!--more-->

## Une heure à côté d'un panneau

[Ce congrès](https://caec.etsmtl.ca/) réunit les étudiants aux cycles supérieurs de l'ÉTS depuis 2017. On présente en français ou en anglais, de trois façons, et [la journée](https://caec.etsmtl.ca/programme-2024/) réserve un moment à chacune.

| Format | Quand | Ce que ça demande |
|---|---|---|
| Présentation de 10 minutes | 9 h 15 à 10 h 30 | Des détails d'ingénierie, puis des questions |
| Présentation de 3 minutes | 10 h 30 à 11 h 30 | Une seule idée, que tout le monde peut suivre |
| Affiche | 14 h 30 à 15 h 30 | Des images, et une heure de conversation |

La mienne était une affiche. Dans une présentation, la personne qui parle choisit l'ordre. Devant une affiche, on commence par l'image qui attire l'œil, et la première question peut porter sur le dernier résultat.

![Deux personnes discutent devant une affiche de recherche sur un support, près de grandes fenêtres](images/poster-session.webp "Devant mon affiche. Je suis à droite, une canette à la main.")

## De quoi parlait l'affiche

Glissez une boîte sur le plancher d'une simulation toute la journée, et le plancher reste parfait. L'affiche montrait une façon de changer ça pendant que la simulation tourne : le contact laisse des marques dans la texture, l'image enroulée autour d'un objet 3D. Des mesures prises sur des surfaces vraiment frottées nourrissent le résultat.

{{< diagram "article-two-sides" "Deux surfaces s'usent en parallèle, une sur un banc et une dans la simulation. C'est la comparaison qui fait des marques plus qu'une décoration." >}}

La méthode elle-même, avec sa propre démo, est dans [l'article sur mon mémoire]({{< ref "/posts/thesis-wear-texture-space/index.fr.md" >}}).

## Pourquoi une rayure relève de l'optique

Une rayure dans un plancher gris est encore grise. Personne n'y a mis de peinture. Ce qu'on remarque, c'est un petit creux dont les deux parois renvoient la lumière dans des directions différentes.

Placez une lampe juste au-dessus : les deux parois reçoivent presque la même lumière, et le creux se cache. Baissez la lampe sur un côté : une paroi s'éclaire et l'autre s'assombrit. C'est pour ça qu'on incline un téléphone pour chercher les rayures sur son écran.

Essayez. Baissez la lampe, faites-lui faire le tour, puis remplacez les creux par de la peinture.

{{< try "raking" >}}

La peinture est la façon facile d'imiter l'usure dans un jeu, et la démo montre ce qui la trahit : des marques peintes ont la même allure de partout. Les vraies vont et viennent quand la lumière bouge. Une simulation qui veut une usure crédible doit changer la façon dont la surface répond à la lumière, et pas seulement sa couleur.

Le capteur derrière les mesures se sert du même effet. Un GelSight presse un gel souple et enduit sur la surface, l'éclaire de plusieurs côtés, puis [déduit le relief à partir des nuances de lumière](https://doi.org/10.3390/s17122762). Le banc du diagramme lit donc lui aussi les rayures avec de la lumière.

## Un prix à part

Les affiches avaient plusieurs prix ce jour-là : la meilleure affiche, le choix du public, un prix en technologies de la santé et un en optique. Le prix en optique était commandité par un chapitre d'Optica, la société qui s'appelait autrefois OSA. La [galerie du congrès](https://caec.etsmtl.ca/galerie/) montre la cérémonie, animée par Leyla Agosti Cagalli Burri.

J'ai pris la deuxième place dans cette catégorie, avec un projet d'infographie. Les deux domaines ont plus en commun qu'il n'y paraît : l'un étudie le comportement de la lumière, l'autre passe son temps à l'imiter.

## De quoi on a parlé

Les conversations sont allées bien plus loin que les rayures. On a parlé du classement automatique de commits, de l'entraînement d'un modèle à l'aide d'un autre et, bien sûr, d'optique.

Avec Samuel Lefebvre, il était question de réalité virtuelle, et de ce qui rend un monde virtuel plus facile à croire. L'usure est une petite réponse. Dans un lieu où des gens sont censés avoir vécu, quelque chose devrait avoir l'air d'avoir servi.

La même recherche avait été [une présentation à Toronto]({{< ref "/posts/graphquon-2025-university-of-toronto/index.fr.md" >}}) quatre mois plus tôt, et elle est devenue un mémoire terminé en août.
