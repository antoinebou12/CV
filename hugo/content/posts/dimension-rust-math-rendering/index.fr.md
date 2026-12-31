---
project_docs: dimension
post_kind: article
title: "Dimension, une pile graphique en Rust à partir de la matrice"
date: 2026-10-23T10:00:00-04:00
lastmod: 2026-12-30T12:00:00-05:00
description: "Mon espace de travail Rust pour apprendre l'infographie par la base : bibliothèque de maths, rendu wgpu, physique et cinématique dans le navigateur."
translationKey: dimension-rust-math-rendering
topic: graphics
tags: ["Rust", "Graphics", "Linear algebra", "wgpu"]
images: ["images/kinematics-demo.webp"]
image_alt: "Deux chaînes de sphères sur fond sombre, une bleue à gauche qui atteint un cube orange, une verte à droite"
show_hero: false
---

Le code d'infographie s'appuie sur des bibliothèques d'algèbre linéaire auxquelles on se fie sans regarder à l'intérieur. Dimension est l'endroit où je regarde à l'intérieur. C'est un espace de travail Rust qui commence par la façon de ranger une matrice en mémoire et finit par un bras articulé qu'on déplace dans un onglet de navigateur, avec le même code d'un bout à l'autre.

<!--more-->

## Au départ, une bibliothèque de mathématiques

Le premier commit date du 2 février 2026, et pendant quelques jours il n'y a eu que `mathlib` : des vecteurs, des matrices et des façons de les stocker. Une matrice dense garde tous les nombres. Une matrice creuse garde les quelques valeurs non nulles, par ligne ou par colonne, et ce choix décide quelles opérations seront rapides bien avant que quoi que ce soit s'affiche.

Un peu d'arithmétique montre pourquoi. Prenons un tableau de 1 000 lignes et 1 000 colonnes où seulement 3 000 cases ne sont pas nulles. Le stockage dense écrit un million de nombres, presque tous des zéros. Le stockage par ligne garde les 3 000 valeurs, la colonne de chacune et le début de chaque ligne, soit environ 7 000 nombres en tout. Lire une ligne entière est alors rapide. Lire une colonne entière oblige à fouiller toutes les lignes, et le stockage par colonne existe pour ce cas.

Sont venus ensuite les décompositions classiques (LU, Cholesky, SVD), la recherche de racines, l'intégration numérique, le bruit et les transformations 4×4 dont dépend l'infographie. Des bibliothèques établies font déjà tout cela. Les écrire ici permet d'ouvrir et de suivre chaque étape.

## Donner aux nombres quelque chose à dessiner

