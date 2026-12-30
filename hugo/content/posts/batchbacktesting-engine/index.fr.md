---
title: "Mon palmarès de backtests brillait, la médiane beaucoup moins"
date: 2024-05-30T15:00:00-04:00
lastmod: 2026-12-29T12:00:00-05:00
description: "Une règle EMA sur 502 titres du S&P 500 et des cryptos : un top 5 autour de +200 % et un titre médian qui perd 17 %."
translationKey: batchbacktesting-engine
topic: ai-data
post_kind: article
tags: ["Python", "Trading", "Backtesting", "Crypto", "Stocks"]
images: ["images/ema-top-five.png"]
image_alt: "Deux graphiques en barres : les cinq meilleurs rendements de la règle EMA, tous proches de 200 % ou au-dessus, à côté de la simple conservation des mêmes titres"
show_hero: false
aliases:
  - "/posts/experimentation-indicateurs-backtesting/"
  - "/posts/multiple-indicators-backtesting/"
---

Une règle de moyennes mobiles qui a l'air futée sur un graphique ne prouve pas grand-chose. À AlgoÉTS, le club de trading algorithmique de l'ÉTS, j'ai donc lancé la même règle sur tous les titres du S&P 500 et sur une liste de cryptomonnaies. Le haut du classement affichait des rendements proches de 200 %. Le reste du fichier racontait autre chose, et c'est maintenant par là que je commence.

<!--more-->

## Un seul titre, c'est trop facile

Le point de départ : un titre, un indicateur et un graphique. La règle achète quand la moyenne mobile exponentielle (EMA) sur 20 jours passe au-dessus de celle sur 80 jours, et vend à découvert au croisement inverse. Chaque position a un stop à 10 % et un objectif de gain à 25 %.

Vendre à découvert, c'est parier sur une baisse : on emprunte des actions, on les vend maintenant et on les rachète plus tard, moins cher si on a vu juste. Sur une action à 100 $, les deux paris donnent ceci :

| Pari | Stop, on abandonne à | Objectif, on encaisse à |
| --- | ---: | ---: |
| Achat | 90 $ | 125 $ |
| Vente à découvert | 110 $ | 75 $ |

{{< diagram "article-rule" "La règle est toujours dans l'un de ces trois états, et seul un croisement peut ouvrir une position." >}}

```python
# Simplifié à partir de src/strategies.py
class EMA(Strategy):
    def init(self):
        close = self.data.Close.s
        self.ema20 = self.I(taPanda.ema, close, 20)
        self.ema80 = self.I(taPanda.ema, close, 80)

    def next(self):
        price = self.data.Close
        if crossover(self.ema20, self.ema80):
            self.position.close()
            self.buy(sl=0.90 * price, tp=1.25 * price)
        elif crossover(self.ema80, self.ema20):
            self.position.close()
            self.sell(sl=1.10 * price, tp=0.75 * price)
```

On trouve toujours un titre qui donne l'air intelligent à quelques lignes de ce genre. La question utile, c'est ce que font les mêmes lignes sur des entreprises que personne n'a choisies pour l'occasion.

## D'un graphique à 502 titres

