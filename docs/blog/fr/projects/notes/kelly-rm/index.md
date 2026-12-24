# Kelly_RM : combien miser, avec le critère de Kelly

> Des essais Python d’AlgoÉTS sur le critère de Kelly : un jeu de pile ou face qui compare des façons de miser, puis la formule sur des trades.

- Page HTML: https://antoineboucher.info/CV/blog/fr/projects/notes/kelly-rm/
- Langue: fr
- Traduction (en): https://antoineboucher.info/CV/blog/projects/notes/kelly-rm/index.md
- Publié: 2026-11-05
- Mis à jour: 2026-12-24
- Auteur: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Dépôt: https://github.com/AlgoETS/Kelly_RM
- Créé: 2023-07-05. Dernière activité: 2026-11-26
- Commits : 15. Étoiles : 1. Licence : MIT
- Langages : Jupyter Notebook 98%, Python 2%



## Pourquoi ce projet

Vous avez une pièce qui paie mieux qu’elle ne devrait. Quelle part de votre argent mettre sur chaque lancer ? Misez trop peu et vous avancez à peine. Misez trop et quelques pertes vous laissent presque rien. Le critère de Kelly est une formule pour la part située entre les deux.

Ce dépôt appartient à AlgoÉTS, le club étudiant de trading algorithmique de l’ÉTS que j’ai dirigé. Il contient un jeu de pièce pour voir la formule à l’œuvre et un carnet qui l’essaie sur des transactions. Les commits qui ajoutent le code viennent d’un contributeur, yokogally ; les miens retirent des fichiers inutilisés. Le carnet du jeu se présente comme le code d’accompagnement d’une vidéo sur le critère de Kelly.

C’est un support pour étudier les probabilités. Ce n’est pas un conseil de placement et cela ne dit à personne quoi miser.

## La formule sur une pièce

Appelons p la chance de gagner et b le profit par dollar misé quand on gagne ; sinon on perd le dollar. La part de Kelly est f* = p − (1 − p) / b.

Dans le jeu du carnet, p = 0,5 et b = 1,5, donc f* = 0,5 − 0,5 / 1,5 = 1/6. Avec 500 au départ, la première mise est d’environ 83. Voici le résultat typique (médian) après 10 lancers pour quatre habitudes, calculé avec les mêmes nombres.

| Part misée à chaque lancer | Croissance par lancer | Argent multiplié par |
| --- | --- | --- |
| 5 % | +1,05 % | 1,11 |
| 1/6, la part de Kelly | +2,04 % | 1,23 |
| 1/3, deux fois Kelly | 0,00 % | 1,00 |
| 40 % | −2,04 % | 0,82 |

Chaque lancer vous favorise en moyenne, et pourtant miser 40 % fait perdre. C’est que les pertes et les gains se multiplient. Après avoir perdu la moitié, il faut doubler pour revenir au départ.

Cherchez la plus grande part qui rapporte encore à long terme, puis relancez la pièce quelques fois et regardez combien de fois la grosse mise finit derrière.

## Quatre joueurs, une pièce

*Schéma : Chaque joueur est une sous-classe qui répond à une seule question : combien maintenant ?*

