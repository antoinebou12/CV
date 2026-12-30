# RawAnalyser : vérifier la santé d'images brutes de capteur

> Des scripts Python 2 qui vérifient sur des captures brutes les noirs et blancs écrêtés, la réponse des gris et l'assombrissement des coins.

- Page HTML: https://antoineboucher.info/CV/blog/fr/projects/notes/rawanalyser/
- Langue: fr
- Traduction (en): https://antoineboucher.info/CV/blog/projects/notes/rawanalyser/index.md
- Publié: 2026-10-23
- Mis à jour: 2026-12-29
- Auteur: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Dépôt: https://github.com/antoinebou12/RawAnalyser
- Créé: 2017-04-27. Dernière activité: 2023-12-15
- Commits : 29. Étoiles : 0. Licence : -
- Langages : Python 100%



## Regarder une photo avant qu'elle devienne une photo

Un capteur ne produit pas une image. Il produit une grille de nombres, un par pixel, qui disent combien de lumière est arrivée là. Les téléphones et appareils transforment ensuite ces nombres en couleurs, contraste et netteté. Si les nombres sont faux au départ, aucun traitement ne les répare complètement.

RawAnalyser, commencé en 2017, lit cette grille brute et pose les questions de quelqu'un qui règle une caméra. Les ombres sont-elles écrasées à zéro ? Les lumières touchent-elles le plafond ? Les carrés gris d'une mire montent-ils comme prévu ? Les coins sont-ils plus sombres que le centre (vignettage) ?

## Comment le capteur voit la couleur

Chaque pixel est sous un minuscule filtre rouge, vert ou bleu, disposés en carrés de quatre qui se répètent, la mosaïque de Bayer. Il y a deux verts pour un rouge et un bleu, parce que l'œil est surtout sensible au vert. La première tâche est donc de trier les nombres par couleur.

