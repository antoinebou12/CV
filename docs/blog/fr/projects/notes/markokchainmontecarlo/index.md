# MarkokChainMonteCarlo : trajectoires aléatoires et chaîne de Markov

> Des carnets d’AlgoÉTS qui simulent le cours d’Apple avec des trajectoires aléatoires et une chaîne de Markov, puis essaient une règle de trading.

- Page HTML: https://antoineboucher.info/CV/blog/fr/projects/notes/markokchainmontecarlo/
- Langue: fr
- Traduction (en): https://antoineboucher.info/CV/blog/projects/notes/markokchainmontecarlo/index.md
- Publié: 2026-11-05
- Mis à jour: 2026-12-23
- Auteur: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Dépôt: https://github.com/AlgoETS/MarkokChainMonteCarlo
- Créé: 2023-11-21. Dernière activité: 2026-11-26
- Commits : 11. Étoiles : 2. Licence : MIT
- Langages : Jupyter Notebook 93%, HTML 7%



## Pourquoi ce projet

Personne ne peut dire où sera un cours dans un an. Un programme peut en revanche tirer beaucoup d’avenirs possibles et regarder comment ils se dispersent. Ces carnets le font avec le cours d’Apple (AAPL). Ils viennent d’AlgoÉTS, le club étudiant de trading algorithmique de l’ÉTS que j’ai dirigé.

Ce sont des expériences pour apprendre deux idées, la simulation de Monte-Carlo et les chaînes de Markov. Ce n’est pas un outil de prévision, et rien ici n’est un conseil de placement.

*Schéma : Les deux modèles apprennent sur les prix d’avant 2023. Les prix suivants sont mis de côté.*

## Monte-Carlo : lancer les dés mille fois

Chaque jour simulé multiplie le prix de la veille par un facteur aléatoire. Deux nombres mesurés sur le passé façonnent les dés : le mouvement quotidien moyen, la dérive, et l’ampleur des variations, la volatilité. Le carnet travaille avec les rendements logarithmiques, ln(aujourd’hui / hier).

Avec des valeurs inventées, une moyenne de 0,0010 et une volatilité de 0,02, la dérive du code vaut 0,0010 − 0,02² / 2 = 0,0008. Un tirage à +1 écart type fait passer 100 à 100 × e^0,0208 = 102,10. En répétant sur 364 jours et 1000 trajectoires, on obtient un éventail de courbes qui s’élargit avec le temps.

Une subtilité : la moyenne des rendements logarithmiques contient déjà la correction − σ² / 2, et la soustraire encore la compte deux fois. Avec ces valeurs, la trajectoire du milieu finit environ 7 % plus bas après 364 jours.

