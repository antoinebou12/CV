# TradingViewBuilder : des règles de trading en courts scripts Pine

> Des indicateurs et stratégies Pine Script (EMA, MACD, RSI, bandes de Bollinger) à coller dans TradingView pour comprendre les règles de trading.

- Page HTML: https://antoineboucher.info/CV/blog/fr/projects/notes/tradingviewbuilder/
- Langue: fr
- Traduction (en): https://antoineboucher.info/CV/blog/projects/notes/tradingviewbuilder/index.md
- Publié: 2026-11-05
- Mis à jour: 2026-12-24
- Auteur: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Dépôt: https://github.com/AlgoETS/TradingViewBuilder
- Créé: 2023-04-23. Dernière activité: 2026-11-26
- Commits : 26. Étoiles : 4. Licence : MIT
- Langages : 



## Pourquoi ce projet

« Acheter quand la moyenne rapide croise la lente » se dit facilement et s'applique mal. Un script force à choisir : quelle moyenne, sur combien de barres, et que devient la position ensuite.

Ce dépôt est une petite étagère de ces choix, un fichier par technique, écrit en Pine Script, le langage du site de graphiques TradingView. Il appartient à AlgoÉTS, le club étudiant de trading algorithmique de l'ÉTS que j'ai dirigé. On colle un fichier dans TradingView, on regarde les lignes tracées et on change les nombres.

## Ce qu'est un croisement

Une moyenne mobile est la moyenne des derniers cours de clôture. Une courte réagit vite, une longue réagit lentement. Un croisement est le moment où la rapide passe du dessous de la lente au-dessus.

Prenons les clôtures 10, 9, 8, 9, 11 et des moyennes sur 2 et 3 barres :

| Clôture | 10 | 9 | 8 | 9 | 11 |
| --- | --- | --- | --- | --- | --- |
| Moyenne sur 2 | | 9,50 | 8,50 | 8,50 | 10,00 |
| Moyenne sur 3 | | | 9,00 | 8,67 | 9,33 |

À la quatrième clôture, la moyenne rapide, 8,50, est encore sous la lente, 8,67. À la cinquième, elle est au-dessus : 10,00 contre 9,33. Cette barre est le signal. Il arrive tard : le creux était deux barres plus tôt.

