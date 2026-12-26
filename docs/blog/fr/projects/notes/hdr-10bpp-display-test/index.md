# HDR-10bpp-Display-Test : vérifier que l'écran affiche dix bits

> Des scripts Python qui dessinent un dégradé gris de dix bits sur un serveur X sous Linux, pour voir si un écran HDR reçoit vraiment plus de 256 niveaux.

- Page HTML: https://antoineboucher.info/CV/blog/fr/projects/notes/hdr-10bpp-display-test/
- Langue: fr
- Traduction (en): https://antoineboucher.info/CV/blog/projects/notes/hdr-10bpp-display-test/index.md
- Publié: 2026-10-23
- Mis à jour: 2026-12-26
- Auteur: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Dépôt: https://github.com/antoinebou12/HDR-10bpp-Display-Test
- Créé: 2018-06-07. Dernière activité: 2024-03-02
- Commits : 18. Étoiles : 13. Licence : -
- Langages : Python 98%, Shell 2%



## Un escalier ou une pente

Un écran à 8 bits par canal dispose de 256 niveaux de gris. Étirez un dégradé du noir au blanc dans une grande fenêtre et vous verrez peut-être des bandes, comme les marches d'un escalier. Avec 10 bits, il y a 1024 niveaux, quatre fois plus, et les marches deviennent difficiles à voir.

Acheter un écran HDR ne veut pas dire que l'ordinateur lui envoie ces niveaux. L'application, le serveur graphique, le pilote, le câble et l'écran doivent tous s'entendre. Ce petit test s'adresse à qui installe Linux avec un tel écran et veut savoir si c'est le cas.

Le dépôt fournit deux dégradés de 1280 pixels de large : un fichier à 8 bits par canal et un à 16 bits dont les valeurs vont de 0 à 1022. Dans le premier, un niveau dure environ cinq pixels. Dans le second, il change presque à chaque pixel.

C'est dans les zones sombres, quand un film fond au noir, que les marches se remarquent le mieux. Bougez le curseur pour regarder de plus près le bout sombre, puis ramenez-le à 1.

## Faire entrer trois couleurs dans un nombre

À 10 bits, le rouge, le vert et le bleu demandent 30 bits ensemble. Cairo, la bibliothèque de dessin, offre un format de pixel pour cela, `RGB30` : un nombre de 32 bits par pixel, dont 2 bits inutilisés.

| Bits | 31-30 | 29-20 | 19-10 | 9-0 |
| --- | --- | --- | --- | --- |
| Contenu | inutilisés | rouge | vert | bleu |

Imaginez trois nombres de trois chiffres écrits côte à côte pour n'en former qu'un de neuf chiffres. Pour placer le rouge à gauche, on le monte de 20 positions, le vert de 10, et le bleu reste en place.

Prenons un gris moyen, le niveau 512 dans les trois couleurs :

| Couleur | Décalage | Ajoute |
| --- | --- | --- |
| Rouge, 512 | 20 positions | 536 870 912 |
| Vert, 512 | 10 positions | 524 288 |
| Bleu, 512 | 0 | 512 |
| Le pixel | | 537 395 712 |

En 8 bits, ce gris est le niveau 128, tout comme ses trois voisins 513, 514 et 515 une fois leurs deux derniers bits retirés. Ce sont ces voisins perdus que le test cherche.

