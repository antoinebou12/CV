# Visionneuse de surfaces : la 3D dans le navigateur

> Un espace de travail web de 2025 pour créer des terrains, les colorer selon la hauteur et inspecter des modèles 3D.

- Page HTML: https://antoineboucher.info/CV/blog/fr/projects/notes/surface-viewer/
- Langue: fr
- Traduction (en): https://antoineboucher.info/CV/blog/projects/notes/surface-viewer/index.md
- Publié: 2026-12-24
- Mis à jour: 2026-12-26
- Auteur: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)



## Pourquoi ce projet

Une carte de hauteur n’est qu’une grille de nombres, une hauteur par point. Transformez-la en paysage qu’on peut tourner, et l’œil trouve aussitôt les rayures, les bosses et les pentes. En mars 2025, j’ai passé une dizaine de jours à voir jusqu’où un navigateur pouvait aller : peut-il ressembler à un vrai logiciel, sans rien installer ?

C’était un prototype, et ses meilleures idées vivent maintenant dans la démo de la [page TrueMapData](https://antoineboucher.info/CV/blog/fr/projects/notes/truemapdata/), où l’on peut tourner de vraies surfaces mesurées.

## Ce qu’elle fait

- **Crée des terrains** à partir de formules : un bruit doux comme des collines, des vagues, des marches, des cercles et une fractale qui porte le nom de Mandelbrot.
- **Colore selon la hauteur** avec six palettes, de l’allure d’une carte aux lignes de niveau, ou en simple gris.
- **Ouvre des modèles 3D** en STL et en PLY, deux formats courants en impression et en numérisation, et donne leur taille et leur nombre de triangles.
- **Exporte** les modèles vers d’autres logiciels 3D.
- **S’organise à votre goût** : les panneaux se déplacent, changent de taille et s’enregistrent en dispositions.
- **Gère des comptes**, avec un profil et un espace limité pour les modèles.

## Des nombres au paysage

*Schéma : Chaque curseur change une étape : seules les étapes suivantes sont refaites.*

La page part d’une feuille plate faite de petits triangles. Chaque coin de la feuille lit un nombre de la grille et monte d’autant. Chaque coin reçoit ensuite une couleur choisie selon sa hauteur.

Les hauteurs sont d’abord ramenées entre 0 et 1. Une surface qui va de 200 à 700 donne alors 0 pour son point le plus bas, 1 pour le plus haut, et 0,5 pour 450. La même palette convient ainsi à une montagne ou à une pièce de monnaie. Un autre curseur exagère le relief, car une vraie rayure est bien trop peu profonde pour se voir à sa vraie échelle.

Façonnez-en un ici. Ramenez le relief à zéro, puis enlevez les couches de détail une à une. Glissez l’image pour la tourner.

Même à plat, la feuille garde ses couleurs, car elles sont choisies à partir des nombres, avant que le relief soit étiré.

Un calcul le montre. Prenons une rayure de 5 micromètres sur un échantillon large de 10 mm, et dessinons l’échantillon sur 20 cm d’écran. Tout grandit 20 fois : la rayure a maintenant 0,1 mm de profondeur, moins d’un pixel sur un moniteur d’ordinateur ordinaire. Pour lui donner 1 cm, il faut étirer les hauteurs 100 fois plus que la largeur. L’image devient lisible, mais ses pentes ne sont plus vraies. C’est un bon échange pour regarder, pas pour mesurer.

## Des bords qui ne sont pas dans la surface

La couleur aide à lire une hauteur, et elle peut aussi mentir. Prenez une pente parfaitement régulière, sans aucune marche. Peignez-la avec la palette « terrain » : on voit trois zones séparées, comme si le sol avait deux falaises. La palette est faite de trois morceaux qui ne se rejoignent pas : bleu sous 20 % de la hauteur, vert jusqu’à 50 %, jaune au-dessus.

Avancez sur la pente et comparez les palettes. Une courbe plate est honnête. Une pointe est un bord qui n’existe que dans les couleurs.

C’est pourquoi les logiciels de mesure offrent souvent viridis ou un simple gris : des pas égaux en hauteur y donnent des pas à peu près égaux en couleur. L’allure de carte convient à un paysage inventé pour le plaisir. Sur un vrai échantillon, quelqu’un pourrait prendre la frontière pour une rayure.

## Ce qui se passe quand on bouge un curseur

**Changer le terrain**

```text
actors: Vous | Panneau | Terrain | Carte graphique
Vous -> Panneau: Choisir des vagues, bouger un curseur
Panneau -> Terrain: Les nouveaux réglages
Terrain -> Terrain: Calcule les hauteurs, puis les couleurs
Terrain -> Carte graphique: La nouvelle forme
Terrain --> Panneau: Hauteur minimale, maximale et moyenne
Carte graphique --> Vous: Le nouveau paysage
== Ensuite, vous tournez seulement la vue
Vous -> Carte graphique: Glisser avec la souris
Carte graphique --> Vous: Même forme, nouvel angle
```

La dernière partie explique pourquoi tourner la vue semble si léger. La forme est déjà sur la carte graphique : seule la caméra bouge.

## Trois formules qui ne dessinaient pas ce qu’elles disaient

Le menu compte dix formules. En relisant le code pour cette page, je les ai toutes lancées et j’ai comparé les résultats :

| Dans le menu | Ce qu’elle devait dessiner | Ce qu’elle dessinait |
| --- | --- | --- |
| Vague sinus orientée | Des vagues qu’on peut tourner | Les mêmes collines que l’entrée « mouvement brownien fractal » |
| Vague carrée orientée | Des marches qu’on peut tourner | Encore les mêmes collines |
| Fractale de Mandelbrot | Une surface rugueuse, détaillée à toutes les tailles | De la neige, comme sur une vieille télé |

Les deux premières sont une seule erreur. Le programme met le nom choisi en minuscules avant de le chercher dans sa liste, mais ces deux noms ont une majuscule au milieu. Rien ne correspond, et le code se rabat sans bruit sur les collines. Aucun message, aucune erreur, et une image qui semble correcte.

La troisième est plus discrète. La formule additionne beaucoup de vagues, chacune décalée au hasard. Ce décalage doit être tiré une fois par vague. Le code en tire un nouveau à chaque point, donc deux voisins n’ont rien en commun. Sur une échelle où 1 veut dire que les voisins bougent ensemble, des collines douces obtiennent 0,99 et cette « fractale », 0,01.

La leçon que je garde : une valeur par défaut ne devrait jamais cacher un échec. Une ligne disant « formule inconnue » aurait montré la première erreur dès le premier jour.

## Comptes et fichiers

*Schéma : La 3D reste dans le navigateur. Le serveur s’occupe seulement des comptes et des fichiers.*

Les pages qui appartiennent à une personne demandent une connexion. Les projets étaient prévus en fichiers privés. Les images, les modèles et les cartes de hauteur allaient dans un espace public, ce qui convient à un prototype, mais que je changerais avant de l’ouvrir à d’autres.

## Ce qui n’était pas fini

Autant le dire simplement. La visionneuse n’a jamais appris à lire les fichiers de mesure de TrueMap, le panneau de rugosité montrait seulement des valeurs d’exemple, et les hauteurs allaient toujours de −100 à 1 000 mètres, peu importe le terrain. La vraie lecture et les vraies mesures sont venues plus tard, dans la bibliothèque TrueMapData et sa démo. Le code avait aussi deux versions de plusieurs écrans, signe que j’essayais des idées plus vite que je ne choisissais.

Ce que j’en ai gardé : partir des données que les gens ont vraiment, et montrer une bonne vue avant de construire dix panneaux.

## En bref

| | |
| --- | --- |
| Période | Mars 2025 |
| Langage | TypeScript |
| Outils principaux | React, Three.js pour la 3D, Supabase pour les comptes et les fichiers |
| État | Prototype terminé, remplacé par la démo de TrueMapData |

