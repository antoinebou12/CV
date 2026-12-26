# Simuler Apple et Microsoft avec Monte Carlo, puis vérifier

> Un modèle Monte Carlo entraîné sur les prix d'avant 2023, jugé par 2023, et un écart de 7 % qui cachait une erreur de calendrier.

- Page HTML: https://antoineboucher.info/CV/blog/fr/posts/predicting-stock-prices-monte-carlo/
- Langue: fr
- Traduction (en): https://antoineboucher.info/CV/blog/posts/predicting-stock-prices-monte-carlo/index.md
- Publié: 2024-05-14
- Mis à jour: 2026-12-24
- Tags: Python, Finance, Monte Carlo, Backtesting
- Auteur: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)



Prédire un prix précis en bourse, c'est presque toujours se tromper. J'ai donc essayé de prédire une fourchette. J'ai donné à une simulation Monte Carlo les prix d'Apple jusqu'à la fin de 2022, je lui ai caché 2023, puis j'ai comparé. La moyenne est tombée à 7 % du vrai prix, ce qui sonnait mieux que ce ne l'était.

## Cacher une année au modèle

Le principe est un test sur données réservées. Tout ce qui précède le 1er janvier 2023 sert à apprendre, et tout ce qui suit reste sous clé jusqu'à la fin. Je l'ai fait avec Apple, puis avec Microsoft.

*Schéma : Le vrai 2023 n'entre qu'à la toute fin : la simulation ne peut pas apprendre de la réponse.*

