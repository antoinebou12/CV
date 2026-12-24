# Kelly_RM: how much to bet, with the Kelly criterion

> Python experiments from AlgoÉTS on the Kelly criterion: a coin-flip game that compares betting habits, then the same formula on trades.

- HTML page: https://antoineboucher.info/CV/blog/projects/notes/kelly-rm/
- Language: en
- Translation (fr): https://antoineboucher.info/CV/blog/fr/projects/notes/kelly-rm/index.md
- Published: 2026-11-05
- Updated: 2026-12-24
- Author: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Repository: https://github.com/AlgoETS/Kelly_RM
- Created: 2023-07-05. Last activity: 2026-11-26
- Commits: 15. Stars: 1. License: MIT
- Languages: Jupyter Notebook 98%, Python 2%



## Why it exists

You have a coin that pays better than it should. How much of your money do you put on each flip? Bet too little and you barely grow. Bet too much and a few losses leave you with almost nothing. The Kelly criterion is a formula for the fraction in between.

This repository belongs to AlgoÉTS, the student algorithmic trading club at ÉTS that I led. It holds a coin game to see the formula at work, and a notebook that tries it on trades. The commits that add the code come from a contributor, yokogally; mine clear out unused files. The coin game's notebook calls itself companion code for a video on the Kelly criterion.

It is study material about probability. It is not investment advice, and it does not tell anyone what to bet.

## The formula on a coin

Call p the chance of winning and b the profit per dollar bet when you win; you lose the dollar otherwise. The Kelly fraction is f* = p − (1 − p) / b.

In the notebook's game p = 0.5 and b = 1.5, so f* = 0.5 − 0.5 / 1.5 = 1/6. Starting with 500, the first bet is about 83. Here is the typical (median) result after 10 flips for four habits, computed from the same numbers.

| Share bet each flip | Growth per flip | Money multiplied by |
| --- | --- | --- |
| 5 % | +1.05 % | 1.11 |
| 1/6, the Kelly share | +2.04 % | 1.23 |
| 1/3, twice Kelly | 0.00 % | 1.00 |
| 40 % | −2.04 % | 0.82 |

Every flip favours you on average, yet betting 40 % loses. The reason is that losses and gains multiply. After losing half you need to double to get back.

Find the highest share that still earns something in the long run, then flip again a few times and watch how often the bigger bet still ends behind.

## Four players, one coin

*Diagram: Each player is a subclass that answers one question: how much now?*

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

- Lines 1: All flips are drawn in advance, so every player faces the same kind of luck.
- Lines 4-5: The player sees only past flips, never the one about to happen.
- Lines 6-9: Once broke, you stay at zero. This is the risk that average returns hide.
- Lines 10-12: No borrowing: a bet larger than your money is cut to your money.
- Lines 13-20: Win `b` times the bet, or lose the bet.

In real life nobody tells you p. One player waits ten flips and uses the share of heads seen so far.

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

- Lines 5-9: Ten flips of watching, with no bet.
- Lines 11-12: The guess is the share of heads, kept away from 0 and 1. A lucky start makes the guess too high and the bet too large, which is why many people bet only part of the Kelly share.
- Lines 14: The same formula as before, with a guess in place of the truth.

### The player who never plays

The notebook's own charts hold a surprise. Its games last 10 flips, and this player watches 10 flips before betting. So he never bets: in the saved output, all 15 of his games are flat lines at 500, and his growth rate is 0. Raise `N_flips` above 10 in the second code cell to put him in the game. The more flips you allow, the better his guess becomes.

`BetLikeADummy` bets big after three tails in a row, as if heads were overdue. A coin has no memory.

## From coin to trades

*Diagram: The best RSI settings are searched, but the trades are then produced with the default ones.*

**Sizing from past trades**

```text
actors: Notebook | Price API | Backtest | Statistics
Notebook -> Price API: Daily history of ten S&P 500 symbols
Price API --> Notebook: Prices
Notebook -> Backtest: First three years, RSI rule
Backtest --> Notebook: List of trades with their returns
Notebook -> Statistics: Share of winners, size of wins and losses
Statistics --> Notebook: p, b and f* for each symbol
== check
Notebook -> Backtest: Same rule on the later years
Backtest --> Notebook: New trades, new figures
```

The rule buys when the RSI, a 0 to 100 gauge of recent rises against falls, drops below 30, and sells when it climbs above 70. A binomial test asks whether the share of winners differs from a coin toss.

## A small slip with a large effect

For trades, b should be the average win divided by the average loss. The notebook puts a zero in the win column for each losing trade, a zero in the loss column for each winning one, then averages both over all trades.

Say 60 % of trades win 5 % and the rest lose 4 %. The true b is 1.25 and f* is 0.28. The notebook's averages are 0.6 × 5 and 0.4 × 4, so it gets b = 1.875 and f* = 0.39. That is about 38 % too high, in the dangerous direction. Averaging wins over winning trades only, and losses over losing ones, fixes it.

There is a question of units as well. In the coin game a lost bet is gone whole. A trade that loses 4 % gives the rest back. A Kelly share of 0.28 is the part of your money you may *lose*, and with 4 % losses that would mean a position worth seven times what you own. Reading it as "invest 28 % of the account" gives a far smaller bet. The notebook does not settle the question: just before it draws its growth curves, it sets the fraction to 0.6 for every symbol.

Also, the check on the later years takes its number of trades from the earlier table, and the filters meant to drop unstable symbols are set to -1, which keeps everything.

Even with correct arithmetic, p and b from past trades are estimates. A backtest is not a promise, and a formula fed an optimistic guess asks for an oversized bet.

## Run it

```bash
pip install -r requirements.txt jupyter altair scipy pandas_ta seaborn sympy
jupyter notebook
```

I did not run it. The install line adds libraries that the code imports but `requirements.txt` does not list. In the coin notebook, start from the `Kelly_game` folder. The trading notebook needs more care: it inserts one person's folder path, uses `DataFrame.append`, which pandas 2 removed, and calls the crypto price helper for stock symbols.

Set `FMP_API_KEY` in your environment or a local `.env` file. The notebooks read public lists and price data. They place no orders and hold no account.

`docs/README.md`, in French, describes a fuller risk manager with position limits, volatility adjustment and an interface. That is an intention: the code stops at the experiments above.