L’article associé, [Predicting Stock Prices with Monte Carlo Simulations](https://antoineboucher.info/CV/blog/fr/posts/predicting-stock-prices-monte-carlo/) (en anglais), déroule la simulation pas à pas. Malgré le nom du dépôt, le code ne contient aucun échantillonneur de Monte-Carlo par chaînes de Markov, comme Metropolis-Hastings. Il contient une simulation de Monte-Carlo et, à part, une chaîne de Markov.

## Chaîne de Markov : demain ne dépend que d’aujourd’hui

Une chaîne de Markov passe d’un état à un autre, et les chances du prochain état ne dépendent que de l’état présent. Ici, un état est une tranche de prix de 10 dollars.

Prenons six clôtures : 148, 152, 155, 149, 151, 158. Appelons « bas » la tranche 140 à 150 et « haut » la tranche 150 à 160. Les mouvements sont bas vers haut, haut vers haut, haut vers bas, bas vers haut, haut vers haut. Depuis le bas, les deux mouvements montent. Depuis le haut, deux restent et un descend.

*Schéma : Chaque flèche est la part des mouvements partis de cet état : les flèches qui en sortent totalisent 1.*

En partant du haut, la chance d’être en haut deux pas plus tard est 2/3 × 2/3 + 1/3 × 1 = 7/9. À long terme, cette chaîne passe les 3/4 de son temps en haut.

## Un piège à connaître

Le carnet compte les mouvements ainsi.

```python
bins = list(range(0, 210, 10)) + [np.inf]
strata = pd.cut(prices_before_january_2023['Close'], bins=bins)

transition_matrix = pd.crosstab(pd.Series(strata[:-1], name='Current'),
                                pd.Series(strata[1:], name='Next'),
                                normalize='index')
```

Cela semble juste : toutes les clôtures sauf la dernière face à toutes sauf la première. Mais pandas apparie les lignes selon leur index, et non leur position. Chaque jour est associé à lui-même, donc chaque état ne mène qu’à lui-même, avec une probabilité de 1. Avec les six clôtures ci-dessus, ce code donne 1,0 sur la diagonale. Ajouter `.values` aux deux tranches donne la matrice de la figure.

## La règle de trading

**Un backtest de MCMCStrategy**

```text
actors: Carnet | Backtest | Stratégie | Simulations
Carnet -> Backtest: Prix, 10 000 en caisse, 0,2 % de frais
Backtest -> Stratégie: `init`, une seule fois
Stratégie -> Simulations: 1000 trajectoires et une suite d’états
Simulations --> Stratégie: Les deux, pour toute la période
== chaque jour
Backtest -> Stratégie: `next`
Stratégie -> Stratégie: Le dernier état simulé vaut-il 0 ?
Stratégie -> Backtest: Achat, ou vente au seuil ou à l’objectif
== fin
Backtest --> Carnet: Statistiques et graphique
```

backtest.ipynb

```text
"    def init(self):\n",
"        # Initializing indicators and simulations\n",
"        self.is_long = False\n",
"        self.mc_iterations = 1000\n",
"        self.start_state = 0\n",
"\n",
"        self.mc_prices = monte_carlo_simulation(self.data.Close, len(self.data), self.mc_iterations)\n",
"        self.markov_states = markov_chain_simulation(transition_matrix, self.start_state, len(self.data))\n",
"\n",
"    def next(self):\n",
"        if not self.position:\n",
"            # Buy condition: Bullish state and EMA(20) above EMA(50)\n",
"            if self.markov_states[-1] == 0:\n",
"                self.buy()\n",
"                self.is_long = True\n",
"                self.entry_price = self.data.Close[-1]\n",
"        else:\n",
"            if self.is_long:\n",
"                # Dynamic stop-loss and take-profit\n",
"                stop_loss = self.entry_price * (1 - self.stop_loss_percentage)\n",
"                take_profit = self.mc_prices[-1, np.random.randint(self.mc_iterations)]\n",
"\n",
"                if self.data.Close[-1] <= stop_loss or self.data.Close[-1] >= take_profit:\n",
"                    self.sell()\n",
"                    self.is_long = False"
```

- Lignes 1-5 : Ce sont les lignes du fichier du carnet, d’où les guillemets autour de chacune. La règle part d’un état noté comme le nombre 0, alors que les états sont des tranches de prix.
- Lignes 7-8 : Les deux simulations tournent une seule fois, sur toute la période. `self.data.Close` y contient tous les prix : les trajectoires partent du dernier, qu’un vrai trader ne connaîtrait pas encore.
- Lignes 11-13 : Le test d’achat lit le dernier élément d’une liste fixe. Il donne la même réponse chaque jour.
- Lignes 19-21 : Un seuil de perte de 5 %. L’objectif est le prix final d’une trajectoire au hasard, retiré chaque jour.
- Lignes 23-25 : `sell()` avec `exclusive_orders` ferme la position acheteuse et ouvre une position à découvert que ce code ne ferme jamais.

Comme 0 n’est aucune des tranches de prix, attendez-vous à ce que `init` s’arrête sur une `KeyError`. C’est ainsi que pandas se comporte avec les six clôtures ci-dessus ; le carnet lui-même n’a pas été exécuté.

La référence, `BuyAndHoldStrategy`, achète une fois et attend. Toute règle doit être lue en la comparant à elle.

## Autres essais dans les carnets

`mcmc.ipynb` ajoute des variantes avec une volatilité glissante et de rares chocs importants, et se termine par une droite ajustée au prix en fonction du temps. Il affiche une « précision du modèle » qui compare le prix simulé moyen à un vrai prix choisi par sa position dans le tableau, et non à la même date : ce n’est pas une précision. `proto.ipynb` est le premier essai sur des prix aléatoires, et `output/MCMCStrategy.html` est un graphique enregistré.

Un backtest décrit un seul passé. Ces modèles ignorent les nouvelles, les frais au-delà du taux fixe et le glissement des prix, et aucune graine n’est fixée dans les carnets principaux : deux exécutions diffèrent.

## Lancer les carnets

Il faut Python, Jupyter et votre propre clé [Financial Modeling Prep](https://site.financialmodelingprep.com/).

```bash
pip install -r requirements.txt jupyter matplotlib scipy scikit-learn rich
jupyter notebook backtest.ipynb
```

Je n’ai pas exécuté les carnets. `requirements.txt` ne liste qu’une partie des importations, et la ligne d’installation du README écrit `panda` au lieu de `pandas`. Mettez votre clé à la ligne `FMP_API_KEY` sans la versionner. Les carnets lisent des prix sur le Web et écrivent des graphiques localement. Ils ne passent aucun ordre.


