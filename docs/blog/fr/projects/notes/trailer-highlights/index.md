# Moments forts : les dix meilleures secondes

> Un outil Python qui mesure le mouvement dans une bande-annonce, puis en découpe les dix secondes les plus animées.

- Page HTML: https://antoineboucher.info/CV/blog/fr/projects/notes/trailer-highlights/
- Langue: fr
- Traduction (en): https://antoineboucher.info/CV/blog/projects/notes/trailer-highlights/index.md
- Publié: 2026-12-24
- Mis à jour: 2026-12-29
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

Pas besoin de tout additionner à chaque pas. Quand la fenêtre avance, une note entre, une autre sort, et le reste ne change pas. Le travail reste donc le même pour une fenêtre d’une seconde ou de trente.

Essayez sur une bande-annonce inventée. Elle contient un éclair blanc à 0:22, plus haut que tout le reste, et une poursuite plus loin. Passez votre fenêtre sur les deux. Revenez ensuite à l’outil d’avant décembre 2026, et changez le nombre de lecteurs, ces parties du programme qui se partagent la vidéo.

**D’une bande-annonce à un extrait**

```text
actors: Vous | L’outil | Plusieurs lecteurs | Fichier vidéo
Vous -> L’outil: Une bande-annonce
L’outil -> Plusieurs lecteurs: Une partie de la vidéo chacun
Plusieurs lecteurs -> Fichier vidéo: Lisent les images, deux par deux
Plusieurs lecteurs -> Plusieurs lecteurs: Notent chaque paire
Plusieurs lecteurs --> L’outil: Les notes de chaque partie
L’outil -> L’outil: Fait glisser une fenêtre sur toutes les notes
L’outil -> Fichier vidéo: Découpe dix secondes, avec le son
L’outil --> Vous: L’extrait
```

## Ce qu’on peut régler

- La durée de la fenêtre qui est notée, dix secondes au départ. L’extrait enregistré reste à dix.
- Le poids de la vitesse, des sursauts et des pixels changés.
- La taille des petites copies : plus petites, c’est plus rapide et moins précis.
- Le nombre de lecteurs qui travaillent en même temps. Il change la vitesse, pas le résultat.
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

## Les vidéos courtes marchent aussi {#short}

Pour aller plus vite, l’outil partage la vidéo entre 24 lecteurs qui travaillent en même temps. Jusqu’en décembre 2026, chaque lecteur cherchait aussi les dix meilleures secondes, mais seulement dans sa partie. Cela cachait deux pièges :

- **Des parties trop courtes.** Dans une bande-annonce de deux minutes, chaque lecteur a cinq secondes : aucun n’en voit jamais dix. L’outil rendait alors les dix premières secondes, sans avertir.
- **Un moment sur la frontière.** Quand les meilleures secondes commençaient dans une partie et finissaient dans la suivante, aucun lecteur ne les voyait en entier.

Maintenant, les lecteurs donnent seulement des notes. L’outil remet toutes les notes dans l’ordre, puis fait glisser une seule fenêtre sur la vidéo entière. Voici les deux versions, avec les réglages de départ, sur trois vidéos inventées dont on connaît d’avance le moment le plus animé :

| Vidéo | Moment le plus animé | Avant | Maintenant |
| --- | --- | --- | --- |
| 30 secondes | 17 s | **0 s** | 17 s |
| 2 minutes | 71 s | **0 s** | 71 s |
| 5 minutes | 233,5 s | **237,5 s** | 233,5 s |

La recherche sur toutes les notes est courte, car elle n’additionne rien deux fois :

```python
totals = np.concatenate(([0.0], np.cumsum(scores)))
start = np.argmax(totals[window:] - totals[:-window])
```

La première ligne garde un total qui grandit le long de la vidéo. Le total d’une fenêtre devient alors une simple soustraction : le total à sa fin, moins celui à son début.

Le meilleur test est une règle simple : un lecteur et soixante lecteurs doivent donner la même réponse. Il repère une erreur de partage sans connaître la bonne réponse d’avance.

Deux défauts plus petits ont disparu en même temps. Une vidéo de quatre secondes donne un extrait de quatre secondes, alors qu’il finissait avant sur une image figée pour atteindre dix. Et à 23,976 images par seconde, courant au cinéma, la fenêtre couvre dix secondes entières au lieu de 9,6.

## Ses limites

Le mouvement n’est pas le sens. Une caméra qui tremble ou un fondu rapide peut battre une grande réplique dite en silence.

L’extrait enregistré dure dix secondes, sauf si la vidéo est plus courte. Si on demande à l’outil de noter des fenêtres de cinq secondes, il trouve les cinq meilleures, puis garde aussi les cinq suivantes.

Quand deux moments ont presque le même total, l’outil n’en nomme qu’un. Il ne dit pas que l’autre était tout près.

## En bref

| | |
| --- | --- |
| Période | Août 2023, mis à jour jusqu’en décembre 2026 |
| Langage | Python |
| Outils principaux | OpenCV pour mesurer, MoviePy pour découper, yt-dlp pour récupérer une bande-annonce |
| Où il tourne | Sur un ordinateur, en ligne de commande |

