---
post_kind: article
title: "Six shaders, et les bogues qui en ont fait deux"
date: 2026-11-06T00:00:00-05:00
lastmod: 2026-12-24T12:00:00-05:00
description: "En 2024, j'ai publié six shaders sur Shadertoy. En les relisant deux ans plus tard, j'ai trouvé une spirale sans spirale et des rayons de soleil nés d'une erreur d'unité. Jouez avec eux et modifiez-les ici."
translationKey: shadertoy-six-shaders
image_alt: "Mer de nuit avec trois sphères lumineuses qui flottent sous un ciel étoilé, dessinée par un shader"
tags: ["GLSL", "Shadertoy", "Shaders", "Graphics", "Procedural"]
images: ["images/featured.webp"]
---

Au début de 2024, j'ai publié six shaders sur [Shadertoy](https://www.shadertoy.com/). J'apprenais, alors je copiais des idées, je changeais des nombres et je gardais ce qui était beau. Deux ans plus tard, j'ai relu le code ligne par ligne, comme je relirais la demande de fusion de quelqu'un d'autre.

Une partie ne faisait pas ce que je croyais.

<!--more-->

Tous les shaders ci-dessous tournent dans la page. Lancez-les, passez le pointeur sur l'image, ou ouvrez le code et changez-le.

## Une petite fonction, des millions de fois

Un shader de ce genre est une seule fonction, `mainImage`. La carte graphique l'appelle une fois par pixel, à chaque image. Elle reçoit la position du pixel, le temps et le pointeur, et elle renvoie une couleur. Elle ne se souvient de rien et ne voit pas ses voisins. Tout ce que vous voyez doit sortir de ces trois entrées.

Les images de cette page font 800 pixels sur 450, donc une seule image demande 360 000 appels. À 60 images par seconde, ça fait plus de 21 millions d'appels chaque seconde. La carte graphique y arrive parce que les appels ne dépendent pas les uns des autres et se font côte à côte.

## Du bruit qui se plie lui-même

{{< shader src="warp" title="Déformation de domaine" id="43f3z2" >}}

Le premier est mon préféré, et le plus simple à expliquer. On part d'un bruit aléatoire lisse. On en ajoute cinq couches, chacune deux fois plus fine et deux fois moins forte. C'est le *mouvement brownien fractal*, ou `fbm`, et seul, il ressemble à des nuages.

Ensuite, au lieu de dessiner le bruit, on s'en sert pour déplacer le point où on lit le bruit. Deux fois :

```glsl
vec2 q = vec2(fbm(st), fbm(st + vec2(1.0)));
vec2 r = vec2(fbm(st + q + ...), fbm(st + q + ...));
float f = fbm(st + r);
```

