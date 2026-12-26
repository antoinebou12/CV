# Suivre le prix d'une boîte LEGO de 1965 avec Python

> J'ai récupéré les prix de revente d'une boîte LEGO de 1965 et tracé une tendance, puis regardé de près ce qu'étaient les points.

- Page HTML: https://antoineboucher.info/CV/blog/fr/posts/economics-lego-data-science/
- Langue: fr
- Traduction (en): https://antoineboucher.info/CV/blog/posts/economics-lego-data-science/index.md
- Publié: 2024-05-30
- Mis à jour: 2026-12-24
- Tags: LEGO, Data Science, Pandas, Scraping, Playwright
- Auteur: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)



Je collectionne les LEGO et j'écris du Python. Tôt ou tard, j'allais me demander ce que vaut une vieille boîte et si un modèle pouvait en suivre le prix. J'ai construit un outil de collecte, choisi une boîte d'engrenages de 1965 et tracé une tendance jusqu'en 2030. La droite est facile à tracer. Comprendre ce que représentent les points sous la droite a pris plus de temps, et ma lecture du graphique a changé.

## Un catalogue qui grossit sans arrêt

J'ai commencé avec [Rebrickable](https://rebrickable.com/downloads/), qui publie tout son catalogue en fichiers CSV : boîtes, thèmes, pièces, couleurs. Compter les boîtes par année prend une ligne de pandas.

