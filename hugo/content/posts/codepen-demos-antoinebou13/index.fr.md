---
image_alt: "Grille de cubes verts en forme de vague, à côté d'un éditeur de code"
post_kind: article
title: "Refaire mes CodePen de 2017 sans jQuery"
date: 2017-01-10T10:00:00-04:00
lastmod: 2026-12-25T12:00:00-05:00
description: "Vers 2017, j'ai appris le frontal en faisant de petits essais : un tableau noir, une vague de cubes, un compte à rebours. J'en ai refait six pour cette page, et la plupart des bibliothèques ne servaient plus à rien."
translationKey: codepen-demos-antoinebou13
aliases:
  - /posts/codepen-blackboard-canvas-tutorial/
  - /posts/codepen-threejs-wave-tutorial/
  - /posts/tutorial-jquery-step-progress-bar/
  - /posts/tutorial-webrtc-screen-capture/
  - /posts/tutorial-custom-countdown-timer/
  - /posts/tutorial-date-range-picker-component/
  - /posts/tutorial-jquery-messenger-image-bubbles/
tags: ["CodePen", "Frontend", "JavaScript", "Canvas", "HTML"]
images: ["images/featured.jpeg"]
---

Avant d'avoir un site, j'avais [CodePen](https://codepen.io/antoinebou13). On écrit à gauche, quelque chose bouge à droite, et personne ne vous parle de déploiement. Vers 2016 et 2017, c'est comme ça que j'ai appris le frontal, une petite idée à la fois.

Je voulais que ces essais vivent aussi ici. Au lieu de les intégrer, j'en ai réécrit six pour voir ce qu'il reste d'utile dans l'ancien code.

<!--more-->

## Une vague de cubes

{{< pen name="wave" id="rNoqVOj" >}}

C'était le plus ambitieux. L'original utilisait Three.js, avec la souris, le clavier et même une manette. Une grille de cubes monte et descend selon le sinus de sa distance au centre.

Le nouveau dessine sur un simple canevas 2D. Il fait tourner chaque coin avec deux rotations, trie les cubes de l'arrière vers l'avant et les peint dans cet ordre. Pour 484 cubes, ça suffit. Pour une vraie scène, je reprendrais Three.js sans hésiter.

Un canevas 2D ignore tout de la profondeur. C'est une feuille de papier, et ce qu'on peint en dernier couvre le reste. L'ordre compte donc : si on peint un cube lointain après un cube proche, il apparaît par-dessus. On appelle ça l'algorithme du peintre, parce qu'un peintre fait pareil : le ciel d'abord, l'arbre ensuite.

{{< diagram "article-wave" "Tout recommence à chaque image. C'est le tri qui donne de la profondeur à un canevas plat." >}}

## Un tableau noir

{{< pen name="board" id="MLEdxr" >}}

Choisissez une craie, dessinez, déposez une image, enregistrez le résultat. Souris, doigt et stylet demandaient autrefois trois séries d'événements. Les événements de pointeur couvrent maintenant les trois, et un stylet envoie aussi sa pression.

Une ligne du code fait un travail qu'on remarque seulement quand elle manque. À l'intérieur, le tableau a toujours 1600 points de large, peu importe sa taille à l'écran. Il faut donc convertir la position du pointeur :

```javascript
const at = e => {
  const r = c.getBoundingClientRect();
  return [(e.clientX - r.left) / r.width * 1600, (e.clientY - r.top) / r.height * 900];
};
```

Sur un téléphone où le tableau fait 400 pixels de large, un doigt posé à 100 pixels du bord gauche est au quart du chemin : la craie va donc au point 400. Sans la conversion, elle apparaîtrait au point 100, bien à gauche du doigt. L'image enregistrée garde aussi ses 1600 points sur 900, même dessinée sur un petit écran.

## Un compte à rebours

{{< pen name="countdown" id="xMXNyy" >}}

La première version enlevait une seconde à chaque battement. Les navigateurs ralentissent les minuteries des onglets en arrière-plan, alors elle prenait du retard. Celle-ci garde l'heure de fin et calcule ce qui reste. Elle demeure juste même si l'onglet s'endort.

Prenons un compte à rebours de cinq minutes, et supposons que le navigateur ne laisse passer que 20 battements par minute quand l'onglet est caché :

| Moment | En comptant les battements | En lisant l'heure |
| --- | --- | --- |
| Départ | 5:00 | 5:00 |
| Après une minute devant vous | 4:00 | 4:00 |
| Après une autre minute, onglet caché | 3:40 | 3:00 |

Le premier a maintenant 40 secondes de retard et ne les rattrapera jamais. Le second peut manquer autant de battements qu'on veut. Au prochain, il regarde l'heure et affiche la bonne valeur.

Cachez l'onglet plus longtemps, ou laissez passer moins de tics.

{{< try "ticks" >}}

À 60 tics par minute, les deux minuteries ne diffèrent jamais. Voilà pourquoi la première version avait l'air juste le jour où elle a été écrite.

## Un petit terminal

{{< pen name="terminal" id="JxrqQx" >}}

L'ancien ne faisait que recopier votre texte dans une fausse invite. Maintenant, il répond un peu. Tapez `aide`.

Les réponses se trouvent dans un objet ordinaire, et le mot tapé sert de clé. C'est suffisant pour un terminal aussi petit, à un piège près :

```javascript
const r = Object.hasOwn(cmds, k) ? cmds[k] : null;
```

En JavaScript, chaque objet hérite de quelques noms qu'il n'a pas demandés, comme `constructor`. Un simple `cmds[k]` trouverait celui-là et le lancerait comme une commande. `Object.hasOwn` n'accepte que les mots que j'y ai mis. Tapez `constructor` : le terminal répond qu'il ne connaît pas, et c'est la bonne réponse.

## Les étapes d'un formulaire

{{< pen name="steps" id="byVQKJ" >}}

jQuery déplaçait la ligne colorée d'une étape à l'autre. Des compteurs CSS dessinent maintenant les numéros, et un seul attribut, `aria-current`, indique où vous êtes, autant au style qu'à un lecteur d'écran.

`aria-current="step"` est une petite note dans la page qui veut dire *vous êtes ici*. Un lecteur d'écran, le logiciel qui lit une page à voix haute pour les personnes qui ne la voient pas, le dit en arrivant à cette étape.

## Montrer son écran

{{< pen name="capture" id="qzQpYg" >}}

Partager un écran demandait autrefois une extension. Avec `getDisplayMedia`, c'est un seul appel, et le navigateur vous demande quelle fenêtre montrer. L'aperçu reste sur votre appareil.

## Ceux que j'ai laissés sur CodePen

- [Un sélecteur de dates](https://codepen.io/antoinebou13/pen/jjzxER) avec départ, retour et nombre de nuits
- [Un formulaire d'inscription](https://codepen.io/antoinebou13/pen/BMdzwx), de mon époque Bootstrap
- [Un en-tête fixe](https://codepen.io/antoinebou13/pen/ZEENwWB) avec des liens vers chaque section

## Ce qui a changé depuis

Les six démos tiennent dans un seul script, sans bibliothèque. Ça en dit plus sur les navigateurs que sur moi : ils ont absorbé ce que faisaient jQuery et ses extensions.

Ce qui me manque, c'est la vitesse. Une idée après le souper, quelque chose à l'écran dix minutes plus tard. J'essaie encore de travailler comme ça, et [la suite de l'histoire]({{< ref "/posts/software-engineering-journey" >}}) commence avec la même habitude.
