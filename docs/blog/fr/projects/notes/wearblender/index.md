# WearBlender : des scènes Blender qui imitent l'usure

> De petits fichiers Blender qui montrent aux artistes et aux étudiants comment construire arêtes usées, rayures et normales tournées avec des nœuds.

- Page HTML: https://antoineboucher.info/CV/blog/fr/projects/notes/wearblender/
- Langue: fr
- Traduction (en): https://antoineboucher.info/CV/blog/projects/notes/wearblender/index.md
- Publié: 2026-11-05
- Mis à jour: 2026-12-25
- Auteur: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Dépôt: https://github.com/ETSim/WearBlender
- Créé: 2025-07-25. Dernière activité: 2025-09-18
- Commits : 19. Étoiles : 0. Licence : MIT
- Langages : 



## De l'usure sans physique

Regardez de près un accessoire de jeu vidéo. Les coins sont ébréchés, le métal est rayé, et pourtant l'objet n'a jamais rien touché. Un artiste a dit au matériau où paraître vieux.

Ces scènes montrent comment, une idée par fichier, pour apprendre et pour enseigner. C'est le côté artiste d'une question que j'étudie aussi par simulation : comment montrer une surface usée. Dans les trois autres dépôts de ce thème, [WearMachine](https://antoineboucher.info/CV/blog/fr/projects/notes/wearmachine/) use de vrais échantillons, [WearSurfacesDatasets](https://antoineboucher.info/CV/blog/fr/projects/notes/wearsurfacesdatasets/) conserve leurs numérisations et [WearTrailsExperiments](https://antoineboucher.info/CV/blog/fr/projects/notes/weartrailsexperiments/) calcule le contact dans un navigateur. Ici, rien n'est calculé à partir d'un contact : l'aspect est dessiné.

Un shader est le petit programme qui décide de la couleur de chaque point d'une surface. Dans Blender, on le construit en reliant des boîtes appelées nœuds. Un **masque** est une image en noir et blanc qui dit où un effet s'applique, comme du ruban de peintre.

## Quel fichier fait quoi

J'ai lu les graphes de nœuds enregistrés dans les fichiers pour dresser ce tableau.

| Fichier | Ce qu'il contient |
| --- | --- |
| `Edge wear.blend` | Un masque d'arête usée à partir des nœuds Bevel et Geometry, mis en forme par une rampe de couleurs ; une image fait varier le rayon du biseau |
| `Scratched.blend` | Des rayures procédurales à partir de textures Voronoi et Noise, envoyées à un nœud Bump, sur un maillage subdivisé |
| `NormalRotation.blend` | Une carte de normales dont les vecteurs sont tournés avec Vector Rotate |
| `WeightPainting.blend` | Les Geometry Nodes transmettent un attribut nommé au matériau, qui mélange plusieurs shaders avec |
| `flowmap.blend` | Une image de flux décale les coordonnées qui lisent une texture |
| `flowmap_vector field.blend` | Les Geometry Nodes sèment de petits objets et les orientent selon l'image de flux |
| `SurfaceCameraProjection.blend` | Une deuxième caméra projette une image sur une surface, avec un modificateur UV Project et des corps rigides |
| `Sliding_cube.blend` | Des matériaux à base d'images avec cartes de normales |
| `Wrapping project.blend` | Un modificateur Shrinkwrap et une carte de déplacement |

## Comment l'arête usée est trouvée

Une arête, c'est là où la surface tourne vite. Le nœud Bevel calcule vers où la surface pointerait si l'arête était arrondie. Le nœud Geometry donne la vraie direction. Sur une face plate, les deux concordent. Près d'une arête, elles diffèrent, et cet écart est le masque.

*Schéma : Le masque vient de la comparaison de deux directions de surface. Personne ne peint les arêtes.*

La comparaison est un produit scalaire, un seul nombre qui vaut 1 quand deux directions concordent et diminue quand elles s'écartent. Une rampe de couleurs transforme ensuite ce nombre en couleur.

Prenons l'arête d'une boîte. Juste dessus, la direction arrondie se trouve à mi-chemin entre deux faces, à 45 degrés de chacune. Le produit scalaire vaut 0,71, donc l'écart avec 1 est de 0,29. La rampe du fichier commence à 0,05 et devient toute blanche à 0,318, ce qui rend l'arête blanche à environ 90 %.

