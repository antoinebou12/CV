# TrueMapData : lire, mesurer et exporter des cartes de hauteur

> Une bibliothèque Python et sa ligne de commande pour lire des cartes de hauteur TrueMap et GelSight, mesurer l'usure et les exporter en 3D.

- Page HTML: https://antoineboucher.info/CV/blog/fr/projects/notes/truemapdata/
- Langue: fr
- Traduction (en): https://antoineboucher.info/CV/blog/projects/notes/truemapdata/index.md
- Publié: 2026-10-24
- Mis à jour: 2026-12-29
- Auteur: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Dépôt: https://github.com/ETSim/TrueMapData
- Créé: 2025-03-08. Dernière activité: 2026-12-18
- Commits : 117. Étoiles : 1. Licence : MIT
- Langages : Jupyter Notebook 94%, Python 6%



## Pourquoi ce projet

Un profilomètre ou un capteur GelSight ne donne pas une photo. Il donne une hauteur à chaque point d'un petit bout de surface : une pièce de monnaie, une feuille de papier, la trace laissée par deux pièces frottées l'une contre l'autre. TrueMap les enregistre en fichiers `.tmd`, un format binaire que les outils courants n'ouvrent pas.

TrueMapData transforme ce fichier en tableau NumPy, la grille de nombres ordinaire de Python. La même surface sert alors deux lecteurs. La personne qui étudie la tribologie, la science du frottement et de l'usure, veut la rugosité et la matière perdue. La personne en infographie veut des cartes de normales et des maillages tirés d'une vraie surface.

## Tournez une vraie surface dans votre navigateur

Ce sont des surfaces mesurées du dépôt. Tournez-en une, glissez une coupe en travers et lisez ses valeurs de rugosité ; le panneau écrit aussi le Python correspondant pour la bibliothèque.

## Six vraies mesures, et ce que chacune raconte {#real-scans}

Le dépôt contient des fichiers venus de vrais instruments. En voici six, dessinés pour cette page directement à partir des hauteurs, avec une lumière rasante. Aucune photo n'a servi.

