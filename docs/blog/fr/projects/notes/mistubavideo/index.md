# MistubaVideo : transformer des résultats de simulation en vidéo

> Un outil Python qui rend avec Mitsuba 3 les formes, les mouvements et les valeurs de surface enregistrés, image par image, puis en fait une vidéo.

- Page HTML: https://antoineboucher.info/CV/blog/fr/projects/notes/mistubavideo/
- Langue: fr
- Traduction (en): https://antoineboucher.info/CV/blog/projects/notes/mistubavideo/index.md
- Publié: 2026-10-24
- Mis à jour: 2026-12-25
- Auteur: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Dépôt: https://github.com/ETSim/MistubaVideo
- Créé: 2025-03-03. Dernière activité: 2026-11-14
- Commits : 28. Étoiles : 1. Licence : MIT
- Langages : Python 98%, Jupyter Notebook 2%



## Pourquoi ce projet

Une simulation peut tourner des heures et laisser un dossier de fichiers numérotés. Ils disent où était chaque objet et comment sa surface a changé, mais personne ne peut les regarder.

MistubaVideo transforme une simulation enregistrée en images et en vidéo avec [Mitsuba 3](https://www.mitsuba-renderer.org/), un moteur de rendu qui suit la lumière dans une scène. Comme le rendu est séparé de la simulation, on peut changer la caméra, l'éclairage ou les matériaux et recommencer sans refaire la physique. Il sert les personnes qui ont besoin d'une vidéo claire pour un rapport ou une présentation.

Le dépôt garde aussi un ancien programme par lots, `main.py`, pour des dossiers de fichiers OBJ. Le nouveau travail passe par la commande `mitsuba-video`. (Oui, deux lettres de Mitsuba ont changé de place dans le nom.)

![Quatre images rendues d'un cube bleu qui roule sur un sol gris](https://antoineboucher.info/CV/blog/projects/notes/mistubavideo/images/cube-throw.webp "Quatre images de la scène d'essai, tirées du README.")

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

Le paquet demande Python 3.10 ou plus récent ; l'ancien `main.py` demande 3.11. Il faut FFmpeg pour produire les vidéos. Ces commandes viennent du README ; je ne les ai pas lancées pour cette page.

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

## Où il tourne et ce qu'il lui faut

Il tourne sur votre ordinateur ou sur une machine de rendu ; il n'y a ni serveur ni compte. Il lit le dossier d'entrée et écrit images, réglages et vidéo dans un dossier de sortie. Mitsuba choisit un GPU NVIDIA (CUDA), Metal d'Apple ou le processeur. Blender est facultatif, comme second moteur de rendu.

Un greffon de source est du code que vous installez et exécutez : ne prenez que ceux en qui vous avez confiance.

## Les limites

- L'entrée USD couvre les maillages et les mouvements rigides ; elle n'apporte aucun champ de surface.
- Un champ mesure ce qu'il couvre sur la surface, pas ce que la caméra voit.
- Changer l'échelle de couleurs change l'allure des mêmes données : gardez les réglages avec la vidéo.
- La vitesse dépend de la scène, des échantillons et du matériel. Cette page ne donne aucun temps.

Un [article d'accompagnement](https://antoineboucher.info/CV/blog/fr/posts/mistubavideo-rendered-video/) présente le projet, et [TrueMapData](https://antoineboucher.info/CV/blog/fr/projects/notes/truemapdata/) lit des surfaces mesurées.


