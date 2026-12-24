# nxsand : un jeu de sable qui tombe, calculé par la puce graphique

> Un bac à sable pour Switch (homebrew) et ordinateur : peindre du sable, de l'eau, du feu et de la lave, et regarder des milliers de grains réagir.

- Page HTML: https://antoineboucher.info/CV/blog/fr/projects/notes/nxsand/
- Langue: fr
- Traduction (en): https://antoineboucher.info/CV/blog/projects/notes/nxsand/index.md
- Publié: 2026-10-23
- Mis à jour: 2026-12-24
- Auteur: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Dépôt: https://github.com/antoinebou12/nxsand
- Créé: 2026-05-27. Dernière activité: 2026-06-21
- Commits : 30. Étoiles : 0. Licence : -
- Langages : C++ 80%, GLSL 10%, Python 4%, PowerShell 3%, Makefile 2%



## Un bac à sable fait de nombres

Peignez du sable et il s'entasse. Versez de l'eau dessus et elle trouve son niveau. Mettez de la lave dans l'eau et vous obtenez de la pierre et de la fumée. Chaque pixel de l'écran est un petit grain qui suit quelques règles, et le comportement intéressant naît de milliers de grains qui les suivent en même temps.

nxsand est ce jouet pour une Switch qui exécute du homebrew, avec une version pour ordinateur qui accélère le développement. On peint avec l'écran tactile ou une Joy-Con, on choisit un matériau dans une roue et on sauvegarde jusqu'à trois mondes.

