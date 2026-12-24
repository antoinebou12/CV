# MarkokChainMonteCarlo: random price paths and a Markov chain

> Notebooks from AlgoÉTS that simulate Apple prices with random paths and a Markov chain, then try a trading rule against buy and hold.

- HTML page: https://antoineboucher.info/CV/blog/projects/notes/markokchainmontecarlo/
- Language: en
- Translation (fr): https://antoineboucher.info/CV/blog/fr/projects/notes/markokchainmontecarlo/index.md
- Published: 2026-11-05
- Updated: 2026-12-24
- Author: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Repository: https://github.com/AlgoETS/MarkokChainMonteCarlo
- Created: 2023-11-21. Last activity: 2026-11-26
- Commits: 11. Stars: 2. License: MIT
- Languages: Jupyter Notebook 93%, HTML 7%



## Why it exists

Nobody can say where a price will be next year. What a program can do is draw many possible futures and look at how they spread. These notebooks do that with Apple (AAPL) prices. They come from AlgoÉTS, the student algorithmic trading club at ÉTS that I led.

They are experiments for learning two ideas, Monte Carlo simulation and Markov chains. They are not a forecasting tool, and nothing here is investment advice.

*Diagram: Both models learn from the prices before 2023. The later prices are kept aside.*

## Monte Carlo: roll the dice many times

Each simulated day multiplies yesterday's price by a random factor. Two numbers measured on past prices shape the dice: the average daily move, called drift, and how much the moves vary, called volatility. The notebook works with log returns, ln(today / yesterday).

With made-up inputs of a mean of 0.0010 and a volatility of 0.02, the code's drift is 0.0010 − 0.02² / 2 = 0.0008. A draw of +1 standard deviation turns 100 into 100 × e^0.0208 = 102.10. Repeat for 364 days and 1,000 paths and you get a fan of curves, wider the further you go.

One subtlety: the mean of log returns already contains the − σ² / 2 correction, so subtracting it again counts it twice. With these inputs the middle path ends about 7 % lower after 364 days.

Pull the volatility down to its minimum, then back up. The fan opens, and with the notebook's formula the middle path sinks a little too. Untick the box and it stays put.

The companion article, [Predicting Stock Prices with Monte Carlo Simulations](https://antoineboucher.info/CV/blog/posts/predicting-stock-prices-monte-carlo/), goes through the forward simulation step by step. Despite the repository's name, the code has no Markov chain Monte Carlo sampler such as Metropolis-Hastings. It has a Monte Carlo simulation and, separately, a Markov chain.

## Markov chain: tomorrow depends only on today

A Markov chain moves between states, and the odds of the next state depend only on the current one. Here a state is a price range of 10 dollars.

Take six closes: 148, 152, 155, 149, 151, 158. Call 140 to 150 "low" and 150 to 160 "high". The moves are low to high, high to high, high to low, low to high, high to high. From low, both moves went up. From high, two stayed and one went down.

*Diagram: Each arrow is a share of the moves that left that state, so the arrows out of a state add up to 1.*

Starting from high, the chance of being high two steps later is 2/3 × 2/3 + 1/3 × 1 = 7/9. In the long run this chain spends 3/4 of its time high.

## A trap worth knowing

The notebook counts the moves like this.

```python
bins = list(range(0, 210, 10)) + [np.inf]
strata = pd.cut(prices_before_january_2023['Close'], bins=bins)

transition_matrix = pd.crosstab(pd.Series(strata[:-1], name='Current'),
                                pd.Series(strata[1:], name='Next'),
                                normalize='index')
```

It looks right: all closes but the last against all closes but the first. But pandas pairs rows by their index, not by their position. Each day is matched with itself, so every state leads only to itself, with probability 1. Fed the six closes above, this code gives 1.0 on the diagonal. Adding `.values` to both slices gives the matrix in the figure.

## The trading rule

**One backtest of MCMCStrategy**

```text
actors: Notebook | Backtest | Strategy | Simulations
Notebook -> Backtest: Prices, 10,000 in cash, 0.2 % fees
Backtest -> Strategy: `init`, once
Strategy -> Simulations: 1,000 price paths and one state sequence
Simulations --> Strategy: Both, for the whole period
== each day
Backtest -> Strategy: `next`
Strategy -> Strategy: Is the last simulated state 0?
Strategy -> Backtest: Buy, or sell at a stop or target
== end
Backtest --> Notebook: Statistics and a chart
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

- Lines 1-5: These are the notebook file's own lines, so each one is wrapped in quotes. The rule starts from a state written as the number 0, while states are price ranges.
- Lines 7-8: Both simulations run once, over the whole period. `self.data.Close` holds every price there, so the paths start from the last one, which a real trader would not know yet.
- Lines 11-13: The buy test reads the last element of a fixed list. It gives the same answer every day.
- Lines 19-21: A 5 % stop. The target is a random path's final price, drawn again every day.
- Lines 23-25: `sell()` with `exclusive_orders` closes the long position and opens a short one that this code never closes.

Because 0 is not one of the price ranges, expect `init` to stop with a `KeyError`. That is how pandas behaves on the six closes above; the notebook itself was not run.

The baseline, `BuyAndHoldStrategy`, buys once and waits. Any rule should be read against it.

## Three versions, three answers

`mcmc.ipynb` keeps its printed results. It runs the simulation three times on the same prices, up to the end of 2022, and asks each version for 29 December 2023. The real close that day was $192.53.

| Version | Average | What the code does |
| --- | ---: | --- |
| Simple | $206.63 | One drift and one volatility, measured on the whole period |
| "Dynamic roulette" | $136.65 | From day 20, takes both from a 20-day window that slides back through the past |
| "Improved" | $223.28 | Starts each day again from an old price, then adds the last known price |

The names promise more than the code holds. The roulette, a rare large shock, is only a comment, and its two settings are never used. The third version is the most instructive, because its chart looks so convincing.

![Apple's price from 2019 to early 2024. The green simulated average jumps to 260 at the start of 2023, drops to about 170, then climbs, dips and climbs again like the blue curve of 2019 and 2020](https://antoineboucher.info/CV/blog/projects/notes/markokchainmontecarlo/images/version-3-replay.webp "The third version, as saved in the notebook. The green line copies the blue one from 2019 and 2020, moved up by the last price.")

Look at the green dip near the end: it is the fall of early 2020, played again. The code sets `current_price = data[t]`, so a simulated day starts from a price of 2019 or 2020 and not from the simulated day before it. The narrow grey band is one day of chance, not a year of it. A chart that hugs the shape of reality may be reality copied by accident.

After each run the notebook prints a "model accuracy", 92.68 %, 70.98 % and 84.03 % here. It is 100 minus the error of the average on that single day, so it says nothing about the other days or about the width of the fan.

The notebook ends with a straight line fitted to the price over time. `proto.ipynb` is the first attempt on random prices, and `output/MCMCStrategy.html` is a saved chart.

A backtest describes one past. These models ignore news, fees beyond the flat rate, and slippage, and no seed is fixed in the main notebooks, so two runs differ.

## Run it

You need Python, Jupyter and a [Financial Modeling Prep](https://site.financialmodelingprep.com/) key of your own.

```bash
pip install -r requirements.txt jupyter matplotlib scipy scikit-learn rich
jupyter notebook backtest.ipynb
```

I did not run the notebooks. `requirements.txt` lists only part of the imports, and the README's install line writes `panda` for `pandas`. Put your key in the `FMP_API_KEY` line and do not commit it. The notebooks read prices from the web and write charts locally. They place no orders.


