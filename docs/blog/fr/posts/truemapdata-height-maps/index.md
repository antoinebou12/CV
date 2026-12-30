# TrueMapData, lire en Python des surfaces mesurées

> Comment un petit lecteur de fichiers .tmd est devenu un paquet Python qui examine des surfaces, compare l'usure et exporte des textures à l'échelle.

- Page HTML: https://antoineboucher.info/CV/blog/fr/posts/truemapdata-height-maps/
- Langue: fr
- Traduction (en): https://antoineboucher.info/CV/blog/posts/truemapdata-height-maps/index.md
- Publié: 2026-10-24
- Mis à jour: 2026-12-29
- Tags: Python, Métrologie, Infographie, Open Source
- Auteur: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)



Mon mémoire sur l'usure avait besoin de vraies surfaces, et les vraies surfaces arrivent en fichiers `.tmd` : un format binaire produit par TrueMap, utilisé aussi pour nos numérisations GelSight. Je les voulais en tableaux NumPy. Ce lecteur, publié pour la première fois en mars 2025, est devenu une bibliothèque qui mène une numérisation de l'instrument jusqu'à un graphique, une mesure d'usure ou un matériau 3D.

## Un fichier qui contient sa règle

Un fichier `.tmd` est simple quand on sait où regarder. Il contient un en-tête en texte, quelques nombres sur la capture, puis une grille de hauteurs rangée ligne par ligne. Les ennuis viennent des variantes. Le format a deux versions, et certains fichiers de la version 2 placent leurs dimensions à une position légèrement différente. Le lecteur doit donc en sonder plusieurs avant de se fier à ce qu'il trouve.

En Python, tout cela disparaît :

```python
from tmd import TMD

capture = TMD.load("examples/v2/Dime.tmd")
heights = capture.height_map
metadata = capture.metadata
```

Les métadonnées méritent autant d'attention que les hauteurs. On peut étirer une texture sur n'importe quel objet sans que personne s'en plaigne. Une surface mesurée a une taille réelle, et c'est la distance entre deux échantillons qui transforme une grille de nombres en millimètres. Si on la perd, toutes les pentes, tous les volumes et toutes les rugosités calculés ensuite sont faux.

Un petit calcul montre l'enjeu. La surface d'exemple du README a 200 points sur 10 mm, donc 0,05 mm entre deux voisins. Si l'un est 0,01 mm plus haut que l'autre, la pente entre les deux est de 0,01 / 0,05, soit 20 %. Si on lit la même grille en croyant que les points sont à 1 mm l'un de l'autre, la pente tombe à 1 %. Les hauteurs sont identiques, et la surface paraît maintenant vingt fois plus plate.

Le même mois, j'ai aussi contribué un lecteur `.tmd` à [Surfalize](https://github.com/fredericjs/surfalize/pull/20), un paquet Python existant pour la rugosité des surfaces, afin que ses utilisateurs puissent ouvrir ces fichiers directement.

## Regarder avant d'exporter

L'habitude la plus utile que j'ai prise dans ce projet est de regarder d'abord les hauteurs brutes. Un profil, c'est-à-dire une seule coupe de la surface, révèle en une seconde une inclinaison, un pic ou une mauvaise unité.

Un des fichiers d'exemple le montre mieux que moi. `Euro coin.tmd` contient 416 016 points. Si on demande leur moyenne à NumPy, il répond environ moins 2,9 milliards de millimètres. La pièce va bien. À 120 436 endroits, soit 29 % de la grille, le fichier inscrit -10 000 000 000, bien plus bas que tout ce que l'instrument peut atteindre, ce qui se lit comme sa façon de dire *je n'ai rien vu ici*.

Une fois ces points mis de côté, les hauteurs vont de -0,10 à 0,16 mm, comme on s'y attend pour une pièce de monnaie. Le lecteur donne les nombres tels quels : c'est à vous de faire cette vérification.

