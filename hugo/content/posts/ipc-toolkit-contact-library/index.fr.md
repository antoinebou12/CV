---
project_docs: ipc-toolkit
title: "D'une compilation GPU brisée à la friction anisotrope d'IPC Toolkit"
date: 2026-10-24T12:00:00-04:00
lastmod: 2026-12-24T12:00:00-05:00
description: "Cinq demandes de fusion acceptées dans une bibliothèque de contact en C++, d'un correctif de deux lignes à une friction qui dépend de la direction."
translationKey: ipc-toolkit-contact-library
topic: graphics
post_kind: article
tags: [C++, Simulation, frottement, Logiciel libre]
images: ["images/direction-dependent-friction.png"]
image_alt: "Tracé polaire des coefficients de friction statique et cinétique, deux fois plus élevés selon le premier axe tangent que selon le second"
show_hero: false
---

En septembre 2024, j'ai essayé de compiler IPC Toolkit avec la prise en charge du GPU sous Windows, et ça ne compilait pas. Le correctif tenait en deux lignes. Dix-neuf mois plus tard, la même bibliothèque intégrait mon modèle de friction dépendante de la direction, après une révision qui a changé ma compréhension du problème.

<!--more-->

[IPC Toolkit](https://github.com/ipc-sim/ipc-toolkit) est une bibliothèque C++, avec une interface Python, qui répond aux questions difficiles du contact dans une simulation. Ces deux triangles vont-ils se heurter pendant ce pas de temps ? Avec quelle force doivent-ils se repousser ? Combien la friction doit-elle résister ? L'application garde son solveur et sa boucle temporelle. J'y suis arrivé par mon [mémoire sur l'usure des surfaces]({{< ref "/posts/thesis-wear-texture-space/index.fr.md" >}}), qui a besoin d'une bonne réponse à la question de la friction.

## Deux lignes manquantes

La version GPU de la vérification des collisions utilisait deux valeurs, une tolérance et une limite d'itérations, qui n'étaient déclarées nulle part. [Ma première demande de fusion](https://github.com/ipc-sim/ipc-toolkit/pull/123) les inscrivait en dur. Zachary Ferguson, qui maintient le projet, m'a demandé d'employer plutôt les constantes par défaut de la bibliothèque, et l'a acceptée le lendemain.

Le même jour, j'ai envoyé un correctif à [Scalable CCD](https://github.com/Continuous-Collision-Detection/Scalable-CCD/pull/5), la bibliothèque GPU utilisée en dessous, parce que sa compilation CUDA sous Windows recevait une option de compilateur qu'elle n'accepte pas.

Des valeurs par défaut fixées dans le code restent une dette. Une personne qui demandait une tolérance plus fine l'obtenait sur le CPU et la perdait sans avertissement sur le GPU. En janvier 2026, je suis revenu sur ces lignes pour que [le chemin GPU lise les réglages de l'appelant](https://github.com/ipc-sim/ipc-toolkit/pull/208), avec un test pour le prouver. Celle-là a été fusionnée en quarante minutes.

## Les changements qui n'ont pas abouti

Novembre 2024 était plus ambitieux. J'ai ouvert une demande de fusion pour des coefficients de friction qui dépendent de la paire de matériaux, en y mêlant des changements de compilation. Elle est devenue trop large, la bibliothèque est passée à la version 1.4 entre-temps, et j'ai recommencé avec une demande plus étroite sur les coefficients statique et cinétique. Celle-là a vieilli à son tour. La transition douce entre les deux coefficients demandait un travail mathématique que le mainteneur avait déjà mené, et elle est arrivée dans une autre demande de fusion.

Ce qui a abouti ce mois-là était plus modeste et plus utile à la personne suivante. Mon bureau de recherche déménageait sans cesse, et je voulais un environnement de développement qui ne dépende pas d'une machine. J'ai donc ajouté [un conteneur de développement](https://github.com/ipc-sim/ipc-toolkit/pull/136), avec un compilateur, des préréglages CMake et des vérifications de formatage, testé dans GitHub Codespaces. J'ai aussi écrit [la première ébauche de la documentation sur l'adhésion](https://github.com/ipc-sim/ipc-toolkit/pull/144).

## Une friction qui a un fil

Le bois ne résiste pas de la même façon dans le sens du fil et en travers. Le métal brossé et le tissu non plus. Le modèle habituel donne un seul coefficient par contact, peu importe la direction.

Le mot technique pour une friction qui change avec la direction est *anisotrope*. La friction habituelle, la même dans tous les sens, est *isotrope*.

![Deux courbes en forme d'arachide : la friction statique atteint 0,8 sur l'axe horizontal et 0,4 sur l'axe vertical, la friction cinétique 0,6 et 0,3](images/direction-dependent-friction.png "La friction effective pour chaque direction de glissement, calculée avec la formule et les valeurs d'exemple de la documentation. Plus on s'éloigne du centre, plus la friction est forte.")

[La demande de fusion #210](https://github.com/ipc-sim/ipc-toolkit/pull/210) donne à chaque contact un coefficient par direction tangente et les combine selon le modèle [*matchstick*](https://doi.org/10.1111/cgf.13885), publié en 2019. En C++, cela donne :

```cpp
for (size_t i = 0; i < tangential_collisions.size(); ++i) {
    tangential_collisions[i].mu_s_aniso = Eigen::Vector2d(0.8, 0.4);
    tangential_collisions[i].mu_k_aniso = Eigen::Vector2d(0.6, 0.3);
}
```

La première paire de nombres est la friction statique, celle qui retient un objet immobile. La seconde est la friction cinétique, celle qui le freine une fois en mouvement. Si on presse deux surfaces l'une contre l'autre avec 10 N, elles résistent, avant de glisser, avec au plus 8 N dans la première direction, 4 N dans la seconde et environ 6,3 N à 45 degrés.

Faites tourner la flèche pour voir les autres angles. La baisse n'est pas régulière : de 0 à 30 degrés la friction bouge à peine, et de 45 à 75 elle tombe de 6,3 N à 4,4 N.

{{< try "friction" >}}

La recette a deux étapes. L'ellipse donne une longueur : la force de la friction dans cette direction. La bibliothèque place ensuite cette longueur droit contre le mouvement. La friction retient l'objet plus ou moins, mais ne le dévie jamais sur le côté. La section suivante s'appuie sur ce détail.

## Un PDF dans la révision

Je l'ai ouverte en février 2026 et l'accueil a été chaleureux. Puis la révision est arrivée aux mathématiques. Avec les termes que j'avais ajoutés, le gradient ne correspondait plus à la force de friction.

Le mainteneur a rédigé un PDF pour expliquer pourquoi. La bibliothèque tire la friction d'un potentiel, une fonction unique dont la pente donne la force. Quand le coefficient dépend lui-même de la direction du glissement, le champ de forces a un rotationnel, et aucun potentiel ne peut le reproduire exactement. Je n'avais pas du tout pensé à ce cas, et je l'ai dit.

Une image aide à comprendre. Imaginons le potentiel comme un paysage de collines, et la force comme la pente sous nos pieds. Dans un paysage, une promenade qui revient à son point de départ finit à la hauteur où elle a commencé.

Essayons d'en bâtir un avec les nombres ci-dessus. Un pas vers l'extérieur, dans la direction où la friction vaut 0,8, fait monter de 0,8. On suit ensuite un quart de cercle autour du point de départ : la friction tire droit vers le centre, jamais de côté, donc on ne monte pas. Un pas pour revenir, dans la direction où elle vaut 0,4, fait descendre de 0,4. Nous voilà au point de départ, 0,4 trop haut. Aucun paysage ne fait ça.

{{< try "hill" >}}

La suggestion était de faire comme la bibliothèque le fait déjà pour les forces normales : calculer le coefficient directionnel une fois à partir de l'état précédent, le garder fixe pendant que le solveur évalue les forces et les dérivées, puis le rafraîchir. C'est une approximation, et toutes les quantités restent cohérentes entre elles. J'ai réécrit le changement ainsi en avril.

Certains commits de ma branche viennent du mainteneur : du code simplifié, de la documentation, une vérification que le gradient est bien l'opposé de la force. La demande a été fusionnée le 16 avril 2026, avec 53 commits, un carnet qui contient la dérivation et plus de lignes de tests que de code de bibliothèque.

{{< diagram "article-lag" "Le coefficient change entre deux résolutions et jamais pendant, si bien que la force et ses dérivées décrivent le même paysage." >}}

## Ce que je dirais à quelqu'un qui commence

Commencer par la compilation. Un correctif de deux lignes donne une copie qui fonctionne, une première révision et une idée de ce qui compte pour les mainteneurs. Garder une idée par demande de fusion : ma plus large est celle qui est morte. Et montrer le changement difficile pendant qu'on peut encore le réécrire. Ma première version de la friction anisotrope tournait, avait des tests, et contenait une erreur que je ne pouvais pas voir seul.

Le modèle actuel fonctionne seulement dans les simulations 3D; les contacts 2D restent isotropes. La [page du projet]({{< ref "/projects/notes/ipc-toolkit/index.fr.md" >}}) présente le plan du code.
