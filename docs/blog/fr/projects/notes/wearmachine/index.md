# WearMachine : un banc qui use des échantillons de façon mesurée

> Fichiers CAO, code Arduino et guide de câblage d'un petit banc qui frotte des échantillons sur du papier abrasif pour numériser et mesurer leur usure.

- Page HTML: https://antoineboucher.info/CV/blog/fr/projects/notes/wearmachine/
- Langue: fr
- Traduction (en): https://antoineboucher.info/CV/blog/projects/notes/wearmachine/index.md
- Publié: 2026-11-05
- Mis à jour: 2026-12-25
- Auteur: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Dépôt: https://github.com/ETSim/WearMachine
- Créé: 2025-02-24. Dernière activité: 2026-12-10
- Commits : 26. Étoiles : 0. Licence : MIT
- Langages : C++ 100%



## Pourquoi construire une machine à rayer

Frottez dix échantillons à la main sur du papier abrasif et vous obtiendrez dix résultats différents. Le bras n'appuie et ne bouge jamais deux fois de la même façon. Pour mesurer l'usure, il faut la même pression, la même vitesse et la même distance à chaque fois.

Ce banc s'en charge. Un moteur pas à pas traîne un chariot lesté en va-et-vient sur du papier abrasif. À des distances fixées, on retire l'échantillon et on numérise sa surface avec un capteur GelSight, qui en enregistre le relief. On obtient une suite de cartes de hauteur et de normales de la même zone à mesure qu'elle s'use. Ces mesures appuient ma recherche de maîtrise sur l'usure.

