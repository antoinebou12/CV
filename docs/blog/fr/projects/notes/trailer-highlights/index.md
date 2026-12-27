# Moments forts : les dix meilleures secondes

> Un outil Python qui mesure le mouvement dans une bande-annonce, puis en découpe les dix secondes les plus animées.

- Page HTML: https://antoineboucher.info/CV/blog/fr/projects/notes/trailer-highlights/
- Langue: fr
- Traduction (en): https://antoineboucher.info/CV/blog/projects/notes/trailer-highlights/index.md
- Publié: 2026-12-24
- Mis à jour: 2026-12-27
- Auteur: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)



## Pourquoi ce projet

Une bande-annonce résume un film en deux minutes de coupes rapides, de poursuites et de plans calmes. Je voulais trouver le moment où il se passe le plus de choses, sans regarder chaque bande-annonce. L’outil n’essaie pas de comprendre l’histoire. Il pose une question plus simple : quand l’image bouge-t-elle le plus ?

On lui donne un fichier vidéo, un lien vers une bande-annonce, ou rien du tout. Dans ce dernier cas, il prend la liste des films populaires de The Movie Database, trouve leurs bandes-annonces et colle tous les meilleurs moments bout à bout dans une seule vidéo.

## Comment il mesure le mouvement

Une vidéo est une pile d’images fixes, souvent 24 par seconde ou plus. L’outil compare chaque image à la précédente et donne à la paire une note en trois parties :

| Partie | Ce qu’elle remarque | Poids |
| --- | --- | --- |
| Vitesse | La distance parcourue par les choses entre deux images | 1,0 |
| Sursauts | Un changement soudain de vitesse, comme une voiture qui démarre | 0,5 |
| Pixels changés | La différence entre les deux images, qui repère les coupes et les éclairs | 0,3 |

La vitesse vient du **flot optique**, une technique qui suit de petits morceaux de l’image d’une photo à l’autre. Pour aller vite, la mesure se fait sur de petites copies en noir et blanc, d’au plus 480 pixels de côté. L’extrait final est tout de même découpé dans la vidéo d’origine.

*Schéma : Les petites copies servent seulement à mesurer. L’extrait vient toujours de l’original.*

### Ce que la note récompense {#rewards}

Les poids laissent croire que la vitesse compte le plus. En pratique, les trois parties n’ont pas la même unité : la vitesse se compte en pixels, les pixels changés en nuances de gris, de 0 à 255. Un petit poids sur un grand nombre compte quand même. J’ai fait noter six scènes inventées de 72 images par le calcul de l’outil :

| Scène | Vitesse | Sursauts | Pixels changés | Note par image |
| --- | --- | --- | --- | --- |
| La caméra avance de 1 pixel par image | 0,97 | 0 | 0,74 | 1,7 |
| Image fixe en fondu au noir, puis retour | 0,03 | 0 | 2,00 | **2,0** |
| Images fixes, une coupe par demi-seconde | 0,96 | 0,96 | 1,08 | 3,0 |
| La caméra avance de 6 pixels par image | 5,80 | 0 | 3,35 | 9,2 |
| Caméra qui tremble, jusqu’à 4 pixels de chaque côté | 4,93 | 1,13 | 3,16 | 9,2 |
| Rien ne bouge | 0 | 0 | 0 | 0 |

Un fondu où rien ne bouge bat un lent mouvement de caméra, et une main qui tremble vaut autant qu’une poursuite. Si les fondus gagnent trop souvent dans vos bandes-annonces, baissez d’abord le poids des pixels changés.

## Trouver les dix meilleures secondes

Une seule image animée ne suffit pas, sinon le moindre éclair gagnerait. L’outil fait glisser une fenêtre de dix secondes le long de la vidéo et additionne les notes qu’elle contient. La fenêtre au plus grand total l’emporte.

Voici l’idée sur six secondes, avec une fenêtre de trois. Les notes sont inventées pour l’exemple :

| Fenêtre | Notes à l’intérieur | Total |
| --- | --- | --- |
| Secondes 1 à 3 | 1 + 2 + 8 | 11 |
| Secondes 2 à 4 | 2 + 8 + 9 | 19 |
| **Secondes 3 à 5** | 8 + 9 + 3 | **20** |
| Secondes 4 à 6 | 9 + 3 + 1 | 13 |

Pas besoin de tout additionner à chaque pas. Quand la fenêtre avance, l’outil ajoute la note qui entre et retire celle qui sort. Le travail reste donc le même pour une fenêtre d’une seconde ou de trente.

Essayez sur une bande-annonce inventée. Elle contient un éclair blanc à 0:22, plus haut que tout le reste, et une poursuite plus loin. Passez votre fenêtre sur les deux, puis changez le nombre de lecteurs, ces parties du programme qui se partagent la vidéo.

**D’une bande-annonce à un extrait**

