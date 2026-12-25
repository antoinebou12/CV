---
post_kind: article
title: "Reconnaître un clap et une main levée avec une Kinect et p5.js"
date: 2024-03-15T10:00:00-04:00
lastmod: 2026-12-24T12:00:00-05:00
description: "Un sketch qui lit le squelette d'une Kinect v2 dans le navigateur, réagit à six gestes, et s'est trompé sur deux d'entre eux."
translationKey: kinectron-p5-sketch-gif
topic: maker
tags:
  - Kinect
  - p5.js
  - JavaScript
  - Creative Coding
images:
  - images/kinectron-gestures.gif
image_alt: "Un squelette de points gris sur fond noir, avec le geste détecté écrit en rouge en haut"
show_hero: false
---

Pour un cours de programmation créative, je voulais un sketch qu'on contrôle en se tenant devant : on tape des mains et des feux d'artifice partent, on lève une main et des bulles montent. Une Kinect v2 voit le corps, un petit serveur appelé Kinectron envoie le squelette au navigateur, et p5.js le dessine. Le dessin a été rapide. Décider à partir de quand deux mains font un clap a été plus long, et un de mes six gestes n'a jamais fonctionné.

<!--more-->

![Un squelette de points gris bouge les bras pendant que les gestes détectés s'affichent en rouge en haut](./images/kinectron-gestures.gif "Un squelette enregistré, rejoué dans le sketch et exporté depuis le navigateur.")

## Vingt-cinq points

[Kinectron](https://kinectron.github.io/) tourne sur l'ordinateur où le capteur est branché et diffuse ses données sur le réseau local. Dans le navigateur, mon sketch se connecte à cette machine et demande les corps suivis. Pour chacun, il reçoit 25 articulations, de la base de la colonne jusqu'aux pouces, plusieurs fois par seconde.

Chaque articulation a une position entre 0 et 1 dans l'image. Dessiner le squelette revient donc à placer un point par articulation, multiplié par la taille du canevas. Toutes les distances du code sont aussi des fractions de l'image. Un clap à 0,05, c'est 5 % du cadre, qu'on soit proche ou loin, ce qui annonce déjà un problème : du fond de la salle, vos mains paraissent plus proches l'une de l'autre qu'elles ne le sont.

Des mains à 20 cm l'une de l'autre, à quatre mètres, occupent la même part de l'image que des mains à 10 cm, à deux mètres. Une solution serait de comparer cet écart à quelque chose qui rapetisse au même rythme, comme la largeur de vos propres épaules.

Prenons une personne aux épaules larges de 40 cm, avec les mains à 10 cm l'une de l'autre. Supposons que l'image couvre 2,8 m à deux mètres du capteur, et le double à quatre mètres :

| Distance du capteur | Écart des mains, en part de l'image | Épaules | Mains ÷ épaules |
| --- | --- | --- | --- |
| 2 m | 0,036, un clap selon ma règle | 0,143 | 0,25 |
| 4 m | 0,018, un clap | 0,071 | 0,25 |
| 1 m | 0,071, pas un clap | 0,286 | 0,25 |

Le même geste passe ou échoue selon l'endroit où l'on se tient. La dernière colonne, elle, ne bouge pas : une règle comme « moins du tiers des épaules » voudrait dire la même chose partout dans la pièce.

## Six gestes, retrouvés par leur nom

Chaque geste est une fonction qui reçoit le corps et répond oui ou non. Un clap, c'est deux mains à moins de 0,05 l'une de l'autre. Les deux mains levées, c'est les deux au-dessus de la tête. Plutôt qu'une longue suite de conditions, le sketch construit le nom de la fonction à partir de l'étiquette qu'il affichera :

```javascript
gestures.forEach(gesture => {
  let fn = `is${gesture.replace(/\s/g, '')}`;   // "Hand Up" -> isHandUp
  if (typeof window[fn] === 'function' && window[fn](body)) {
    detected.push(gesture);
  }
});
```

Ajouter un geste demandait d'écrire une fonction et d'ajouter un mot à une liste, et j'ai réutilisé cette astuce dans d'autres travaux. Ça ne marche que parce que ce sont de simples fonctions dans un script classique, où le navigateur les attache à `window`. Dans un module moderne, j'écrirais une table de correspondance ordinaire.

## Le clap qui partait trop souvent

Un clap doit compter une seule fois. Le capteur, lui, le voit pendant plusieurs images de suite. Je gardais donc un drapeau pour me rappeler qu'un clap était en cours :

```javascript
if (distance < 0.05 && !isClapped) {
  isClapped = true;
  triggerFireworks(x, y);
  // une minuterie baisse le drapeau une seconde plus tard
} else {
  isClapped = false;
}
```

Le `else` défait toute l'idée. À l'image suivante, les mains sont encore jointes, mais le drapeau est levé : la condition est fausse et le code le rabaisse. Une image plus tard, le clap compte de nouveau. Garder les mains jointes lançait des feux d'artifice une image sur deux. La correction consiste à ne pas toucher au drapeau et à laisser la minuterie s'en charger.

Voici cinq images de suite avec les mains jointes. « Levé » veut dire que le drapeau se souvient d'un clap :

| Image | Drapeau avant | Mon code | Avec la correction |
| --- | --- | --- | --- |
| 1 | Baissé | Feux d'artifice, drapeau levé | Feux d'artifice, drapeau levé |
| 2 | Levé | Rien, drapeau baissé | Rien |
| 3 | Baissé | Feux d'artifice, drapeau levé | Rien |
| 4 | Levé | Rien, drapeau baissé | Rien |
| 5 | Baissé | Feux d'artifice, drapeau levé | Rien |

La colonne « drapeau avant » vaut pour mon code. Avec la correction, le drapeau reste levé de l'image 1 jusqu'à la fin de la minuterie. Des mains jointes pendant trois secondes compteraient quand même environ une fois par seconde. Pour ne les compter qu'une fois, le drapeau devrait aussi attendre que les mains se séparent.

Cette version-là n'a plus besoin de minuterie. Elle n'a pas été essayée avec un capteur :

```javascript
if (distance < 0.05 && !isClapped) {
  isClapped = true;
  triggerFireworks(x, y);
} else if (distance > 0.08) {
  isClapped = false;
}
```

Les deux seuils sont différents exprès. Un capteur tremble, et des mains tenues à exactement 0,05 donneraient 0,049, 0,051, 0,049. Avec un seul seuil, chaque tremblement compterait comme un nouveau clap. Ici, il faut vraiment ouvrir les mains avant que le suivant compte. Un thermostat fait pareil, pour que le chauffage ne s'allume pas et ne s'éteigne pas toutes les quelques secondes.

J'avais aussi relié le clap à quelque chose de réel. Le sketch envoyait une requête à un petit serveur Node, qui se servait de la bibliothèque [tuyapi](https://github.com/codetheweb/tuyapi) pour allumer ou éteindre un appareil connecté. Cette partie se comportait bien, parce que chaque nouveau clap annulait la minuterie précédente et que seule la dernière envoyait la requête.

## Deux règles qui étaient fausses

Le signe OK comparait le pouce et l'index. La Kinect v2 n'a pas d'index. Elle donne la main, le pouce et le bout de la main. Ma vérification demandait une articulation qui n'existait pas, ne recevait rien, et répondait poliment non à chaque fois. Ce que le capteur offre de plus proche, c'est le bout de la main.

« Main levée » et « main baissée » se trompaient dans l'autre sens. Chacune regarde l'une ou l'autre main : avec un bras en haut et un bras en bas, les deux sont vraies. On voit le même genre de chevauchement dans l'enregistrement, où une seule pose est étiquetée clap, main levée et mains croisées à la fois. Rien de tout cela n'est faux. Le sketch ignore simplement lequel vous vouliez faire, et il lui faudrait un ordre de priorité pour choisir.

« Levée » était aussi plus généreux qu'il n'y paraît. Mon code compare la main à l'articulation située à la base de la colonne : une main sur le ventre compte donc comme levée. Il ne reste aucune position de repos, puisqu'une main est toujours au-dessus ou au-dessous de ce point. L'enregistrement compte 300 images, et chacune porte une étiquette.

Voici les mêmes règles sur un squelette que vous pouvez bouger. Glissez les mains et cherchez une pose sans aucun geste, puis retirez un point des données pour voir ce qui survit.

{{< try "skeleton" >}}

Perdre une main fait taire les six gestes, parce que mes fonctions lisent sa position sans vérifier qu'elle est là. Seul le signe OK vérifiait. Le capteur a sa propre réponse : quand il ne voit pas une articulation, il [calcule sa position à partir de celles qui l'entourent](https://learn.microsoft.com/en-us/previous-versions/windows/kinect/dn758896%28v=ieb.10%29) et la marque comme déduite. Mon sketch ne lit jamais cette marque. Il fait donc autant confiance à une supposition qu'à une main bien visible.

## Un squelette qu'on peut rejouer

Tester des gestes tout seul est fatigant : on change un nombre, on marche jusqu'au capteur, on tape des mains, on revient. Le sketch a donc un deuxième mode, qui lit un squelette enregistré dans un fichier JSON et le joue en boucle, une image à la fois, à travers exactement les mêmes fonctions. Deux boutons l'arrêtent et le relancent, et un troisième appelle [`saveGif`](https://p5js.org/reference/p5/saveGif/) de p5.js, qui enregistre le canevas pendant quelques secondes et télécharge le fichier. L'animation du début sort de ce bouton. Le [sketch au complet](https://github.com/antoinebou12/kinect-experiment/blob/main/gesture/sketch.js) est sur GitHub.

{{< diagram "article-sources" "Les fonctions de gestes reçoivent le même genre de corps dans les deux modes. Ce que je corrige sur l'enregistrement est donc corrigé aussi pour le vrai capteur." >}}

Si je reprenais ce projet, je commencerais par l'enregistrement et j'y marquerais à la main les vrais claps. Un seuil comme 0,05 pourrait alors se tester au lieu de se deviner. Ce sketch vient de la même époque que mes [démos CodePen]({{< ref "/posts/codepen-demos-antoinebou13/index.fr.md" >}}) : petit, un peu fragile, et amusant quand on se tient devant.
