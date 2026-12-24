# RawAnalyser : vérifier la santé d'images brutes de capteur

> Des scripts Python 2 qui vérifient sur des captures brutes les noirs et blancs écrêtés, la réponse des gris et l'assombrissement des coins.

- Page HTML: https://antoineboucher.info/CV/blog/fr/projects/notes/rawanalyser/
- Langue: fr
- Traduction (en): https://antoineboucher.info/CV/blog/projects/notes/rawanalyser/index.md
- Publié: 2026-10-23
- Mis à jour: 2026-12-23
- Auteur: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Dépôt: https://github.com/antoinebou12/RawAnalyser
- Créé: 2017-04-27. Dernière activité: 2023-12-15
- Commits : 29. Étoiles : 0. Licence : -
- Langages : Python 100%



## Regarder une photo avant qu'elle devienne une photo

Un capteur ne produit pas une image. Il produit une grille de nombres, un par pixel, qui disent combien de lumière est arrivée là. Les téléphones et appareils transforment ensuite ces nombres en couleurs, contraste et netteté. Si les nombres sont faux au départ, aucun traitement ne les répare complètement.

RawAnalyser, commencé en 2017, lit cette grille brute et pose les questions de quelqu'un qui règle une caméra. Les ombres sont-elles écrasées à zéro ? Les lumières touchent-elles le plafond ? Les carrés gris d'une mire montent-ils comme prévu ? Les coins sont-ils plus sombres que le centre (vignettage) ?

## Comment le capteur voit la couleur

Chaque pixel est sous un minuscule filtre rouge, vert ou bleu, disposés en carrés de quatre qui se répètent, la mosaïque de Bayer. Il y a deux verts pour un rouge et un bleu, parce que l'œil est surtout sensible au vert. La première tâche est donc de trier les nombres par couleur.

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

- Lignes 1-4 : Une colonne sur deux, une ligne sur deux : les pixels bleus, et les mêmes positions dans la zone de la mire grise.
- Lignes 6-9 : Les voisins de droite sont verts.
- Lignes 11-14 : La ligne suivante commence par l'autre vert.
- Lignes 16-19 : Les pixels restants sont rouges.

La taille de l'image est inscrite dans le code : 1928 sur 1088. Remarquez que ces boucles s'arrêtent à la ligne 1028 et non 1088 : les 60 dernières lignes sont absentes de l'analyse des couleurs. Cela ressemble à une faute de frappe.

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
- Lignes 15 : 65472 vaut 1023 fois 64, le plafond. Le test nomme trois fois le canal rouge : la saturation du bleu et du vert ne déclenche jamais l'alerte.
- Lignes 17 : L'alerte en rouge à l'écran.

Cette ligne mérite d'être corrigée avant de croire un « pas d'écrêtage des blancs ». Les maximums affichés pour le bleu et le vert disent quand même la vérité.

## Les autres outils

| Script | Rôle |
| --- | --- |
| `GUI.py` | Une fenêtre pour cliquer les coins de la mire sur une image et les enregistrer. Tel qu'écrit, le traitement du clic utilise deux noms jamais définis : je m'attends à ce que l'enregistrement échoue |
| `RawPixel.py` | Affiche la valeur et la couleur d'un pixel |
| `Raw2Tiff.py` | Transforme un fichier brut en TIFF qu'on peut ouvrir |
| `20MPto5MP.py` | Combine les voisins de même couleur pour réduire une image de 20 mégapixels à 5 |

Le gamma est estimé en comparant la noirceur mesurée de six carrés gris à leur noirceur connue. L'étape du vignettage soustrait le niveau de noir du capteur (1024 par défaut), divise par une carte de luminosité enregistrée et sauvegarde l'image corrigée.

## La faire tourner

Il faut Python 2.7 avec NumPy, SciPy, PyQt5, watchdog, colorama, argcomplete, plotly et matplotlib. Le code importe aussi tifffile et Pillow, absents de `requirements.txt`. Il emploie d'anciennes fonctions retirées des bibliothèques actuelles : attendez-vous à fixer de vieilles versions.

```bash
python RawAnalyser.py raw json/points.json --func basic
```

Cela suit la ligne d'usage du README ; je ne l'ai pas exécutée. `basic` fait l'écrêtage et le gamma. Le `points.json` du dépôt est dimensionné pour des images de 20 mégapixels : adaptez-le d'abord à 1928 sur 1088. Le README montre des valeurs compatibles.

## Accès et prudence

- Les scripts lisent et écrivent des fichiers locaux : images dans `tiff/` et `histogram/`, points dans `json/`.
- L'étape de l'histogramme passe par le service en ligne de Plotly pour enregistrer l'image. Elle exige votre propre compte et envoie le graphique à leurs serveurs.
- Le script définit des identifiants Plotly à son démarrage, ce qui peut écraser ceux déjà enregistrés sur votre ordinateur.
- Des captures brutes peuvent montrer ce qui se trouvait devant la caméra. Réfléchissez avant de les publier dans un dépôt public.

Voyez les résultats comme des vérifications rapides sur banc d'essai, pas comme une mesure certifiée.