![Bannière NXSAND : le titre en sable, en eau et en lave](https://antoineboucher.info/CV/blog/projects/notes/nxsand/images/banner.webp "La bannière du projet.")

![La version pour ordinateur : des bandes de glace, de bois, de verre et de plante au-dessus d'une dune de sable couverte de lave](https://antoineboucher.info/CV/blog/projects/notes/nxsand/images/world.webp "Une image tirée de la vidéo de présentation du projet. La fine ligne pâle entre la lave et le sable est du verre, né là où les deux se touchent.")

## Pourquoi la puce graphique fait le travail

Une grille de quelques centaines de cellules de côté contient des dizaines de milliers de grains, mis à jour plusieurs fois par seconde. Un processeur les visiterait un après l'autre. Une puce graphique est faite pour exécuter le même petit programme sur beaucoup de pixels à la fois. Le monde vit donc dans une texture, un entier par cellule, et les règles sont un nuanceur écrit en GLSL pour OpenGL ES 3.0.

Il y a un piège. Les pixels calculés en parallèle ne peuvent pas se parler. Si deux grains décident chacun de leur côté d'aller dans la même case vide, l'un disparaît ou se dédouble.

## De petits carrés qui s'entendent

La réponse est une vieille idée, l'automate cellulaire de Margolus. La grille est découpée en blocs de 2 sur 2, et les grains ne bougent qu'à l'intérieur de leur bloc. Les quatre pixels d'un bloc font le même calcul avec les mêmes nombres aléatoires ; ils arrivent donc au même résultat, et chacun garde son quart.

[shaders/sim_rules_body.glsl](https://github.com/antoinebou12/nxsand/blob/af70da331e9e74ce0d5bd0365e1447f42cfc97d0/shaders/sim_rules_body.glsl#L620-L652)

```glsl
uint simulateBlockCell(ivec2 c) {
    ivec2 rel = c - uPhase;
    ivec2 block = ivec2(
        rel.x >= 0 ? (rel.x / 2) : ((rel.x - 1) / 2),
        rel.y >= 0 ? (rel.y / 2) : ((rel.y - 1) / 2)
    );
    ivec2 origin = block * 2 + uPhase;
    ivec2 local = c - origin;

    if (local.x < 0 || local.x > 1 || local.y < 0 || local.y > 1 ||
        origin.x < 0 || origin.y < 0 ||
        origin.x + 1 >= uGridSize.x || origin.y + 1 >= uGridSize.y) {
        return react(cell(c), c);
    }

    uint v00 = react(cell(origin + ivec2(0, 0)), origin + ivec2(0, 0));
    uint v10 = react(cell(origin + ivec2(1, 0)), origin + ivec2(1, 0));
    uint v01 = react(cell(origin + ivec2(0, 1)), origin + ivec2(0, 1));
    uint v11 = react(cell(origin + ivec2(1, 1)), origin + ivec2(1, 1));

    verticalSwap(v00, v01, origin, 60u);
    verticalSwap(v10, v11, origin + ivec2(1, 0), 62u);
    diagonalSwap(v00, v01, v10, v11, origin, 32u);
    horizontalSwap(v00, v10, origin, 30u);
    horizontalSwap(v01, v11, origin + ivec2(0, 1), 31u);
    verticalSwap(v00, v01, origin + ivec2(0, 1), 64u);
    verticalSwap(v10, v11, origin + ivec2(1, 1), 66u);

    if (local.x == 0 && local.y == 0) return v00;
    if (local.x == 1 && local.y == 0) return v10;
    if (local.x == 0 && local.y == 1) return v01;
    return v11;
}
```

- Lignes 2-7 : Dans quel bloc suis-je ? Le décalage `uPhase` déplace le début des blocs.
- Lignes 10-14 : Au bord du monde il n'y a pas de bloc complet ; la cellule réagit seulement.
- Lignes 16-19 : Lire les quatre cellules et appliquer d'abord la chimie, comme le feu qui se propage.
- Lignes 21-27 : Déplacer les grains : tomber, glisser en diagonale, s'étaler, puis tomber encore.
- Lignes 29-32 : Chaque pixel rend seulement sa cellule. Les trois autres ont calculé les quatre mêmes valeurs et gardent la leur.

Avec des blocs fixes, un grain resterait prisonnier de son carré. Chaque pas fait donc quatre passes, et les frontières des blocs se décalent à chaque fois : (0,0), (1,0), (0,1), puis (1,1). Un grain au bord d'un bloc se retrouve au milieu d'un autre à la passe suivante.

En voici une petite version pour jouer. Versez d'abord de la lave dans l'eau. Décochez ensuite la case sur les bords des carrés, et voyez à quoi servait le décalage.

## Une règle simple pour la chute

Les règles de mouvement sont courtes. Celle-ci fait couler un matériau lourd sous un plus léger, et monter les gaz chauds dans le vide.

[shaders/sim_rules_body.glsl](https://github.com/antoinebou12/nxsand/blob/af70da331e9e74ce0d5bd0365e1447f42cfc97d0/shaders/sim_rules_body.glsl#L541-L558)

```glsl
void verticalSwap(inout uint bottom, inout uint top, ivec2 bottomPos, uint salt) {
    ivec2 topPos = bottomPos + ivec2(0, 1);
    if (isMovable(top) && density(top) > density(bottom) &&
        rand01(bottomPos, salt) < fallChanceAt(top, topPos)) {
        uint t = bottom;
        bottom = top;
        top = t;
        return;
    }
    if (isMovable(bottom) && (bottom == M_FIRE || bottom == M_SMOKE || bottom == M_STEAM ||
        bottom == M_EMBER) &&
        top == M_EMPTY &&
        rand01(bottomPos, salt + 1u) < fallChanceAt(bottom, bottomPos)) {
        uint t = bottom;
        bottom = top;
        top = t;
    }
}
```

- Lignes 2-9 : Si la cellule du haut peut bouger et qu'elle est plus dense, on échange les deux, avec une probabilité propre au matériau. C'est pourquoi certaines choses tombent plus lentement.
- Lignes 10-17 : Le feu, la fumée, la vapeur et les braises vont dans l'autre sens, vers des cases vides seulement.

Comme les règles sont des échanges, un déplacement ne crée ni ne détruit de grain. Seules les réactions changent sa nature. En voici quelques-unes, tirées du fichier `docs/PHYSICS.md` du projet, qui les donne toutes :

| Ce grain | Touche | Et devient |
| --- | --- | --- |
| Eau | Lave | Pierre, ou fumée 12 % du temps |
| Lave | Eau ou glace | Fumée |
| Lave | Sable | Verre |
| Sel | Eau | Rien : il se dissout, peu à peu |
| Bois | Fumée, sans feu | Charbon, lentement |
| Fumée | Glace | Eau |

Personne n'a écrit de règle disant « une croûte se forme sur le sable chaud ». Elle apparaît parce que le verre ne bouge pas et sépare le reste de la lave du reste du sable.

## Un geste du pouce, à l'écran

**Peindre du sable et le voir tomber**

```text
actors: Joueur | Boucle du jeu | Simulation | Écran
Joueur -> Boucle du jeu: Glisse un doigt
Boucle du jeu -> Boucle du jeu: En fait un trait de pinceau
Boucle du jeu -> Simulation: Imprime du sable dans la grille
Boucle du jeu -> Simulation: Lance un pas de quatre passes
Simulation -> Simulation: Lit une texture, écrit l'autre
Boucle du jeu -> Écran: Colore chaque cellule avec une palette
Écran --> Joueur: Le sable tombe
```

La grille existe en deux exemplaires. Chaque passe lit l'un et écrit l'autre, puis on les échange. C'est le principe du ping-pong : aucun pixel ne lit un monde à moitié mis à jour.

![Un menu rond ouvert par-dessus le jeu, avec un point de couleur par matière et le nom de celle qui est choisie au centre](https://antoineboucher.info/CV/blog/projects/notes/nxsand/images/ring.webp "Le menu des matières, tiré de la même vidéo. Il s'ouvre avec X sur la console, ou H sur un ordinateur. La vidéo montre 16 matières, et la version actuelle en a 19.")

*Schéma : Le joueur modifie la grille d'un côté, le rendu ne fait que la lire de l'autre.*

## Ne pas travailler quand rien ne bouge

Un monde immobile consomme de l'énergie pour rien. La simulation suit les tuiles de la grille qui ont changé. Avec le réglage Stable ou Fast, après 30 images calmes, elle arrête d'appliquer les règles jusqu'à ce qu'on peigne ou qu'on charge quelque chose.

*Schéma : Peindre ou charger réveille le monde. Le calme le laisse dormir.*

Il y a aussi des réglages de halo, de mise à l'échelle et de résolution dynamique, pour échanger de la beauté contre de la fluidité sur la portable. Une copie des règles tourne sur le processeur ; elle sert uniquement aux tests, pour vérifier le comportement sans puce graphique.

## Le lancer

Sur une Switch qui exécute déjà du homebrew, copiez `NXSand.nro` d'une version publiée dans `sdmc:/switch/` et lancez-le depuis le Homebrew Menu. Sous Linux, macOS ou WSL avec SDL2, OpenGL ES et FreeType, le README donne :

```bash
git clone https://github.com/antoinebou12/nxsand.git
cd nxsand
make desktop
./build/NXSand
make test
```

Je n'ai pas exécuté ces commandes pour cette page. La version Switch se construit avec `make` et devkitPro.

## Accès et limites

Aucun compte ni réseau n'est nécessaire. Le programme lit ses nuanceurs et ses sons dans son propre paquet et écrit sauvegardes et réglages dans `sdmc:/switch/nxsand/`, ou `./nxsand_save/` sur un ordinateur. On peut aussi importer un petit tampon exporté de The Powder Toy, en JSON ; seuls les types de matériaux sont convertis, pas la pression ni la température.

Les mêmes règles alimentent un nuanceur de fragments et un nuanceur de calcul à partir d'un seul fichier partagé. L'idée vaut la peine d'être reprise : deux versions d'une même physique finiraient par diverger.