![Six reliefs gris : une pièce de 50 centimes d'euro sur fond bleu, un grand 5 rayé, un dix cents américain avec son flambeau, une pyramide carrée enfoncée dans le métal, un cratère rond au bord éclaboussé et une surface plate coupée par une ligne droite](https://antoineboucher.info/CV/blog/posts/truemapdata-height-maps/images/real-scans.webp "Six fichiers d'exemple du dépôt, dessinés à partir de leurs seules hauteurs. Le bleu autour de la première pièce marque les points sans mesure.")

Ces images donnent aussi de quoi vérifier. Le creux carré a été enfoncé dans le métal par un diamant dont une norme fixe la forme : il doit être 7 fois plus large que profond. Le fichier donne 6,6, ce qui est bon signe pour la mesure et pour le lecteur. La [page du projet](https://antoineboucher.info/CV/blog/fr/projects/notes/truemapdata/#real-scans) parcourt les six.

![Courbe de hauteur sur 10 millimètres : un creux léger vers 3 mm et un sommet vers 6 mm](https://antoineboucher.info/CV/blog/posts/truemapdata-height-maps/images/height-profile.webp "Une ligne de la surface d'exemple. L'axe horizontal est en millimètres parce que le fichier connaît sa propre échelle.")

À partir de là, une numérisation peut devenir plusieurs choses. Une carte normale indique au moteur de rendu dans quelle direction chaque point de la surface est tourné. Une carte de déplacement garde la hauteur elle-même. Un maillage, en STL, OBJ, PLY, glTF ou USD, peut être imprimé ou ouvert dans Blender. Quand on applique une texture sur un modèle, la bibliothèque utilise la taille physique de la numérisation pour décider combien de fois elle se répète, ce qui évite d'étaler un échantillon de deux centimètres sur une table entière.

## Mesurer ce qui a disparu

Pour le mémoire, la quantité intéressante était la différence entre deux numérisations du même endroit, avant et après le frottement. Sur papier, c'est une soustraction : hauteur de référence moins hauteur courante, et un nombre positif indique de la matière partie.

En pratique, l'échantillon a été retiré, usé puis remis en place, et il ne revient jamais exactement au même endroit. Si on soustrait deux grilles décalées, on mesure le décalage. Il faut donc aligner les images d'abord, par simple translation ou en associant des détails visuels de l'une à l'autre, et les comparer seulement ensuite. Le [guide sur les séquences d'usure](https://etsim.github.io/TrueMapData/user-guide/sequential-wear-analysis/) couvre les deux méthodes.

Voici une ligne de cinq hauteurs qui traverse une petite bosse, avec des valeurs inventées. Rien n'a été usé. La seconde numérisation est seulement tombée un pas plus à droite :

| Point | 1 | 2 | 3 | 4 | 5 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Première numérisation | 0 | 0 | 5 | 0 | 0 |
| Seconde numérisation | 0 | 0 | 0 | 5 | 0 |
| Première moins seconde | 0 | 0 | 5 | −5 | 0 |

Le point 3 semble avoir perdu 5 et le point 4 avoir gagné 5, alors que la bosse est intacte. Il suffit de reculer la seconde ligne d'un pas pour que toutes les différences tombent à 0.

Une vraie numérisation a des milliers de lignes, et cette fois, quelque chose s'est usé. Glissez la seconde numérisation jusqu'à ce que le motif se calme, ou laissez le bouton trouver la place.

La rayure était là dès le début, cachée par des stries et des bosses qui appartiennent aux deux numérisations. À un seul pas près, la soustraction trouve encore plusieurs fois la matière vraiment partie. La couleur trahit l'erreur : quand la moitié de l'image dit que de la matière s'est ajoutée, les numérisations ne sont pas alignées.

*Schéma : L'alignement vient avant la soustraction. Sans lui, le résultat mesure le décalage.*

Le dépôt inclut des captures GelSight prises après 0, 150 et 300 mm de glissement sous 100 g, ainsi qu'une paire déjà placée sur la même grille. À partir d'un clone, cette commande compare la paire sans qu'il faille un instrument :

```shell
tmd-wear volume-series examples/gelsight/circle_0mm_100g_heightmap_linear_detrend.tmd \
  tests/fixtures/gelsight_wear_volume_second_frame.tmd --json
```

Ces outils lisent le genre de numérisations qui composent le [jeu de données public sur l'usure](https://antoineboucher.info/CV/blog/fr/projects/notes/wearsurfacesdatasets/) derrière [mon mémoire](https://antoineboucher.info/CV/blog/fr/posts/thesis-wear-texture-space/).

## Tout reprendre pour la version 1.0

Les premières versions avaient grandi une fonction à la fois, et ça paraissait. Les conversions vivaient dans un gros fichier, les maillages dans un autre, et la ligne de commande ne suivait pas de logique claire. En avril 2026, j'ai fusionné [une réécriture](https://github.com/ETSim/TrueMapData/pull/13) qui regroupe tout selon ce qu'on manipule : surfaces, séquences, cartes, maillages. La version 1.0.5 est sortie sur [PyPI](https://pypi.org/project/truemapdata/) le même jour, mais il y manque un module. Pour l'instant, installez plutôt la bibliothèque à partir de [GitHub](https://github.com/ETSim/TrueMapData).

Une décision de cette période concerne les licences. Les paramètres de rugosité normalisés viennent de Surfalize, sous GPL-3.0, alors que TrueMapData est sous MIT. La rugosité s'installe donc à part, avec `truemapdata[roughness]`, et personne ne se retrouve avec une dépendance GPL par accident.

J'ai aussi changé la façon de publier. Pousser une étiquette ne publie plus rien; une version sort quand j'appuie volontairement sur un bouton. Pour un paquet qui transforme des mesures de laboratoire en chiffres, cette petite pause en vaut la peine. La [page du projet](https://antoineboucher.info/CV/blog/fr/projects/notes/truemapdata/) présente les commandes et les paquets optionnels.

