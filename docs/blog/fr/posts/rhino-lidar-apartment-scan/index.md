# Numériser mon appartement avec un iPhone et Rhino

> En une soirée, un iPhone avec LiDAR et l'application iRhino ont fait de notre appartement un modèle 3D coté, assez bon pour parler des meubles.

- Page HTML: https://antoineboucher.info/CV/blog/fr/posts/rhino-lidar-apartment-scan/
- Langue: fr
- Traduction (en): https://antoineboucher.info/CV/blog/posts/rhino-lidar-apartment-scan/index.md
- Publié: 2024-01-02
- Mis à jour: 2026-12-25
- Tags: LiDAR, Rhino, IOS, 3D Scanning, Architecture
- Auteur: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)



En janvier 2024, nous cherchions comment aménager notre appartement, et les distances se jugent mal à l'œil. J'en ai donc fait le tour avec un iPhone en laissant mesurer à ma place le capteur LiDAR, qui chronomètre le retour de la lumière. À la fin de la soirée, nous avions sur le téléphone un modèle 3D de tout le logement, avec ses dimensions, et un cercle rouge autour d'une porte.

![Modèle 3D d'un appartement dans iRhino, avec des murs blancs, des dimensions approximatives en mètres et des meubles en boîtes rouges, vertes et bleues](https://antoineboucher.info/CV/blog/posts/rhino-lidar-apartment-scan/images/irhino-room-model.jpg "La numérisation dans iRhino. Les boîtes de couleur sont les meubles reconnus par le téléphone.")

## Des murs plutôt qu'un nuage de points

Une numérisation 3D donne souvent un maillage bosselé que quelqu'un doit nettoyer. L'application [iRhino 3D](https://www.rhino3d.com/ios/) fait quelque chose de plus utile pour ce travail. Sa numérisation de pièce s'appuie sur RoomPlan, le logiciel d'Apple pour le capteur LiDAR des iPhone et iPad récents, qui cherche les murs, les portes, les fenêtres et les meubles, et les dessine en formes simples.

Le LiDAR fonctionne un peu comme un écho, avec de la lumière au lieu du son. Le capteur envoie une lumière invisible et déduit la distance de chaque point à partir de celle qui revient. On obtient des distances, sans savoir à quoi elles appartiennent. RoomPlan les combine avec l'image de la caméra et se sert de modèles entraînés pour décider que cette partie plate est un mur et que ce bloc est un divan.

On marche d'une pièce à l'autre et le modèle se remplit au fur et à mesure. Un divan devient une boîte d'à peu près la bonne taille. Le résultat est un fichier Rhino normal, avec la longueur des murs déjà inscrite dessus.

*Schéma : De la promenade à la décision. C'est la dernière question qui dit si le modèle suffit.*

## Visitez-le

Voici la numérisation elle-même, transformée en petit modèle 3D pour cette page. Regardez les pièces se remplir, puis déplacez les meubles. Un meuble devient rouge quand il ne rentre plus.

## Une décimale suffit pour un divan

L'application ne cache pas sa précision. Chaque longueur est précédée du signe « environ » et n'a qu'un chiffre après la virgule : ≈5,0, ≈2,4, ≈0,8, en mètres. L'arrondi seul peut décaler une telle lecture de plusieurs centimètres.

C'est bien assez pour savoir si on peut circuler autour d'une table, ou quel mur peut recevoir la longue étagère. Ce n'est pas assez pour commander un comptoir ou une porte, et pour ça je sortirais encore le ruban à mesurer.

Prenons le ≈2,4 de la numérisation. La vraie longueur peut se trouver n'importe où entre 2,35 et 2,45 m. Disons que je veux centrer une table de 0,9 m de large dans cet espace. Sur papier, il reste 75 cm de chaque côté. Avec l'arrondi, c'est entre 72,5 et 77,5 cm, et personne ne verrait la différence en passant. Pour un comptoir coupé à 2,4 m pile, c'est une autre histoire : il pourrait être 5 cm trop long et ne jamais entrer. Et tout ça ne compte que l'arrondi, pas l'erreur du capteur lui-même.

Le même raisonnement dit quand se lever pour aller chercher le ruban. Supposons qu'une porte affiche ≈0,8. Elle fait en réalité entre 0,75 et 0,85 m de large. Essayons d'y faire passer trois choses :

| Largeur du meuble | Porte la plus étroite possible, 0,75 m | Porte la plus large possible, 0,85 m | Quoi faire |
| --- | --- | --- | --- |
| 0,70 m | Passe | Passe | Se fier à la numérisation |
| 0,80 m | Coincé | Passe | Mesurer la porte |
| 0,90 m | Coincé | Coincé | Se fier à la numérisation et chercher un autre meuble |

Seule la rangée du milieu demande un ruban. La numérisation fait son travail en disant quelle mesure vaut la peine d'être prise.

Essayez avec votre propre divan. Changez le meuble et la lecture, puis sortez le ruban.

Le doute fait toujours dix centimètres, peu importe la taille de la pièce. Pour un mur de cinq mètres, ce n'est rien, et pour une porte, il peut tout décider.

## Comparer avec un plan dessiné

J'avais aussi l'appartement sous forme de plan sur mon ordinateur, avec des murs droits et quelques meubles. La numérisation avait donc à quoi se comparer.

![Vue 3D simple du même appartement dessiné comme un plan, avec le dessus des murs en orange et des meubles gris](https://antoineboucher.info/CV/blog/posts/rhino-lidar-apartment-scan/images/apartment-3d-plan.png "La version dessinée, sur l'ordinateur.")

Une porte méritait un commentaire. iRhino permet de dessiner par-dessus une vue : elle a donc reçu un cercle rouge, le mot « door » (porte) et une croix, directement sur le modèle.

![Gros plan du modèle numérisé, avec une porte encerclée en rouge et la note manuscrite door X](https://antoineboucher.info/CV/blog/posts/rhino-lidar-apartment-scan/images/irhino-door-markup.jpg "Une note sur le modèle vaut mieux qu'un coin décrit de mémoire.")

J'aime ce genre de modèle pour ce qu'il laisse de côté. Pas de textures, pas de détails, seulement les tailles et les espaces, et c'est de cela que nous décidions. Quand j'ai construit un [support à planches](https://antoineboucher.info/CV/blog/fr/posts/skate-rack-cad-to-object/) deux ans plus tôt, j'avais dessiné l'objet et deviné la pièce autour. Aujourd'hui, je numériserais la pièce d'abord.