[ema.strategy](https://github.com/AlgoETS/TradingViewBuilder/blob/2b5bed6ac9672d4bdb6e3e8e61dc3494dc70edc0/ema.strategy#L8-L19)

```javascript
// Calculate EMAs
shortTermEMA = ema(close, shortTermLength)
longTermEMA = ema(close, longTermLength)

// Buy and sell conditions
longCondition = crossover(shortTermEMA, longTermEMA)
if (longCondition)
    strategy.entry("Long", strategy.long)

shortCondition = crossunder(shortTermEMA, longTermEMA)
if (shortCondition)
    strategy.entry("Short", strategy.short)
```

- Lignes 1-3 : Deux moyennes exponentielles de la clôture, sur 9 et 21 barres par défaut. Contrairement à la moyenne simple ci-dessus, elles pèsent davantage les barres récentes.
- Lignes 5-8 : `crossover` n'est vrai que sur la barre où la première ligne passe au-dessus de la seconde. `strategy.entry` inscrit alors un achat.
- Lignes 10-12 : Le croisement inverse inscrit une vente. En Pine, une entrée dans l'autre sens ferme aussi la position en cours : ce fichier est donc toujours dans le marché après son premier signal.

## L'étagère

| Technique | Règle du fichier de stratégie |
| --- | --- |
| Croisement d'EMA (`ema`) | Acheter ou vendre au croisement des 9 et 21 barres |
| Croisement de moyennes simples (`mac`) | Acheter quand la 10 passe la 20, fermer au croisement inverse |
| MACD | Écart de deux moyennes (12 et 26) qui croise sa ligne de signal à 9 barres |
| RSI | Acheter quand le RSI à 14 barres repasse au-dessus de 30, vendre quand il passe sous 70 |
| Bandes de Bollinger, régression linéaire | Acheter quand le prix remonte au-dessus de la bande basse, vendre quand il passe sous la haute |
| RVI | Relative Vigor Index qui croise sa ligne de signal |
| Écart type | Bandes à un écart type autour de la clôture |

La plupart ont un jumeau `.indicator` qui trace les mêmes lignes sans passer d'ordre. Les fichiers MACD lissent la ligne de signal avec une moyenne simple, alors que la version habituelle des manuels en utilise une exponentielle : les valeurs peuvent différer d'autres graphiques.

## Deux familles qui se contredisent

Les moyennes suivent un mouvement : elles achètent une fois la hausse commencée. Les bandes et le RSI parient sur un retour : ils achètent après une baisse. Sur un même graphique, elles peuvent tenir des positions opposées.

Pour le voir, j'ai inventé un titre qui reste près de 100 pendant 40 barres, perd 2 par barre pendant 15 barres, puis gagne 1 par barre, avec un léger zigzag. Le creux est à 69,5, à la barre 54. Voici ce qu'en fait chaque règle, avec ses périodes par défaut :

| Fichier | Première réaction | Achète à | Par rapport au creux |
| --- | --- | ---: | --- |
| `bollingerbands` | Attend | 76,5 | 3 barres trop tôt, le prix perd encore 7 |
| `rsi` | Attend | 76,5 | 6 barres après |
| `mac` | Signal de vente à 97,5, au début de la baisse | 82,5 | 12 barres après |
| `ema` | Vend à 97,5, au début de la baisse | 84,5 | 15 barres après |

Aucune ligne ne gagne en général. Si la baisse avait continué, la règle de Bollinger aurait gardé son achat jusqu'en bas. Celle du RSI attend d'abord un petit rebond : un faux rebond suffit donc à la piéger. Si la baisse s'était arrêtée après trois barres, les deux dernières règles auraient vendu pendant le creux et racheté plus cher. Choisir un indicateur, c'est choisir laquelle de ces erreurs on préfère.

Voici le RSI et les moyennes sur ce titre. Avancez une barre à la fois et décidez laquelle vous croyez avant de voir la suite. Changez ensuite de prix.

La reprise et la fausse reprise sont identiques jusqu'à la barre 62. Ce jour-là, aucune règle, et aucun lecteur, ne peut les distinguer.

Une version du croisement se règle avec des curseurs, sur des prix simulés, dans la [page de BatchBacktesting](https://antoineboucher.info/CV/blog/fr/projects/notes/batchbacktesting/#lire-une-stratégie).

## Coller un script dans TradingView

Les étapes viennent du README. Il faut un compte TradingView, et rien à installer.

**Essayer une stratégie sur un graphique**

```text
actors: Vous | GitHub | Éditeur Pine | Graphique
Vous -> GitHub: Ouvre `ema.strategy` et le copie
GitHub --> Vous: Le texte du script
Vous -> Éditeur Pine: Colle, puis « Add to Chart »
Éditeur Pine -> Éditeur Pine: Compile le script
Éditeur Pine -> Graphique: L'exécute sur chaque barre passée
Graphique --> Vous: Lignes, flèches et opérations simulées
Vous -> Graphique: Change une période avec l'engrenage
Graphique --> Vous: Tout l'historique est recalculé
```

*Schéma : Les fichiers d'indicateur ne font que dessiner. Les stratégies alimentent aussi le testeur.*

## Une position, deux sens

*Schéma : La plupart des fichiers passent directement d'acheteur à vendeur. Seul mac.strategy revient hors du marché.*

Les fichiers ne fixent ni seuil de perte, ni taille d'ordre, ni commission.

## Une règle qui ne peut jamais se déclencher

Un fichier enseigne quelque chose par son erreur.

[standarddeviation.strategy](https://github.com/AlgoETS/TradingViewBuilder/blob/2b5bed6ac9672d4bdb6e3e8e61dc3494dc70edc0/standarddeviation.strategy#L5-L22)

```javascript
// Standard Deviation calculation
std = stdev(close, n1)

// Plotting the Standard Deviation
plot(close + std, title="Upper StdDev", color=color.blue, linewidth=2)
plot(close - std, title="Lower StdDev", color=color.red, linewidth=2)

// Strategy implementation
strategy("Standard Deviation Strategy", shorttitle="StdDev-S", overlay=true)

// Trading strategy conditions
longCondition = crossover(close, close + std)
if (longCondition)
    strategy.entry("Long", strategy.long)

shortCondition = crossunder(close, close - std)
if (shortCondition)
    strategy.entry("Short", strategy.short)
```

- Lignes 1-2 : L'écart type mesure la dispersion des 20 dernières clôtures. Il n'est jamais négatif.
- Lignes 4-6 : Les deux bandes entourent la clôture du moment, pas une moyenne.
- Lignes 11-14 : Un achat exige que la clôture passe au-dessus d'elle-même augmentée de cet écart. Elle ne peut jamais être au-dessus : cela n'arrive pas.
- Lignes 16-18 : Même problème du côté vente. Le fichier trace des lignes et ne passe aucun ordre. Des bandes autour d'une moyenne mobile, comme dans le fichier Bollinger, donneraient à la règle quelque chose à croiser.

Pour la réparer, il faut un centre qui ne soit pas la clôture elle-même :

```text
basis = sma(close, n1)
longCondition = crossover(close, basis + std)
shortCondition = crossunder(close, basis - std)
```

Les directions du fichier d'origine sont conservées : la règle achète la force, à l'inverse du fichier Bollinger. C'est une proposition, non compilée.

## Avant de se fier à un script

J'ai lu ces fichiers ; je ne les ai pas compilés pour cette page.

- La plupart visent la version 4 de Pine. `mac.strategy` annonce la version 5 mais est écrit à l'ancienne, et `ema.indcator` annonce la 4 mais utilise des appels de la 5. Attendez-vous à des erreurs tant que la première ligne ne correspond pas au code.
- `linearregression.strategy` et `standarddeviation.strategy` donnent deux fois la valeur par défaut à `input`, ce que le compilateur peut refuser.
- `TimeSeriesMomentumEffect.strategy` esquisse une règle de momentum sur 12 mois pour 60 contrats à terme, avec une cible de volatilité. Sa syntaxe n'existe pas en Pine : c'est du pseudocode.
- Le README dit « Relative Volatility Index » là où le code calcule le Relative Vigor Index, et il ne mentionne pas `mac.strategy`.

Un testeur de stratégie rejoue un seul passé, déjà connu. Si l'on ajuste les périodes jusqu'à obtenir une belle courbe, on a collé au passé. Un backtest ne promet rien pour l'avenir, et ces fichiers sont des exemples de code, pas des conseils de placement.

## Ce qu'il faut

Un navigateur et un compte TradingView. Les scripts s'exécutent sur les serveurs de TradingView, lisent les prix du graphique et ne demandent aucune clé. Ils ne passent aucun ordre réel : `strategy.entry` ne pilote que la simulation, sauf si vous reliez vous-même quelque chose à ses alertes.


