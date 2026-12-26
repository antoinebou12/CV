# Apprendre à une surface simulée à se souvenir du contact

> Mon mémoire à l'ÉTS : une simulation en temps réel où l'usure apparaît là où les objets ont frotté, comparée à de vrais échantillons usés.

- Page HTML: https://antoineboucher.info/CV/blog/fr/posts/thesis-wear-texture-space/
- Langue: fr
- Traduction (en): https://antoineboucher.info/CV/blog/posts/thesis-wear-texture-space/index.md
- Publié: 2026-08-14
- Mis à jour: 2026-12-24
- Tags: Mémoire, ÉTS, Infographie, Frottement, GelSight
- Auteur: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)



Traînez une caisse cent fois sur le plancher d'un jeu vidéo : il reste impeccable. Un vrai plancher garderait une trace. Mon mémoire de maîtrise à l'ÉTS comble une partie de cet écart en donnant à une surface simulée la mémoire du contact, pour que les rayures apparaissent là où les objets ont vraiment frotté.

## Le solveur sait, puis oublie

Un moteur physique travaille fort sur chaque contact. Il trouve où deux corps se touchent, à quelle vitesse ils glissent l'un sur l'autre, combien la friction résiste et combien d'énergie elle dissipe. Ensuite, il déplace les corps et jette ces valeurs avant le pas de temps suivant.