![Six reliefs gris : une pièce de 50 centimes d'euro sur fond bleu, un grand 5 rayé, un dix cents américain avec son flambeau, une pyramide carrée enfoncée dans le métal, un cratère rond au bord éclaboussé et une surface plate coupée par une ligne droite](https://antoineboucher.info/CV/blog/projects/notes/truemapdata/images/real-scans.webp "En haut : une pièce de 50 centimes d'euro, le milieu d'une pièce de 5 pfennigs et un dix cents américain. En bas : un essai de dureté, une marque laser sur du silicium et une toute petite marche. Le bleu marque les points sans mesure.")

| Mesure | Largeur | Ce que j'ai trouvé dans le fichier |
| --- | ---: | --- |
| Pièce de 50 centimes d'euro | 24,6 mm | La pièce fait 23,5 mm de diamètre |
| Pièce de 5 pfennigs, milieu | 12 mm | Le 5 dépasse du fond d'environ 0,04 mm |
| Dix cents américain | 19 mm | Presque toutes les hauteurs tiennent dans 0,27 mm |
| Essai de dureté (Vickers) | 0,027 mm | Un creux de 1,9 µm, large de 12,4 µm d'un coin à l'autre |
| Marque laser sur du silicium | 0,114 mm | Un cratère de 2,4 µm, avec un bord qui monte jusqu'à 3 µm |
| Marche | 0,49 mm | Un côté est plus haut que l'autre de 0,28 µm |

Un cheveu fait environ 70 µm d'épaisseur. Tout l'essai de dureté y tiendrait plus de deux fois côte à côte.

### Comparer une mesure à un fait connu

Une carte de hauteur a toujours l'air convaincante, alors j'aime la comparer à un fait venu d'ailleurs.

- **Le creux.** Un essai Vickers enfonce une pyramide de diamant dans le métal. La norme fixe la forme du diamant : le creux doit être 7 fois plus large, d'un coin à l'autre, que profond. Le fichier donne 12,4 / 1,87 = 6,6. C'est proche, et un peu bas, parce que le bord du creux est soulevé et difficile à situer.
- **La pièce.** Une pièce de 50 centimes d'euro mesure 24,25 mm. Le fichier donne 23,5 mm. Soit le bord arrondi n'a rien renvoyé à l'instrument, soit l'échelle est fausse de 3 %. Le fichier seul ne permet pas de trancher.
- **La marche.** Soustrayez la moyenne du côté gauche de celle du côté droit et vous obtenez 0,25 µm. Mais tout l'échantillon penche un peu. Donnez d'abord la même pente aux deux côtés, et la réponse devient 0,28 µm. L'inclinaison cachait un dixième de la marche.

### Le piège des points manquants {#missing}

Les instruments ne voient pas tout. Dans le fichier de la pièce, 120 436 points sur 416 016 n'ont aucune mesure : c'est la partie bleue de l'image. Le fichier ne les laisse pas vides. Il écrit −10 000 000 000.

Demandez la hauteur moyenne de la grille, et la réponse est moins 2,9 milliards de millimètres. La bibliothèque rend les valeurs telles qu'elles sont dans le fichier : il faut donc les retirer avant tout le reste.

```python
import numpy as np
from tmd import TMD

coin = TMD.load("examples/v2/Euro coin.tmd")
z = coin.height_map.astype(float)
z[z < -1e9] = np.nan
print(np.isnan(z).mean(), np.nanmin(z), np.nanmax(z))   # 0.289 -0.097 0.156
```

Le dix cents a été mesuré posé sur une table, et son fichier n'a pas de trou. Même genre d'objet, deux habitudes : regardez la plus petite valeur d'un nouveau fichier avant de croire sa moyenne.

## Ce que contient un fichier .tmd

La structure est courte. Viennent d'abord un en-tête texte et un commentaire, puis la largeur et la hauteur de la grille, puis la longueur réelle du bout de surface en millimètres et deux décalages, et enfin un nombre de 32 bits par point, rangée après rangée. Une capture de 400 sur 400 fait donc 160 000 hauteurs, soit 640 000 octets.

L'ancienne version 1 n'a pas de décalages. Les fichiers de version 2 ne placent pas tous les dimensions au même octet : le lecteur essaie les positions probables.

Voici `examples/v2/Dime.tmd`, une pièce de dix cents mesurée, ouverte octet par octet.

| Octets | Contenu | Valeur dans ce fichier |
| --- | --- | --- |
| 0 à 31 | Texte d'en-tête | `Binary TrueMap Data File v2.0` |
| 32 à 55 | Commentaire | `Created by TrueMap v6` |
| 56 à 63 | Largeur et hauteur, deux entiers | 300 et 300 |
| 64 à 71 | Longueurs réelles, deux nombres à virgule | 18,957 et 18,957 mm |
| 72 à 79 | Décalages, deux nombres à virgule | 0 et 0 |
| 80 à la fin | Hauteurs | 0,2235, 0,2231 et 89 998 autres |

On peut vérifier à la calculatrice : 80 + 300 × 300 × 4 = 360 080, exactement la taille du fichier. Les échantillons GelSight du même dépôt laissent le commentaire vide, un seul octet nul au lieu de 24, si bien que leurs dimensions commencent à l'octet 33. Lu avec le tableau ci-dessus, un tel fichier donnerait une taille absurde. C'est pour cela que le lecteur sonde plusieurs positions.

[tmd/utils/utils.py](https://github.com/ETSim/TrueMapData/blob/9ccfd7015c5b260d03df2795314c56ed629ac741/tmd/utils/utils.py#L570-L601)

```python
# With offsets, read row by row
if px_off_x != 0 or px_off_y != 0:
    full_width = width + px_off_x
    full_height = height + px_off_y
    height_map = np.zeros((full_height, full_width), dtype=np.float32)

    # Read each row and position with offset
    for y in range(height):
        row_data = f.read(width * 4)
        if len(row_data) != width * 4:
            if debug:
                print(f"Warning: Row {y} - Expected {width * 4} bytes, got {len(row_data)}")
            row_data = row_data.ljust(width * 4, b"\0")

        row_floats = np.frombuffer(row_data, dtype=np.float32)
        height_map[y + px_off_y, px_off_x:px_off_x + width] = row_floats

    return height_map
else:
    # No offset, read as a block
    height_data = f.read(width * height * 4)

    if len(height_data) < width * height * 4:
        if debug:
            print(f"Warning: Expected {width * height * 4} bytes, got {len(height_data)}")
        height_data = height_data.ljust(width * height * 4, b"\0")
    elif len(height_data) > width * height * 4:
        if debug:
            print("Warning: Extra data detected. Trimming.")
        height_data = height_data[:width * height * 4]

    return np.frombuffer(height_data, dtype=np.float32).reshape((height, width))
```

- Lignes 2-5 : Un décalage veut dire que la zone mesurée ne commence pas au coin : on crée une grille de zéros plus grande.
- Lignes 8-13 : On lit une rangée de nombres de 4 octets. Un fichier tronqué est complété au lieu de planter.
- Lignes 15-16 : On lit les octets comme des nombres à virgule et on les place.
- Lignes 19-30 : Le cas habituel : tout lire d'un bloc, puis compléter ou couper à la taille attendue.
- Lignes 32 : On redonne sa forme à la liste plate : rangées sur colonnes.

## La rugosité, avec quatre points

Prenez quatre hauteurs en micromètres : 2, 2, 2 et 6. Leur moyenne est 3 : elles sont donc à -1, -1, -1 et +3 de celle-ci.

| Nombre | Signification | Ici |
| --- | --- | --- |
| Sa | Écart moyen avec la moyenne | 1,5 µm |
| Sq | Moyenne quadratique de ces écarts | 1,73 µm |
| Sz | Du point le plus bas au plus haut | 4 µm |

Sq dépasse Sa parce qu'un point haut pèse davantage.

Voici les mêmes formules sur de vraies données : les trois échantillons GelSight du dépôt, calculés pour cette page avec quelques lignes de NumPy.

| Distance de glissement | Sa | Sq |
| --- | --- | --- |
| 0 mm | 5,1 µm | 8,1 µm |
| 150 mm | 5,2 µm | 7,6 µm |
| 300 mm | 5,1 µm | 7,3 µm |

Sa bouge à peine après 300 mm de glissement sur un abrasif. C'est une seule moyenne sur 24 millions de points : elle ne peut pas dire où quelque chose a changé. Pour l'usure, il faut la carte des différences décrite [plus bas](#wear). Les valeurs surfaciques normalisées (ISO 25178) viennent du paquet facultatif Surfalize.

## Du fichier à l'image

**Charger une capture et s'en servir**

```text
actors: Vous | TMD | Lecteur | Tableau NumPy
Vous -> TMD: `TMD.load("capture.tmd")`
TMD -> Lecteur: De quelle version est-ce ?
Lecteur -> Lecteur: Lit l'en-tête, la taille et les longueurs
Lecteur -> Tableau NumPy: Remplit la grille float32
Tableau NumPy --> TMD: Hauteurs et métadonnées
TMD --> Vous: Un objet surface
Vous -> TMD: Tracer, découper, filtrer, exporter
TMD -> Tableau NumPy: Lit ou copie les hauteurs
```

## Comment c'est construit

*Schéma : Chaque fonction part de la même grille de hauteurs : le format de fichier est traité à un seul endroit.*

En plus de lire, le paquet peut :

- dessiner des cartes de chaleur, des profils et des surfaces 3D
- calculer des cartes de normales, de déplacement et d'occlusion ambiante
- écrire des maillages STL, OBJ, PLY, glTF et USD
- appliquer une surface à un modèle gabarit à son échelle réelle
- chercher les creux, les pics et les rayures

![Surface 3D Matplotlib d'une carte de hauteur de 200 sur 200 aux hauteurs normalisées](https://antoineboucher.info/CV/blog/projects/notes/truemapdata/images/readme-3d-surface.png "Exemple du README : surface 3D d'une carte de 200 × 200 aux hauteurs normalisées.")

![Profil de hauteur le long de la rangée 100, de 0 à 10 mm](https://antoineboucher.info/CV/blog/projects/notes/truemapdata/images/readme-x-profile.png "Exemple du README : la coupe à la rangée 100, avec l'axe horizontal en millimètres.")

## Mesurer l'usure {#wear}

On numérise un échantillon, on le frotte, on le numérise de nouveau. Là où la deuxième surface est plus basse, de la matière est partie. Disons que trois points ont perdu 2, 1 et 0 µm et que chacun représente un carré de 10 sur 10 µm. Le volume enlevé est de (2 + 1 + 0) × 10 × 10 = 300 µm³.

[tmd/sequence/wear_analysis.py](https://github.com/ETSim/TrueMapData/blob/9ccfd7015c5b260d03df2795314c56ed629ac741/tmd/sequence/wear_analysis.py#L251-L271)

```python
def positive_loss_volume(
    z_ref: np.ndarray,
    z_i: np.ndarray,
    dx: float,
    dy: float,
    *,
    valid_mask: Optional[np.ndarray] = None,
) -> Tuple[float, np.ndarray]:
    ref = np.asarray(z_ref, dtype=np.float64)
    cur = np.asarray(z_i, dtype=np.float64)
    if ref.shape != cur.shape:
        raise ValueError("z_ref and z_i must have the same shape")
    loss = ref - cur
    finite = np.isfinite(loss) & np.isfinite(ref) & np.isfinite(cur)
    if valid_mask is not None:
        finite &= np.asarray(valid_mask, dtype=bool)
    pos = np.clip(loss, 0.0, None)
    pos = np.where(finite, pos, 0.0)
    volume = float(np.sum(pos) * float(dx) * float(dy))
    out_loss = np.where(finite, loss, np.nan)
    return volume, out_loss
```

- Lignes 1-4 : La première capture, une capture plus tardive et l'espacement des points dans chaque direction.
- Lignes 11-12 : On ne peut pas soustraire deux captures de tailles différentes.
- Lignes 13 : Une valeur positive veut dire que la surface est maintenant plus basse.
- Lignes 14-16 : On ignore les valeurs manquantes et les points masqués.
- Lignes 17-19 : On garde la matière perdue, on l'additionne et on multiplie par l'aire d'un point.
- Lignes 20-21 : On rend le volume et la carte complète des pertes, pour voir où c'est arrivé.

La soustraction n'est juste que si les deux captures sont alignées. Le paquet peut d'abord les décaler ou les recaler, par corrélation de phase ou par appariement de points caractéristiques ; un mauvais alignement apparaît comme de la fausse usure.

## Installer et utiliser

Il faut Python 3.8 ou plus récent. Le paquet s'appelle `truemapdata` et s'importe sous le nom `tmd`. Pour l'instant, installez-le depuis GitHub : la version 1.0.5 sur PyPI échoue à l'importation, car il y manque un module.

```bash
git clone https://github.com/ETSim/TrueMapData
cd TrueMapData
pip install . PyWavelets          # PyWavelets est aussi requis
pip install ".[mesh,viz]"         # maillages et vues 3D
pip install ".[roughness]"        # ISO 25178, Python 3.10+
```

```python
import numpy as np
from tmd import TMD

y, x = np.mgrid[0:200, 0:200]
heights = (np.sin(x / 25) * np.cos(y / 30)).astype(np.float32)

surface = TMD(heights, {"x_length": 10.0, "y_length": 10.0})
path = surface.save("synthetic.tmd")

loaded = TMD.load(path)
print(loaded.shape, loaded.metadata["x_length"])
patch = loaded.crop(50, 50, 64, 64)
```

J'ai adapté ceci des tests du dépôt sans le lancer. L'installation ajoute aussi deux commandes, `tmd-process` pour tout et `tmd-wear` pour l'usure :

```bash
tmd-process visualize basic examples/v2/Dime.tmd
tmd-wear bearing curve examples/gelsight/circle_0mm_100g_heightmap_linear_detrend.tmd --json
```

Le dépôt contient des captures d'exemple, dont trois de GelSight prises après 0, 150 et 300 mm de glissement.

## Accès et licences

Il travaille sur des fichiers locaux et ne demande ni compte ni réseau une fois installé. Il écrit images, maillages et fichiers convertis là où vous le demandez. La démo plus haut ouvre votre propre fichier dans le navigateur seulement ; il n'est pas téléversé.

La bibliothèque est sous licence MIT. L'option de rugosité installe Surfalize, sous GPL-3.0, et reste donc hors de l'option `full` : vérifiez ce point avant de l'intégrer à votre propre produit.

## Les limites à connaître

- Si un fichier ne peut pas être lu, le lecteur de bas niveau consigne une erreur et rend une grille de zéros. Vérifiez les valeurs avant de vous fier à une mesure.
- `TMD.dimensions` multiplie la taille de la grille par `resolution_x` et `resolution_y`, qu'un fichier chargé ne définit pas. Pour la taille réelle d'une capture, lisez `x_length` et `y_length` dans ses métadonnées.
- Un point que l'instrument n'a pas pu mesurer peut être enregistré comme -10 000 000 000. C'est le cas de 29 % de `Euro coin.tmd`, et le chargement ne les enlève pas. Masquez-les avant tout calcul.
- Les volumes exigent l'espacement des points dans les deux directions et des hauteurs en unités cohérentes.
- Les images de cette page sont des exemples du dépôt, pas des résultats de recherche.

Le [site de documentation](https://etsim.github.io/TrueMapData/) couvre le [format binaire](https://github.com/ETSim/TrueMapData/blob/main/docs/user-guide/working-with-tmd-files.md) et la ligne de commande, le paquet est sur [PyPI](https://pypi.org/project/truemapdata/), et un [article d'accompagnement](https://antoineboucher.info/CV/blog/fr/posts/truemapdata-height-maps/) raconte comment il a grandi.