![Cours de clôture d'Apple, d'Alphabet et de Microsoft de 2022 au début de 2024, avec un changement de couleur en janvier 2023](https://antoineboucher.info/CV/blog/posts/predicting-stock-prices-monte-carlo/images/three-stocks-2023-split.png "Apple, Alphabet et Microsoft autour de la coupure. Les trois ont baissé en 2022 et monté en 2023.")

Le graphique montre pourquoi le test est difficile. Les trois titres ont passé 2022 à descendre et 2023 à remonter : un modèle qui ne connaît que le passé n'a aucun indice du virage.

## Mille Apple possibles

Le modèle est volontairement simple. On prend les rendements logarithmiques quotidiens de la période d'entraînement, on garde leur moyenne et leur volatilité, puis on tire un rendement au hasard pour chaque jour à venir et on multiplie. Répété mille fois, l'exercice donne mille années possibles.

La volatilité dit à quel point les mouvements quotidiens varient : un titre calme en a peu, un titre nerveux en a beaucoup. Trois jours faits à la main montrent le mécanisme. Partons de 100 $, avec un mouvement moyen de 0,08 % par jour et une volatilité de 2 %, deux chiffres inventés pour l'exemple. Chaque jour tire un nombre dans une courbe en cloche, le plus souvent entre −2 et 2 :

| Jour | Tirage | Mouvement du jour | Prix |
| --- | ---: | ---: | ---: |
| 1 | +1,0 | +2,08 % | 102,10 $ |
| 2 | −0,5 | −0,92 % | 101,17 $ |
| 3 | +0,2 | +0,48 % | 101,65 $ |

D'autres tirages auraient donné une autre trajectoire. Les mouvements sont des rendements logarithmiques : c'est pourquoi la première journée finit à 102,10 $ et non à 102,08 $.

Voici 400 années inventées, tirées de cette façon. Faites passer les jours de 250 à 364 et regardez de combien l'éventail s'élargit : cette différence reviendra plus loin dans l'article.

```python
# Simplifié à partir du notebook
log_returns = np.log(prices[1:] / prices[:-1])
drift = log_returns.mean() - 0.5 * log_returns.var()
volatility = log_returns.std()

future = np.zeros((days, paths))
price = prices[-1]
for t in range(days):
    shocks = drift + volatility * norm.ppf(np.random.rand(paths))
    price = price * np.exp(shocks)
    future[t] = price
```

La ligne `drift` contient une petite erreur. Une moyenne de rendements logarithmiques tient déjà compte de la volatilité, et ce code la retire une deuxième fois, ce qui tire toutes les trajectoires un peu vers le bas. Je l'ai laissée telle quelle, parce que les résultats plus bas viennent d'elle. Dans la démo ci-dessus, la case à cocher active ou retire cette deuxième soustraction.

![Deux graphiques du cours d'Apple avec des éventails gris de trajectoires simulées, l'un à partir de janvier 2023 et l'autre de janvier 2024](https://antoineboucher.info/CV/blog/posts/predicting-stock-prices-monte-carlo/images/aapl-monte-carlo-fans.png "À gauche : entraînement sur les prix d'avant 2023, avec le vrai 2023 en orange. À droite : entraînement sur les seuls prix depuis janvier 2023, projetés jusqu'en janvier 2025.")

Le graphique de gauche est le test. La ligne orange, le vrai 2023, reste dans l'éventail gris toute l'année. Celui de droite vient du même code, entraîné seulement sur ce qui suit janvier 2023. Comme il n'avait vu qu'une bonne année, il attendait Apple à 346 $ en moyenne en janvier 2025. Seule la fenêtre d'historique avait changé, ce qui en dit long sur la part de la prévision qui vient des données d'entrée.

## Le verdict de 2023

Pour le 29 décembre 2023, le prix moyen simulé d'Apple était de 206,63 $. La clôture réelle était de 192,53 $, soit un écart de 14,10 $ ou 7,32 %. Mon notebook affichait fièrement « Model accuracy: 92.68% », ce qui n'est que 100 moins l'erreur et ne veut rien dire comme note.

Une exécution plus tardive couvrait les deux titres et comparait la trajectoire moyenne à la clôture du 9 février 2024. Apple : 177,35 $ simulés contre 188,85 $, soit 6 % trop bas. Microsoft : 317,63 $ contre 420,55 $, soit 24 % trop bas.

![Historique du cours de Microsoft avec un large éventail gris de trajectoires simulées et le vrai cours de 2023 qui passe au-dessus de la moyenne en pointillés](https://antoineboucher.info/CV/blog/posts/predicting-stock-prices-monte-carlo/images/msft-forecast-2024.png "Microsoft : le vrai cours, en pointillés orange, s'éloigne de la moyenne simulée mais reste dans l'éventail.")

Une volatilité mesurée avant 2023 ne peut pas savoir que le marché s'apprête à réévaluer une entreprise. L'éventail était assez large pour contenir ce qui s'est passé. C'est son milieu qui était au mauvais endroit.

## Des jours comptés en trop

En relisant le notebook, j'ai trouvé une erreur en ma faveur. Le modèle apprend sur des jours de bourse, les seuls qui ont un prix. J'ai ensuite simulé 364 pas et je les ai posés sur 364 jours de calendrier. Or le marché a été ouvert 250 jours en 2023 : la simulation avait donc vécu presque un an et demi de bourse quand je l'ai comparée à une année réelle.

La même croissance moyenne appliquée sur 250 pas donne environ 179 $ plutôt que 206 $. L'écart reste autour de 7 %, mais il change de signe : trop optimiste devient trop pessimiste. Un chiffre flatteur peut tomber juste pour une mauvaise raison.

## À quoi sert l'éventail

Je garderais la simulation et j'arrêterais de citer sa moyenne. Ce qui sert, c'est la largeur : jusqu'où le prix pourrait dériver si la volatilité restait la même et si rien de surprenant n'arrivait. Les deux hypothèses tombent régulièrement, puisque la volatilité arrive par vagues et que les jours de résultats font sauter les prix.

Je vérifierais d'abord que les dates sont en ordre, parce que c'est là que [la même méthode a déraillé sur un ensemble LEGO](https://antoineboucher.info/CV/blog/fr/posts/economics-lego-data-science/). Je referais aussi le test à partir de nombreuses dates de départ, en comptant combien de fois le vrai prix tombe entre le 5e et le 95e percentile. Une année et deux titres ne suffisent pas pour trancher. C'est le même piège que de [lire le haut d'un palmarès de backtests](https://antoineboucher.info/CV/blog/fr/posts/batchbacktesting-engine/), et comme cet article-là, celui-ci parle de méthode : il ne conseille d'acheter aucun des deux titres.

Cette bande est facile à imaginer. On trie les mille prix simulés pour une même journée, on écarte les 50 plus bas et les 50 plus hauts, et on garde les 900 du milieu. Si le modèle évalue bien son incertitude, le vrai prix devrait tomber dans la bande environ neuf fois sur dix.

Les [notebooks de MarkokChainMonteCarlo](https://antoineboucher.info/CV/blog/fr/projects/notes/markokchainmontecarlo/) contiennent le code. La suite logique serait l'approche de Landauskas et Valakevičius, dont l'[article de 2011](https://ojs.mruni.eu/ojs/intellectual-economics/article/view/817) estime la forme de la distribution des prix à partir des données et tire dedans, là où ma version suppose une courbe en cloche. Une version antérieure de ce texte a paru en anglais sur [Medium](https://medium.com/@antoine.boucher012/predicting-stock-prices-with-monte-carlo-simulations-0884ef32c35b).