Pendant ce temps, les images qui donnent son apparence à la surface (la couleur, la rugosité, le petit relief d'une carte normale) ne bougent pas. Si le plancher doit avoir l'air usé, un artiste peint l'usure à la main.

L'information existe, l'image aussi, mais elles ne se rencontrent jamais. Le mémoire les relie, sous la direction de Sheldon Andrews, dont un travail antérieur, mené avec des collègues, allait dans l'autre sens et [se servait de l'apparence d'une surface pour déterminer sa friction](https://doi.org/10.1145/3480138).

## Écrire le contact dans une texture

Le raccourci évident consiste à suivre l'objet et à noircir son trajet. Il échoue vite. Une boîte posée sur une arête et une boîte à plat peuvent faire le même parcours en touchant des zones très différentes du plancher. La distance parcourue ne dit presque rien de l'endroit où vont les marques.

Ma méthode travaille à l'échelle du contact. Les points de contact voisins sont regroupés en une petite région, projetée sur la texture de chaque objet. Là où les deux silhouettes se recouvrent, les surfaces se touchent réellement.

![Un tore au-dessus d'un plan sombre avec une marque en anneau derrière lui; trois petites vues montrent le tore du dessus, du dessous, et l'anneau blanc de leur recouvrement](https://antoineboucher.info/CV/blog/posts/thesis-wear-texture-space/images/torus-contact-mask.webp "Un tore qui glisse sur un plan. Les petites vues à droite observent le contact du dessus et du dessous; leur intersection est la zone qui peut s'user.")

Dans cette région, le GPU reconstruit la vitesse de glissement et la force de friction de chaque petite cellule. Ensemble, elles donnent l'énergie perdue en frottement, une bonne raison physique pour qu'une surface s'use. Le résultat s'ajoute à des cartes qui persistent d'une image à l'autre : distance glissée, direction principale, usure accumulée. Le matériau affiché évolue avec elles, sans qu'on touche au maillage 3D.

*Schéma : Les valeurs d'un contact ont disparu au pas suivant. L'énergie perdue en frottement reste dans les cartes, et le pas suivant s'y ajoute.*

![Un anneau laisse une traînée pâle de cercles superposés sur un sol sombre, entouré de lignes colorées](https://antoineboucher.info/CV/blog/posts/thesis-wear-texture-space/images/ring-contact-path.webp "La trace laissée par un anneau dans le simulateur, avec les lignes de débogage activées.")

Le simulateur est une application de bureau construite avec Qt 6 et OpenGL.

Vous pouvez essayer ici une parente beaucoup plus simple de l'idée. Elle vient d'[une expérience web publique](https://antoineboucher.info/CV/blog/fr/projects/notes/weartrailsexperiments/) que j'ai faite, et non du mémoire : un bloc carré, un sol plat et un contact plein partout. L'usure augmente avec la pression, la friction et la distance. Elle augmente aussi plus vite quand le bloc garde la même direction, un choix visuel de cette expérience et non une loi.

Les deux traces couvrent la même distance, et l'une est beaucoup plus creuse. Réduisez maintenant de moitié le côté du bloc. Le trajet n'a pas changé, mais la marque, oui.

## Fabriquer de vraies rayures pour comparer

Une carte d'usure peut sembler convaincante et être fausse. Il me fallait donc de vraies surfaces usées. Le montage du laboratoire est un petit banc d'abrasion : un échantillon fait des allers-retours contre du papier sablé sous un poids connu, puis passe sous un capteur GelSight, qui presse un gel souple sur la surface pour en saisir le relief. On le fait glisser un peu plus, on numérise encore.

![Un disque orange dans un support vert imprimé en 3D, sous une caméra et au-dessus d'une plaque de verre](https://antoineboucher.info/CV/blog/posts/thesis-wear-texture-space/images/gelsight-sample-capture.jpg "Le montage de capture, avec un support imprimé sous la caméra.")

On obtient une série de surfaces de plus en plus usées, pour des matériaux comme le carton, la mousse, le MDF, le PLA et le bois tendre, avec des charges de 10 à 200 grammes. Elles servent à calibrer les motifs simulés sur le relief mesuré. Le [jeu de données est public](https://antoineboucher.info/CV/blog/fr/projects/notes/wearsurfacesdatasets/), tout comme les [fichiers CAO du banc](https://antoineboucher.info/CV/blog/fr/projects/notes/wearmachine/). Lire et aligner les numérisations est devenu un projet à part entière, [TrueMapData](https://antoineboucher.info/CV/blog/fr/posts/truemapdata-height-maps/).

## Ce que les essais ont montré

Dans les scènes testées, le nombre de cellules de texture écrites par le contact suivait mieux l'usure accumulée que la distance parcourue par l'objet. La forme du contact changeait aussi les marques, ce qu'une trace peinte rate complètement.

Un cube ou un tore sur un plan tourne à une vitesse interactive. Le coût grimpe nettement quand il faut traiter plusieurs groupes de contacts ensemble, et c'est le premier point que je reprendrais. La méthode est un modèle d'apparence : elle utilise des grandeurs physiques pour placer et orienter les marques, sans prédire combien de matière une pièce va perdre. Elle dépend aussi d'un bon dépliage UV, puisque la mémoire vit dans la texture.

## Une affiche, une soutenance, beaucoup d'aide

Le travail a été montré par morceaux avant d'être un mémoire. Je l'ai présenté sous le titre [*Where to Wear?* à GraphQuon, à Toronto](https://antoineboucher.info/CV/blog/fr/posts/graphquon-2025-university-of-toronto/), en novembre 2025, puis sous forme [d'affiche au CAÉC 2026](https://antoineboucher.info/CV/blog/fr/posts/caec-2026-optics-poster/), le congrès annuel des étudiantes et étudiants en recherche, où j'ai obtenu la deuxième place dans la catégorie Optique.

J'ai soutenu le mémoire le 14 août 2026, et le diplôme a été décerné le 7 octobre 2026. Son titre est *Couplage contact-apparence pour l'usure de surfaces microstructurées en simulation interactive*. Le manuscrit n'est pas public.

![Quatre personnes devant deux écrans qui affichent la diapositive titre du mémoire, à côté d'un lutrin de l'ÉTS](https://antoineboucher.info/CV/blog/posts/thesis-wear-texture-space/images/thesis-title-slide-group.webp "À l'ÉTS, devant la diapositive titre.")

Merci à Sheldon Andrews, qui a dirigé le mémoire, et à Paul Kry, Yinchu Liu, Loïc Nassif, Nicolas Rosset, Quoc-Minh Ton-That, Alexandre Mercier-Aubin et Mélissa Katz, qui m'ont conseillé et aidé tout au long du projet.

