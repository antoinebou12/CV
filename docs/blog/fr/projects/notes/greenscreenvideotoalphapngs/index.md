# GreenScreenVideotoAlphaPNGs : découper le fond vert d'une vidéo

> Une ligne de commande Python qui change une vidéo sur fond vert en images PNG transparentes, puis en GIF ou en vidéo, pour la réalité augmentée.

- Page HTML: https://antoineboucher.info/CV/blog/fr/projects/notes/greenscreenvideotoalphapngs/
- Langue: fr
- Traduction (en): https://antoineboucher.info/CV/blog/projects/notes/greenscreenvideotoalphapngs/index.md
- Publié: 2026-10-23
- Mis à jour: 2026-12-26
- Auteur: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Dépôt: https://github.com/antoinebou12/GreenScreenVideotoAlphaPNGs
- Créé: 2019-02-14. Dernière activité: 2026-04-16
- Commits : 7. Étoiles : 1. Licence : MIT
- Langages : C++ 58%, Python 32%, JavaScript 8%



## Pourquoi ce projet

Quelqu'un filme un chien qui danse devant un drap vert et veut le chien seul, flottant par-dessus l'image de la caméra. Les outils de réalité augmentée, comme Lens Studio de Snapchat, savent jouer une animation faite d'images, pourvu que le fond de chacune soit transparent.

Ce projet fait cette conversion. Une image *PNG* peut porter pour chaque pixel une quatrième valeur, appelée alpha, qui dit à quel point il est opaque. Rouge, vert, bleu et alpha donnent le *RGBA*.

## Trois commandes

**D'une vidéo à une animation transparente**

```text
actors: Vous | greenscreen | yt-dlp | ffmpeg
Vous -> greenscreen: `convert` avec un lien ou un fichier
greenscreen -> yt-dlp: Le télécharge, si c'est un lien
greenscreen -> ffmpeg: Le découpe en images PNG numérotées
greenscreen -> greenscreen: Rend le vert transparent
greenscreen --> Vous: Un dossier qui finit par `_alpha`
Vous -> greenscreen: `gif` ou `video` sur ce dossier
greenscreen -> ffmpeg: Encode
greenscreen --> Vous: Un GIF ou un `.mov`
```

