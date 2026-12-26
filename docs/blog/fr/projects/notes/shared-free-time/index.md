# Temps libre en commun : comparer deux horaires

> Compare deux calendriers et donne les moments où les deux personnes sont libres, sur ordinateur, dans un navigateur ou un terminal.

- Page HTML: https://antoineboucher.info/CV/blog/fr/projects/notes/shared-free-time/
- Langue: fr
- Traduction (en): https://antoineboucher.info/CV/blog/projects/notes/shared-free-time/index.md
- Publié: 2026-12-24
- Mis à jour: 2026-12-26
- Auteur: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)



## Pourquoi ce projet

« T’es libre quand ? » prend souvent dix messages. Les deux réponses se trouvent déjà dans deux calendriers. Ce projet les pose sur la même grille de la semaine et montre les espaces vides qu’ils ont en commun.

Je l’ai commencé en 2018 : un programme de bureau avec une grille à remplir à la main. J’y suis revenu en 2026 pour lire de vrais calendriers exportés, et pour ajouter une petite page web et une commande.

## Toute l’idée tient dans une grille

Une semaine devient sept colonnes de 48 cases, une par demi-heure. Cela fait 336 cases, chacune occupée ou libre. Deux personnes sont libres ensemble quand la même case est libre sur les deux grilles.

Les calendriers suivent rarement les demi-heures. Un événement remplit donc toutes les cases qu’il touche. Un cours de 9 h 10 à 10 h 05 prend trois cases, de 9 h à 10 h 30 :

| Case | 8 h 30 | 9 h | 9 h 30 | 10 h | 10 h 30 |
| --- | --- | --- | --- | --- | --- |
| Vous | libre | occupé | occupé | occupé | libre |
| Votre ami | occupé | occupé | libre | libre | libre |
| **Libres ensemble** | non | non | non | non | **oui** |

Arrondir ainsi peut cacher dix minutes libres. Mais on ne propose jamais une demi-heure qu’un événement touche, et c’est cette erreur-là qui compte.

Les cases libres voisines sont ensuite réunies : on lit « de 13 h à 17 h », pas huit demi-heures. Essayez : marquez une heure comme occupée et regardez le plus long moment en commun se déplacer.

*Schéma : Ce qui arrive à chaque événement avant de comparer les deux semaines.*

## Trois façons de s’en servir

*Schéma : Tout le monde lit les calendriers et remplit la grille de la même façon. Seule la dernière étape change.*

- **Sur l’ordinateur**, deux semaines sont côte à côte. On clique une case pour la marquer occupée, on ajoute un titre, on annule, on surligne ce qui se chevauche.
- **Dans un navigateur**, on choisit deux fichiers de calendrier et un fuseau horaire. La page donne les moments libres, jour par jour.
- **Dans un terminal**, une commande compare deux fichiers, ce qui est pratique dans un script.

La page web et la commande font le même test strict : elles sont toujours d’accord. La fenêtre garde sa comparaison de 2018, qui demande si deux cases sont dans le même état. Deux cases occupées sont aussi « dans le même état », alors elle peut surligner une heure où personne n’est libre. Pour choisir une heure de rencontre, fiez-vous à la page web ou à la commande.

**Comparer deux calendriers dans le navigateur**

```text
actors: Vous | Page web | Serveur
Vous -> Page web: Deux fichiers et un fuseau horaire
Page web -> Serveur: Envoie les fichiers
Serveur -> Serveur: Place chaque événement sur une grille
Serveur -> Serveur: Garde les cases libres sur les deux
Serveur -> Serveur: Réunit les cases voisines
Serveur --> Page web: Lundi, 13 h à 15 h 30, et ainsi de suite
Page web --> Vous: La liste du temps libre en commun
```

## Une semaine dans le terminal

J’ai inventé deux calendriers, celui de Sam et celui de Léa, et je les ai donnés à la commande. Chaque caractère vaut une demi-heure, de minuit à gauche jusqu’à minuit à droite. Un `#` veut dire qu’au moins une des deux personnes est occupée.

```text
compare sam.ics lea.ics --tz America/Montreal --grid

Mon  ................########..########..............
Tue  ................########....###.................
Wed  ................########...#####................
Thu  ................####################............
Fri  ................########........................
Sat  ................................................
Sun  ................................................
```

Au-dessus de la grille, la commande écrit la même chose en mots. Pour le lundi, elle donne de 0 h à 8 h, de 12 h à 13 h et de 17 h à minuit.

Regardez le mardi. Léa a un rendez-vous de 14 h 10 à 15 h 05, et les trois `#` couvrent de 14 h à 15 h 30. C’est l’arrondi de tantôt, sur un vrai essai.

Deux choses surprennent la première fois :

- **Les nuits comptent comme libres.** L’outil connaît vos calendriers, pas votre sommeil. C’est à vous de sauter les huit premières heures.
- **Sans `--tz`, les heures sont en temps universel.** L’heure du dîner du lundi devient alors 17 h à 18 h, car Montréal a cinq heures de retard en hiver. Le moment est le même, seule son étiquette a changé. Qui la lit comme une heure locale manquera la rencontre.

## Ce qu’il lit et ce qu’il garde

Il lit les fichiers ICS, le format qu’exportent Google Agenda et la plupart des calendriers. Le programme de bureau ouvre aussi de simples tableaux CSV et enregistre ses propres semaines. Il ne demande jamais l’accès à votre compte : vous choisissez le fichier à partager. La version web lit les deux fichiers pour répondre, et son code ne les enregistre pas.

## Ses limites

- La comparaison se fait entre deux personnes. Pour un groupe, il faudrait comparer le résultat avec une troisième semaine, et ainsi de suite.
- Tous les événements tombent sur une seule semaine type. Un rendez-vous chez le dentiste du printemps dernier bloque encore sa case du mardi. Mieux vaut donc exporter une période récente.
- Un événement qui se répète ne compte que le jour de sa première date. Un cours tous les mardis, ça va. Un cours du lundi et du mercredi, écrit comme un seul événement, ne bloque que le lundi.
- Un événement marqué « libre » dans votre calendrier est ignoré, et un événement d’une journée remplit toute la journée.

## En bref

| | |
| --- | --- |
| Période | Décembre 2018, repris jusqu’en avril 2026 |
| Langage | Python |
| Outils principaux | PyQt5 pour le bureau, FastAPI pour la page web, icalendar pour lire les calendriers |
| Vérifications | Tests automatiques de la grille, des fichiers et de la commande |

