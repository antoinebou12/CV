# Un lancer de rayons à essayer ici

> En 2023, j'ai participé à l'extension d'un moteur de rendu en C++ pour un cours de l'ÉTS. Cette page explique ce que nous avons construit et vous laisse jouer avec les mêmes idées sur votre carte graphique.

- Page HTML: https://antoineboucher.info/CV/blog/fr/projects/ray-tracer/
- Langue: fr
- Traduction (en): https://antoineboucher.info/CV/blog/projects/ray-tracer/index.md
- Publié: 2023-12-12
- Mis à jour: 2026-12-24
- Auteur: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)



## Quoi essayer

- **Centre de données.** Mettez les lumières du plafond à 0 pour voir ce que le noyau et la fenêtre éclairent à eux seuls. Cliquez ensuite sur la rampe : l'objectif s'ouvre et fait la mise au point à cet endroit.
- **Boîte de test.** Remplacez la lampe par un projecteur, choisissez le mur de briques et déplacez le curseur du relief. Le mur est plat. Seule sa façon d'attraper la lumière change.
- **Verre et métal.** Changez la sphère du milieu en or, en cuivre ou en aluminium, puis augmentez la rugosité. En verre, elle concentre les lampes en taches claires sur le sol.
- **Quatre plaques.** Choisissez « Comparer hasard et pondéré ». À gauche, les chemins trouvent les lampes par chance. À droite, ils les visent aussi.
- **Rebonds.** À 0, on ne voit que ce qui brille. À 1, on a la lumière directe. Ensuite, la couleur passe d'un mur à l'autre.

Glissez pour déplacer la caméra. Pincez, faites défiler en tenant Ctrl ou utilisez les boutons pour vous rapprocher.

## Comment ça marche

Pour chaque pixel, le programme lance un rayon de la caméra vers la scène. Le rayon rebondit : un miroir le renvoie dans une direction, le verre le dévie, un mur mat le disperse au hasard. Quand le chemin atteint une lumière, sa couleur s'ajoute au pixel. Un seul chemin, c'est surtout du bruit. La moyenne de centaines de chemins commence à ressembler à une photo.

*Schéma : La vie d’un chemin. L’image est la moyenne de centaines de ces chemins pour chaque pixel.*

La patience a un prix. Pour diviser le bruit par deux, il faut quatre fois plus de chemins. Passer de 100 à 400 va vite, mais à partir de 10 000, il en faudrait 40 000 pour le même gain. Notre image finale de 2023, plus bas, a demandé 4 096 chemins par pixel et 9 h 20. Cela fait environ 15 milliards de chemins, ou 450 000 par seconde. La même image avec deux fois moins de bruit aurait pris environ 37 heures. Voilà pourquoi on travaille autant à choisir de meilleurs chemins plutôt qu'à en lancer davantage.

Il y a deux façons de trouver une lampe. Un chemin peut rebondir au hasard en espérant la toucher, ce qui marche bien pour les grandes lampes et le métal lisse. Ou il peut viser la lampe depuis chaque point touché, ce qui marche bien pour les petites lampes et les murs mats. L'échantillonnage préférentiel multiple fait les deux et pondère chacune selon ses chances de trouver cette lumière. Les poids changent le bruit, pas l'image : dans la boîte de test, la luminosité moyenne des trois réglages concorde à 0,1 % près après 500 chemins par pixel.

## Ce que la démo partage avec le moteur de 2023

La démo est un nouveau code écrit pour cette page. Ses scènes sont des listes de sphères, de boîtes, de tubes et de panneaux, pas les modèles d'origine. Elle reprend ces idées du projet de cours :

- **Le métal rugueux** avec le modèle à microfacettes GGX et des valeurs mesurées pour chaque métal. Les supports du centre de données étalent davantage les reflets dans une direction, comme de l'aluminium brossé.
- **Les sphères lumineuses** échantillonnées selon l'angle qu'elles couvrent, et **le verre mince** qui laisse passer les chemins qui visent une lampe.
- **Les cellules de Voronoi** pour la couleur et le relief, **les cartes de relief**, **les projecteurs** au bord adouci et **un objectif** qui peut rendre flou.
- **La finition** : exposition, vignettage, noir et blanc.

Pour limiter le bruit, la démo traite le métal comme plus rugueux après qu'un chemin s'est dispersé, et elle plafonne les reflets très vifs du verre dans le centre de données.

## Ce que nous avons construit en 2023

Le cours nous donnait un lancer de rayons de départ en C++. Vincent Ducros et moi avons formé l'équipe Genesis et l'avons étendu pour la compétition de rendu finale, sur le thème des grandes avancées technologiques. Notre scène est un centre de données avec une intelligence artificielle qui brille au centre.

![Le rendu final : une pièce claire avec une sphère lumineuse, des câbles violets aux murs et des baies de serveurs](https://antoineboucher.info/CV/blog/projects/ray-tracer/images/final.webp)

*Rendu final : 2560 × 1440, 4 096 chemins par pixel, jusqu'à 16 rebonds, 9 h 20 sur un Ryzen 7 7840HS.*

**Ma part :** profondeur de champ, projecteurs, textures procédurales de Voronoi, cartes de relief, lecture des textures sur GPU avec CUDA et post-traitement.

**La part de Vincent :** cartes d'environnement avec échantillonnage par importance, matériaux à microfacettes, conducteurs rugueux, verre mince et échantillonnage des sphères par angle solide.

![Scène de test avec des sphères de verre et de métal qui concentrent la lumière sur le sol](https://antoineboucher.info/CV/blog/projects/ray-tracer/images/spheres.webp)

*Scène de test pour les miroirs, le verre et les caustiques.*

![Cellules de Voronoi utilisées comme texture](https://antoineboucher.info/CV/blog/projects/ray-tracer/images/voronoi.webp)

*Cellules de Voronoi. Les câbles, le sol et les murs de la scène finale leur doivent leur motif.*

![Trois rendus de la même surface : lisse, avec une carte de normales et avec une carte de relief](https://antoineboucher.info/CV/blog/projects/ray-tracer/images/bump.webp)

*La même surface lisse, avec une carte de normales et avec une carte de relief.*

## Ce que nous avons appris

Lire les images sur le GPU était environ deux fois plus rapide que sur le processeur dans nos tests, ce qui nous a permis d'utiliser plus de grandes textures. OptiX, qui aurait déplacé tout le rendu sur le GPU, n'a pas abouti : nous l'avons installé, mais nous avons manqué de temps et d'expérience pour le relier au code du cours.

Les dépôts du cours sont privés parce qu'ils contiennent les travaux demandés. Le rapport décrit chaque fonction, avec des images comparées à Mitsuba.