![Diagramme en barres des boîtes LEGO par année de 1949 à 2024, de quelques dizaines à plus de 1 100](https://antoineboucher.info/CV/blog/posts/economics-lego-data-science/images/sets-by-year.png "Boîtes parues par année dans le catalogue de Rebrickable. L'année 2024 était encore en cours.")

Le compte monte à partir de la fin des années 1990 et dépasse 1 000 par an vers 2020. Star Wars est de loin le plus gros thème, avec environ 900 boîtes, devant Friends, un peu sous les 600. Les boîtes grossissent aussi : la moyenne a tourné autour de 100 pièces pendant des décennies avant d'atteindre 300 en 2023.

Un catalogue dit ce qui existe. Il n'a aucune idée de ce que les gens paient pour une boîte scellée trente ans plus tard.

## Les prix se cachaient dans un script

[BrickEconomy](https://www.brickeconomy.com) estime justement cela, boîte par boîte, avec un historique dessiné en graphique. Il n'y a pas de tableau à copier. Les points sont écrits dans un script à l'intérieur de la page, prêts à être tracés par Google Charts.

![Code source d'un script de page, avec des lignes de dates et de prix en dollars canadiens passées à un graphique](https://antoineboucher.info/CV/blog/posts/economics-lego-data-science/images/price-history-script.png "L'historique de prix d'une boîte, dans le script qui dessine son graphique.")

J'ai donc écrit un petit outil de collecte avec Playwright. Il ouvre la page dans un vrai navigateur, lit les balises de script et en extrait les lignes. C'est plus lent qu'une simple requête, mais l'outil voit la page comme un visiteur. Je l'ai lancé sur neuf vieilles boîtes et j'ai enregistré les résultats en CSV.

## Quarante-trois pièces de 1965

La boîte 001-1 s'appelle Gears. Elle est sortie en 1965 sous la marque Samsonite, avec 43 pièces et un prix de détail de 6,68 dollars canadiens. Son historique est long, ce qui en faisait une bonne candidate pour un modèle.

![Page BrickEconomy de la boîte 001 LEGO Samsonite Gears, avec des prix de vente dispersés, une valeur de 265,03 $ CA et un prix de détail de 6,68 $ CA](https://antoineboucher.info/CV/blog/posts/economics-lego-data-science/images/set-001-1-page.png "La page de la boîte 001-1.")

Mon script retirait les symboles de devise et renommait la colonne « USD Value ». Le site m'affichait pourtant des dollars canadiens depuis le début. L'étiquette est toujours fausse sur mes graphiques.

Est ensuite venu le modèle, une simple régression linéaire de la valeur selon la date :

```python
X = df_0011['Date'].map(pd.Timestamp.toordinal).values.reshape(-1, 1)
y = df_0011['USD Value'].values
model = LinearRegression().fit(X, y)
```

![Nuage de points des valeurs de la boîte 001-1 avec une droite de régression rouge et une projection verte en pointillés jusqu'en 2030](https://antoineboucher.info/CV/blog/posts/economics-lego-data-science/images/set-001-1-regression.png "La tendance de la boîte 001-1. L'axe indique USD, les valeurs sont en dollars canadiens.")

La droite gagne environ 6,60 $ CA par an et atteint à peu près 379 $ CA à la fin de 2030. Elle explique 60 % de la variation. Elle affirme aussi que la boîte valait moins 56 $ CA l'année de sa sortie, ce qui rappelle bien ce qu'une ligne droite connaît aux jouets.

Un mot sur ces 60 %. Imaginez qu'on devine le même prix moyen pour toutes les dates et qu'on additionne les carrés des erreurs. Se servir de la droite enlève 60 % de ce total. Ce nombre dit à quelle distance la droite passe des points qu'on lui a donnés. Il ne dit pas si ces points sont justes, et rien non plus sur les années après le dernier.

## Ce qu'étaient vraiment les points

En rouvrant le fichier, deux choses me dérangent plus que la droite.

La première est le dernier point, le plus haut du graphique, à 622,66 $ CA. Il est daté d'août 2024, alors que j'avais récupéré la page en février. La ligne porte la mention « Estimate » : c'est la prévision du site lui-même, et je l'avais donnée à mon modèle comme si quelqu'un avait payé ce prix.

La seconde est l'espacement. De 1974 à 2006, il y a exactement une valeur par année, toujours le premier décembre. Les vraies ventes d'une boîte rare ne suivent pas un tel horaire. Ces points ressemblent eux aussi à des estimations : ma régression décrivait donc surtout le modèle de quelqu'un d'autre.

À partir de 2007, le calendrier compte deux dates par année, le 1er juin et le 1er décembre. Le même fichier contient aussi quelques valeurs à des jours ordinaires, et ce sont elles qui ressemblent à des ventes. Côte à côte, les deux sortes ne racontent pas la même histoire :

| Sur le calendrier régulier | Un jour ordinaire, pas loin |
| --- | --- |
| 1er juin 2016 : 266,51 $ CA | 28 juin 2016 : 67,50 $ CA |
| 1er juin 2018 : 370,14 $ CA | 22 mars 2018 : 108,00 $ CA |
| 1er décembre 2019 : 403,92 $ CA | 22 janvier 2020 : 202,50 $ CA |
| 1er décembre 2020 : 270,35 $ CA | 21 janvier 2021 : 243,00 $ CA |

En juin 2016, la valeur du calendrier était environ quatre fois plus élevée que l'autre, à moins d'un mois d'écart. La différence diminue ensuite. Deux autres jours ordinaires, à la fin de 2023, répètent simplement les 597 $ CA que le site m'affichait en février. Même cette colonne mérite donc un deuxième regard. Le fichier ne dit pas dans quel état était chaque boîte, alors je ne peux pas dire quelle colonne est la plus proche de la vérité. Je peux dire qu'une seule droite à travers les deux fait la moyenne de deux choses différentes.

Voici les 79 points derrière mon graphique, triés selon leur origine probable. Décochez un groupe et regardez 2030 bouger.

Le calcul est juste chaque fois. Les 79 points promettent 379 $ CA pour 2030. Les sept jours ordinaires, seuls, promettent 500 $ CA, et l'ajout des trois lignes qui répètent 597 $ CA double presque ce montant, à 989 $ CA. Aucun de ces nombres ne prédit autre chose que les lignes que j'ai choisies.

Ce mélange a tendu un autre piège, plus loin dans le carnet. Le fichier donne d'abord les jours ordinaires, puis le calendrier : ses lignes ne sont donc pas en ordre de date. Une droite de régression s'en moque, parce qu'elle regarde chaque point séparément. [Une simulation des prix futurs](https://antoineboucher.info/CV/blog/fr/posts/predicting-stock-prices-monte-carlo/), non : la mienne mesurait le pas d'une ligne à la suivante, et l'un de ces pas revenait de 597,24 $ CA en 2023 à 8,31 $ CA en 1974. La [page du projet](https://antoineboucher.info/CV/blog/fr/projects/notes/legostracker/) montre ce que ça donnait sur le graphique.

La valeur actuelle est tout aussi fragile. Mon fichier de février dit 597 $ CA. Sur la page que j'ai capturée pour l'article, la même boîte scellée vaut 265 $ CA. La boîte n'avait pas changé. L'estimation, oui.

## Si je recommençais

Je garderais seulement les lignes aux dates irrégulières, celles qui ressemblent à des ventes, quitte à avoir une dizaine de points plutôt que quatre-vingts. C'est trop peu pour tracer une droite jusqu'en 2030 : sur les sept jours ordinaires, elle dit aussi que la boîte valait moins 1 442 $ CA en 1965. J'enregistrerais la devise à côté de chaque montant, et je relirais la même page chaque mois, puisque le mouvement de l'estimation en dit plus sur la méthode qu'une lecture isolée. Quelques tests de fourchette, comme ceux que j'ai faits sur [un guide salarial](https://antoineboucher.info/CV/blog/fr/posts/salary-guide-2023-results/), signaleraient d'abord les lignes étranges. Et je laisserais la boîte 001-1 en dehors de mes plans de retraite.

*Schéma : Deux questions à poser à chaque ligne avant qu'elle n'atteigne le modèle.*

Les notebooks et l'outil de collecte sont dans [LegosTracker](https://antoineboucher.info/CV/blog/fr/projects/notes/legostracker/). Les graphiques du catalogue s'inspirent d'un [projet sur l'histoire de LEGO](https://github.com/hevalhazalkurt/exploring_the_data_of_LEGO_history), et une version antérieure de ce texte a paru en anglais sur [Medium](https://medium.com/@antoine.boucher012/economics-of-lego-sets-with-data-science-a4ca07d613fb).

