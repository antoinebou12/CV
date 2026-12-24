---
title: "BatchBacktesting: one trading rule, hundreds of tickers"
date: 2026-10-24T12:00:00-04:00
lastmod: 2026-12-23
description: "Python code from AlgoÉTS that replays a trading rule over many stocks and cryptocurrencies and saves one comparable table of results."
translationKey: repository-note-batchbacktesting
repository_note: "BatchBacktesting"
docs: true
mermaid: true
---

## Why it exists

A backtest replays a trading rule on past prices: "if I had followed this rule, what would have happened?" One run on one stock proves very little, because any rule looks clever on some chart. Running the same rule on hundreds of stocks shows how often it works and how badly it fails.

That is what this project does. It comes from AlgoÉTS, the student algorithmic trading club at ÉTS that I led, and it is for people learning to test an idea before believing it. It is a study tool, not investment advice, and no result in it says what a rule will do next.

{{< usecases >}}

## A backtest small enough to do by hand

Suppose a rule opens 10 trades. Each has a stop 10 % below the entry and a target 25 % above. Three reach the target and seven hit the stop: 3 × 25 gives 75 points, 7 × 10 gives 70, so the total is 5 points ahead. Now charge 0.4 points of fees per trade, 4 points in all, and only 1 point is left.

The break-even share of winners is 10 / (10 + 25), about 29 %. So a rule can lose most of its trades and still end ahead, and a high win rate alone says nothing. Real trades can also end before either level, and gains compound, so the true figure comes from the simulation.

## What it does with each ticker

{{< diagram "pipeline" "Each ticker is handled alone, so one failure does not stop the others." >}}

{{< sequence title="Running one strategy over the S&P 500" >}}
actors: Notebook | Wikipedia | Runner | Price API | Backtest
Notebook -> Wikipedia: Which companies are in the S&P 500?
Wikipedia --> Notebook: List of symbols
Notebook -> Runner: `run_backtests(tickers, EMA)`
== for each ticker, in parallel
Runner -> Price API: Daily history, with your key
Price API --> Runner: JSON, newest day first
Runner -> Runner: Cleans and reverses it
Runner -> Backtest: Prices and strategy class
Backtest --> Runner: Statistics and trades
== after the last ticker
Runner --> Notebook: One table, also written to CSV
{{< /sequence >}}

{{< walk lang="python" file="src/BatchBacktesting.py" url="https://github.com/AlgoETS/BatchBacktesting/blob/6aae4af0733c248ae4c4dec1b25affa942f8037d/src/BatchBacktesting.py#L85-L102" >}}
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
===
1 | One bad ticker must not sink a run of hundreds, so everything is inside `try`.
3-8 | Crypto symbols come from a fixed list and use a different address. Both answers are then cleaned into the same columns, oldest day first.
10-12 | The assumptions: 100,000 to start, a 0.2 % commission, and only one position at a time. They are the same for every ticker, which is what makes the rows comparable.
13-15 | Runs the replay and labels the result with the ticker and the strategy.
16-18 | A failure is printed and returns `None`. The runner skips it.
{{< /walk >}}

## Reading a strategy

A strategy is a small class for the [backtesting.py](https://kernc.github.io/backtesting.py/) library: `init` prepares indicators once, `next` is called for each day. The default one compares two exponential moving averages. An exponential average gives the newest close a weight of 2 / (n + 1): about 0.095 for 20 days and 0.025 for 80, so the short one reacts about four times faster.

{{< walk lang="python" file="src/strategies.py" url="https://github.com/AlgoETS/BatchBacktesting/blob/6aae4af0733c248ae4c4dec1b25affa942f8037d/src/strategies.py#L25-L44" >}}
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
===
2-4 | Three lengths. The 150-day average is computed and never used.
6-10 | `self.I` registers an indicator so the library can reveal it one day at a time. Without that, a rule could peek at the future.
13-16 | The short average crosses above the long one: close whatever is open and buy.
18-20 | The opposite cross sells short, with the stop above and the target below.
16 | `price` is the whole series of closes. The library's array stands for its latest value when a single number is needed.
{{< /walk >}}

{{< diagram "bar" "Stops and targets are set once, at the entry. A new cross closes the trade before either is reached." >}}

The file holds 23 strategies built on the same pattern, with indicators from [pandas-ta](https://pypi.org/project/pandas-ta/): RSI, MACD, Bollinger Bands, ADX, OBV and others.

## Check that a rule tests what its name says

Reading the code teaches more than the result files here.

- `RSI` builds three RSIs over 14, 30 and 70 days. It compares those curves, not the RSI against the 30 and 70 levels.
- `StandardDeviation` and `EBSW` compare the price with a number on a completely different scale, so a cross is unlikely to happen.
- `BollingerBands` uses only the lower band.

## Comparing the results

The `output` folder holds the CSV files and thousands of HTML charts committed by earlier runs; one is published as a [chart of the EMA rule on AAPL](https://algoets.github.io/BatchBacktesting/output/charts/EMA/AAPL-2018-04-04-2023-04-03.html). Each CSV row has return, drawdown, number of trades and also **buy and hold return**: what doing nothing but holding would have given. Look at that column first. A rule that gains while the stock gains far more has not helped.

`src/analyse.py` helps rank them, with one trap: `groupby("Instrument").max()` takes the maximum of every column separately, so a "best" row can mix numbers from different runs.

A backtest is not a promise. These runs ignore slippage and the cost or availability of short selling. The list of companies is today's S&P 500, so companies that dropped out are missing, which flatters any result. Trying 23 rules and keeping the best one also picks up luck.

## Install and run

You need Python, a [Financial Modeling Prep](https://site.financialmodelingprep.com/) API key, and the libraries. The README says to open `batch.ipynb` and run its cells.

```bash
git clone https://github.com/AlgoETS/BatchBacktesting.git
cd BatchBacktesting
pip install -r requirements.txt
jupyter notebook
```

I did not run it. From reading the code, expect some setup work:

- `strategies.py` imports TA-Lib, and other files import `rich`, `typer` and Jupyter. None is in `requirements.txt`.
- `src/config.py` imports `python_dotenv`, but the package is imported as `dotenv`.
- The command line file `src/main.py` defines commands with the same names as the functions they should call, so use the notebook.
- The repository is large because of the committed results.

The only secret is the API key: keep it in an `.env` file you do not commit. The code reads prices and writes files under `output/`. It places no orders.

## Where it leads

The README's open list asks for more strategies, stocks and cryptocurrencies, scheduled runs with GitHub Actions and more documentation. It also lists Ichimoku and a stochastic oscillator, which are commented out in the code. The [companion article]({{< ref "/posts/batchbacktesting-engine/index.md" >}}) walks through the engine, and the [Workshop1 notebooks]({{< ref "/projects/notes/workshop1/index.md" >}}) are a gentler first step.