```text
actors: Vous | L’outil | Plusieurs lecteurs | Fichier vidéo
Vous -> L’outil: Une bande-annonce
L’outil -> Plusieurs lecteurs: Une partie de la vidéo chacun
Plusieurs lecteurs -> Fichier vidéo: Lisent les images, deux par deux
Plusieurs lecteurs -> Plusieurs lecteurs: Notent, puis font glisser la fenêtre
Plusieurs lecteurs --> L’outil: Meilleur moment de chaque partie
L’outil -> L’outil: Garde le plus grand total
L’outil -> Fichier vidéo: Découpe dix secondes, avec le son
L’outil --> Vous: L’extrait
```

## Ce qu’on peut régler

- La durée de l’extrait, dix secondes au départ.
- Le poids de la vitesse, des sursauts et des pixels changés.
- La taille des petites copies : plus petites, c’est plus rapide et moins précis.
- Le nombre de lecteurs qui travaillent en même temps.
- Un mode rapide qui saute le flot optique et compare seulement les pixels. Sur mon ordinateur, suivre le mouvement prend environ 20 millisecondes par paire de petites images. C’est presque une minute de travail pour une bande-annonce de deux minutes. Comparer les pixels ne prend presque rien.

## Ce qu’il lui faut

Il tourne sur votre ordinateur, en ligne de commande. Un fichier vidéo ne demande ni compte ni connexion. Un lien demande une connexion, et la liste des films populaires demande une clé gratuite de The Movie Database. Les bandes-annonces appartiennent à leurs studios : les extraits servent à des essais personnels, pas à être publiés.

## Votre vidéo reste intacte {#original}

L’extrait est enregistré à côté de votre vidéo, sous un nouveau nom : `film.mov` donne `film_action.mp4`. L’original est seulement lu.

Cela n’a pas toujours été vrai. Jusqu’en décembre 2026, l’outil trouvait le nom de l’extrait en remplaçant `.mp4` par `_action.mp4`. Quand le nom ne contenait pas `.mp4` en minuscules, rien n’était remplacé. L’extrait recevait le même nom que la vidéo et s’écrivait par-dessus.

| Ce qu’on donne | Avant | Maintenant |
| --- | --- | --- |
| `clip.mp4` | Gardée | Gardée |
| `clip.mov`, `clip.mkv`, `clip.avi` | **Perdue**, l’extrait prenait sa place | Gardée |
| `CLIP.MP4`, en majuscules | **Perdue**, de la même façon | Gardée |
| Une vidéo, avec son propre nom pour le résultat | **Perdue**, l’extrait était copié par-dessus | Gardée, et l’outil s’arrête avec un message |

Le pire était la fin : le programme se terminait normalement et annonçait que l’extrait était enregistré.

**Avant la réparation, avec un fichier .mov**

```text
actors: Vous | L’outil | clip.mov
Vous -> L’outil: Trouve le meilleur moment de `clip.mov`
L’outil -> clip.mov: Le lit et le note
L’outil -> L’outil: Cherche `.mp4` dans le nom, ne le trouve pas
L’outil -> clip.mov: Écrit l’extrait sous le même nom
L’outil --> Vous: Enregistré
```

La réparation tient en une ligne. Elle enlève l’extension, quelle qu’elle soit, puis ajoute la fin du nom :

```python
path.replace(".mp4", "_action.mp4")         # avant
os.path.splitext(path)[0] + "_action.mp4"   # maintenant
```

La leçon : remplacer du texte ne signale rien quand il n’y a rien à remplacer. Trois tests font maintenant tourner tout l’outil sur de petites vidéos et comparent l’original, octet par octet, avant et après. Les trois échouent avec l’ancien code.

Une chose à savoir : si vous relancez l’outil sur la même vidéo, le nouvel extrait remplace l’ancien.

## Ses limites

Le mouvement n’est pas le sens. Une caméra qui tremble ou un fondu rapide peut battre une grande réplique dite en silence.

La lecture par parties, qui rend l’outil rapide, cache deux pièges :

- **Des parties trop courtes.** Chaque partie doit être plus longue que la fenêtre, sinon elle n’en remplit jamais une. Avec les 24 lecteurs du réglage de départ et dix secondes, il faut une vidéo d’un peu plus de quatre minutes. Sur une vidéo plus courte, aucune fenêtre n’est notée et l’outil rend, sans rien dire, les dix premières secondes. Avec huit lecteurs, une bande-annonce de deux minutes passe.
- **Un moment sur la frontière.** Si les dix meilleures secondes commencent dans une partie et finissent dans la suivante, aucun lecteur ne les voit en entier et un moment plus faible l’emporte. Un seul lecteur évite ce problème, mais prend plus de temps.

Un plus petit : l’outil laisse tomber les décimales de la cadence. À 23,976 images par seconde, courant au cinéma, il note des fenêtres de 9,6 secondes puis en découpe dix.

## En bref

| | |
| --- | --- |
| Période | Août 2023, mis à jour jusqu’en décembre 2026 |
| Langage | Python |
| Outils principaux | OpenCV pour mesurer, MoviePy pour découper, yt-dlp pour récupérer une bande-annonce |
| Où il tourne | Sur un ordinateur, en ligne de commande |

