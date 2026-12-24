---
title: "Les nombres premiers sur une spirale en 3D"
description: "Placez chaque entier sur une spirale dans l'espace : les nombres premiers s'alignent sur certains bras et en évitent d'autres. Tournez-la, éclairez un bras et découvrez pourquoi."
date: 2017-04-08
lastmod: 2026-12-24
translationKey: lab-spiral
layout: lab
lab: spiral
weight: 20
facts: ["Article, 2017", "Démo WebGL, 2026"]
links:
  - { label: "Lire l'article (PDF, en anglais)", url: "/papers/A_3D_variant_of_Vogel_s_model_to_observe_prime_patterns_in_a_spherical_coordinate_system.pdf" }
  - { label: "Voir l'animation d'origine", url: "https://www.youtube.com/watch?v=mHnxP8Gl0_A" }
---

## Comment les points sont placés

Le modèle de Vogel décrit les graines d'un tournesol : la graine numéro *n* se trouve à une distance √n du centre, tournée d'un angle constant. Mon article a transposé l'idée en coordonnées sphériques. L'entier *n* est au rayon √n, et ses deux angles valent *n*.

Avec un radian par pas, les points forment 44 bras courbés. Les nombres premiers en remplissent certains et en laissent d'autres vides. L'article avait remarqué trois lignes voisines sans aucun nombre premier.

## Pourquoi certains bras sont vides

Quarante-quatre radians font presque exactement sept tours (44 ÷ 2π = 7,003). Donc *n* et *n* + 44 tombent presque dans la même direction, et chaque bras contient les nombres qui ont le même reste quand on les divise par 44.

Ce « presque » explique pourquoi les bras se courbent. Quarante-quatre radians dépassent sept tours d'environ un degré. Chaque pas vers l'extérieur ajoute ce degré : le bras dérive lentement, et il lui faut environ 355 pas pour faire le tour complet.

Le 44 vient d'un vieux raccourci pour π, la fraction 22/7. Un tour vaut 2π, donc sept tours font à peu près 2 × 22 = 44. La fraction 355/113, plus précise, marche de la même façon : 710 radians font 113 tours, presque sans reste.

Le motif s'explique tout seul. Tous les nombres d'un bras pair sont pairs, donc un seul au plus peut être premier, le nombre 2. Tous ceux des bras 11 et 33 sont des multiples de 11, donc seul 11 est premier. Les bras 10, 11 et 12 sont côte à côte : pair, multiple de 11, pair. Voilà les trois lignes vides de l'article, et les bras 32, 33 et 34 font la même chose de l'autre côté.

{{< diagram "arms" "Deux questions sur le reste suffisent pour savoir si un bras peut contenir beaucoup de nombres premiers." >}}

Suivez le bras 3 et le bras 11 vers l'extérieur pour voir la différence. Chaque pas ajoute 44 :

| Bras | Premiers nombres du bras | Lesquels sont premiers |
| --- | --- | --- |
| 3 | 3, 47, 91, 135, 179 | 3, 47 et 179 |
| 11 | 11, 55, 99, 143, 187 | 11 seulement |

Un bras où les nombres premiers sont permis n'en est pas rempli. Sur le bras 3, 91 vaut 7 × 13 et 135 se divise par 5.

Il reste vingt bras, et les nombres premiers s'y répartissent presque également. Déplacez le curseur et comparez les comptes.

## Changez l'angle

L'angle d'or, celui des tournesols, défait les 44 bras. Les nombres premiers, eux, n'ont pas changé. La première vue montrait la divisibilité par 2 et par 11, et c'est déjà beau à voir de ses propres yeux.