[BatchBacktesting](https://github.com/AlgoETS/BatchBacktesting) est l'outil construit pour cette question. Il prend une liste d'instruments, télécharge les prix quotidiens chez Financial Modeling Prep ou Binance, exécute une stratégie [backtesting.py](https://kernc.github.io/backtesting.py/) sur chacun dans un pool de threads, puis écrit un CSV par instrument, un par stratégie et, sur demande, un graphique HTML. Chaque simulation part de 100 000 en liquidités et paie 0,2 % de commission, ce qui rend les lignes comparables.

Les simulations vont d'avril 2018 à avril 2023, une fenêtre qui comprend le krach de 2020 et l'emballement des cryptos en 2021. J'ai lancé la règle EMA, puis un croisement MACD sans stop ni objectif. Les fichiers sont toujours dans le dépôt, avec des graphiques comme [celui d'Apple](https://algoets.github.io/BatchBacktesting/output/charts/EMA/AAPL-2018-04-04-2023-04-03.html).

## Le top 5 m'a trompé

![Deux graphiques en barres : rendements EMA de BTCBUSD, ALB, OMGUSD, BBWI et GRMN, puis rendements de la simple conservation des cinq mêmes](images/ema-top-five.png "À gauche, les cinq meilleurs résultats EMA. À droite, ce qu'aurait rapporté la simple conservation des cinq mêmes.")

BTCBUSD arrive premier à +293,78 %, sur un historique qui ne commence qu'en juin 2019. Suivent Albemarle (ALB) à +205,97 %, OMGUSD à +199,62 %, Bath & Body Works (BBWI) à +196,82 % et Garmin (GRMN) à +193,47 %. La tentation est forte de s'arrêter là et d'écrire un article triomphal.

Le graphique de droite gâche la fête. Le bitcoin et Albemarle ont aussi beaucoup monté tout seuls : une partie de leur score revient à la période. OMGUSD est plus étrange. Le jeton a perdu 82 % en cinq ans pendant que la règle triplait sa mise. Son [graphique](https://algoets.github.io/BatchBacktesting/output/charts/EMA/OMGUSD-2018-04-05-2023-03-31.html) et le journal des transactions l'expliquent : 17 transactions en cinq ans, environ 6 % du temps dans le marché, et huit ventes à découvert qui produisent près de 80 % du gain.

Un backtest permet aussi de vendre à découvert un jeton qui s'effondre sans se demander qui accepterait de le prêter, ni à quel prix.

Un résultat bâti sur 17 transactions reste une anecdote. J'avais trié 500 anecdotes et admiré les plus belles.

Le hasard suffit à remplir le haut d'une longue liste. Si 500 personnes lancent chacune une pièce dix fois, environ cinq obtiendront neuf ou dix fois face. Mises dans un palmarès, ces cinq-là ont l'air douées. Ce sont les 495 autres qui révèlent que c'était une pièce de monnaie.

## Ce qu'ont fait les 499 autres titres

![Histogramme des rendements EMA de 502 titres du S&P 500, centré sous zéro, avec une médiane de moins 17 % et trois titres loin à droite](images/ema-returns-sp500-fr.svg "La même simulation EMA pour les 502 titres, tracée à partir du CSV du dépôt. Les meneurs forment la mince queue de droite.")

Le titre médian a perdu 17 % avec la règle EMA. Seulement 173 titres sur 502 ont fini en gain, et 99 ont battu la solution banale, acheter et attendre, qui rapportait 41 % pour l'entreprise médiane. Le MACD n'a pas fait mieux : une médiane de −20 % et 93 titres sur 503 devant la simple conservation.

Tout en bas, United Airlines perd 83 %, Norwegian Cruise Line 82 % et Lincoln National 78 %. Le transporteur aérien a fait 29 transactions et n'en a gagné qu'une sur dix. Quand un prix part dans un sens puis dans l'autre, une règle de croisement achète haut et vend bas à répétition, et le stop ne fait que réduire la taille de chaque erreur.

Les 21 paires crypto des fichiers publiés sont allées dans l'autre sens : une médiane de +47 % pour une règle libre de vendre à découvert pendant que la plupart des jetons tombaient. Même code, mêmes paramètres, conclusion inverse. Rien que cela m'empêcherait de me fier à l'un ou l'autre des deux chiffres.

Côte à côte, les trois simulations se lisent ainsi :

| Simulation | Instruments | Résultat médian | Devant la simple conservation |
| --- | ---: | ---: | ---: |
| EMA sur les titres du S&P 500 | 502 | −17 % | 99 |
| MACD sur les titres du S&P 500 | 503 | −20 % | 93 |
| EMA sur les paires crypto | 21 | +47 % | 15 |

## Puis j'ai regardé les autres règles {#other-rules}

Le croisement du MACD est une règle parmi vingt-trois, et le dépôt garde les résultats de toutes. Je m'attendais à un classement. J'ai trouvé deux groupes, et rien entre les deux.

{{< try "rulebook" >}}

Douze règles attendent un signal. Sur le titre du milieu, elles finissent entre −62 % et +7 %, alors qu'acheter et attendre donne +40 %. Les onze autres perdent plus de 90 % de l'argent, quelle que soit leur idée.

Onze idées ne peuvent pas toutes échouer de la même façon, alors j'ai ouvert le code. Dix disent « plus haut qu’hier, acheter ; plus bas, vendre », et la onzième compare avec un niveau fixe. Aucune ne vérifie si elle possède déjà le titre. Elle change d'avis, ou se répète, tous les jours pendant cinq ans. Cela fait environ 1 230 transactions, chacune avec des frais de 0,2 %. Les frais à eux seuls prennent 91,5 % de l'argent.

Le lot n'avait pas mesuré onze stratégies. Il avait mesuré onze fois les mêmes frais.

Le haut du classement a aussi son piège. Une règle finit avec une médiane de 0 % exactement, mieux que vingt autres. Elle n'a jamais rien acheté sur 501 titres sur 502. La [page du projet]({{< ref "/projects/notes/batchbacktesting" >}}#all-rules) parcourt le code.

## Comment je lis un lot maintenant

Je regarde la médiane avant le classement, puis le nombre d'instruments qui battent la simple conservation, puis le nombre de transactions derrière chaque ligne dont je veux parler. J'ouvre les gagnants seulement après.

Je changerais aussi le montage. La liste des titres est le tableau du S&P 500 sur Wikipédia au moment de l'exécution : les entreprises sorties de l'indice en cours de route manquent, ce qui flatte les résultats. Les valeurs 20 et 80 n'ont jamais été vérifiées sur une période distincte, et la simulation ignore le glissement des prix et le coût d'emprunt des titres. Regarder les gagnants ne révèle aucun de ces trous.

L'absence d'une seconde période est le plus facile à éprouver soi-même. Voici la même règle sur 1 000 jours de prix inventés. Laissez la page choisir la meilleure paire de moyennes, puis demandez de nouveaux prix.

{{< try "crossing" >}}

Sur 3 000 tirages de la démo, la meilleure des 88 paires a gagné 40 % en moyenne sur les prix qui l'avaient choisie. Sur les prix suivants, la même paire a perdu 2 %. Des prix aléatoires n'ont rien à enseigner : tout son avantage était de la chance. Une paire réglée sur cinq vraies années porte la même sorte de chance, mêlée à ce qui est vrai, et seuls des prix qu'elle n'a jamais vus permettent de séparer les deux.

Une fonction d'analyse prend aussi le maximum de chaque colonne séparément : quand un fichier contient plusieurs exécutions, une ligne « meilleure simulation » peut mêler le rendement de l'une et la perte maximale d'une autre. Trier de vraies lignes évite le problème.

Rien de tout cela n'est une recommandation d'investissement. Un traitement par lots sert surtout à voir où une règle casse, et celle-ci a perdu de l'argent sur deux titres sur trois. Pour l'exercice inverse, estimer l'étendue des résultats avant qu'ils arrivent, j'ai écrit sur des [trajectoires Monte Carlo pour Apple et Microsoft]({{< ref "/posts/predicting-stock-prices-monte-carlo/index.fr.md" >}}).

Des versions antérieures ont paru sur Medium : [la première expérience, en français](https://medium.com/@antoine.boucher012/exp%C3%A9rimentation-des-indicateurs-technique-avec-python-et-backtesting-828bf93e92cc), et [la suite sur plusieurs titres, en anglais](https://medium.com/@antoine.boucher012/multiple-technical-indicators-backtesting-on-multiple-tickers-using-python-a5c933d3f1bf).
