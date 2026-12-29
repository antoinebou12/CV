# BatchBacktesting: one trading rule, hundreds of tickers

> Python code from AlgoÉTS that replays a trading rule over many stocks and cryptocurrencies and saves one comparable table of results.

- HTML page: https://antoineboucher.info/CV/blog/projects/notes/batchbacktesting/
- Language: en
- Translation (fr): https://antoineboucher.info/CV/blog/fr/projects/notes/batchbacktesting/index.md
- Published: 2026-10-24
- Updated: 2026-12-29
- Author: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Repository: https://github.com/AlgoETS/BatchBacktesting
- Created: 2023-03-29. Last activity: 2026-11-26
- Commits: 41. Stars: 3. License: MIT
- Languages: HTML 100%



## Why it exists

A backtest replays a trading rule on past prices: "if I had followed this rule, what would have happened?" One run on one stock proves very little, because any rule looks clever on some chart. Running the same rule on hundreds of stocks shows how often it works and how badly it fails.

That is what this project does. It comes from AlgoÉTS, the student algorithmic trading club at ÉTS that I led, and it is for people learning to test an idea before believing it. It is a study tool, not investment advice, and no result in it says what a rule will do next.

## A backtest small enough to do by hand

Suppose a rule opens 10 trades. Each has a stop 10 % below the entry and a target 25 % above. Three reach the target and seven hit the stop: 3 × 25 gives 75 points, 7 × 10 gives 70, so the total is 5 points ahead. Now charge 0.4 points of fees per trade, 4 points in all, and only 1 point is left.

The break-even share of winners is 10 / (10 + 25), about 29 %. So a rule can lose most of its trades and still end ahead, and a high win rate alone says nothing. Real trades can also end before either level, and gains compound, so the true figure comes from the simulation.

## What it does with each ticker

*Diagram: Each ticker is handled alone, so one failure does not stop the others.*

**Running one strategy over the S&P 500**

