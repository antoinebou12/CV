# D'une photo à une figurine en résine avec des outils d'IA

> Comment je transforme une photo en petit jouet imprimé : une image de style jouet, un maillage généré par IA, puis une impression à environ un dollar.

- Page HTML: https://antoineboucher.info/CV/blog/fr/posts/ai-figurines-3d-printing/
- Langue: fr
- Traduction (en): https://antoineboucher.info/CV/blog/posts/ai-figurines-3d-printing/index.md
- Publié: 2026-05-22
- Mis à jour: 2026-12-24
- Tags: Impression 3D, IA, Hunyuan3D, ComfyUI
- Auteur: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)



Je voulais fabriquer une figurine à partir d'une photo sans apprendre à sculpter. Une photo, une image de style jouet et une imprimante à résine suffisent, à condition de faire une étape qui a l'air d'un détour : transformer la photo en jouet avant de demander quoi que ce soit en 3D.

J'ai mis la démarche en diapositives en juin 2025; elles sont à la fin de l'article. Les outils changent tous les quelques mois. L'ordre des étapes, lui, a tenu.

*Schéma : Le parcours au complet. La boucle est en haut exprès : y recommencer prend quelques secondes.*

## D'abord, en faire un jouet

Les outils qui construisent un modèle 3D à partir d'une seule image doivent deviner tout ce que la caméra n'a pas vu. Des cheveux au vent, un tissu froissé et un arrière-plan chargé leur donnent bien des occasions de se tromper. Un jouet en vinyle a une grosse tête, des surfaces lisses et un contour net : il reste beaucoup moins à inventer.

Je pars d'une photo nette, bien éclairée, prise de face, et je demande ceci au générateur d'images de ChatGPT :

> Convert this image into a toy-style plastic figure. Keep features but simplify and smoothen as if molded in plastic.