![Trois vues du même endroit : un damier de pixels gris, les mêmes pixels teintés de rouge, de vert et de bleu, puis les couleurs de la mire](https://antoineboucher.info/CV/blog/projects/notes/rawanalyser/images/bayer-to-colour.webp "48 pixels sur 36 d'une mire de couleurs du dépôt, là où quatre carrés se rejoignent. À gauche, ce que le capteur enregistre. Au centre, le filtre posé sur chaque pixel. À droite, une couleur tirée de chaque groupe de quatre.")

À gauche, le carré rose du haut ressemble à une nappe à carreaux : ses pixels rouges sont clairs et ses bleus, foncés. Ce motif, c'est la couleur.

Suivez un pixel pendant tout le trajet. Choisissez-le sur l'image, puis passez d'une étape à l'autre.

Deux choses surprennent presque tout le monde :

- **Une caméra devine la plus grande partie de la couleur.** Un capteur de 1928 sur 1088 garde 2,1 millions de nombres, et l'image finie en demande 6,3 millions : un rouge, un vert et un bleu par pixel. Les deux autres tiers viennent des voisins. Des rayures fines peuvent tromper ce calcul, et c'est pourquoi une chemise rayée montre parfois de fausses couleurs en photo.
- **Le blanc est une décision.** Le carré blanc de cette mire renvoie 392 en rouge, 555 en vert et 230 en bleu, parce que la lampe était chaude et que le filtre vert laisse passer plus de lumière. Il faut dire à la caméra que ce mélange veut dire blanc.

RawAnalyser fait les deux premières étapes, les nombres et le tri. Il n'a pas besoin d'une belle image, parce que ses questions portent sur les nombres. Voici le tri dans son code :

[RawAnalyser.py](https://github.com/antoinebou12/RawAnalyser/blob/ff745802fe293ebba44bf54389509dbb95d0fe5f/RawAnalyser.py#L127-L145)

```python
for i in range(0, 1928, 2):
    for j in range(0, 1028, 2):
        ChannelB[j][i] = cropMatrix[j][i]
        GrayB[j][i] = grayMatrix[j][i]

for i in range(1, 1928, 2):
    for j in range(0, 1028, 2):
        ChannelG[j][i] = cropMatrix[j][i]
        GrayG[j][i] = grayMatrix[j][i]

for i in range(0, 1928, 2):
    for j in range(1, 1028, 2):
        ChannelG[j][i] = cropMatrix[j][i]
        GrayG[j][i] = grayMatrix[j][i]

for i in range(1, 1928, 2):
    for j in range(1, 1028, 2):
        ChannelR[j][i] = cropMatrix[j][i]
        GrayR[j][i] = grayMatrix[j][i]
```

- Lignes 1-4 : Une colonne sur deux, une ligne sur deux : les pixels bleus, et les mêmes positions dans la zone de la mire grise.
- Lignes 6-9 : Les voisins de droite sont verts.
- Lignes 11-14 : La ligne suivante commence par l'autre vert.
- Lignes 16-19 : Les pixels restants sont rouges.

La taille de l'image est inscrite dans le code : 1928 sur 1088. Remarquez que ces boucles s'arrêtent à la ligne 1028 et non 1088 : les 60 dernières lignes sont absentes de l'analyse des couleurs. Cela ressemble à une faute de frappe.

## Déposer un fichier, obtenir un rapport

Le script principal surveille un dossier. Chaque nouveau fichier `.raw` déclenche l'analyse, comme une boîte aux lettres que quelqu'un vide dès qu'une lettre tombe.

**Une nouvelle capture arrive**

```text
actors: Vous | Dossier | RawAnalyser | Écran et fichiers
Vous -> RawAnalyser: Le lance avec un dossier et un fichier de points
Vous -> Dossier: Enregistre une capture
Dossier -> RawAnalyser: Fichier créé
RawAnalyser -> RawAnalyser: Lit les nombres 16 bits, trie les couleurs
RawAnalyser -> Écran et fichiers: Alertes d'écrêtage
RawAnalyser -> Écran et fichiers: Estimation du gamma
RawAnalyser -> Écran et fichiers: Image corrigée et histogramme
```

*Schéma : Le fichier de points dit à l'analyse où regarder. Sans les bonnes coordonnées, les chiffres ne veulent rien dire.*

## L'image a-t-elle frappé un mur ?

Le capteur mesure ici sur 10 bits, de 0 à 1023, rangés dans le haut de nombres de 16 bits. Diviser par 64 redonne la valeur sur 10 bits.

[RawAnalyser.py](https://github.com/antoinebou12/RawAnalyser/blob/ff745802fe293ebba44bf54389509dbb95d0fe5f/RawAnalyser.py#L188-L206)

```python
if ((min(np.array(ChannelB)[np.nonzero(np.array(ChannelB))])<=64) or (min(np.array(ChannelG)[np.nonzero(np.array(ChannelG))])<=64) or (min(np.array(ChannelR)[np.nonzero(np.array(ChannelR))])<=64)):
    # winsound.PlaySound('sound/black.wav', winsound.SND_FILENAME)
    print  colorama.Fore.RED + 'WARNING:' + 'CLIPPING BLACK!!!!'+ colorama.Fore.RESET
else:
    print 'NOT CLIPPING BLACK'

print 'Clipping at 1023 (10bit) for white(max) level'
print 'B White level ' + str(np.array(ChannelB).max()/64) + ' count ' + str(Blue[1][(Blue[1].size-1)]) + ' closest value ' + str((Blue[0][(Blue[1].size-2)])/64)
print 'G White level ' + str(np.array(ChannelG).max()/64) + ' count ' + str(Green[1][(Green[1].size-1)]) + ' closest value ' + str((Green[0][(Green[1].size-2)])/64)
print 'R White level ' + str(np.array(ChannelR).max() / 64) + ' count ' + str(Red[1][(Red[1].size-1)]) + ' closest value ' + str((Red[0][(Red[1].size-2)])/64)

if ((np.array(ChannelR).max()>= 65472) or (np.array(ChannelR).max()>=65472) or (np.array(ChannelR).max()>=65472)):
#  winsound.PlaySound('sound/white.wav', winsound.SND_FILENAME)
    print colorama.Fore.RED + 'WARNING:' + 'CLIPPING WHITE(saturation)!!!'+ colorama.Fore.RESET
else:
    print 'NOT CLIPPING WHITE'
```

- Lignes 1-3 : 64 correspond au niveau 1 après mise à l'échelle. Une couleur qui descend là a des ombres écrasées.
- Lignes 9-12 : Affiche la valeur la plus claire de chaque couleur.
- Lignes 15 : 65472 vaut 1023 fois 64, le plafond. Le test nomme trois fois le canal rouge : la saturation du bleu et du vert ne déclenche jamais l'alerte.
- Lignes 17 : L'alerte en rouge à l'écran.

Cette ligne mérite d'être corrigée avant de croire un « pas d'écrêtage des blancs ». Les maximums affichés pour le bleu et le vert disent quand même la vérité.

### Le bogue, sur une vraie capture

Le dépôt contient une image qui tombe en plein dans ce trou. Voici les mêmes seuils appliqués à trois de ses captures, sur l'image entière, avec un script à part :

| Capture | Bleu | Vert | Rouge | Le test répond |
| --- | --- | --- | --- | --- |
| `grid_15` | 1023 (12 %) | 1023 (37 %) | 978 | Pas d'écrêtage |
| `test_0100` | 584 | 1023 (0,1 %) | 799 | Pas d'écrêtage |
| `test_58` | 1009 | 1023 (3 %) | 1023 (0,04 %) | Alerte |

Chaque nombre est la valeur la plus claire de cette couleur. Entre parenthèses, la part de ses pixels bloqués au plafond.

![Une grille photographiée au centre brûlé, à côté de la même image où la zone saturée forme un grand disque orange](https://antoineboucher.info/CV/blog/projects/notes/rawanalyser/images/clipped-green.webp "grid_15.raw. À gauche, l'image. À droite, en orange, chaque groupe de quatre pixels où le vert ou le bleu atteint 1023. Le programme ne dit rien.")

Le test des noirs a le défaut inverse : un seul pixel au niveau 1 suffit à le déclencher. Dans `grid_15.raw`, il y en a 7 sur environ deux millions. Les pixels exactement à 0 sont ignorés, parce que le script se sert aussi du 0 pour dire « hors de la zone choisie ».

Vous pouvez provoquer la même erreur ici. Montez l'exposition à la lumière du jour et regardez quelle couleur touche le plafond en premier.

À la lumière du jour, le vert y arrive bien avant le rouge : sur toute une plage d'expositions, le programme se trompe. Sous l'ampoule chaude, le rouge passe en premier et le même test semble bon. C'est ainsi qu'un tel bogue survit : tout dépend de la lampe essayée.

## Les autres outils

| Script | Rôle |
| --- | --- |
| `GUI.py` | Une fenêtre pour cliquer les coins de la mire sur une image et les enregistrer. Tel qu'écrit, le traitement du clic utilise deux noms jamais définis : je m'attends à ce que l'enregistrement échoue |
| `RawPixel.py` | Affiche la valeur et la couleur d'un pixel |
| `Raw2Tiff.py` | Transforme un fichier brut en TIFF qu'on peut ouvrir |
| `20MPto5MP.py` | Combine les voisins de même couleur pour réduire une image de 20 mégapixels à 5 |

Le gamma est estimé en comparant la noirceur mesurée de six carrés gris à leur noirceur connue. L'étape du vignettage soustrait le niveau de noir du capteur (1024 par défaut), divise par une carte de luminosité enregistrée et sauvegarde l'image corrigée.

## La faire tourner

Il faut Python 2.7 avec NumPy, SciPy, PyQt5, watchdog, colorama, argcomplete, plotly et matplotlib. Le code importe aussi tifffile et Pillow, absents de `requirements.txt`. Il emploie d'anciennes fonctions retirées des bibliothèques actuelles : attendez-vous à fixer de vieilles versions.

```bash
python RawAnalyser.py raw json/points.json --func basic
```

Cela suit la ligne d'usage du README ; je ne l'ai pas exécutée. `basic` fait l'écrêtage et le gamma. Le `points.json` du dépôt est dimensionné pour des images de 20 mégapixels : adaptez-le d'abord à 1928 sur 1088. Le README montre des valeurs compatibles.

## Accès et prudence

- Les scripts lisent et écrivent des fichiers locaux : images dans `tiff/` et `histogram/`, points dans `json/`.
- L'étape de l'histogramme passe par le service en ligne de Plotly pour enregistrer l'image. Elle exige votre propre compte et envoie le graphique à leurs serveurs.
- Le script définit des identifiants Plotly à son démarrage, ce qui peut écraser ceux déjà enregistrés sur votre ordinateur.
- Des captures brutes peuvent montrer ce qui se trouvait devant la caméra. Réfléchissez avant de les publier dans un dépôt public.

Voyez les résultats comme des vérifications rapides sur banc d'essai, pas comme une mesure certifiée.


