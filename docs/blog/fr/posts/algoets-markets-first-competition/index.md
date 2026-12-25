# Des soirées Python à une compétition boursière sur le campus

> AlgoÉTS, le club de trading de l'ÉTS, a commencé par des ateliers Python. Sa première compétition MarkÉTS a réuni plus de 170 participants.

- Page HTML: https://antoineboucher.info/CV/blog/fr/posts/algoets-markets-first-competition/
- Langue: fr
- Traduction (en): https://antoineboucher.info/CV/blog/posts/algoets-markets-first-competition/index.md
- Publié: 2026-01-05
- Mis à jour: 2026-12-24
- Tags: AlgoÉTS, MarkÉTS, Trading, ÉTS, Formation
- Auteur: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)



Un club étudiant de trading attire deux types de personnes : celles qui programment sans avoir jamais lu un graphique boursier, et celles qui suivent le marché sans avoir jamais ouvert un terminal. J'ai été président d'[AlgoÉTS](https://github.com/AlgoETS), le club de trading algorithmique de l'ÉTS à Montréal, de janvier 2023 à janvier 2025. Voici comment le club est passé d'ateliers Python communs aux deux groupes à une compétition ouverte à tout le campus, sur une plateforme bâtie par des étudiants.

## Trois soirées de Python

Nous avons commencé l'automne 2023 par des ateliers. L'affiche promettait de la programmation et de la finance, nommait sept programmes, du génie logiciel au génie mécanique, et annonçait trois soirées de 17 h 30 à 19 h : deux sur Python et les données, une sur l'analyse d'un titre.

![Affiche d'AlgoÉTS avec trois soirées d'atelier : Python en science des données les 21 et 27 septembre, analyse de stock le 5 octobre](https://antoineboucher.info/CV/blog/posts/algoets-markets-first-competition/images/workshop-poster.png "L'affiche des ateliers. Le code QR menait au Discord du club.")

Le premier risque d'un atelier pour débutants, c'est de passer la soirée à installer Python. Le [matériel](https://github.com/AlgoETS/Workshop1) s'ouvre donc dans Google Colab autant que sur un portable, et l'installation a ses propres notebooks, dont personne n'a besoin pour commencer. Les neuf notebooks suivent ensuite un seul chemin : les bases du langage, un appel à une API, le nettoyage de la réponse avec pandas, puis les graphiques.

![Écran d'une salle de cours affichant le logo d'AlgoÉTS et le titre Python 101, science des données](https://antoineboucher.info/CV/blog/posts/algoets-markets-first-competition/images/python-101-screen.png "La diapositive d'ouverture de Python 101.")

## Un graphique pour finir

Chaque étape mène au même petit projet. On demande l'historique du cours d'Apple, on le met en tableau, on calcule des moyennes mobiles exponentielles de 9 à 200 jours et on les trace par-dessus le cours de clôture.

*Schéma : Chaque notebook construit une boîte. Une copie enregistrée des prix sauve la soirée quand l'API ne répond pas.*

```python
df['EMA_20'] = df['close'].ewm(span=20, adjust=False).mean()
```

Cette ligne est assez courte pour qu'un débutant se l'approprie, et elle amène de bonnes questions. Les dates sont-elles dans le bon ordre ? Pourquoi la courbe de 200 jours réagit-elle si tard ? Et si on essayait une autre entreprise ? J'avais suivi cette dernière question quelques mois plus tôt : une même règle de moyennes mobiles, lancée sur des centaines de titres, est devenue nos [backtests par lots](https://antoineboucher.info/CV/blog/fr/posts/batchbacktesting-engine/).

Une moyenne mobile exponentielle est une moyenne qui avance avec le temps et se fie davantage aux jours récents. Avec une portée de 20, le prix du jour compte pour 2/21, un peu moins de 10 %, et la moyenne de la veille garde le reste. Si la moyenne était à 100 et que le prix ferme à 110, la nouvelle moyenne est d'environ 100,95. Avec une portée de 200, le même saut ne la déplace que de 0,10. Voilà pourquoi la courbe de 200 jours a l'air endormie.

![Cours de clôture d'Apple de septembre 2018 à septembre 2023 avec sept moyennes exponentielles, de celle sur 9 jours qui colle au prix à celle sur 200 jours, en gris, loin derrière](https://antoineboucher.info/CV/blog/posts/algoets-markets-first-competition/images/ema-chart.webp "Le graphique terminé, tel qu'enregistré dans le notebook. Plus la moyenne est longue, plus elle traîne.")

Le début de 2023 montre le retard. Le prix a touché son creux, 125,02 $, le 5 janvier. La moyenne sur 20 jours est repartie à la hausse le 11 janvier, et celle sur 200 jours seulement au début de février, quand le prix remontait déjà depuis un bon moment.

## Il manquait un marché

Un notebook apprend à lire un prix. Il n'oblige à prendre aucune décision. Pour cela, il faut un marché, d'autres joueurs et quelque chose à perdre, ne serait-ce qu'un rang.

Les morceaux sont arrivés un à un. En 2023, j'ai écrit un [client Python pour le jeu boursier de MarketWatch](https://antoineboucher.info/CV/blog/fr/posts/marketwatch-python-trading/), et en 2024 nous avons ouvert [Simulateur](https://antoineboucher.info/CV/blog/fr/projects/notes/simulateur/), un jeu en Django avec des entreprises fictives. Dépendre du site de quelqu'un d'autre a une limite évidente : il peut fermer la porte. Une plateforme qui appartient au club peut être réparée par le club.

| Quand | Ce que nous avions | Ce qu'on pouvait pratiquer |
| --- | --- | --- |
| Printemps 2023 | Le client MarketWatch | Envoyer un ordre depuis un script |
| Automne 2023 | Les ateliers Python | Lire un prix et le tracer |
| 2024 | Simulateur | Négocier dans un jeu géré par le club |
| Bilan en janvier 2026 | La première compétition MarkÉTS | Décider, face au reste de l'école |

## Quatre mois sur MarkÉTS

MarkÉTS est cette plateforme, développée et maintenue par des étudiants. Sa première compétition était aussi le premier concours de négociation fictive ouvert à toute l'ÉTS. Elle a duré près de quatre mois, avec de l'argent virtuel et un classement.

![Des gens assis dans une salle sombre aux murs vitrés pendant une soirée d'AlgoÉTS](https://antoineboucher.info/CV/blog/posts/algoets-markets-first-competition/images/evening-audience.png "Une soirée d'AlgoÉTS.")

Le club a publié le bilan en janvier 2026 : 4 154 ordres exécutés par plus de 170 participants, des rendements proches de 60 % en tête du classement et plus de 99 % de disponibilité. L'ÉTS et FÉRIQUE étaient partenaires, et dix participants ont gagné.

La négociation fictive est un exercice avec de l'argent virtuel : on passe un ordre d'achat ou de vente, la plateforme l'enregistre, et aucune vraie action ne change de mains. Les chiffres se lisent mieux par personne et par jour. 4 154 ordres, c'est environ 24 par participant. Sur quatre mois, 99 % de disponibilité laisse place à environ 29 heures de panne au total.

Le chiffre que je préfère est un autre. L'équipe a livré plus de 15 fonctionnalités et améliorations pendant que la compétition roulait, avec de vrais utilisateurs qui attendaient que leurs ordres passent. C'est beaucoup plus proche d'un emploi en logiciel que n'importe quel travail de session, et six nouveaux développeurs se sont joints au club en chemin, ce qui l'a porté à 20 membres.

## Ce qu'un classement ne dit pas

Un classement dit qui a fini premier. Il ne dit pas pourquoi. Les bonnes décisions et la chance arrivent dans la même colonne, et une seule manche ne suffit pas à les séparer. Le piège n'est pas propre à MarkÉTS. Il attend dans tous les concours, et dans toutes les [listes de backtests](https://antoineboucher.info/CV/blog/fr/posts/batchbacktesting-engine/), où la meilleure de nombreuses règles a toujours l'air brillante.

Une compétition inventée le rend visible. Aucune de ces équipes ne sait quoi que ce soit, et chacune lance une pièce tous les jours. Regardez la gagnante, puis jouez la deuxième manche.

Les dix premières se dispersent dans la foule, parce qu'il n'y avait rien à répéter. Ajoutez maintenant l'équipe qui a raison 55 jours sur 100. Sur 80 jours, elle se perd le plus souvent parmi les chanceuses. Sur 1 000 jours, elle est souvent près de la tête. C'est un bon argument pour une longue compétition, et pour en tenir une deuxième.

## Ce que j'en ai gardé

Comme président, je m'occupais de l'infrastructure et du site du club ainsi que de ses projets de trading et de données. J'en retiens un ordre des choses. Enseigner quelque chose d'assez petit pour être terminé en une soirée, puis donner aux gens un endroit où ça compte. Un notebook suffit pour la première moitié, et un classement est une bonne réponse à la seconde.

Pour la suite, le club a annoncé d'autres travaux sur la plateforme, des stratégies fondées sur l'apprentissage automatique et de nouveaux concours. Le bilan complet est sur [LinkedIn](https://www.linkedin.com/feed/update/urn:li:ugcPost:7413919859903938561/).

