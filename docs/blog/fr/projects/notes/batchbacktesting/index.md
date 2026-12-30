# BatchBacktesting : une règle de trading, des centaines de titres

> Du code Python d’AlgoÉTS qui rejoue une règle de trading sur de nombreux titres et cryptomonnaies et réunit les résultats dans un tableau.

- Page HTML: https://antoineboucher.info/CV/blog/fr/projects/notes/batchbacktesting/
- Langue: fr
- Traduction (en): https://antoineboucher.info/CV/blog/projects/notes/batchbacktesting/index.md
- Publié: 2026-10-24
- Mis à jour: 2026-12-29
- Auteur: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Dépôt: https://github.com/AlgoETS/BatchBacktesting
- Créé: 2023-03-29. Dernière activité: 2026-11-26
- Commits : 41. Étoiles : 3. Licence : MIT
- Langages : HTML 100%



## Pourquoi ce projet

Un backtest rejoue une règle de trading sur des prix passés : « si j’avais suivi cette règle, que se serait-il passé ? » Un essai sur un seul titre prouve très peu, car n’importe quelle règle paraît brillante sur un certain graphique. La même règle appliquée à des centaines de titres montre à quelle fréquence elle marche et à quel point elle peut échouer.

C’est ce que fait ce projet. Il vient d’AlgoÉTS, le club étudiant de trading algorithmique de l’ÉTS que j’ai dirigé, et s’adresse à qui apprend à tester une idée avant d’y croire. C’est un outil d’étude, pas un conseil de placement, et aucun résultat ne dit ce qu’une règle fera ensuite.

## Un backtest assez petit pour le faire à la main

Supposons qu’une règle ouvre 10 transactions. Chacune a un seuil de perte 10 % sous l’entrée et un objectif 25 % au-dessus. Trois atteignent l’objectif et sept touchent le seuil : 3 × 25 donne 75 points, 7 × 10 donne 70, il reste donc 5 points d’avance. Ajoutons 0,4 point de frais par transaction, 4 points au total : il ne reste qu’un point.

La part de gagnantes nécessaire pour ne rien perdre est 10 / (10 + 25), environ 29 %. Une règle peut donc perdre la plupart de ses transactions et finir en avance, et un taux de réussite élevé ne dit rien à lui seul. Une transaction réelle peut aussi se fermer avant l’un ou l’autre niveau, et les gains se composent : le vrai chiffre vient de la simulation.

## Ce qui arrive à chaque titre

*Schéma : Chaque titre est traité à part : un échec n’arrête pas les autres.*

**Une stratégie appliquée au S&P 500**

```text
actors: Carnet | Wikipédia | Lanceur | API de prix | Backtest
Carnet -> Wikipédia: Quelles entreprises sont dans le S&P 500 ?
Wikipédia --> Carnet: Liste des symboles
Carnet -> Lanceur: `run_backtests(tickers, EMA)`
== pour chaque titre, en parallèle
Lanceur -> API de prix: Historique quotidien, avec votre clé
API de prix --> Lanceur: JSON, jour le plus récent d’abord
Lanceur -> Lanceur: Nettoie et inverse l’ordre
Lanceur -> Backtest: Prix et classe de stratégie
Backtest --> Lanceur: Statistiques et transactions
== après le dernier titre
Lanceur --> Carnet: Un tableau, aussi écrit en CSV
```