![Trois blocs noirs aux arêtes blanches : des arêtes inégales, puis minces et égales, puis larges et égales](https://antoineboucher.info/CV/blog/projects/notes/wearblender/images/edge-mask.webp "À gauche, le matériau tel que le fichier le câble. Au centre, le simple écart avec 1. À droite, la même chose avec le repère blanc déplacé de 0,318 à 0,1.")

Ces blocs ont été rendus pour cette page dans Blender 5.0.1, avec un rayon de biseau fixe de 0,18. Regardez celui de gauche : ses arêtes n'ont pas toutes la même clarté. Dans le fichier, le nombre ne va pas directement à la rampe. Il passe par un nœud Mix en même temps que la direction du biseau, si bien qu'une arête pâlit ou fonce aussi selon le côté vers lequel elle regarde. Pour que toutes les arêtes s'usent pareil, calculez 1 moins le produit scalaire avec un nœud Math et branchez le résultat dans la rampe.

Tournez l'arête vous-même et regardez le masque. C'est la version simple du calcul, celle du bloc du centre.

Sous environ 36 degrés, l'arête reste noire, parce que l'écart n'atteint jamais 0,05. Un arrondi plus large étale la marque sans l'éclaircir. Seuls l'angle et le repère blanc le font.

## De l'ouverture du fichier à l'effet

**Étudier une scène**

```text
actors: Vous | Blender | Graphe de nœuds | Objet
Vous -> Blender: Ouvre `Edge wear.blend`
Blender -> Graphe de nœuds: Charge le matériau
Graphe de nœuds -> Objet: Calcule une couleur par point
Objet --> Vous: Montre les arêtes usées
Vous -> Graphe de nœuds: Déplace un repère de la rampe
Graphe de nœuds -> Objet: Recalcule les couleurs
Objet --> Vous: La bande usée s'élargit ou rétrécit
Vous -> Graphe de nœuds: Copie des nœuds dans votre matériau
```

## Ce que le README annonce

[README.md](https://github.com/ETSim/WearBlender/blob/422ce0f0c2cf80045564859171ee26773ea4469f/README.md#L9-L22)

```markdown
- **Edge Wear in Shaders**:
Based on popular tutorials, shows how to simulate worn edges using curvature and masks.

- **Scratches on Surfaces**:
Realistic micro-scratches using procedural textures and shader tricks.

- **Rotating Normal Maps**:
Demonstrates how to animate or rotate normal maps in shaders for dynamic surface details.

- **Dynamic Paint**:
Interactive wear and marks using Blender’s dynamic paint system.

- **Geometry Nodes – Proximity Wear**:
Use object proximity to drive shader or geometry-based wear effects.
```

- Lignes 1-2 : Correspond à `Edge wear.blend`.
- Lignes 4-5 : Correspond à `Scratched.blend`.
- Lignes 7-8 : Correspond à `NormalRotation.blend`, où un nombre alimente l'angle d'un nœud Vector Rotate.
- Lignes 10-11 : Je n'ai trouvé de modificateur Dynamic Paint dans aucun fichier.
- Lignes 13-14 : Je n'ai pas trouvé non plus de nœud de proximité. Les fichiers à Geometry Nodes utilisent des attributs nommés et des instances.

Deux des cinq thèmes sont donc annoncés mais ne semblent pas encore présents dans les fichiers. Le tableau plus haut dit ce que chaque fichier contient vraiment.

## Ouvrir les scènes

Rien à construire. Le README indique que les scènes ont été testées dans Blender 4.5 LTS. Je n'ai pas lancé ces commandes pour cette page.

```bash
git clone https://github.com/ETSim/WearBlender
blender "WearBlender/Edge wear.blend"
```

Passez ensuite à l'éditeur de shaders ou de Geometry Nodes et suivez les fils de droite à gauche, à partir de la sortie. Changer une valeur et observer l'objet est la façon la plus rapide de comprendre un nœud.

## Ce qu'il faut

| Il faut | Remarque |
| --- | --- |
| Blender 4.4 ou plus récent | Les fichiers ont été enregistrés avec Blender 4.4 et 4.5 |
| Une carte graphique capable d'afficher la vue 3D | Les scènes sont petites ; le plus gros fichier fait moins de 2 Mo |
| Rien d'autre | Aucune extension, aucun compte, aucun réseau |

Un fichier `.blend` peut contenir des scripts Python. Laissez désactivée l'exécution automatique des scripts de Blender pour les fichiers que vous n'avez pas faits, y compris ceux-ci.

## Limites {#limits}

- Ce sont des apparences, pas des modèles physiques d'usure. Rien ne s'use parce que quelque chose l'a touché.
- Le dépôt n'offre ni aperçu rendu ni guide écrit pour chaque graphe de nœuds.
- L'image de rugosité qui fait varier le biseau dans `Edge wear.blend` n'est pas dans le dépôt. Prenez une image grise à vous, ou débranchez-la et tapez un rayon.
- Le README ne dit pas quel fichier couvre quel thème.
- Les fichiers sont binaires : un changement entre deux versions ne se lit pas ligne par ligne sur GitHub.

## Sources {#sources}

- [README](https://github.com/ETSim/WearBlender/blob/main/README.md)
- [`Edge wear.blend`](https://github.com/ETSim/WearBlender/blob/main/Edge%20wear.blend)
- [`Scratched.blend`](https://github.com/ETSim/WearBlender/blob/main/Scratched.blend)
- [`WeightPainting.blend`](https://github.com/ETSim/WearBlender/blob/main/WeightPainting.blend)


