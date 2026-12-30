# Suggestions de films : par les goûts et par le sens

> Une petite application web qui propose des films de deux façons : selon les gens qui notent comme vous, ou selon le sens d’un titre.

- Page HTML: https://antoineboucher.info/CV/blog/fr/projects/notes/film-suggestions/
- Langue: fr
- Traduction (en): https://antoineboucher.info/CV/blog/projects/notes/film-suggestions/index.md
- Publié: 2026-12-24
- Mis à jour: 2026-12-29
- Auteur: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)



## Pourquoi ce projet

Je l’ai fait en quelques jours, en mai 2024, pour comprendre la **recherche vectorielle**, la technique derrière bien des listes « vous aimerez aussi ». Les films sont un bon sujet, parce qu’on peut juger la réponse soi-même : on sait si une suggestion a du sens.

Un **vecteur** est une liste de nombres qui place une chose sur une carte. Deux choses qui se ressemblent tombent près l’une de l’autre. L’application utilise cette idée de deux façons.

*Schéma : Une application, deux recherches, et une base de données faite pour trouver des voisins.*

## Première façon : les gens qui notent comme vous

Vous dites quels films vous avez aimés ou non. Chaque personne devient un point sur la carte, placé par ses notes. L’application trouve les 20 personnes les plus proches de vous, puis additionne ce qu’elles ont pensé des films que vous n’avez pas notés. Les cinq meilleurs totaux deviennent vos suggestions.

Les notes enregistrées, de 1 à 5, passent d’abord sur une échelle de -1 à 1. Un 5 devient 1, un 3 devient 0 et un 1 devient -1. Une mauvaise note compte alors contre un film, et une note tiède ne compte pas.

Voici un tout petit exemple inventé. Vous avez aimé le film A, mais pas le film B :

| Personne | Film A | Film B | Film C | Proche de vous ? |
| --- | --- | --- | --- | --- |
| Vous | 1 | -1 | pas vu | C’est vous |
| Personne 1 | 1 | -1 | 1 | Oui, mêmes goûts |
| Personne 2 | -1 | 1 | -1 | Non, l’inverse |

La personne 1 est d’accord avec vous et a adoré le film C : le film C est proposé. Personne n’a eu à décrire de quoi parlent les films.

### L’erreur qui donnait quand même de belles réponses

Les notes de la base passent à la nouvelle échelle. Les vôtres, non : la page envoie votre 1 à 5 tel quel. Or 1 reste un nombre positif. Détester un film vous rapprochait donc des gens qui l’ont adoré.

Voici cette recherche refaite sur le fichier public de MovieLens, avec ses 100 000 notes, dans un petit script plutôt que dans l’application. Vous donnez 5 étoiles à *Fargo* et 1 étoile à *Independence Day* :

| | Vos notes de 1 à 5, telles quelles | Vos notes sur la nouvelle échelle |
| --- | --- | --- |
| Les 20 personnes trouvées | Toutes ont aimé *Independence Day* | Toutes lui ont donné une mauvaise note |
| Suggestion 1 | *Star Wars* | *The Shawshank Redemption* |
| Suggestion 2 | *Return of the Jedi* | *Pulp Fiction* |
| Suggestion 3 | *Contact* | *The Godfather* |

Les deux colonnes proposent des films crédibles : rien à l’écran ne trahit l’erreur. On la voit seulement en regardant qui sont les 20 personnes. La correction consiste à passer vos notes à la même échelle avant de chercher.

La même erreur tient dans un groupe de huit personnes. Vous avez adoré *Titanic* et détesté *Alien*. Regardez qui arrive en tête, puis décochez la case.

Le calcul est juste dans les deux cas. Seul le sens du 1 change : « j’ai détesté » devient « un point de plus ».

## Que valent les suggestions ? {#measured}

Avoir l’air crédible n’est pas une mesure. Le fichier de MovieLens en permet une : on peut mettre de côté dix notes de chaque personne. J’ai donné tout le reste aux mêmes calculs, demandé cinq films par personne, puis compté combien se trouvaient parmi les films cachés que cette personne avait aimés, avec 4 ou 5 étoiles. Cela fait 943 personnes et 4 715 suggestions.

| Comment les cinq films sont choisis | Films cachés et aimés | Personnes avec au moins un |
| --- | --- | --- |
| Le hasard | 0,3 % | 1 % |
| Les mêmes films très aimés pour tout le monde | 8,9 % | 35 % |
| L’application telle qu’elle est écrite | 12,4 % | 48 % |
| Avec l’erreur d’échelle corrigée | 12,2 % | 46 % |
| Corrigée, et chaque liste divisée par sa longueur | **18,5 %** | **61 %** |