[Viewer.py](https://github.com/antoinebou12/HDR-10bpp-Display-Test/blob/9c72e072cdcae0c7d922f502049b6a155fa2daed/Viewer.py#L85-L102)

```python
def _draw_on(self, widget, ctx):
    """ Draw the image using cairo"""
    if self._image.ndim > 2: 
        h, w, d = self._image.shape
    else:
         h, w = self._image.shape

    img = np.zeros((h, w), dtype=np.uint32)

    img[:, :] = ((self._image[:, :, 0] & self._mask).astype(np.uint32) << (2 * self._depth)) + \
                ((self._image[:, :, 1] & self._mask).astype(np.uint32) << self._depth) + \
                (self._image[:, :, 2] & self._mask)

    surface = cairo.ImageSurface.create_for_data(img, CAIRO_FORMAT.get(self._depth), w, h)

    ctx.set_source_surface(surface, 0, 0)
    ctx.paint()
```

- Lignes 3-6 : Lit la taille de l'image, qu'elle ait ou non une dimension de couleur.
- Lignes 8 : Une toile vide d'entiers de 32 bits, un par pixel.
- Lignes 11 : Le rouge est masqué à 10 bits, élargi à 32 bits, puis décalé de 20 positions. Élargir d'abord compte : un nombre de 16 bits n'a pas de place là-haut.
- Lignes 12-13 : Le vert est décalé de 10 positions, le bleu reste, et les trois sont additionnés.
- Lignes 15 : Remet la même mémoire à Cairo comme surface, sans conversion.
- Lignes 17-18 : La peint dans la fenêtre.

## Le chemin d'un pixel

*Schéma : Les scripts contrôlent les quatre premières boîtes. La dernière étape dépend de votre système, et c'est elle que le test sonde.*

**Faire le test**

```text
actors: Vous | Serveur X | Viewer.py | Écran
Vous -> Serveur X: Le redémarre à 30 bits
Vous -> Viewer.py: `python3 Viewer.py`
Viewer.py -> Viewer.py: Lit le dégradé, compacte les pixels
Viewer.py -> Serveur X: Peint une surface RGB30
Serveur X -> Écran: Envoie l'image
Écran --> Vous: Pente lisse, ou bandes
```

## Ce qui marche et ce dont je me méfierais

`Viewer.py` affiche le dégradé à 10 bits. Il cache le pointeur et ouvre une fenêtre de 1280 sur 720.

`Viewer3.py` ajoute `--image-path` et `--video-path`, mais deux choses clochent. Il a perdu l'élargissement montré plus haut, ce qui rend bleue l'image grise, comme le montre la section suivante. Et les images d'une vidéo sont d'habitude à 8 bits, que le dessin à 10 bits ne remet pas à l'échelle.

Le fichier à 8 bits sert à comparer, mais aucune option ne choisit 8 bits, et le NumPy actuel refuse le masque de 10 bits sur des données de 8 bits. Pour comparer, ouvrez-le dans une autre visionneuse.

### Le script qui change le gris en bleu {#blue}

Un pixel gris a le même niveau en rouge, en vert et en bleu. J'ai exécuté la ligne de rangement des deux scripts sur le dégradé du projet, avec NumPy 2.5 et sans écran, puis j'ai relu chaque couleur dans le nombre obtenu :

| Niveau dans l'image | `Viewer.py` envoie (rouge, vert, bleu) | `Viewer3.py` envoie |
| --- | --- | --- |
| 1 | 1, 1, 1 | 0, 1, 1 |
| 512 | 512, 512, 512 | 0, 0, 512 |
| 1000 | 1000, 1000, 1000 | 0, 40, 1000 |

![Deux rubans : en haut, un dégradé doux du noir au blanc ; en bas, le même dégradé qui va du noir au bleu vif, en seize bandes](https://antoineboucher.info/CV/blog/projects/notes/hdr-10bpp-display-test/images/gray-turned-blue.webp "Le même fichier, rangé par Viewer.py en haut et par Viewer3.py en bas. Dessiné à partir des nombres calculés, pas photographié sur un écran.")

Imaginez un tiroir de 16 cases. Le bleu occupe les dix premières. Le vert doit avancer de dix places : seuls ses six plus petits bits entrent encore, et ils repartent de zéro tous les 64 niveaux. Voilà les seize bandes. Le rouge avance de vingt places et tombe du tiroir.

Alors, si ce test paraît bleu un jour, ne rapportez pas l'écran au magasin. Ajouter `.astype(np.uint32)` avant les deux décalages, comme dans `Viewer.py`, redonne leur place au rouge et au vert.

C'est aussi un test de précision, pas du HDR au complet. Les courbes de luminosité, les métadonnées d'espace de couleur et l'étalonnage sont hors de portée de ces scripts. Et l'instrument de mesure, ce sont vos yeux.

## Le lancer

Le fichier de configuration indique un essai sur Ubuntu 18.04 avec un écran HDR10. Il faut un serveur X (pas Wayland), GTK 3, Python 3 avec PyGObject, Cairo, NumPy et imageio.

```bash
git clone https://github.com/antoinebou12/HDR-10bpp-Display-Test
cd HDR-10bpp-Display-Test
sudo systemctl stop gdm    # or lightdm
startx -- -depth 30
# puis, dans un terminal de la nouvelle session :
xwininfo -root | grep Depth
python3 Viewer.py
```

Ces étapes suivent le README ; je ne les ai pas exécutées pour cette page. `Xdepth.sh` essaie 30 bits et se rabat sur 24. Il veut aussi afficher la profondeur, mais `startx` garde le terminal jusqu'à la fermeture de la session : la question arrive quand il n'y a plus rien à mesurer. Posez-la dans la session, comme ci-dessus. `xorg.conf` montre la section `Screen` qui fait de 30 bits la valeur par défaut.

## Les accès nécessaires

| Il faut | Pourquoi | Attention |
| --- | --- | --- |
| `sudo` | Arrêter le gestionnaire d'affichage, redémarrer X | Votre session de bureau se ferme. Enregistrez d'abord |
| Une modification dans `/etc/X11` (facultative) | Rendre les 30 bits permanents | Un mauvais `xorg.conf` peut vous priver de l'écran de connexion. Gardez l'ancien |
| Des images locales | Les dégradés | Aucun réseau, aucun compte |

Les scripts eux-mêmes roulent avec votre compte normal.