[src/BatchBacktesting.py](https://github.com/AlgoETS/BatchBacktesting/blob/6aae4af0733c248ae4c4dec1b25affa942f8037d/src/BatchBacktesting.py#L85-L102)

```python
try:

    if check_crypto(instrument):
        data = get_historical_price_full_crypto(instrument)
    else:
        data = get_historical_price_full_stock(instrument)

    data = clean_data(data)

    bt = Backtest(
        data, strategy=strategy, cash=100000, commission=0.002, exclusive_orders=True
    )
    output = bt.run()
    output = process_output(output, instrument, strategy)
    return output, bt
except Exception as e:
    print(f"Error processing {instrument}: {str(e)}")
    return None
```

- Lignes 1 : Un mauvais titre ne doit pas couler une série de plusieurs centaines : tout est dans un `try`.
- Lignes 3-8 : Les symboles crypto viennent d’une liste fixe et utilisent une autre adresse. Les deux réponses sont ensuite ramenées aux mêmes colonnes, jour le plus ancien d’abord.
- Lignes 10-12 : Les hypothèses : 100 000 au départ, 0,2 % de commission et une seule position à la fois. Elles sont les mêmes pour chaque titre, ce qui rend les lignes comparables.
- Lignes 13-15 : Lance la relecture et étiquette le résultat avec le titre et la stratégie.
- Lignes 16-18 : Un échec est affiché et renvoie `None`. Le lanceur passe au suivant.

## Lire une stratégie

Une stratégie est une petite classe pour la bibliothèque [backtesting.py](https://kernc.github.io/backtesting.py/) : `init` prépare les indicateurs une fois, `next` est appelée chaque jour. Celle par défaut compare deux moyennes mobiles exponentielles. Une moyenne exponentielle donne à la dernière clôture un poids de 2 / (n + 1) : environ 0,095 pour 20 jours et 0,025 pour 80. La courte réagit donc environ quatre fois plus vite.

Essayez-la sur des prix tirés au hasard. Appuyez sur « Prendre la meilleure paire », puis sur « Nouveaux prix », et regardez si les moyennes gagnantes continuent de gagner.

Des prix aléatoires ne cachent aucun motif : aucune paire n’est vraiment meilleure qu’une autre. Pourtant, il y en a toujours une qui arrive première. Sur 3 000 tirages de cette démo, la meilleure paire a gagné 40 % en moyenne sur les prix qui l’avaient choisie. Gardée pour les prix suivants, la même paire a perdu 2 %. C’est le surajustement : les réglages décrivent le passé sur lequel on les a choisis. La classe a une fonction `optimize_func` qui garde les périodes donnant le plus gros montant final, exactement cette recherche, sans seconde période pour vérifier la réponse.

[src/strategies.py](https://github.com/AlgoETS/BatchBacktesting/blob/6aae4af0733c248ae4c4dec1b25affa942f8037d/src/strategies.py#L25-L44)

```python
class EMA(Strategy):
    n1 = 20
    n2 = 80
    n3 = 150

    def init(self):
        close = self.data.Close
        self.ema20 = self.I(taPanda.ema, close.s, self.n1)
        self.ema80 = self.I(taPanda.ema, close.s, self.n2)
        self.ema150 = self.I(taPanda.ema, close.s, self.n3)

    def next(self):
        price = self.data.Close
        if crossover(self.ema20, self.ema80):
            self.position.close()
            self.buy(sl=0.90 * price, tp=1.25 * price)

        elif crossover(self.ema80, self.ema20):
            self.position.close()
            self.sell(sl=1.10 * price, tp=0.75 * price)
```

- Lignes 2-4 : Trois périodes. Aucune décision n’utilise la moyenne à 150 jours, mais elle a quand même un effet, expliqué plus bas.
- Lignes 6-10 : `self.I` inscrit un indicateur pour que la bibliothèque le dévoile un jour à la fois. Sans cela, une règle pourrait regarder l’avenir.
- Lignes 13-16 : La moyenne courte passe au-dessus de la longue : on ferme ce qui est ouvert et on achète.
- Lignes 18-20 : Le croisement inverse vend à découvert, avec le seuil au-dessus et l’objectif au-dessous.
- Lignes 16 : `price` est toute la série des clôtures. Le tableau de la bibliothèque vaut sa dernière valeur quand un seul nombre est attendu.

*Schéma : Seuil et objectif sont fixés à l’entrée. Un nouveau croisement ferme la transaction avant qu’ils soient atteints.*

### La moyenne que personne ne lit

La bibliothèque attend que chaque indicateur inscrit ait une valeur avant d’appeler `next`. La moyenne à 150 jours n’en a pas pendant ses 149 premiers jours : la règle reste donc immobile elle aussi, alors qu’il ne lui en faut que 80. Les résultats publiés le montrent. Parmi les 493 titres dont le fichier commence le 4 avril 2018 et qui ont des transactions, aucune première transaction ne s’ouvre avant la barre 151. Supprimer cette ligne inutilisée changerait les résultats.

Le fichier contient 23 stratégies sur le même patron, avec des indicateurs de [pandas-ta](https://pypi.org/project/pandas-ta/) : RSI, MACD, bandes de Bollinger, ADX, OBV et d’autres.

## Vérifier qu’une règle teste ce que son nom annonce

Lire le code apprend plus que les fichiers de résultats.

- `RSI` construit trois RSI sur 14, 30 et 70 jours. Il compare ces courbes, et non le RSI aux niveaux 30 et 70.
- `StandardDeviation` et `EBSW` comparent le prix à un nombre d’une tout autre échelle : un croisement a peu de chances de se produire.
- `BollingerBands` n’utilise que la bande basse.

## Vingt-trois règles, 502 titres, de vrais résultats {#all-rules}

Le dépôt garde les résultats de chaque passage : rien ici n'est inventé. Choisissez une règle et voyez où 502 entreprises américaines ont fini après cinq ans. Prenez ensuite un titre et suivez-le d'une règle à l'autre.

Les règles forment deux familles, et l'écart entre elles est brutal.

| Famille | Règles | Transactions sur le titre du milieu | Son résultat |
| --- | ---: | ---: | --- |
| Attend un signal | 12 | de 0 à 331 | entre −62 % et +7 % |
| Décide chaque jour | 11 | de 1 219 à 1 256 | entre −97 % et −90 % |
| Achète une fois et attend | | 1 | +40 % |

### Tuées par des frais de 0,2 % {#fees}

Onze idées différentes, sur le volume, l'élan ou la forme des chandelles, perdent toutes les neuf dixièmes de l'argent. Elles ne peuvent pas toutes avoir également tort. Ce qu'elles partagent, ce sont les quatre dernières lignes. Voici l’ADX ; les dix autres comparent aujourd’hui à hier, et non à 25 :

[src/strategies.py](https://github.com/AlgoETS/BatchBacktesting/blob/6aae4af0733c248ae4c4dec1b25affa942f8037d/src/strategies.py#L190-L200)

```python
class ADX(Strategy):
    def init(self):
        close = self.data.Close
        self.adx = self.I(taPanda.adx, self.data.High.s, self.data.Low.s, close.s)

    def next(self):
        price = self.data.Close
        if self.adx[-1] > 25:
            self.buy()
        elif self.adx[-1] < 25:
            self.sell()
```

- Lignes 1-4 : L'ADX est un vrai indicateur : il dit la force d'une tendance, de 0 à 100.
- Lignes 8-9 : Au-dessus de 25, acheter. La règle le vérifie chaque jour, même quand elle possède déjà le titre.
- Lignes 10-11 : Au-dessous de 25, vendre à découvert. Il n'y a pas de « ne rien faire », sauf à 25 exactement.

Le passage permet une seule position à la fois : chaque nouvel ordre ferme celui de la veille. La règle vend ses actions et les rachète, tous les jours, et paie 0,2 % chaque fois. Payé une fois, ce n'est rien. Payé 1 230 fois, il reste 0,998 multiplié par lui-même 1 230 fois : 8,5 % de l'argent. Les frais à eux seuls prennent 91,5 %, et les résultats montrent −93 %.

Ces onze fichiers ne disent donc presque rien de l'ADX ou de l'élan. Ils mesurent les frais. Vérifier d'abord si une position est ouverte serait un changement d'une ligne, et une autre expérience.

### Deux règles qui ne jouent jamais {#idle}

`EBSW` est tout en haut du classement avec une médiane de 0 %. Elle n'a ouvert aucune position sur 501 titres sur 502. `StandardDeviation` a fait de même sur 488. Les deux comparent un prix en dollars à un nombre sur une autre échelle, et les deux lignes ne se croisent pas. Triez par résultat médian, et les gagnantes sont des règles restées à la maison.

### Même en choisissant la gagnante après coup {#hindsight}

Supposons que vous puissiez voir l'avenir et choisir, pour chaque titre, la meilleure des 23 règles. Le titre du milieu gagnerait 51 %, contre 40 % sans rien faire. Et sur 218 titres sur 502, aucune des 23 règles ne bat la patience. Avec une clairvoyance parfaite, le prix est de 11 points.

## Comparer les résultats

Voici une ligne, celle d’Apple avec la règle EMA, d’avril 2018 à avril 2023 :

| Rendement | Acheter et conserver | Transactions | Gagnantes | Pire recul depuis un sommet |
| ---: | ---: | ---: | ---: | ---: |
| +37,8 % | +287,3 % | 16 | 31,25 % | −30,5 % |

Sa première transaction suit la règle à la lettre. Le 13 novembre 2018, elle vend à découvert 2 091 actions à 47,81 $, frais compris. Le 3 janvier 2019, le prix atteint l’objectif de 36,00 $, un quart plus bas, et la transaction rapporte 24 709 $ sur 100 000. Cinq transactions sur 16 ont gagné, juste au-dessus des 29 % nécessaires dans l’exemple du début, et la règle finit quand même loin derrière un investisseur qui n’aurait rien fait.

Le dossier `output` contient les fichiers CSV et des milliers de graphiques HTML issus d’exécutions passées ; l’un d’eux est publié, le [graphique de la règle EMA sur AAPL](https://algoets.github.io/BatchBacktesting/output/charts/EMA/AAPL-2018-04-04-2023-04-03.html). Chaque ligne donne le rendement, le repli maximal, le nombre de transactions et le rendement **acheter et conserver** : ce qu’aurait donné le simple fait de garder le titre. Regardez cette colonne en premier. Une règle qui gagne pendant que le titre gagne bien davantage n’a pas aidé.

`src/analyse.py` aide à les classer, avec un piège : `groupby("Instrument").max()` prend le maximum de chaque colonne séparément, si bien que la « meilleure » ligne peut mêler des nombres d’exécutions différentes.

Un backtest n’est pas une promesse. Ces simulations ignorent le glissement des prix ainsi que le coût et la disponibilité de la vente à découvert. La liste d’entreprises est le S&P 500 d’aujourd’hui : celles qui en sont sorties manquent, ce qui embellit tout résultat. Essayer 23 règles et garder la meilleure ramasse aussi de la chance.

## Installer et lancer

Il faut Python, une clé d’API [Financial Modeling Prep](https://site.financialmodelingprep.com/) et les bibliothèques. Le README dit d’ouvrir `batch.ipynb` et d’exécuter ses cellules.

```bash
git clone https://github.com/AlgoETS/BatchBacktesting.git
cd BatchBacktesting
pip install -r requirements.txt
jupyter notebook
```

Je ne l’ai pas lancé. À la lecture du code, prévoyez un peu de mise en place :

- `strategies.py` importe TA-Lib, et d’autres fichiers importent `rich`, `typer` et Jupyter. Aucun n’est dans `requirements.txt`.
- `src/config.py` importe `python_dotenv`, alors que le paquet s’importe sous le nom `dotenv`.
- Le fichier en ligne de commande `src/main.py` donne à ses commandes les mêmes noms que les fonctions qu’elles doivent appeler : passez par le carnet.
- Le dépôt est lourd à cause des résultats versionnés.

Le seul secret est la clé d’API : gardez-la dans un fichier `.env` non versionné. Le code lit des prix et écrit des fichiers sous `output/`. Il ne passe aucun ordre.

## La suite

La liste ouverte du README demande plus de stratégies, d’actions et de cryptomonnaies, des exécutions planifiées avec GitHub Actions et plus de documentation. Il annonce aussi Ichimoku et un oscillateur stochastique, mis en commentaire dans le code. L’[article associé](https://antoineboucher.info/CV/blog/fr/posts/batchbacktesting-engine/) parcourt le moteur, et les [carnets Workshop1](https://antoineboucher.info/CV/blog/fr/projects/notes/workshop1/) offrent un premier pas plus doux.


