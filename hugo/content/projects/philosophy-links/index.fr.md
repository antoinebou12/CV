---
title: "La paix est-elle plus proche de Philosophie que la guerre ?"
description: "Cliquez sur le premier lien d'un article de Wikipédia, encore et encore, et vous arrivez presque toujours à Philosophie. En 2017, nous avons voulu savoir si les sujets violents suivent un autre chemin que les sujets pacifiques."
date: 2017-04-08
lastmod: 2026-12-24
translationKey: lab-philosophy
layout: lab
lab: philosophy
weight: 10
facts: ["Article, avril 2017", "Avec Dino Ronco", "Robot d'exploration en Python"]
links:
  - { label: "Lire l'article (PDF, en anglais)", url: "/papers/Algorithmic_Study_of_the_Relation_of_Peaceful_and_Violent_Subjects_to_Philosophy_Using_Wikipedia_and_a_Python_Crawler.pdf" }
---

## Ce que nous avons fait

Dino Ronco et moi avons écrit un robot en Python qui ouvre un article, suit son premier lien et recommence jusqu'à atteindre Philosophie ou tourner en rond. Nous l'avons lancé sur 40 articles, 20 violents et 20 pacifiques, dans les Wikipédias en anglais et en français.

{{< diagram "crawler" "Le robot s’arrête pour une de deux raisons : il est arrivé, ou il tourne en rond." >}}

Chaque article donne un nombre. Dans Wikipédia en anglais, War a demandé 8 clics, Peace en a demandé 10 et Nihonga, un style de peinture japonaise, 24.

L'article donnait une moyenne de 13,7 clics pour les sujets violents et de 15,3 pour les sujets pacifiques. En refaisant l'addition de ses propres tableaux, on obtient 15,1 pour le groupe pacifique. C'est le nombre utilisé ici.

## Ce que ça montre, et ce que ça ne montre pas

Dans Wikipédia en anglais, les articles pacifiques sont un peu plus loin. Le français montre un écart semblable, 10,3 clics contre 11,4, et trois articles qui n'arrivent jamais. Essayez ensuite le mélange : des étiquettes tirées au hasard donnent un écart aussi grand environ quatre fois sur dix, donc 40 articles ne suffisent pas pour dire que la violence est plus proche de la philosophie.

Les quatre nombres de chaque groupe le laissent déjà deviner. Voici les clics dans Wikipédia en anglais :

| Groupe | Moyenne | Valeur du milieu | Le plus proche | Le plus loin |
| --- | --- | --- | --- | --- |
| 20 articles violents | 13,7 | 13 | 4 | 25 |
| 20 articles pacifiques | 15,1 | 15,5 | 5 | 24 |

Les moyennes sont à 1,4 clic l'une de l'autre, alors que dans chaque groupe les articles s'étalent sur une vingtaine de clics. Les deux groupes couvrent à peu près le même terrain.

Voici ce que fait le mélange. Imaginez les 40 nombres écrits sur des cartes, chacune avec un autocollant « pacifique » ou « violent ». Décollez tous les autocollants, mélangez-les et recollez-les au hasard. Les nouveaux groupes ne veulent rien dire, et pourtant leurs moyennes diffèrent encore un peu, par simple chance. Recommencez mille fois et vous saurez quel écart la chance peut produire à elle seule. Ici, elle fait aussi bien que nos étiquettes environ 40 % du temps. En recherche, on demande d'habitude moins de 5 % avant de prendre un écart au sérieux.

C'est la partie que j'ajouterais si j'écrivais l'article aujourd'hui. Un écart entre deux moyennes, c'est là que la question commence.

Deux autres limites. Nous avons choisi les 40 articles à la main, et l'un d'eux, Génocide, apparaît deux fois dans les tableaux avec deux résultats différents. Wikipédia change aussi tous les jours : ces chemins appartiennent à 2017.

## Essayez à la main

Ouvrez n'importe quel article de Wikipédia et cliquez sur le premier lien du texte principal, en sautant les liens entre parenthèses ou en italique. Comptez vos clics jusqu'à Philosophie.
