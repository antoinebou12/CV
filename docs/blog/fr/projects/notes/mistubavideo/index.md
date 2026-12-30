# MistubaVideo : transformer des résultats de simulation en vidéo

> Un outil Python qui rend avec Mitsuba 3 les formes, les mouvements et les valeurs de surface enregistrés, image par image, puis en fait une vidéo.

- Page HTML: https://antoineboucher.info/CV/blog/fr/projects/notes/mistubavideo/
- Langue: fr
- Traduction (en): https://antoineboucher.info/CV/blog/projects/notes/mistubavideo/index.md
- Publié: 2026-10-24
- Mis à jour: 2026-12-29
- Auteur: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Dépôt: https://github.com/ETSim/MistubaVideo
- Créé: 2025-03-03. Dernière activité: 2026-11-14
- Commits : 28. Étoiles : 1. Licence : MIT
- Langages : Python 98%, Jupyter Notebook 2%



## Pourquoi ce projet

Une simulation peut tourner des heures et laisser un dossier de fichiers numérotés. Ils disent où était chaque objet et comment sa surface a changé, mais personne ne peut les regarder.

MistubaVideo transforme une simulation enregistrée en images et en vidéo avec [Mitsuba 3](https://www.mitsuba-renderer.org/), un moteur de rendu qui suit la lumière dans une scène. Comme le rendu est séparé de la simulation, on peut changer la caméra, l'éclairage ou les matériaux et recommencer sans refaire la physique. Il sert les personnes qui ont besoin d'une vidéo claire pour un rapport ou une présentation.

Le dépôt garde aussi un ancien programme par lots, `main.py`, pour des dossiers de fichiers OBJ. Le nouveau travail passe par la commande `mitsuba-video`. (Oui, deux lettres de Mitsuba ont changé de place dans le nom.)

## Un exemple, du début à la fin {#example}

<video controls muted loop playsinline preload="metadata" width="960" height="540" poster="../../../../projects/notes/mistubavideo/images/dominoes-fixed.webp" style="width:100%;height:auto" aria-label="Vidéo de quatre secondes : une bille de métal roule vers une rangée courbe de 24 dominos, du bleu à l’orange, qui tombent l’un après l’autre">
  <source src="../../../../projects/notes/mistubavideo/videos/dominoes-fixed.mp4" type="video/mp4">
</video>

J'ai fait cette vidéo pour cette page. Un petit programme de physique, [MuJoCo](https://mujoco.org/), a calculé le mouvement d'une bille et de 24 dominos. Cela a pris 0,8 seconde. MistubaVideo a ensuite dessiné les 120 images en 3 minutes 23 secondes sur une NVIDIA RTX 2080 Ti, avec d'autres programmes ouverts.

Voici la partie que j'aime. Et si la caméra tournait autour de la rangée ? La physique ne repart pas. Une option change, et le même enregistrement devient un autre film :

<video controls muted loop playsinline preload="metadata" width="960" height="540" poster="../../../../projects/notes/mistubavideo/images/dominoes-orbit.webp" style="width:100%;height:auto" aria-label="La même chute de dominos, filmée par une caméra qui tourne autour">
  <source src="../../../../projects/notes/mistubavideo/videos/dominoes-orbit.mp4" type="video/mp4">
</video>

```bash
mitsuba-video render dominoes --res 960x540 --spp 128 --look plain --zoom 1.9
mitsuba-video render dominoes --res 960x540 --spp 128 --look plain --zoom 1.7 --camera orbit --orbit-degrees 150
```

## Comment naît une image {#one-image}

*Schéma : L'image 50 des dominos. Seule la première case vient de la physique.*

1. **Placer les objets.** Pour chacun des 25 objets, l'enregistrement donne trois nombres pour sa position et quatre pour sa rotation. Cela fait 175 nombres par image, et 171 Ko pour tout le film.
2. **Ajouter le plateau de tournage.** L'outil apporte une lampe, un sol et une caméra. Rien de cela n'existe dans l'enregistrement.
3. **Suivre la lumière.** Un rayon part de la caméra par chaque pixel, frappe quelque chose, rebondit et continue, huit rebonds au plus. S'il trouve de la lumière en route, il en rapporte, colorée par ce qu'il a touché. C'est pourquoi la bille de métal montre le sol autour d'elle : personne n'a peint de reflet.
4. **Faire la moyenne.** Un seul rayon est un coup de chance ou de malchance. Le pixel reçoit la moyenne de 128 rayons.
5. **Monter le film.** FFmpeg enchaîne les images, 30 par seconde.

L'étape 4 décide de la qualité et de l'attente. Voici le même coin de la même image :

![Les mêmes dominos dessinés quatre fois : très granuleux avec 1 rayon par pixel, granuleux avec 4, plus doux avec 16, presque lisses avec 64](https://antoineboucher.info/CV/blog/projects/notes/mistubavideo/images/light-paths.webp "1 et 4 rayons par pixel en haut, 16 et 64 en bas.")

| Rayons par pixel | Écart moyen avec l'image à 256 rayons |
| ---: | ---: |
| 1 | 22,4 |
| 4 | 10,6 |
| 16 | 5,4 |
| 64 | 2,9 |

L'écart est en niveaux de luminosité, sur 255. Quatre fois plus de rayons, donc quatre fois plus de travail, ne réduisent le grain que de moitié. Cette règle explique le réglage grossier pour chercher et le réglage propre pour la fin.

## Ce qu'il lit et ce qu'il montre

| Entrée | Ce qu'elle contient |
| --- | --- |
| Manifeste (fichier JSON) | Maillages OBJ, textures, positions dans le temps et une valeur par point de la surface |
| Scène OpenUSD | Maillages et mouvements rigides |
| Greffon de source | Un lecteur que vous écrivez pour votre propre simulateur |

Un *champ scalaire* est un nombre gardé pour chaque point d'une surface, comme une température ou une quantité de dommage. Pensez à une carte météo peinte sur l'objet. L'outil peut l'afficher en couleurs (`--look heatmap`) ou s'en servir pour passer d'un matériau à un autre (`--look material`), par exemple d'un métal propre à un métal rayé. Un rendu simple n'a besoin d'aucun champ.

## Un enregistrement en trois lignes

La scène d'essai montre à quel point un enregistrement a peu de choses à dire. Un programme écrit une seule fois la forme du cube et son matériau bleu, puis une ligne par image : le temps, la position du cube et sa rotation. Voici trois de ces valeurs, calculées avec la formule de `cube_throw.py`.

| Temps | De côté | Hauteur | Rotation |
| --- | --- | --- | --- |
| 0 s | -1,2 m | 0,55 m | 0° |
| 0,3 s | 0 m | 0,99 m | 69° |
| 0,6 s | 1,2 m | 0,55 m | 138° |

![Quatre images rendues d'un cube bleu qui roule sur un sol gris](https://antoineboucher.info/CV/blog/projects/notes/mistubavideo/images/cube-throw.webp "Quatre images de la scène d'essai, tirées du README.")

C'est une balle lancée à un ami : régulière de côté, montante puis descendante en hauteur. La commande donnée plus bas écrit 24 lignes comme celles-là. On n'y trouve ni lumière, ni caméra, ni qualité d'image, et c'est voulu. Ces choix appartiennent au rendu : on peut les changer aussi souvent qu'on veut.

Le nombre de rayons par pixel est l'un de ces choix. Ajoutez-en à cette petite scène et regardez le grain disparaître.

Les premiers rayons aident beaucoup, les suivants de moins en moins. C'est pourquoi l'outil a des réglages de qualité : une vidéo grossière pour vérifier le mouvement, une propre pour la fin.

## D'un dossier à une vidéo

**Rendre un enregistrement**

```text
actors: Vous | mitsuba-video | Source | Mitsuba 3 | FFmpeg
Vous -> mitsuba-video: `render manifest.json -q preview`
mitsuba-video -> Source: Quel genre d'entrée est-ce ?
Source --> mitsuba-video: Corps, images et champs
mitsuba-video -> Mitsuba 3: Construit la scène une fois
mitsuba-video -> Source: Pose et champ d'une image
mitsuba-video -> Mitsuba 3: Met à jour ce qui a changé et rend
Mitsuba 3 --> mitsuba-video: Une image
mitsuba-video -> FFmpeg: Toutes les images
FFmpeg --> Vous: Un MP4 ou un GIF
```

Les images sont enregistrées en PNG numérotés avant l'encodage. Si un long rendu s'arrête, `--resume` garde les images terminées. Il compare les réglages avec ceux de `render_config.json` et refuse de mélanger deux apparences dans une même vidéo.

## Les morceaux

*Schéma : Les lecteurs à gauche sont interchangeables. Tout ce qui suit l'interface commune reste identique.*

## Une seule interface pour tous les simulateurs

Le cœur ne connaît aucun simulateur en particulier. Il demande un objet qui offre les membres ci-dessous : un greffon peut donc ajouter un format sans toucher au moteur.

[packages/mitsuba_video/src/mitsuba_video/source.py](https://github.com/ETSim/MistubaVideo/blob/bffb103b43426f680c2ba71170939723a233fe87/packages/mitsuba_video/src/mitsuba_video/source.py#L44-L73)

```python
@runtime_checkable
class Source(Protocol):
    kind: ClassVar[str]  # registry name
    path: Path  # the file that was opened
    root: Path  # directory used for default outputs (<root>/render_<look>)
    title: str  # human description (scenario, run name...)
    up_axis: str  # "x" | "y" | "z"
    fields: dict[str, FieldSpec]
    primary_field: str
    bodies: list[Body]
    frames: list[Frame]
    capabilities: frozenset[str]  # e.g. {"reset_detection"}

    @classmethod
    def probe(cls, path: Path) -> bool:
        """True when ``path`` looks like this source's input."""
        ...

    @classmethod
    def open(cls, path: Path, **options: object) -> Source: ...

    def pose(self, frame: Frame) -> tuple[np.ndarray, np.ndarray]:
        """(positions [N, 3], orientations [N, 4] as (w, x, y, z)), indexed by ``Body.index``."""
        ...

    def describe(self) -> list[tuple[str, str]]:
        """Header rows for ``inspect``."""
        ...

    def close(self) -> None: ...
```

- Lignes 1-2 : Un `Protocol` décrit une forme. Une classe qui a ces membres convient, sans héritage.
- Lignes 3-12 : Ce que tout enregistrement doit dire : son titre, la direction du haut, ses objets, ses images et ses champs.
- Lignes 14-17 : « Ce fichier est-il pour moi ? » permet à l'outil de choisir le lecteur seul.
- Lignes 22-24 : Pour une image donnée, où se trouve chaque objet et comment il est tourné.

## Ne refaire que ce qui a changé

Une texture de surface peut compter des millions de pixels, et d'une image à l'autre seules quelques rayures apparaissent. Le code découpe le champ en tuiles de 128 pixels et reconstruit celles qui ont changé.

Prenons une texture de 4096 sur 4096 pixels. Elle compte presque 17 millions de pixels, en 1 024 tuiles. Si une nouvelle rayure en traverse cinq, le programme reconstruit ces cinq-là, avec une marge autour de chacune, et laisse les 1 019 autres comme elles étaient.

[packages/mitsuba_video/src/mitsuba_video/pipeline.py](https://github.com/ETSim/MistubaVideo/blob/bffb103b43426f680c2ba71170939723a233fe87/packages/mitsuba_video/src/mitsuba_video/pipeline.py#L284-L298)

```python
def _update_tiles(self, value: np.ndarray, changed: np.ndarray) -> None:
    look, stack, blend, display, threshold, texel_scale = self.args
    h, w = value.shape
    t, r = self.TILE, self.reach
    ys, xs = np.arange(0, h, t), np.arange(0, w, t)
    tiles = np.logical_or.reduceat(np.logical_or.reduceat(changed, ys, axis=0), xs, axis=1)
    for iy, ix in zip(*np.nonzero(tiles), strict=True):
        y0, x0 = int(ys[iy]), int(xs[ix])
        uy0, ux0, uy1, ux1 = max(y0 - r, 0), max(x0 - r, 0), min(y0 + t + r, h), min(x0 + t + r, w)
        cy0, cx0, cy1, cx1 = max(uy0 - r, 0), max(ux0 - r, 0), min(uy1 + r, h), min(ux1 + r, w)
        rows, cols = slice(cy0, cy1), slice(cx0, cx1)
        sub = _blended_textures(look, value[rows, cols], _crop_stack(stack, rows, cols), blend, display,
                                threshold, texel_scale)  # fmt: skip
        for key, arr in self.textures.items():
            arr[uy0:uy1, ux0:ux1] = sub[key][uy0 - cy0:uy1 - cy0, ux0 - cx0:ux1 - cx0]
```

- Lignes 2-4 : Les réglages, la taille d'une tuile et la marge qu'un flou peut atteindre.
- Lignes 5-6 : On ramène « quels pixels ont changé » à « quelles tuiles ont changé ».
- Lignes 7-11 : Pour chacune, on ajoute une marge : un flou au bord voit ainsi ses voisins.
- Lignes 12-13 : On mélange les matériaux de ce petit morceau seulement.
- Lignes 14-15 : On recopie le résultat, sans la marge, dans les textures complètes.

## Installer et essayer

Le paquet demande Python 3.10 ou plus récent ; l'ancien `main.py` demande 3.11. Il faut FFmpeg pour produire les vidéos. J'ai lancé les trois dernières pour cette page, sous Windows avec Python 3.13 et Mitsuba 3.6.4 ; les quatre premières viennent du README.

```bash
git clone https://github.com/ETSim/MistubaVideo.git
cd MistubaVideo
python -m venv .venv          # puis l'activer
python -m pip install ".[usd,notebook]"
mitsuba-video doctor
mitsuba-video fixture output/demo --kind cube-throw --frames 24
mitsuba-video render output/demo -q preview --look plain
```

La scène d'essai est un lancer de cube généré : on peut tester toute la chaîne sans simulation à soi. Le README montre [l'animation obtenue](https://github.com/ETSim/MistubaVideo/blob/main/docs/images/cube-throw.gif). Il y a aussi un carnet d'initiation, un mode guidé dans le terminal (`mitsuba-video tui`), une version Windows portable, un Dockerfile et un fichier Compose.

| Qualité | Taille | Échantillons par pixel |
| --- | --- | --- |
| `preview` | 960 × 540 | 16 |
| `draft` (par défaut) | 1280 × 720 | 64 |
| `paper` | 1920 × 1080 | 256 |

Plus d'échantillons donnent moins de grain et des rendus plus longs.

## Filmer quelque chose à vous {#your-own}

Pas besoin d'un simulateur. Tout programme capable d'écrire des positions peut faire un film. Celui-ci fait rebondir un cube orange pendant deux secondes, et il ne demande que NumPy :

```python
import json
from pathlib import Path
import numpy as np

out = Path("bounce")
(out / "meshes").mkdir(parents=True, exist_ok=True)

# A cube with 40 cm sides. Each face has its own four corners, so the edges stay sharp.
corners = [(x, y, z) for x in (-.2, .2) for y in (-.2, .2) for z in (-.2, .2)]
faces = [(0, 1, 3, 2), (4, 6, 7, 5), (0, 4, 5, 1), (2, 3, 7, 6), (0, 2, 6, 4), (1, 5, 7, 3)]
lines = ["v {} {} {}".format(*corners[i]) for face in faces for i in face]
lines += [f"f {n} {n + 1} {n + 2}\nf {n} {n + 2} {n + 3}" for n in range(1, 24, 4)]
(out / "meshes/cube.obj").write_text("\n".join(lines))

t = np.arange(60) / 30                                    # two seconds, 30 frames each
position = np.zeros((60, 1, 3))
position[:, 0, 0] = t - 1                                 # sideways
position[:, 0, 1] = .3 + abs(np.cos(np.pi * t))           # up and down
orientation = np.zeros((60, 1, 4))
orientation[:, 0] = np.c_[np.cos(t), 0 * t, 0 * t, -np.sin(t)]   # turned around z

np.savez(out / "poses.npz", index=np.arange(60), time=t, position=position, orientation=orientation)
(out / "manifest.json").write_text(json.dumps({
    "format": "mitsuba-video.manifest", "version": 1, "name": "Bounce", "up_axis": "y",
    "units": {"length": "m", "time": "s"}, "fields": {}, "frames_file": "poses.npz",
    "bodies": [{"id": 0, "name": "cube", "mesh": "meshes/cube.obj", "scale": 1.0, "fixed": False,
                "material": {"base": {"albedo": [.8, .3, .05], "roughness": .3}}}]}))
```

```bash
python bounce.py
mitsuba-video render bounce -q preview --look plain
```

Je l'ai lancé tel qu'il est écrit ici. Le fichier `poses.npz` contient trois tableaux : le temps de chaque image, puis une position (trois nombres) et une rotation (quatre nombres, un quaternion) pour chaque objet. Changez les deux formules du milieu, et vous avez votre propre film.

Chaque face du cube a ses propres coins, et ce n'est pas un hasard. Quand les faces les partagent, le moteur adoucit la lumière d'une arête à l'autre, et mon premier cube avait l'air d'un coussin.

## Où il tourne et ce qu'il lui faut

Il tourne sur votre ordinateur ou sur une machine de rendu ; il n'y a ni serveur ni compte. Il lit le dossier d'entrée et écrit images, réglages et vidéo dans un dossier de sortie. Mitsuba choisit un GPU NVIDIA (CUDA), Metal d'Apple ou le processeur. Blender est facultatif, comme second moteur de rendu.

Un greffon de source est du code que vous installez et exécutez : ne prenez que ceux en qui vous avez confiance.

## Les limites

- L'entrée USD couvre les maillages et les mouvements rigides ; elle n'apporte aucun champ de surface.
- Un champ mesure ce qu'il couvre sur la surface, pas ce que la caméra voit.
- Changer l'échelle de couleurs change l'allure des mêmes données : gardez les réglages avec la vidéo.
- La vitesse dépend de la scène, des échantillons et du matériel. Avec 128 rayons, une image des dominos a pris 1,5 seconde ici. Le démarrage de l'outil ajoute environ 30 secondes, une fois par film.

Un [article d'accompagnement](https://antoineboucher.info/CV/blog/fr/posts/mistubavideo-rendered-video/) présente le projet, et [TrueMapData](https://antoineboucher.info/CV/blog/fr/projects/notes/truemapdata/) lit des surfaces mesurées.