![Le banc : une masse cylindrique brillante sur un support vert, dans un chariot étroit posé sur deux rails de bois au-dessus d'une feuille de papier abrasif brun](https://antoineboucher.info/CV/blog/projects/notes/wearmachine/images/rig-photo.webp "Le banc assemblé. La masse presse le chariot sur le papier abrasif, les rails le gardent droit.")

Il s'adresse à qui veut reconstruire ou adapter le banc : pour étudier l'usure ou le frottement, ou pour comparer une simulation à quelque chose de réel.

## Quatre dépôts, une question

Comment une surface change-t-elle quand quelque chose glisse dessus ? Je l'aborde sous quatre angles.

*Schéma : La flèche pleine représente des données qui existent. Les flèches pointillées comparent des approches, sans lien logiciel.*

- WearMachine, cette page, produit l'usure sur de vrais échantillons.
- [WearSurfacesDatasets](https://antoineboucher.info/CV/blog/fr/projects/notes/wearsurfacesdatasets/) conserve les numérisations et les montre dans un navigateur.
- [WearTrailsExperiments](https://antoineboucher.info/CV/blog/fr/projects/notes/weartrailsexperiments/) calcule où vont le contact et l'usure, sur un sol virtuel.
- [WearBlender](https://antoineboucher.info/CV/blog/fr/projects/notes/wearblender/) montre comment les artistes imitent l'usure sans la calculer.

## Ce que contient le dépôt

| Dossier | Contenu |
| --- | --- |
| `Print/` | fichiers STL à imprimer en 3D |
| `Raw/` | solides STEP modifiables |
| `Drawing/` | contours DXF pour la découpe CNC ou laser, et un gabarit de moule SVG |
| `Picture/` | planches PNG et `Assembly.png` |
| `firmware/` | le programme Arduino et le premier croquis d'essai |
| `docs/` | un guide de montage en français (LaTeX et PDF), un schéma de câblage et des photos |

La station GelSight est un produit commercial : ces fichiers ne servent pas à la construire.

## Un essai du début à la fin

**Un palier de distance**

```text
actors: Vous | Arduino | Moteur | GelSight
Vous -> GelSight: Numérise l'échantillon neuf (la référence)
== échantillon et masse posés sur le chariot
Vous -> Arduino: `run 150`
Arduino -> Arduino: Convertit la distance en allers-retours
Arduino -> Moteur: Envoie une impulsion par pas, aller et retour
Moteur --> Arduino: (aucun retour, on compte les impulsions)
Arduino --> Vous: Affiche `done`, la distance et la durée
Vous -> GelSight: Numérise de nouveau l'échantillon
Vous -> Vous: Note la distance totale et recommence
```

À la fin, toutes les numérisations d'un échantillon sont alignées sur la première : un pixel désigne alors le même point de la surface du début à la fin. Le jeu de données va jusqu'à 8000 mm de glissement.

## À quoi ressemble l'usure

![Un échantillon carré gris avec de longues rayures pâles horizontales, serrées le long des bords du haut et du bas, et un coin ébréché](https://antoineboucher.info/CV/blog/projects/notes/wearmachine/images/worn-sample.webp "Un échantillon après glissement. Toutes les rayures suivent le mouvement du chariot, et les bords en ont reçu plus que le milieu.")

![Quatre cartes de relief colorées de la même zone : la première montre une texture fine et désordonnée, les trois suivantes des crêtes horizontales qui apparaissent au milieu](https://antoineboucher.info/CV/blog/projects/notes/wearmachine/images/normals-scans.webp "La même zone à la 1re, 3e, 5e et 8e numérisation, de gauche à droite puis de haut en bas.")

Ces quatre images sont des cartes de normales. Chaque couleur dit vers où regarde ce petit bout de surface : une zone plate est uniforme, et une rayure se voit comme une ligne claire et une ligne sombre côte à côte. Sur la première numérisation, on ne voit que la texture d'origine. À la troisième, des lignes traversent le milieu dans le sens du glissement. À la huitième, elles forment une large bande, alors que le relief autour est encore celui du départ. C'est pour cela que les numérisations doivent être alignées : sinon, on ne distinguerait pas une nouvelle rayure d'une ancienne qui s'est déplacée.

L'appui est plus doux que les marques le laissent croire. Une masse de 100 g pèse environ 1 N, et les échantillons du jeu de données font 50 sur 40 mm. Répartie sur cette surface, elle exerce à peu près 490 Pa, la pression au fond d'un verre qui contient 5 cm d'eau. C'est la distance qui fait le travail : 8000 mm, ce sont 40 allers-retours d'une course de 100 mm.

## Comment le mouvement est câblé

*Schéma : L'Arduino n'envoie que deux signaux. La puissance du moteur vient d'une alimentation séparée, par le pilote.*

Le moteur fait tourner une vis-mère T8, la tige filetée qu'on trouve dans les imprimantes 3D. Un tour avance le chariot du pas de la vis. Avec 2000 impulsions par tour et un pas de 8 mm, cela fait 250 impulsions par millimètre. À 10 mm/s, l'Arduino envoie une impulsion toutes les 400 microsecondes, et 150 mm prennent 15 secondes.

## Glisser exactement la distance demandée

Le moteur va et revient, donc la distance compte à chaque passe. Une demande tombe rarement sur un nombre entier d'allers-retours. Le programme fait les complets, puis un plus court pour le reste, et termine là où il a commencé.

[firmware/wear_machine/wear_machine.ino](https://github.com/ETSim/WearMachine/blob/48a70c97abe50d7ba0ca7b3af2b32a137de8df81/firmware/wear_machine/wear_machine.ino#L85-L106)

```cpp
void runTest(float distanceMm) {
  printStatus(distanceMm);
  Serial.println(F("running, type any key to stop"));
  unsigned long start = millis();
  unsigned long trips = fullTrips(distanceMm);
  float rest = restMm(distanceMm) / 2.0;
  float slid = 0;
  for (unsigned long t = 0; t <= trips; t++) {
    float len = (t < trips) ? strokeMm : rest;
    if (len <= 0) break;
    for (int dir = 0; dir < 2; dir++) {
      if (!movePass(dir == 0, len)) {
        while (Serial.available()) Serial.read();
        Serial.print(F("stopped after about ")); Serial.print(slid); Serial.println(F(" mm"));
        return;
      }
      slid += len;
    }
  }
  Serial.print(F("done: ")); Serial.print(slid);
  Serial.print(F(" mm in ")); Serial.print((millis() - start) / 1000.0); Serial.println(F(" s"));
}
```

- Lignes 2-3 : Affiche ce que fera l'essai avant tout mouvement : une faute de frappe se voit.
- Lignes 5 : Le nombre d'allers-retours complets.
- Lignes 6 : Le reste est coupé en deux, moitié à l'aller et moitié au retour.
- Lignes 8 : Un tour de boucle de plus traite ce trajet plus court.
- Lignes 10 : S'il ne reste rien, la boucle s'arrête ici.
- Lignes 11-17 : Une passe dans chaque sens. Taper un caractère arrête le moteur et donne la distance des passes terminées.
- Lignes 20-21 : Affiche la distance et la durée réellement écoulée.

Avec une course de 100 mm, `run 450` donne deux allers-retours complets (400 mm) et un dernier de 25 mm dans chaque sens.

La distance ne vaut que ce que valent les deux nombres au début du fichier. Demandez une distance, puis changez le réglage du pilote du moteur sans prévenir le programme.

L'Arduino compte des impulsions et ne voit jamais le chariot : il ne peut pas s'en rendre compte. C'est pourquoi le premier essai se vérifie à la règle : demandez un passage, mesurez-le, et corrigez `PULSES_PER_REV` ou `LEAD_MM`.

## Vue 3D des pièces {#model}

La visionneuse charge les fichiers STL du dépôt, convertis en un seul GLB pour le navigateur. Faites glisser pour tourner, faites défiler ou pincez pour zoomer. Les pièces du rail sont en bleu, les porte-poids en orange, les porte-échantillons GelSight en vert. Les pièces sont posées à plat, pas assemblées. L'écrou T8 est laissé de côté : c'est une pièce du commerce, et son STL pèse à lui seul 6,7 Mo.

Les dimensions sont celles des boîtes englobantes des STL, en millimètres.

| Pièce | Taille | Nombre | Rôle |
| --- | --- | --- | --- |
| `Rail` | 400 × 20 × 6 | 2 | Longs côtés du cadre |
| `Rail_Holder` | 298,5 × 60 × 6 | 2 | Extrémités en C qui tiennent les rails |
| `Pusher` | 268,5 × 15 × 6 | 2 | Traverses du chariot |
| `Rail_Ski` | 58 × 9,8 × 6 | 4 | Patins là où le chariot touche les rails |
| `Seperator` | 43 × 6 × 3,8 | 4 | Découpent le chariot en cinq logements de masse |
| `Holder Berring` | 30 × 25,5 × 25 | 1 | Porte-roulement |
| `nema17bracket_v2` | 80 × 68 × 48 | 1 | Support du moteur |
| `Weight Holder 10g` à `200g` | 40,5 × 40,5 × 4 | 1 chacun | Plaques qui centrent une masse étalon |
| `Weight Holder 500g`, `1000g` | 50 × 50 × 4, 60 × 60 × 9 | facultatif | Plaques pour des masses plus lourdes |
| `30mm` et `40mm Sample Holder` | 40 × 40 × 10, 50 × 50 × 10 | 1 chacun | Tiennent l'échantillon sous le capteur |
| `Benchtop Holder Square` | 128 × 60 × 20 | 1 | Logement carré avec une lèvre courbe |

## Dessins {#drawings}

Ces vues sont recadrées des planches de `Picture/`.

![Dessin isométrique du cadre assemblé : deux rails, une traverse percée de cinq trous de taille croissante et des pattes d'angle arrondies](https://antoineboucher.info/CV/blog/projects/notes/wearmachine/images/assembly-iso.png "`Picture/Assembly.png` : les deux rails, le chariot à cinq ouvertures et les pattes d'angle. Daté de mars 2025, échelle 1:8.")

![Vue de dessus du cadre assemblé avec la traverse et ses cinq trous](https://antoineboucher.info/CV/blog/projects/notes/wearmachine/images/assembly-top.png "Vue de dessus du même assemblage.")

![Dessin isométrique du porte-échantillon carré de paillasse, avec son logement et sa lèvre courbe](https://antoineboucher.info/CV/blog/projects/notes/wearmachine/images/benchtop-holder-iso.png "`Benchtop Holder Square` : le logement et la lèvre courbe à l'extrémité ouverte.")

![Dessin isométrique du porte-poids de 1000 g, une plaque carrée avec un creux rond](https://antoineboucher.info/CV/blog/projects/notes/wearmachine/images/weight-holder-1000g-iso.png "`Weight Holder 1000g` : une plaque carrée de 60 mm avec un creux rond pour la masse.")

![Dessin isométrique du bloc porte-roulement](https://antoineboucher.info/CV/blog/projects/notes/wearmachine/images/holder-berring-iso.png "`Holder Berring` : le porte-roulement.")

## Construire et lancer {#installation}

Ces étapes viennent du README ; je ne les ai pas relancées pour cette page.

1. Découpez les pièces plates du cadre et du chariot dans une plaque de 6 mm (MDF ou contreplaqué) avec les fichiers DXF. Les rails dépassent la plupart des plateaux d'imprimante.
2. Imprimez les petites pièces en PLA à partir de `Print/`.
3. Assemblez le cadre, câblez l'Arduino et le pilote comme ci-dessus, puis téléversez `wear_machine.ino` avec l'IDE Arduino.
4. Réglez `PULSES_PER_REV` et `LEAD_MM` en haut du fichier selon votre pilote et votre vis.
5. Ouvrez le moniteur série à 115200 bauds avec la fin de ligne « Newline » :

```text
stroke 100     length of one pass, mm
speed 10       speed, mm/s
status 150     show steps, round trips and time for 150 mm
run 150        slide 150 mm
```

## Ce qu'il faut, et les précautions

| Il faut | Pour |
| --- | --- |
| Une carte Arduino et un câble USB | Exécuter le programme |
| Un pilote STEP/DIR, un moteur NEMA 17 et une alimentation séparée | Le mouvement |
| Une vis T8 avec écrou et un roulement linéaire | Déplacer le chariot |
| Du papier abrasif P40 à P240 et des masses étalons | L'usure elle-même |
| Une station GelSight Benchtop et son logiciel GSCapture | La numérisation |

Réglez le courant du pilote selon votre moteur et prenez la tension d'alimentation dans les fiches techniques. Gardez les doigts loin du chariot. Le programme ne lit aucun interrupteur de fin de course : il se fie au compte d'impulsions, vérifiez donc à la main que toute la course est libre avant un essai.

## Limites {#limits}

- Le moteur tourne en boucle ouverte. Un blocage ou un pas sauté passe inaperçu.
- Arrêter un essai laisse le chariot là où il est.
- La force et le mouvement ont été enregistrés avec un système de suivi Motive, une jauge de contrainte et une carte d'acquisition National Instruments. Ce code et les détails de fixation ne sont pas dans le dépôt.
- Le guide de montage est en français.
- `Base` n'existe qu'en DXF, et les planches laissent vides les champs de matériau et de tolérances.

## Sources {#sources}

- [README](https://github.com/ETSim/WearMachine/blob/main/README.md)
- [`firmware/wear_machine/wear_machine.ino`](https://github.com/ETSim/WearMachine/blob/main/firmware/wear_machine/wear_machine.ino)
- [`docs/setup-guide.pdf`](https://github.com/ETSim/WearMachine/blob/main/docs/setup-guide.pdf)
- [`Picture/Assembly.png`](https://github.com/ETSim/WearMachine/blob/main/Picture/Assembly.png)