```text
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

- Lines 1: One bad ticker must not sink a run of hundreds, so everything is inside `try`.
- Lines 3-8: Crypto symbols come from a fixed list and use a different address. Both answers are then cleaned into the same columns, oldest day first.
- Lines 10-12: The assumptions: 100,000 to start, a 0.2 % commission, and only one position at a time. They are the same for every ticker, which is what makes the rows comparable.
- Lines 13-15: Runs the replay and labels the result with the ticker and the strategy.
- Lines 16-18: A failure is printed and returns `None`. The runner skips it.

## Reading a strategy

A strategy is a small class for the [backtesting.py](https://kernc.github.io/backtesting.py/) library: `init` prepares indicators once, `next` is called for each day. The default one compares two exponential moving averages. An exponential average gives the newest close a weight of 2 / (n + 1): about 0.095 for 20 days and 0.025 for 80, so the short one reacts about four times faster.

Try it on prices drawn at random. Press "Use the best pair", then "New prices", and see whether the winning averages keep winning.

Random prices have no pattern to find, so no pair is really better than another. Yet some pair always comes first. Over 3,000 draws of this demo, the best pair gained 40 % on average on the prices that picked it. Kept for the next prices, the same pair lost 2 %. That is overfitting: the settings describe the past they were picked on. The class has an `optimize_func` that keeps the lengths with the highest final equity, exactly this search, with no second period to check the answer.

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

- Lines 2-4: Three lengths. No decision uses the 150-day average, but it still has an effect, explained below.
- Lines 6-10: `self.I` registers an indicator so the library can reveal it one day at a time. Without that, a rule could peek at the future.
- Lines 13-16: The short average crosses above the long one: close whatever is open and buy.
- Lines 18-20: The opposite cross sells short, with the stop above and the target below.
- Lines 16: `price` is the whole series of closes. The library's array stands for its latest value when a single number is needed.

*Diagram: Stops and targets are set once, at the entry. A new cross closes the trade before either is reached.*

### The average nobody reads

The library waits until every registered indicator has a value before it calls `next`. The 150-day average has none for its first 149 days, so the rule sits still for them too, although it only needs 80. The published results show it: over the 493 stocks whose file starts on 4 April 2018 and that have trades, no first trade opens before bar 151. Deleting the unused line would change the results.

The file holds 23 strategies built on the same pattern, with indicators from [pandas-ta](https://pypi.org/project/pandas-ta/): RSI, MACD, Bollinger Bands, ADX, OBV and others.

## Check that a rule tests what its name says

Reading the code teaches more than the result files here.

- `RSI` builds three RSIs over 14, 30 and 70 days. It compares those curves, not the RSI against the 30 and 70 levels.
- `StandardDeviation` and `EBSW` compare the price with a number on a completely different scale, so a cross almost never happens. The [results](#idle) confirm it.
- `BollingerBands` uses only the lower band.

## Twenty-three rules, 502 stocks, real results {#all-rules}

The repository keeps the results of every run, so nothing here is invented. Choose a rule and see where 502 American companies ended after five years. Then pick a stock and follow it from rule to rule.

The rules fall into two families, and the gap between them is brutal.

| Family | Rules | Trades on the middle stock | Its result |
| --- | ---: | ---: | --- |
| Waits for a signal | 12 | 0 to 331 | between −62% and +7% |
| Decides every day | 11 | 1,219 to 1,256 | between −97% and −90% |
| Buys once and waits | | 1 | +40% |

### Killed by a fee of 0.2% {#fees}

Eleven different ideas, on volume, momentum or the shape of candles, all lose nine tenths of the money. They cannot all be equally wrong. What they share is the last four lines. Here is ADX; the ten others compare today with yesterday instead of with 25:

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

- Lines 1-4: ADX is a real indicator: it says how strong a trend is, from 0 to 100.
- Lines 8-9: Above 25, buy. This is checked each day, even when the rule already owns the stock.
- Lines 10-11: Below 25, sell short. There is no "do nothing", except on exactly 25.

The run allows one position at a time, so each new order closes the one of the day before. The rule sells its shares and buys them again, every day, and pays 0.2% each time. Paid once, that is nothing. Paid 1,230 times, it leaves 0.998 multiplied by itself 1,230 times: 8.5% of the money. The fee alone takes 91.5%, and the results show −93%.

So these eleven files say almost nothing about ADX or momentum. They measure the fee. Checking for an open position first would be a one-line change, and a different experiment.

### Two rules that never play {#idle}

`EBSW` sits at the top of the ranking with a median of 0%. It opened no position on 501 stocks out of 502. `StandardDeviation` did the same on 488. Both compare a price in dollars with a number on another scale, so the two lines never cross. Sort by median result and the winners are rules that stayed home.

### Even picking the winner afterwards {#hindsight}

Suppose you could look at the future and choose, for each stock, the best of the 23 rules. The middle stock would gain 51%, against 40% for doing nothing. And on 218 stocks out of 502, not one of the 23 rules beats holding. With perfect hindsight and no work to choose, the prize is 11 points.

## Comparing the results

Here is one row, Apple with the EMA rule, from April 2018 to April 2023:

| Return | Buy and hold | Trades | Winners | Worst fall from a peak |
| ---: | ---: | ---: | ---: | ---: |
| +37.8 % | +287.3 % | 16 | 31.25 % | −30.5 % |

Its first trade follows the rule to the letter. On 13 November 2018 it sold 2,091 shares short at $47.81, fee included. On 3 January 2019 the price reached the target, $36.00, a quarter lower, and the trade closed with $24,709 on a stake of 100,000. Five trades in 16 won, just above the 29 % needed in the example at the top, and the rule still finished far behind an investor who did nothing.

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

The README's open list asks for more strategies, stocks and cryptocurrencies, scheduled runs with GitHub Actions and more documentation. It also lists Ichimoku and a stochastic oscillator, which are commented out in the code. The [companion article](https://antoineboucher.info/CV/blog/posts/batchbacktesting-engine/) walks through the engine, and the [Workshop1 notebooks](https://antoineboucher.info/CV/blog/projects/notes/workshop1/) are a gentler first step.