Les images restent sur le disque entre les étapes. On peut les ouvrir et les retoucher, puis encoder de nouveau sans refaire le reste. En supprimer une demande une étape de plus, car [les numéros comptent](#numbers).

*Schéma : Toutes les sorties partent du même dossier d'images transparentes.*

## Comment un pixel est jugé vert

Le programme convertit chaque image en YCbCr. Cela sépare une couleur en luminosité (Y) et en deux valeurs de teinte (Cb et Cr). En ignorant Y, une ombre sur le drap, plus foncée mais toujours verte, est jugée presque comme le reste.

Il prend le pixel près du coin supérieur gauche comme vert de référence, puis mesure l'écart de couleur de chaque pixel avec lui. Sous 50, le pixel est retiré ; à partir de 130, il est gardé ; entre les deux, il est partiellement transparent. Un pixel à 90 est à mi-chemin, donc à moitié opaque. C'est cette zone qui évite que les cheveux aient l'air découpés aux ciseaux.

[src/greenscreen/chroma.py](https://github.com/antoinebou12/GreenScreenVideotoAlphaPNGs/blob/b487e51f3c702aee2b21f0149727c3cb2708f09a/src/greenscreen/chroma.py#L12-L26)

```python
def _alpha_from_cb_cr(
    cb: np.ndarray,
    cr: np.ndarray,
    cb_key: float,
    cr_key: float,
    tola: float,
    tolb: float,
) -> np.ndarray:
    """Return uint8 alpha 0–255: 0 = keyed (transparent), 255 = opaque."""
    temp = np.sqrt(((cb_key - cb) ** 2 + (cr_key - cr) ** 2).astype(np.float64))
    z = np.zeros_like(temp, dtype=np.float64)
    z[temp >= tolb] = 1.0
    mid = (temp >= tola) & (temp < tolb)
    z[mid] = (temp[mid] - tola) / (tolb - tola)
    return (255.0 * z).astype(np.uint8)
```

- Lignes 1-7 : Les valeurs de teinte de tous les pixels, celles de la couleur clé, et deux seuils : le début et la fin de la zone douce.
- Lignes 10 : La distance entre deux couleurs, calculée pour toute l'image d'un coup avec NumPy.
- Lignes 11-12 : On part d'un tout transparent, puis les couleurs éloignées deviennent opaques.
- Lignes 13-14 : Dans la zone, l'opacité monte en ligne droite.
- Lignes 15 : On ramène à l'échelle 0 à 255 d'une image.

La transparence seule laisserait une frange verte autour du sujet. La deuxième étape retire aussi une part de la couleur clé, d'autant plus que le pixel est transparent.

[src/greenscreen/chroma.py](https://github.com/antoinebou12/GreenScreenVideotoAlphaPNGs/blob/b487e51f3c702aee2b21f0149727c3cb2708f09a/src/greenscreen/chroma.py#L52-L62)

```python
alpha_mask = _alpha_from_cb_cr(cb, cr, float(cb_key), float(cr_key), tola, tolb)
invert_mask = Image.fromarray(np.uint8(255 - alpha_mask), mode="L")

color_mask = Image.new("RGBA", (w, h), (0, 0, 0, 0))
all_green = Image.new("YCbCr", (w, h), tuple(key_color))
color_mask.paste(all_green, invert_mask)

rgba = in_data.convert("RGBA")
cleaned = ImageChops.subtract(rgba, color_mask)
out_path.parent.mkdir(parents=True, exist_ok=True)
cleaned.save(out_path, "PNG")
```

- Lignes 1-2 : On construit le masque, puis on l'inverse : élevé là où l'on voit le fond.
- Lignes 4-6 : Une couche de la couleur clé, présente seulement à travers ce masque.
- Lignes 8-9 : La soustraire enlève la teinte verte et baisse l'alpha selon le même masque.
- Lignes 10-11 : On enregistre l'image en PNG avec transparence.

## Pourquoi une chemise blanche devient un fantôme

La règle ne connaît que l'écart entre une couleur et le vert. Le blanc, le gris et le noir n'ont pas de teinte propre : ils sont donc tous à la même distance du vert. Si le drap n'est pas d'un vert très vif, cette distance tombe dans la zone douce.

Voici cinq pixels filmés devant un vert de studio courant, (0, 177, 64), avec les limites du programme, 50 et 130 :

| Pixel | Distance du vert | Opacité |
| --- | --- | --- |
| Le drap | 0 | 0 %, retiré |
| Le drap à l'ombre, deux fois moins lumineux | 42 | 0 %, retiré |
| Une chemise blanche, grise ou noire | 84 | 43 %, un fantôme |
| La peau, (224, 172, 140) | 108 | 72 % |
| Une cravate rouge | 139 | 100 %, gardée |

Devant un vert pur, (0, 255, 0), le blanc est à 137 et reste plein. C'est l'ombre qui pose alors problème : deux fois moins lumineuse, elle est à 68 et garde 22 % de son opacité. Baissez le deuxième curseur ci-dessous pour ravoir la chemise, puis remontez-le et changez de drap.

## Les numéros font le montage {#numbers}

Rien ne note l'ordre des images, sauf leur nom : `1.png`, `2.png` et ainsi de suite. Le projet a deux façons de les lire, et chacune a son piège.

- `video` et `gif --fast-ffmpeg` laissent ffmpeg compter 1, 2, 3. Il s'arrête au premier numéro manquant.
- `gif` sans option trie les noms comme du texte, lettre par lettre. Le 10 passe alors avant le 2.

J'ai fait tourner le code du projet sur un essai de 24 images :

| Ce que j'ai fait | Ce qui est sorti |
| --- | --- |
| `video`, ou `gif --fast-ffmpeg`, sur toutes les images | 24 images, dans l'ordre |
| `10.png` supprimée, puis les deux mêmes commandes | 9 images, et le programme annonce quand même une réussite |
| `1.png` à `7.png` supprimées, puis `video` | Une erreur et aucune vidéo |
| L'ordre que suit `gif` par défaut | 1, 10, 11, jusqu'à 19, puis 2, 20, 21 |

Supprimez l'image 10 et regardez le chien. Remettez-la ensuite et changez de commande.

Pour retirer une image sans dégât, renumérotez les autres avant d'encoder. Ce petit script referme tous les trous. Il part de 0 pour qu'aucun fichier ne prenne le nom d'un autre :

```python
from pathlib import Path

folder = Path("clip_alpha")
frames = sorted(folder.glob("*.png"), key=lambda p: int(p.stem))
for number, frame in enumerate(frames):
    frame.rename(folder / f"{number}.png")
```

Pour l'ordre, prenez `--fast-ffmpeg`. L'autre solution est de donner la même `key` à `sorted` dans `gif_pipeline.py`.

## Installer et lancer

Il faut Python 3.12 ou plus récent, et `ffmpeg` est fortement conseillé. D'après le README, avec [uv](https://docs.astral.sh/uv/) :

```bash
bash install.sh                 # Windows: .\install.ps1
uv run greenscreen convert clip.mp4
uv run greenscreen gif --fast-ffmpeg <folder>_alpha
uv run greenscreen video <folder>_alpha --fps 30
```

Pour cette page, j'ai appelé directement les fonctions du projet, sous Windows, sans lancer le script d'installation ni de téléchargement. La méthode GIF par défaut utilise APNGLib, une petite extension C++ qui demande libpng et zlib à la compilation. Le script d'installation la saute : prenez `--fast-ffmpeg` sauf si vous l'avez compilée. Les anciens noms de scripts, comme `GreenVideotoAlphaPNGs.py`, fonctionnent encore et appellent les mêmes commandes.

La vidéo utilise le codec QuickTime Animation, qui conserve la transparence au prix de gros fichiers.

## Ce qu'il lui faut

Il lit votre vidéo et écrit des dossiers dans le répertoire courant ; `convert` déplace aussi dans un dossier `project_` les fichiers dont le nom commence par celui de la vidéo : lancez-le donc dans un répertoire vide. Le réseau ne sert que pour les liens. Il n'y a ni compte ni rien à héberger. Ne téléchargez que des vidéos que vous avez le droit d'utiliser.

## Les limites

- Le coin supérieur gauche doit montrer le fond vert.
- La ligne de commande n'a pas d'option pour les deux distances. En Python, `green_screen_rgba` accepte une paire `tolerance`, comme `(50, 80)` pour la chemise ci-dessus.
- Un vêtement vert disparaît avec le drap, et un éclairage inégal peut laisser des taches.
- Avec un lien, le son est enregistré à côté en MP3 ; la vidéo produite n'a pas de piste audio.
- Un GIF ne connaît que des pixels tout à fait transparents ou opaques : les bords doux s'y perdent.

## Dans Lens Studio

Dans Lens Studio, les images entrent par **Add New**, puis **2D Animation From Files**. Le dépôt garde aussi un gabarit de projet pour placer le résultat dans un filtre.

![Menu Add New de Lens Studio, avec 2D Animation From Files en dernière position](https://antoineboucher.info/CV/blog/projects/notes/greenscreenvideotoalphapngs/images/lens-studio-animation.webp "L'entrée à choisir est la dernière de la liste.")