[Kelly_game/betting_strategies.py](https://github.com/AlgoETS/Kelly_RM/blob/faf4eebf51c2b7e00b1ce6ff2fdf4400b63a9bd6/Kelly_game/betting_strategies.py#L105-L124)

```python
flips_g = self.flips[g, :]

wealth = [self.initial_wealth]
for i, o in enumerate(flips_g):
    wager = self.strategy(flips_so_far=flips_g[:i], W=wealth[-1])
    if wealth[-1] <= 0:
        # If you have no wealth, you can't wager anything, so you must have no wealth going forward.
        wealth.append(0)
        continue
    if wager > wealth[-1]:
        # If your wager is greater than your current wealth, wager your wealth.
        wager = wealth[-1]
    if o:
        # Heads, you win wager * self.payout_ratio
        wealth.append(wealth[-1] + wager * self.payout_ratio)
    else:
        # Tails, you lose your wager.
        wealth.append(wealth[-1] - wager)

return np.array(wealth)
```

- Lignes 1 : Tous les lancers sont tirés d’avance : chaque joueur affronte le même genre de chance.
- Lignes 4-5 : Le joueur voit seulement les lancers passés, jamais celui qui vient.
- Lignes 6-9 : Une fois ruiné, on reste à zéro. C’est le risque que les rendements moyens cachent.
- Lignes 10-12 : Pas d’emprunt : une mise plus grande que le capital est ramenée au capital.
- Lignes 13-20 : On gagne `b` fois la mise, ou on la perd.

Dans la vraie vie, personne ne vous donne p. Un joueur attend dix lancers et utilise la part de faces observée.

[Kelly_game/betting_strategies.py](https://github.com/AlgoETS/Kelly_RM/blob/faf4eebf51c2b7e00b1ce6ff2fdf4400b63a9bd6/Kelly_game/betting_strategies.py#L350-L363)

```python
class KellyWithAnEstimate(BaseGame):

    """Employ the kelly strategy, but we will use an estimate of the probability of heads rather than the true value."""

    def _strategy(self, flips_so_far: np.array, W: float) -> float:

        if len(flips_so_far) < 10:
            # For the first 10 flips, don't bet anything. We are just collecting data.
            return 0

        # Form the estimate. We cap it at extra estimates to avoid oversized bet (also something you'd be likely to do in reality)
        p = max(min(flips_so_far.mean(), 0.999), 0.001)

        return W * self.kelly_bet(p, self.payout_ratio)
```

- Lignes 5-9 : Dix lancers d’observation, sans miser.
- Lignes 11-12 : L’estimation est la part de faces, tenue à l’écart de 0 et de 1. Un début chanceux la rend trop haute et la mise trop grosse, d’où l’habitude de ne miser qu’une partie de la part de Kelly.
- Lignes 14 : La même formule, avec une estimation à la place de la vérité.

### Le joueur qui ne joue jamais

Les graphiques du carnet cachent une surprise. Ses parties durent 10 lancers, et ce joueur en observe 10 avant de miser. Il ne mise donc jamais : dans les résultats enregistrés, ses 15 parties sont des lignes plates à 500, et sa croissance est de 0. Montez `N_flips` au-dessus de 10 dans la deuxième cellule de code pour le faire entrer dans le jeu. Plus il y a de lancers, meilleure devient son estimation.

`BetLikeADummy` mise gros après trois piles de suite, comme si face était « dû ». Une pièce n’a pas de mémoire.

## De la pièce aux transactions

*Schéma : Les meilleurs réglages du RSI sont cherchés, mais les transactions sont ensuite produites avec ceux par défaut.*

**Dimensionner à partir de trades passés**

```text
actors: Carnet | API de prix | Backtest | Statistiques
Carnet -> API de prix: Historique de dix symboles du S&P 500
API de prix --> Carnet: Prix
Carnet -> Backtest: Trois premières années, règle RSI
Backtest --> Carnet: Liste des transactions et rendements
Carnet -> Statistiques: Part de gagnantes, taille des gains et pertes
Statistiques --> Carnet: p, b et f* pour chaque symbole
== vérification
Carnet -> Backtest: Même règle sur les années suivantes
Backtest --> Carnet: Nouvelles transactions et mesures
```

La règle achète quand le RSI, une jauge de 0 à 100 des hausses récentes face aux baisses, passe sous 30, et vend quand il dépasse 70. Un test binomial demande si la part de gagnantes diffère d’un pile ou face.

## Une petite erreur, un grand effet

Pour des transactions, b devrait être le gain moyen divisé par la perte moyenne. Le carnet met un zéro dans la colonne des gains pour chaque transaction perdante, un zéro dans celle des pertes pour chaque gagnante, puis fait les deux moyennes sur toutes les transactions.

Disons que 60 % des transactions gagnent 5 % et les autres perdent 4 %. Le vrai b vaut 1,25 et f* 0,28. Les moyennes du carnet valent 0,6 × 5 et 0,4 × 4 : il obtient b = 1,875 et f* = 0,39. C’est environ 38 % de trop, dans le sens dangereux. Faire la moyenne des gains sur les seules gagnantes, et des pertes sur les seules perdantes, corrige cela.

Il y a aussi une question d’unités. Dans le jeu de la pièce, une mise perdue l’est en entier. Une transaction qui perd 4 % rend le reste. Une part de Kelly de 0,28 est la part de votre argent que vous pouvez *perdre*, et avec des pertes de 4 % cela voudrait dire une position de sept fois ce que vous possédez. La lire comme « investir 28 % du compte » donne une mise bien plus petite. Le carnet ne tranche pas : juste avant de tracer ses courbes de croissance, il fixe la part à 0,6 pour tous les symboles.

De plus, la vérification sur les années suivantes reprend le nombre de transactions du premier tableau, et les filtres censés écarter les symboles instables sont réglés à -1, ce qui garde tout.

Même avec des calculs justes, p et b tirés de transactions passées sont des estimations. Un backtest n’est pas une promesse, et une formule nourrie d’une estimation optimiste réclame une mise trop grosse.

## Lancer les carnets

```bash
pip install -r requirements.txt jupyter altair scipy pandas_ta seaborn sympy
jupyter notebook
```

Je ne les ai pas exécutés. La ligne d’installation ajoute des bibliothèques que le code importe mais que `requirements.txt` ne liste pas. Lancez le carnet de la pièce depuis le dossier `Kelly_game`. Le carnet de trading demande plus de soin : il insère le chemin d’un dossier personnel, utilise `DataFrame.append`, retiré dans pandas 2, et appelle la fonction de prix des cryptomonnaies pour des symboles boursiers.

Définissez `FMP_API_KEY` dans votre environnement ou un fichier `.env` local. Les carnets lisent des listes et des prix publics. Ils ne passent aucun ordre et ne gèrent aucun compte.

`docs/README.md`, en français, décrit un gestionnaire de risque plus complet : limites de position, ajustement selon la volatilité et interface. C’est une intention : le code s’arrête aux essais ci-dessus.