Ces nombres semblent bas parce que chaque personne cache seulement dix films. Une suggestion en dehors de ces dix peut quand même être bonne, mais personne ne peut le dire. Les lignes servent à se comparer entre elles.

Elles m’ont réservé deux surprises :

- **L’erreur se voit à peine.** Seulement 17 % des notes du fichier sont un 1 ou un 2 : en moyenne, peu de gens en souffrent. Elle donne quand même les mauvais voisins à qui dit ce qu’il déteste, comme le montre la démo.
- **La vraie faiblesse était ailleurs.** L’application compare des sommes, et une personne qui a noté 500 films a plus à additionner. Les gens choisis avaient noté 287 films en moyenne, contre 96 pour l’ensemble. Une personne très active était la « voisine » de 847 autres sur 942. Diviser chaque liste par sa longueur, ce que fait la **similarité cosinus**, donne plus de poids aux goûts qu’à l’activité : les gens choisis ont alors noté 119 films en moyenne.

### Trop peu de films, trop de voisins

Avec un seul film, « les 20 personnes les plus proches » ne veut presque rien dire. Voici combien de gens partagent la meilleure note possible, quand un visiteur adore ces films l’un après l’autre :

| Films adorés jusqu’ici | Personnes à égalité en tête |
| --- | --- |
| *Star Wars* | 325 |
| + *Fargo* | 103 |
| + *Titanic* | 25 |
| + *Alien* | 9 |
| + *Toy Story* | 6 |

L’application en garde 20. Jusqu’au troisième film, le choix entre égaux revient à la base de données, pas à vos goûts. Demander cinq films avant de suggérer quoi que ce soit coûterait peu et aiderait beaucoup.

## Deuxième façon : des titres au sens proche

Vous tapez un titre ou quelques mots. Un modèle de langage transforme le texte en 384 nombres qui résument son sens, puis l’application cherche les films aux nombres les plus proches. Les mots n’ont pas à être les mêmes, seul leur sens compte.

**Demander des films proches d’un titre**

```text
actors: Vous | Application | Modèle de langage | Base vectorielle
Vous -> Application: Un titre ou quelques mots
Application -> Application: Enlève la ponctuation et les petits mots
Application -> Modèle de langage: Les mots qui restent
Modèle de langage --> Application: 384 nombres
Application -> Base vectorielle: Qu’y a-t-il près de ce point ?
Base vectorielle --> Application: Les 20 films les plus proches
Application --> Vous: Les cinq premiers, avec leur note
```

## Les données

Les notes viennent de [MovieLens](https://grouplens.org/datasets/movielens/), un jeu de données public fait pour la recherche par l’Université du Minnesota. Le projet sait aussi charger les fichiers publics d’IMDb, pour les acteurs, les réalisateurs et les genres.

On crée un compte et on peut garder une liste de films. Il faut être connecté pour avoir des suggestions, et chaque liste appartient à un seul compte.

## Ses limites

- Sur MovieLens, la recherche par le sens connaît seulement le titre et la date de sortie, pas l’histoire. Elle trouve des titres semblables plus que des histoires semblables. Ajouter des résumés serait la première amélioration.
- La première façon additionne des notes : un film vu par beaucoup de monde part donc avec un avantage. *Star Wars* et *Pulp Fiction* reviennent pour des goûts très différents.
- Un film que personne n’a noté ne peut jamais sortir de la première façon. C’est le problème classique du **démarrage à froid**.
- C’était un projet d’apprentissage de quelques jours, pas un service. Il n’est pas en ligne. Les mesures plus haut viennent d’un petit script qui fait les mêmes calculs, pas de l’application, et ne couvrent pas la recherche par le sens.

Je raconte ce que j’ai appris sur ce type de recherche dans [Trouver des films similaires, et ce que cache un score](https://antoineboucher.info/CV/blog/fr/posts/vector-databases-similar-movies/).

## En bref

| | |
| --- | --- |
| Période | Mai 2024 |
| Langage | Python |
| Outils principaux | FastAPI pour le site, Qdrant pour les vecteurs, MongoDB pour les comptes et les films, un modèle de phrases MiniLM |
| Où il tourne | Sur un ordinateur, avec Docker |