![Dessin de deux hommes en complet foncé qui se serrent la main, aux formes rondes de jouet, sur un fond jaune uni](https://antoineboucher.info/CV/blog/posts/ai-figurines-3d-printing/images/toy-pair-handshake.webp "La version jouet d'une poignée de main. C'est cette image que reçoit l'outil 3D.")

Demander un style « chibi », un fond uni et une pose qui tient debout aide encore plus. Cela fonctionne aussi pour autre chose que des personnes.

![Une araignée brune de dessin animé, avec de grands yeux sympathiques et huit pattes épaisses](https://antoineboucher.info/CV/blog/posts/ai-figurines-3d-printing/images/toy-spider.webp "Des pattes épaisses se reconstruisent mieux en 3D, et s'impriment beaucoup mieux.")

## Laisser un modèle deviner le dos

Vient ensuite le maillage. J'ai surtout utilisé [Hunyuan3D 2](https://github.com/Tencent-Hunyuan/Hunyuan3D-2), que Tencent publie avec des poids ouverts. On dépose l'image, on appuie sur un bouton, et une sculpture grise apparaît.

Un maillage est la peau d'un objet 3D, faite de nombreux petits triangles plats collés les uns aux autres. Le logiciel d'impression remplit cette peau et la découpe en couches. Un trou ou un pli dans le maillage peut donc se retrouver dans l'impression.

![L'interface de Hunyuan3D-2 : à gauche, un homme dessiné dans une bouée; à droite, la même figure en modèle 3D gris](https://antoineboucher.info/CV/blog/posts/ai-figurines-3d-printing/images/hunyuan3d-shape-settings.webp "Hunyuan3D 2, avec l'image source à gauche et la forme générée à droite.")

J'ai aussi regardé des services en ligne comme [Hyper3D Rodin](https://hyper3d.ai/), [Tripo](https://studio.tripo3d.ai/) et [Meshy](https://www.meshy.ai/), ainsi que deux projets de recherche, [Sparc3D](https://lizhihao6.github.io/Sparc3D/) et [Hi3DGen](https://arxiv.org/abs/2503.22236). Le second repose sur une idée que j'aime bien : estimer d'abord dans quelle direction chaque point de la surface est tourné, puis construire la forme à partir de là. Avec tous ces outils, une image de jouet propre comptait plus que le choix du service.

![Les deux personnages qui se serrent la main, en rotation, sous forme de modèle 3D](https://antoineboucher.info/CV/blog/posts/ai-figurines-3d-printing/images/slide10-settings.gif "La même poignée de main en modèle 3D. Il vaut la peine d'en faire le tour avant d'imprimer : c'est au dos que se cachent les suppositions.")

## Les mêmes étapes sur mon propre GPU

Pour plusieurs figurines, passer d'un site à l'autre devient lassant. J'ai monté un seul graphe ComfyUI qui fait les deux étapes localement : OmniGen2 redessine la photo en jouet de vinyle, puis Hunyuan3D 2 transforme le résultat en maillage. Il enregistre deux fichiers GLB, produits avec des seuils légèrement différents, et on garde le meilleur.

Le seuil mérite une explication. Avant de tracer le moindre triangle, l'outil pose une fine grille 3D sur l'espace et donne à chaque point une note, plus haute s'il semble faire partie de l'objet. Le seuil est la note qu'un point doit dépasser pour compter comme plein. Mes deux fichiers utilisent 0,7 et 0,6. Le plus bas accepte plus de points, la forme en sort donc un peu plus pleine, et le bon choix dépend de la figurine.

Vous pouvez [télécharger le graphe](https://antoineboucher.info/CV/blog/posts/ai-figurines-3d-printing/workflows/image_omnigen2_image_edit.json) et l'ouvrir dans ComfyUI. Placez votre image dans le dossier `input` sous le nom `reference-photo.jpg`. Avec 8 à 12 Go de mémoire vidéo, il faut réduire `octree_resolution` ou `num_chunks`.

Le premier réglage est la finesse de cette grille, 512 dans mon fichier. Un nombre plus bas demande beaucoup moins de mémoire et perd les petits détails. Le second est le nombre de points calculés à la fois : plus bas, il ménage la carte graphique et prend plus de temps.

Un petit calcul montre pourquoi le premier compte autant. Une grille de 512 points de côté en contient environ 134 millions. À 256, il en reste environ 17 millions, huit fois moins, parce que les trois directions rétrécissent en même temps.

Si vous ouvrez le fichier, voici les réglages à connaître :

| Réglage | Dans mon fichier | Ce qu'il change |
| --- | --- | --- |
| La consigne | Figurine chibi en pied, plastique lisse, fond blanc | L'allure du jouet. Commencez par là |
| `megapixels` | 1 | La photo est d'abord ramenée à environ un million de pixels |
| `steps` | 45 pour l'image, 40 pour la forme | Plus il y en a, plus c'est long |
| `octree_resolution` | 512 | La finesse de la grille, et la mémoire |
| `num_chunks` | 8000 | Le nombre de points calculés à la fois |
| `threshold` | 0,7 et 0,6 | La certitude demandée avant qu'un point compte comme plein |

Les deux fichiers ne dessinent pas non plus la peau de la même façon. Celui à 0,7 emploie une méthode appelée *surface net*, qui adoucit les marches de la grille. Celui à 0,6 emploie la méthode de base, qui suit exactement les petits cubes : de près, sa surface a l'air faite de blocs.

## Les îlots, et d'autres façons de gaspiller de la résine

Une imprimante à résine construit la figurine à l'envers, une mince couche à la fois. On incline le modèle pour qu'aucune couche ne change de taille trop brusquement, et de fins supports retiennent tout ce qui pendrait dans le vide.

![Un modèle 3D bleu d'un personnage jouet, incliné sur un plateau d'impression et tenu par de nombreux supports fins](https://antoineboucher.info/CV/blog/posts/ai-figurines-3d-printing/images/slicer-supports.webp "Incliné et soutenu dans le trancheur. L'estimation pour celui-ci : 36 ml de résine, 1 h 46 et 1,20 $ sur une Elegoo Saturn 4 Ultra 16K.")

Le piège s'appelle un îlot : un point qui commence au milieu d'une couche sans rien en dessous. À l'écran, c'est un petit point blanc. Dans l'imprimante, c'est un bout de résine durcie qui flotte dans le bac. Mentons, doigts et mèches de cheveux sont les endroits habituels.

![À gauche, le modèle coupé à une couche. À droite, cette couche en noir et blanc, avec quelques points blancs à l'écart de la forme principale](https://antoineboucher.info/CV/blog/posts/ai-figurines-3d-printing/images/slicer-islands.webp "Une couche de l'impression. Les points blancs isolés à droite sont des îlots et demandent un support.")

L'inclinaison a pourtant un prix. La figurine à plat ci-dessous commence bien droite. Mettez l'inclinaison à 15 degrés, puis à −15, et comparez.

Debout, toute la base doit apparaître dans le premier millimètre. À 15 degrés, elle arrive petit à petit, au prix de trois supports de plus. Le même angle de l'autre côté en coûte dix de plus, parce que le bras baissé se retrouve plus à plat. Des couches plus minces adoucissent les rondeurs et prennent plus de temps, mais elles n'enlèvent jamais un îlot.

Je parcours les couches avant d'imprimer, et [UVtools](https://github.com/sn4k3/UVtools) sait trouver les îlots et les corriger dans le fichier tranché.

![Deux figurines grises en complet qui se serrent la main, tenues entre le pouce et les doigts](https://antoineboucher.info/CV/blog/posts/ai-figurines-3d-printing/images/printed-pair-in-hand.jpg "La poignée de main, imprimée.")

## Ce que je garderais

S'il fallait réduire la démarche à une règle, ce serait de passer du temps sur la première image. Tous les outils suivants recopient ses défauts, et refaire une image prend quelques secondes, alors qu'une impression ratée prend des heures. Pour des pièces aux dimensions exactes, je reviendrais à la CAO, comme pour mon [support à planches](https://antoineboucher.info/CV/blog/fr/posts/skate-rack-cad-to-object/).

Les diapositives montrent l'écran de chaque outil tel qu'il était en juin 2025.

