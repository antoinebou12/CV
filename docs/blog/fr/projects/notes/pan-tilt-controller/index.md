# Pan-Tilt-Controller : orienter un support motorisé au clavier

> De petits outils Python 2 qui dirigent une tourelle PTU-46-17.5 par port série, avec une fenêtre, les flèches ou une invite de texte.

- Page HTML: https://antoineboucher.info/CV/blog/fr/projects/notes/pan-tilt-controller/
- Langue: fr
- Traduction (en): https://antoineboucher.info/CV/blog/projects/notes/pan-tilt-controller/index.md
- Publié: 2026-10-23
- Mis à jour: 2026-12-26
- Auteur: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Dépôt: https://github.com/antoinebou12/Pan-Tilt-Controller
- Créé: 2017-04-24. Dernière activité: 2018-07-08 (archivé)
- Commits : 13. Étoiles : 2. Licence : -
- Langages : Python 100%



## Un cou motorisé pour une caméra

Une tourelle pan-tilt est un support motorisé : le « pan » la tourne à gauche et à droite comme quand on fait non de la tête, le « tilt » la bascule comme quand on fait oui. Celle-ci est une PTU-46-17.5, qui reçoit de courtes commandes texte par un câble série. `pp100` veut dire « va à la position horizontale 100 », `tp0` « va à la position verticale 0 ».

Les taper à la main lasse vite. Ce projet de 2017 les enveloppe dans une petite fenêtre.

## Trois portes d'entrée

| Programme | Ce que c'est |
| --- | --- |
| `pantiltcontroller.py` | La fenêtre principale, en PyQt5 : deux champs numériques, OK, Reset, un journal des réponses et une boîte à flèches (Ctrl+O) |
| `PTC-command.py` | Une invite qui transmet chaque ligne tapée et affiche la réponse |
| `old/PTC.py` | Un écran antérieur fait avec Kivy |

*Schéma : Les trois programmes aboutissent au même port série, qu'un seul peut occuper à la fois.*

## Un clic, un petit mouvement

**Cliquer sur le bouton ▶**

```text
actors: Vous | Fenêtre | Port série | Tourelle
Fenêtre -> Port série: Ouvre COM3, envoie la préparation
Port série -> Tourelle: Vitesses, retour au centre, limites
Vous -> Fenêtre: Clic sur ▶ dans la boîte à flèches
Fenêtre -> Fenêtre: Ajoute 5 à la cible horizontale
Fenêtre -> Port série: `pp5`
Port série -> Tourelle: Tourne à la position 5
```

Le programme retient la position demandée. Il ne relit pas où la tourelle se trouve réellement.

## « 100 », c'est loin ?

La tourelle compte en pas de moteur, pas en degrés. Ce modèle tourne d'environ 0,051 degré par pas, ce qui permet de traduire en angles les nombres du code :

| Envoyé par le programme | En degrés, environ |
| --- | --- |
| Un clic sur un bouton fléché, 5 pas | 0,26 |
| `pp100` | 5 |
| `pxu1500` et `pnu-1000`, les limites horizontales | 77 d'un côté, 51 de l'autre |
| `txu585` et `tnu-850`, les limites verticales | 30 d'un côté, 44 de l'autre |

On comprend mieux les deux façons de la conduire. Les flèches servent à viser finement : tourner de 45 degrés avec les boutons demande environ 175 clics. Pour un plus grand mouvement, on tape la position.