Les nuages se plient en marbre. L'idée et les couleurs viennent de [The Book of Shaders](https://thebookofshaders.com/13/) et de l'[article d'Inigo Quilez](https://iquilezles.org/articles/warp/) sur le sujet.

{{< diagram "article-warp" "Seule la dernière lecture devient une couleur. Les deux premières décident seulement où regarder." >}}

Imaginez une carte qu'on lit à travers une vitre ondulée. La carte est le même bruit partout, mais la vitre envoie l'œil un peu à côté, d'une distance différente à chaque endroit. Une deuxième vitre plie encore la vue.

## La spirale d'or sans spirale

{{< shader src="spiral" fixed="spiral-fixed" title="Spirale du nombre d'or" id="lcjSR1" >}}

J'ai appelé celui-ci « Golden number spiral ». Le code déclare l'angle d'or, 137,508°, et ne l'utilise jamais. Les points « premiers » viennent d'un nombre au hasard, et rien ne vérifie si un nombre est premier. Ce que vous voyez, ce sont des anneaux et du bruit.

Appuyez sur *Version corrigée* pour voir ce que le titre promettait. Le point numéro *n* se place à l'angle *n* × 137,508° et à la distance √*n* du centre, comme les graines d'un tournesol. Les points orange sont de vrais nombres premiers. J'avais déjà écrit [un petit article sur cette spirale]({{< ref "/projects/prime-spiral" >}}) en 2017, ce qui rend l'erreur un peu plus gênante.

Les premiers points montrent le motif. Le point 1 est à 137,5°, le point 2 à 275°. Le point 3 serait à 412,5°, soit un tour complet plus 52,5°. Comme l'angle ne divise jamais le cercle en parts égales, un nouveau point ne tombe pas juste derrière un ancien, et la racine carrée garde un espacement régulier quand le disque grandit.

## Une grille qui oublie une règle

{{< shader src="grid" fixed="grid-fixed" title="Grille" id="43X3z2" >}}

Celui-ci contient le truc le plus utile des six. `fwidth(x)` indique de combien `x` change d'un pixel au suivant. Divisez une distance par cette valeur et vous l'obtenez en pixels : les lignes gardent un pixel d'épaisseur à n'importe quel zoom.

Il contient aussi un bogue. `mix(a, b, t)` ne s'arrête pas à `a` quand `t` est négatif. Il continue plus loin. Au milieu de chaque case, mon `t` descendait à environ −10, ce qui poussait les couleurs hors limites et laissait des carrés plats et criards. Un seul `min` règle le problème et le fond doux revient.

`mix` glisse d'une valeur à une autre. Prenons un fond à 0,5 et une ligne à 1,0, où 0 est le noir et 1 la pleine lumière :

| `t` | Calcul | Résultat |
| --- | --- | --- |
| 1, sur une ligne | 0,5 + 1 × 0,5 | 1,0, la couleur de la ligne |
| 0,5, à son bord | 0,5 + 0,5 × 0,5 | 0,75, un mélange doux |
| 0, juste à côté | 0,5 + 0 × 0,5 | 0,5, le fond |
| −10, au milieu de la case | 0,5 − 10 × 0,5 | −4,5, affiché comme 0 |

La dernière ligne demande une lumière plus noire que le noir. L'écran ne peut pas, alors il n'affiche rien dans cette couleur, et les lents changements du fond se perdent.

## Des rayons nés d'une erreur d'unité

{{< shader src="rays" fixed="rays-fixed" title="Rayons de soleil" id="X3f3z2" >}}

Ici, j'ai converti l'angle en degrés, puis je l'ai donné à `cos`, qui attend des radians. Autour du cercle, le cosinus fait environ 57 cycles au lieu d'un, et le seuil qui suit en tire plus de cent rayons minces.

Un cercle complet fait 360 degrés, ou environ 6,28 radians. `cos` recommence tous les 6,28. Donnez-lui 360 et il recommence 360 ÷ 6,28 fois, donc 57. Chaque cycle a deux sommets qui dépassent le seuil, ce qui donne environ 115 rayons.

La *version corrigée* reste en radians et donne douze rayons bien nets. Je préfère l'erreur.

## Une mer faite du travail des autres

{{< shader src="sea" title="Mer de nuit et lumières flottantes" >}}

[Sea and Stars](https://www.shadertoy.com/view/lcjXzh) était un collage de trois shaders bien connus : [Seascape](https://www.shadertoy.com/view/Ms2SD1) d'Alexander Alekseev, [Star Nest](https://www.shadertoy.com/view/XlfGRj) de Pablo Román Andrioli et [Protean clouds](https://www.shadertoy.com/view/3l23Rh) de nimitz. Ma part, c'était trois sphères qui flottent dans l'eau. À la relecture, j'ai vu qu'un `pow` de trop avait éteint presque tous les reflets, et que l'éclat de lumière ne pouvait jamais apparaître.

Leur code a ses propres licences, alors la version ci-dessus est nouvelle, plus petite, et je peux la partager. La mer est une somme de vagues sinusoïdales, chaque octave étant tournée et réduite. Chaque rayon avance vers l'eau jusqu'à la toucher. Cette fois, les reflets fonctionnent.

## Une déformation qu'on peut pousser

{{< shader src="mouse" title="Déformation qui suit le pointeur" >}}

[Warping Mouse](https://www.shadertoy.com/view/McjSz1) partait d'un shader de Quilez. J'avais perdu un seul mot, `out`, devant un paramètre. Sans lui, la fonction ne pouvait pas renvoyer ses valeurs de déformation, et la moitié de la palette n'apparaissait jamais.

La version d'ici est nouvelle aussi. Le pointeur attire le motif vers lui, et la lumière vient du bruit traité comme un relief : on compare chaque point à ses deux voisins et on sait de quel côté la surface penche.

## Changer un nombre

La façon la plus rapide de comprendre un shader est de le casser un peu. Ouvrez le code sous une image, changez la ligne ci-dessous, appuyez sur « Exécuter », et devinez le résultat avant de regarder.

| Shader | Cherchez | Mettez | Ce qui arrive |
| --- | --- | --- | --- |
| Déformation de domaine | `fbm(st + r)` | `fbm(st)` | La dernière lecture n'est plus déplacée. La forme redevient de simples nuages, et seules les couleurs tournoient encore |
| Déformation de domaine | `* 3.0;` à la première ligne de `mainImage` | `* 10.0;` | On recule et on voit une plus grande étendue du même bruit |
| Spirale dorée, version corrigée | `radians(137.508)` | `radians(120.0)` | 120°, c'est un tiers de tour : chaque point tombe derrière un autre et le tournesol devient trois bras droits |
| Rayons de soleil, version corrigée | `theta * 12.0` | `theta * 5.0` | Cinq rayons, un par cycle du cosinus |

La troisième montre à quoi sert l'angle d'or. Un seul nombre sépare un disque plein de trois lignes.

## Ce que j'ai gardé

Le code emprunté échoue en silence. Un `pow` de trop ou un `out` manquant ne fait rien planter. L'image est juste un peu moins belle, et on ne peut pas le savoir sans lire.

Et il faut lire le code, pas son nom. Un de ces shaders portait le titre d'une chose qu'il ne dessinait pas. Un autre ne fonctionne que grâce à une erreur. J'ai gardé les deux, et j'ai fait pareil en [réécrivant mes vieilles démos CodePen]({{< ref "/posts/codepen-demos-antoinebou13/index.fr.md" >}}) : la première version reste en ligne à côté de la nouvelle.
