# Filmer une simulation une fois qu'elle est terminée

> MistubaVideo rejoue des simulations enregistrées dans le moteur Mitsuba 3. Le profilage a fait passer une image de 1,3 s à 0,5 s.

- Page HTML: https://antoineboucher.info/CV/blog/fr/posts/mistubavideo-rendered-video/
- Langue: fr
- Traduction (en): https://antoineboucher.info/CV/blog/posts/mistubavideo-rendered-video/index.md
- Publié: 2026-10-24
- Mis à jour: 2026-12-29
- Tags: Mitsuba, Vidéo, Python, Infographie
- Auteur: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)



Une simulation qui tourne en temps réel a l'air d'une simulation qui tourne en temps réel. Un article ou une présentation demande le même mouvement avec une lumière réaliste, sans qu'on relance la physique chaque fois que la caméra bouge. J'ai construit MistubaVideo pour ça : on enregistre une fois, puis on filme autant de fois qu'il le faut.

## D'un dossier de fichiers OBJ à un enregistrement

La première version, en mars 2025, faisait une seule chose. Elle prenait un dossier de fichiers OBJ numérotés, un par pas de temps, rendait chacun avec [Mitsuba 3](https://www.mitsuba-renderer.org/) et assemblait les images en vidéo avec FFmpeg. (Le nom du dépôt contient une coquille depuis ce premier jour. C'est bien Mitsuba.)

Cela suffit pour des formes qui bougent. Cela ne pouvait pas montrer le sujet de [mon mémoire](https://antoineboucher.info/CV/blog/fr/posts/thesis-wear-texture-space/), où la forme reste la même et où la surface change. En octobre 2026, j'ai ajouté un second moteur qui lit une autre sorte d'entrée. Il lui faut un maillage par objet et la position de chaque objet à chaque image. S'y ajoute une petite image qui indique à quel point chaque endroit de la surface est usé. Pour chaque image de la vidéo, il place les objets, mélange un matériau propre et un matériau usé selon cette carte, et laisse Mitsuba calculer la lumière.

*Schéma : La physique se calcule une seule fois, en haut. Tout ce qui suit l'enregistrement peut être refait sans elle.*

La petite image d'usure fonctionne comme un gradateur. Là où sa valeur est basse, le moteur montre le matériau propre. Là où elle est haute, il montre le matériau usé, et entre les deux il les mélange. Quand les valeurs montent au fil de la vidéo, l'usure apparaît.

![Un objet sombre au fini métallique rugueux, avec des reflets doux sur ses arêtes](https://antoineboucher.info/CV/blog/posts/mistubavideo-rendered-video/images/roughconductor.png "Un métal rugueux rendu dans Mitsuba. L'usure s'affiche en passant graduellement d'un matériau de ce genre à un autre.")

Il peut aussi placer à côté de l'image une carte de chaleur et une courbe de la surface couverte. La courbe compte la surface elle-même, y compris les parties que la caméra ne voit pas.

## Trois niveaux de qualité, une habitude

Le tracé de chemins envoie de nombreux rayons aléatoires dans chaque pixel, et l'image se nettoie à mesure qu'on en envoie. Il est donc facile de brûler un après-midi sur une vidéo mal cadrée. Les préréglages servent à l'éviter.

Un *échantillon* est un de ces rayons. S'il y en a trop peu, les pixels voisins ne s'accordent pas et l'image a du grain, comme une photo prise dans le noir. Le dernier préréglage utilise 16 fois plus d'échantillons par pixel que le premier, sur 4 fois plus de pixels.

Quatre rayons suffisent pour voir que la lampe est mal placée. C'est à cela que sert le premier préréglage.

| Préréglage | Résolution | Échantillons par pixel | Ce que je vérifie |
| --- | --- | ---: | --- |
| `preview` | 960 × 540 | 16 | Le cadrage et le mouvement |
| `draft` | 1280 × 720 | 64 | La séquence complète |
| `paper` | 1920 × 1080 | 256 | Le rendu final |

Une image `paper` demande 64 fois plus d'échantillons qu'une image `preview`. Le rendu et l'encodage sont aussi des commandes séparées, alors changer la cadence n'oblige pas à tout rendre de nouveau :

```bash
mitsuba-video fixture output/demo --kind cube-throw --frames 24
mitsuba-video render output/demo -q preview --look plain --no-encode
mitsuba-video encode output/demo/render_plain --fps 40 --hold 0
```

La première ligne génère un petit exemple, un cube lancé dans les airs, pour essayer l'outil sans aucun simulateur. Si un long rendu est interrompu, `--resume` reprend les images terminées et refuse de les mélanger avec d'autres réglages.

![Quatre images rendues d'un cube bleu qui tournoie dans les airs au-dessus d'un sol gris](https://antoineboucher.info/CV/blog/posts/mistubavideo-rendered-video/images/cube-throw.webp "Quatre images de cet exemple, tirées du README du dépôt. L'enregistrement derrière n'est qu'une liste de positions et de rotations.")

![Une boîte blanche et une plus petite boîte grise dans une pièce sombre, entre un mur vert et un mur rouge](https://antoineboucher.info/CV/blog/posts/mistubavideo-rendered-video/images/spotlight.png "Un essai d'éclairage. Les lumières et les caméras appartiennent au moteur de rendu : on peut les changer sans toucher à l'enregistrement.")

## La même chute, filmée deux fois {#two-films}

Voici toute l'idée en huit secondes. J'ai simulé une bille et 24 dominos une seule fois, en 0,8 seconde. J'ai ensuite filmé l'enregistrement avec une caméra immobile :

<video controls muted loop playsinline preload="metadata" width="960" height="540" poster="../../../projects/notes/mistubavideo/images/dominoes-fixed.webp" style="width:100%;height:auto" aria-label="Une bille de métal roule vers une rangée courbe de 24 dominos, du bleu à l’orange, qui tombent l’un après l’autre">
  <source src="../../../projects/notes/mistubavideo/videos/dominoes-fixed.mp4" type="video/mp4">
</video>

Puis je l'ai filmé de nouveau, avec une caméra qui tourne autour de la rangée :

<video controls muted loop playsinline preload="metadata" width="960" height="540" poster="../../../projects/notes/mistubavideo/images/dominoes-orbit.webp" style="width:100%;height:auto" aria-label="La même chute de dominos, filmée par une caméra qui tourne autour">
  <source src="../../../projects/notes/mistubavideo/videos/dominoes-orbit.mp4" type="video/mp4">
</video>

Chaque domino tombe au même instant dans les deux films, parce que rien n'a été simulé la seconde fois. Chaque film a demandé environ trois minutes de rendu, avec 128 rayons par pixel. La [page du projet](https://antoineboucher.info/CV/blog/fr/projects/notes/mistubavideo/#one-image) suit une de ces images étape par étape, et donne un court script pour filmer quelque chose à vous.

## Le calcul de la lumière était innocent

Quand un traceur de chemins est lent, on soupçonne d'abord le calcul de la lumière. Le profilage d'un enregistrement de vingt cubes sur une plaque a dit autre chose. Une image prenait 1,3 seconde, dont seulement 0,19 pour la lumière. Le reste servait à préparer les textures : chaque image reconstruisait toute la surface de la plaque, même si une seule rayure avait changé. Le démarrage prenait environ 25 secondes, surtout parce que les mêmes fichiers étaient décodés plusieurs fois.

Le correctif a consisté à en faire moins. La surface est maintenant divisée en tuiles et seules celles qui ont changé sont mélangées de nouveau, avec un test qui vérifie que le résultat est identique à une reconstruction complète. Une tuile fait 128 pixels de côté : une texture de 4096 sur 4096 pixels en compte donc 1 024. Une rayure qui en traverse cinq coûte ces cinq-là, avec une mince marge autour de chacune, au lieu des 17 millions de pixels. Les fichiers sont décodés une fois et partagés. La même scène est passée à 0,50 seconde par image, et le démarrage à environ 6 secondes.

Ce que cela change pour une vidéo de 240 images, soit dix secondes à 24 images par seconde :

| | Avant | Après |
| --- | ---: | ---: |
| Démarrage | environ 25 s | environ 6 s |
| Une image | 1,3 s | 0,50 s |
| 240 images, démarrage compris | environ 5 min 40 s | environ 2 min |

La dernière ligne est un calcul à partir des deux autres. Je ne l'ai pas chronométrée à part.

## Me détacher de mon propre format

Le dernier grand changement, en novembre 2026, a été de retirer mon simulateur du moteur de rendu. Le code qui lit mes enregistrements est passé dans un module d'extension. Le cœur accepte maintenant un manifeste documenté, que n'importe quel programme peut écrire en Python, et des scènes OpenUSD. L'usure y est une grandeur parmi d'autres : la température ou les dommages fonctionnent de la même façon.

L'outil est plus facile à tester et a une chance de servir à quelqu'un qui n'a jamais entendu parler de mon mémoire. La [page du projet](https://antoineboucher.info/CV/blog/fr/projects/notes/mistubavideo/) en donne la vue d'ensemble, et le [dépôt](https://github.com/ETSim/MistubaVideo) contient un carnet qui part du cube.