En moins de deux semaines, l'espace de travail comptait d'autres modules. `render` dessine avec [wgpu](https://wgpu.rs/), qui parle à la carte graphique par Vulkan, Metal, DirectX ou WebGPU selon l'endroit où il s'exécute. Il utilise `mathlib` pour tout ce qui se passe côté CPU : la caméra, la projection et la position de chaque objet par rapport à son parent.

Cette relation de parenté est un arbre. Si on bouge une épaule, le coude, le poignet et la main suivent, parce que chacun garde sa position relative à l'articulation précédente. Le même type d'arbre de `mathlib` sert deux modules : `render` pour les scènes, et `kinematics` pour les bras.

![Des sphères bleues reliées par une ligne, les dernières près d'un cube orange, et une seconde chaîne de sphères vertes](images/kinematics-demo.webp "La démo de cinématique dans un navigateur. La chaîne bleue se plie pour atteindre la cible orange; un menu permet de changer de solveur.")

La cinématique est l'endroit où les mathématiques deviennent visibles. Passer des angles des articulations à la position de la main, c'est de la multiplication. Partir de la position voulue pour retrouver les angles est un problème qui a plusieurs réponses, ou aucune. J'ai implémenté plusieurs solveurs pour comparer leur comportement. FABRIK tire la chaîne dans un sens puis dans l'autre jusqu'à ce qu'elle convienne, et d'autres suivent les dérivées.

Deux tiges de longueur 1, reliées par un coude, avec l'épaule à `(0, 0)`, suffisent pour le voir. Si la première pointe vers le haut et la seconde vers la droite, la main est à `(1, 1)`. Il y a une seule réponse, et une addition la donne. Partons maintenant de la main. Quelle pose atteint `(1, 1)` ? Vers le haut puis vers la droite convient, vers la droite puis vers le haut aussi. Pour une cible à `(3, 0)`, aucune pose ne convient, parce que deux tiges de longueur 1 ne vont jamais aussi loin.

{{< diagram "article-fabrik" "FABRIK répète deux tractions, une depuis chaque bout, jusqu'à ce que la main soit assez près de la cible." >}}

La boucle s'arrête aussi après un nombre de tours fixé. Si la cible est hors de portée, le solveur tend la chaîne en ligne droite vers elle, le plus près possible.

Ces bras exécutent le vrai code Rust, converti en JavaScript. Éloignez la balle, puis changez la façon de chercher.

{{< demo "dimension" >}}

Le module `physics` suit la même idée avec des particules, des corps rigides et des corps mous. Il a commencé avec un seul solveur à base de positions, appelé XPBD. D'autres l'ont rejoint depuis, pour qu'on puisse les comparer sur une même scène.

*À base de positions* veut dire que le solveur laisse d'abord les choses bouger, puis répare le résultat. Supposons que deux particules soient reliées par une tige de longueur 1 et que, une fois la gravité passée, elles se trouvent à 1,2 l'une de l'autre. L'erreur est de 0,2 : le solveur les rapproche donc de 0,2 au total. La plus légère bouge davantage. Si elle pèse 1 et l'autre 3, elle parcourt 0,15 et sa partenaire 0,05.

On recommence pour chaque tige, chaque contact et chaque articulation, plusieurs fois par image, et un tas de points libres se met à se comporter comme un objet.

## Le navigateur comme banc d'essai

Comme Rust se compile en WebAssembly, chaque démo est aussi une page web statique, reconstruite à partir du dépôt. N'importe qui peut essayer l'état actuel du code avec un simple lien. Vous pouvez les lancer ici.

*WebAssembly* est un format compact pour les programmes, que tous les navigateurs récents savent exécuter, peu importe le langage d'origine. La page télécharge le code compilé et l'exécute sur votre propre ordinateur : il n'y a rien à installer.

{{< demos note="Les démos 3D demandent un navigateur avec WebGPU." >}}
Rendu | https://antoinebou12.github.io/Dimension/render/ | Un cube, un tétraèdre et un cylindre, avec un gizmo de transformation et la sélection d'objets.
Cinématique | https://antoinebou12.github.io/Dimension/kinematics/ | Deux bras résolus par cinématique inverse. Glissez avec le bouton droit pour déplacer la cible.
Géométrie | https://antoinebou12.github.io/Dimension/geometry/ | Démos de maillages du module geometry.
Mathlib | https://antoinebou12.github.io/Dimension/mathlib/ | Algèbre linéaire, graphes, optimisation, bruit, transformations et calculs de caméra.
Plongements | https://antoinebou12.github.io/Dimension/mathlib/recommendation/ | Des plongements de texte réduits en 3D par ACP. Cliquez sur un point pour voir les documents proches.
{{< /demos >}}

La [démo de physique](https://antoinebou12.github.io/Dimension/physics/), où l'on peut laisser tomber des sphères, des boîtes et un bloc de gelée, s'ouvre mieux dans son propre onglet.

Séparer le code de plateforme de la scène et des calculs rend tout cela possible. La même scène s'ouvre dans une fenêtre native ou un canevas web, et seule une mince couche fait la différence.

## Des démos séparées à un seul studio

Chacune de ces pages montre une idée. En décembre 2026, elles ont trouvé un lieu commun : [Dimension Studio](https://antoinebou12.github.io/Dimension/editor/), un éditeur où des boîtes, de l'eau, des formes molles et un bras robotisé partagent une même scène. On ajoute des objets, on change leur frottement ou le solveur, on appuie sur Play, et on envoie le résultat à quelqu'un sous forme de lien.

La [page du projet]({{< ref "/projects/notes/dimension/index.fr.md" >}}#dimension-studio) explique son fonctionnement, avec une petite rampe à incliner et six scènes qui s'ouvrent dans le Studio.

## La suite

Le code contient des bancs de mesure et un chemin optionnel qui exécute le calcul matriciel sur le GPU, mais je n'ai pas publié de chiffres, alors je ne promets rien sur la vitesse. C'est la prochaine étape : des tailles d'entrée fixes, un matériel nommé et une comparaison avec un module établi comme nalgebra.

Dimension est du code exploratoire, un atelier où construire de petites versions de grandes choses. Son module de physique partage un sujet avec [ma recherche sur le contact et l'usure]({{< ref "/posts/thesis-wear-texture-space/index.fr.md" >}}), à une échelle qui tient dans un onglet. La [page du projet]({{< ref "/projects/notes/dimension/index.fr.md" >}}) parcourt le code, et la [source est sur GitHub](https://github.com/antoinebou12/Dimension).