Essayez les deux. Pressez ▶ quelques fois, puis envoyez 875 avec OK. Pressez ensuite une flèche. Si vous avez un clavier, comparez le bouton ▲ à la touche haut : la touche envoie deux commandes, et [la raison est plus bas](#twice).

Le programme ne garde que le dernier nombre demandé. Quand on tape une position, ce nombre devient du texte, et les flèches ne marchent plus jusqu'au Reset. Demandez 1600 et le programme y croit, quoi qu'ait fait la tourelle.

## Les flèches du clavier

Un « filtre d'événements » permet à un programme de voir chaque touche avant les composants ordinaires.

[pantiltcontroller.py](https://github.com/antoinebou12/Pan-Tilt-Controller/blob/b565efdf9d3fc83096d18c667b6d7a7e21383377/pantiltcontroller.py#L51-L72)

```python
if event.type() == QEvent.KeyPress:
    #print(event.key())
    if event.key()== 16777235:  # QtCore.Qt.Key_Escape is a value that equates to what the operating system passes to python from the keyboard when the escape key is pressed.
        #print 'up'
        positionTilt = int(positionTilt + 5)
        #print 'tp' + str(positionTilt) + '\r\n'
        ser.write('tp' + str(positionTilt) + '\r\n')
    elif event.key() == 16777237:
        #print 'down'
        positionTilt = int(positionTilt - 5)
        #print 'tp' + str(positionTilt) + '\r\n'
        ser.write('tp' + str(positionTilt) + '\r\n')
    elif event.key() == 16777234:
        #print 'left'
        positionPan = int(positionPan - 5)
        #print 'pp' + str(positionPan) + '\r\n'
        ser.write('pp' + str(positionPan) + '\r\n')
    elif event.key() == 16777236:
        #print 'right'
        positionPan = int(positionPan + 5)
        #print 'pp' + str(positionPan) + '\r\n'
        ser.write('pp' + str(positionPan) + '\r\n')
```

- Lignes 1 : Seules les touches enfoncées sont traitées.
- Lignes 3-7 : 16777235 est le numéro Qt de la flèche haut : la cible verticale monte de 5 et part avec `tp`.
- Lignes 8-12 : Flèche bas : la cible diminue de 5.
- Lignes 13-17 : La flèche gauche fait de même à l'horizontale, avec `pp`.
- Lignes 18-22 : La flèche droite ajoute 5.

À surveiller : les boutons à l'écran sont câblés à l'envers pour le vertical. Le bouton haut retire 5 alors que la touche haut ajoute 5. Vérifiez le sens du mouvement avant de vous fier à l'un ou à l'autre.

## Une touche, deux commandes ou quatre {#twice}

À lire ce code, on dirait qu'une touche envoie une commande. Elle en envoie plus. Le filtre est posé sur toute l'application, et Qt lui montre la même touche à chaque étape. La fenêtre la reçoit d'abord, puis le composant où se trouve le curseur. S'il n'en a pas l'usage, Qt la passe à ses parents, et le filtre l'y voit encore.

J'ai refait la disposition de la fenêtre avec le même filtre, puis pressé chaque flèche une fois :

| Où est le curseur | Touche | Commandes envoyées | Déplacement total |
| --- | --- | --- | --- |
| Dans le champ Pan ou Tilt | Haut ou bas | 4 | 20 pas, environ 1 degré |
| Dans le champ Pan ou Tilt | Gauche ou droite | 2 | 10 pas |
| Dans le journal, sur un bouton ou dans la boîte à flèches | N'importe laquelle | 2 | 10 pas, environ un demi-degré |

Un champ de texte garde gauche et droite pour son propre curseur : ces touches s'arrêtent là. Il n'a pas l'usage de haut et bas, qui vont donc plus loin.

**Une pression sur la touche haut, dans le champ Pan**

```text
actors: Vous | Fenêtre | Champ Pan | Formulaire | Fenêtre principale
Vous -> Fenêtre: Une pression sur la touche haut
Fenêtre -> Fenêtre: Le filtre envoie `tp5`
Fenêtre -> Champ Pan: Transmet la touche
Champ Pan -> Champ Pan: Le filtre envoie `tp10`
Champ Pan -> Formulaire: Pas pour moi
Formulaire -> Formulaire: Le filtre envoie `tp15`
Formulaire -> Fenêtre principale: Pas pour moi
Fenêtre principale -> Fenêtre principale: Le filtre envoie `tp20`
```

La réparation tient en une condition de plus : agir seulement quand la touche atteint le composant qui a le curseur.

```python
if event.type() == QEvent.KeyPress and source is QApplication.focusWidget():
```

Avec cette ligne, chacune des 24 pressions essayées a envoyé une seule commande. Les boutons à l'écran n'ont jamais eu ce problème.

J'ai fait l'essai avec Qt 6.10 et sans moteur, car l'original demande Python 2.7. Qt 5, celui du programme, transmet les touches de la même façon, mais je ne l'ai pas essayé sur cette version.

## Taper une position

[pantiltcontroller.py](https://github.com/antoinebou12/Pan-Tilt-Controller/blob/b565efdf9d3fc83096d18c667b6d7a7e21383377/pantiltcontroller.py#L192-L204)

```python
def buttonClick(self, button):
    global positionPan
    global positionTilt
    if button ==  self.ok:
        panText = self.pan.text()
        tiltText = self.tilt.text()
        panInput = str('pp' + panText)
        tiltInput = str('tp' + tiltText)
        ser.write(panInput + '\r\n')
        ser.write(tiltInput + '\r\n')
        positionPan = panText
        positionTilt = tiltText
        self.textBox()
```

- Lignes 4-7 : Colle les lettres `pp` ou `tp` à ce qui a été saisi. Rien ne vérifie qu'il s'agit d'un nombre.
- Lignes 8-9 : Envoie chaque commande avec la fin de ligne attendue.
- Lignes 10-11 : Retient les valeurs saisies, mais comme du texte : une flèche pressée juste après devrait échouer, car elle y ajoute un nombre.
- Lignes 13 : Lit la réponse après une seconde d'attente et l'ajoute au journal.

## La faire tourner

C'est du vieux code, pour Windows seulement. Il faut Python 2.7, pyserial, PyQt5 et pywin32 (pour la taille de la fenêtre). Le README cite encore Kivy, que seule l'ancienne version utilise. Le port est fixé à COM3 : changez-le dans le code au besoin.

```bash
python pantiltcontroller.py
python PTC-command.py
```

Ce sont les commandes du README. Je n'ai pas lancé les programmes eux-mêmes, et le téléchargement empaqueté qu'il mentionne n'est pas dans le dépôt.

## Avant de brancher des moteurs

- La fenêtre fait bouger le matériel dès son lancement : elle envoie la tourelle à la position 0 sur les deux axes avant tout clic. (Le `rd` qu'elle envoie aussi n'est pas une réinitialisation. Dans la liste de commandes du fabricant, il désactive celle qui se fait à la mise sous tension.) Dégagez l'espace.
- Des limites logicielles sont envoyées au départ, mais les deux programmes ne s'entendent pas : vertical de -850 à 585 dans la fenêtre, de -900 à 900 dans l'invite, avec des noms de commande un peu différents.
- L'exemple du README nomme les limites horizontales à l'inverse du code. Consultez le manuel de la tourelle avant de taper des limites.
- Il n'y a pas de bouton d'arrêt. Gardez l'interrupteur à portée de main.
- Le programme n'a besoin ni de réseau ni de compte, seulement du port série.

Le dépôt est archivé : voyez-le comme la trace d'une façon de parler à cette tourelle, et un point de départ pour un portage en Python 3, où l'écriture série exige des octets.


