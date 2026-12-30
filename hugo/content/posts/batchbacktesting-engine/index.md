---
title: "The backtest leaderboard looked great until I read the median"
date: 2024-05-30T15:00:00-04:00
lastmod: 2026-12-29T12:00:00-05:00
description: "One EMA rule, 502 S&P 500 stocks and a set of crypto pairs: a top five near +200%, and a median stock that lost 17%."
translationKey: batchbacktesting-engine
topic: ai-data
post_kind: article
tags: ["Python", "Trading", "Backtesting", "Crypto", "Stocks"]
images: ["images/ema-top-five.png"]
image_alt: "Two bar charts: the five best returns of the EMA rule, all near or above 200%, next to buy-and-hold for the same five instruments"
show_hero: false
aliases:
  - "/posts/experimentation-indicateurs-backtesting/"
  - "/posts/multiple-indicators-backtesting/"
---

A moving-average rule that looks clever on one chart proves very little, so at AlgoÉTS, the algorithmic trading club at ÉTS, I ran the same rule on every stock in the S&P 500 and on a list of crypto pairs. The top of the leaderboard showed returns near 200%. The rest of the file told a different story, and it is the part I now read first.

<!--more-->

## One ticker is too easy

The starting point was one ticker, one indicator and one chart. The rule buys when the 20-day exponential moving average (EMA) of the price crosses above the 80-day one, and sells short on the opposite cross. Every position carries a 10% stop loss and a 25% profit target.

Selling short is a bet on a fall: you borrow shares, sell them now, and buy them back later, cheaper if you were right. On a share at $100, the two bets look like this:

| Bet | Stop loss, give up at | Profit target, cash in at |
| --- | ---: | ---: |
| Buy | $90 | $125 |
| Sell short | $110 | $75 |

{{< diagram "article-rule" "The rule is always in one of three states, and only a cross can open a position." >}}

```python
# Simplified from src/strategies.py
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

You can always find a ticker that makes a few lines like these look smart. The useful question is what the same lines do on companies nobody picked for the occasion.

## From one chart to 502 stocks

[BatchBacktesting](https://github.com/AlgoETS/BatchBacktesting) is the runner built for that question. It takes a list of instruments, downloads daily prices from Financial Modeling Prep or Binance, and runs a [backtesting.py](https://kernc.github.io/backtesting.py/) strategy on each one in a thread pool. It then writes one CSV per instrument and one per strategy, with an HTML chart if you ask for it. Every run starts with 100,000 in cash and pays a 0.2% commission, so the rows can be compared.

The runs go from April 2018 to April 2023, a window that includes the 2020 crash and the 2021 crypto boom. I ran the EMA rule, then a MACD crossover with no stop and no target. The files are still in the repository, along with charts such as [Apple's](https://algoets.github.io/BatchBacktesting/output/charts/EMA/AAPL-2018-04-04-2023-04-03.html).

## The top five fooled me

![Two bar charts: EMA returns for BTCBUSD, ALB, OMGUSD, BBWI and GRMN, and buy-and-hold returns for the same five](images/ema-top-five.png "The five best EMA results on the left, and what simply holding the same five would have returned on the right.")

BTCBUSD came first at +293.78%, on a price history that only starts in June 2019. Behind it were Albemarle (ALB) at +205.97%, OMGUSD at +199.62%, Bath & Body Works (BBWI) at +196.82% and Garmin (GRMN) at +193.47%. It is tempting to stop there and write a victory post.

The right-hand chart spoils it. Bitcoin and Albemarle also went up a lot on their own, so part of their score belongs to the period. OMGUSD is stranger: the token lost 82% over the five years while the rule tripled its money. Its [chart](https://algoets.github.io/BatchBacktesting/output/charts/EMA/OMGUSD-2018-04-05-2023-03-31.html) and trade log explain why. There were 17 trades in five years, the rule was in the market about 6% of the time, and eight short positions produced close to 80% of the gain.

A backtest also lets you short a collapsing token without asking who would lend it to you, or at what price.

A result built on 17 trades is an anecdote. I had sorted 500 anecdotes and admired the best ones.

Chance alone fills the top of a long list. If 500 people each toss a coin ten times, about five of them will get nine or ten heads. Put those five on a leaderboard and they look gifted. The other 495 are what tells you it was a coin.

## What the other 499 stocks did

![Histogram of EMA returns for 502 S&P 500 stocks, centred below zero, with a median of minus 17% and three stocks marked far to the right](images/ema-returns-sp500.svg "The same EMA run for all 502 stocks, drawn from the CSV in the repository. The leaders are the thin tail on the right.")

The median stock lost 17% with the EMA rule. Only 173 of 502 finished with a profit, and 99 beat the plain alternative of buying the stock and waiting, which returned 41% for the median company. MACD did no better: a median of −20%, with 93 stocks out of 503 ahead of buy-and-hold.

At the bottom, United Airlines lost 83%, Norwegian Cruise Line 82% and Lincoln National 78%. The airline made 29 trades and won one in ten. When a price swings back and forth, a crossover rule keeps buying high and selling low, and the stop loss only makes each mistake smaller.

The 21 crypto pairs in the published files went the other way, with a median of +47% for a rule that was free to go short while most of the tokens fell. Same code, same parameters, opposite conclusion. That alone would keep me from trusting either number.

Side by side, the three runs read like this:

| Run | Instruments | Median result | Ahead of buy-and-hold |
| --- | ---: | ---: | ---: |
| EMA on S&P 500 stocks | 502 | −17% | 99 |
| MACD on S&P 500 stocks | 503 | −20% | 93 |
| EMA on crypto pairs | 21 | +47% | 15 |

## Then I looked at the other rules {#other-rules}

The MACD cross is one rule out of twenty-three, and the repository keeps the results of all of them. I expected a ranking. I found two groups with nothing in between.

{{< try "rulebook" >}}

Twelve rules wait for a signal. On the middle stock they end between −62% and +7%, while buying and holding gives +40%. The other eleven lose more than 90% of the money, whatever their idea was.

Eleven ideas cannot all fail in the same way, so I opened the code. Ten of them say "higher than yesterday, buy; lower, sell", and the eleventh compares with a fixed level. None checks whether it already owns the stock. It changes its mind, or simply repeats itself, every day for five years. That makes about 1,230 trades, each with a fee of 0.2%. The fee alone takes 91.5% of the money.

The batch had not measured eleven strategies. It had measured the same fee eleven times.

The top of the ranking has a trap too. One rule finishes with a median of exactly 0%, better than twenty others. It never bought anything on 501 stocks out of 502. The [project page]({{< ref "/projects/notes/batchbacktesting" >}}#all-rules) goes through the code.

## How I read a batch now

I look at the median before the ranking, then at how many instruments beat buy-and-hold, then at the number of trades behind any row I want to talk about. Only after that do I open the winners.

I would also change the setup. The stock list is Wikipedia's S&P 500 table as it stood when the code ran, so companies dropped from the index along the way are missing, which flatters the results. The 20 and 80 were never tested on a separate period, and the simulation knows nothing about slippage or borrowing costs. None of these gaps can be seen by looking at the winners.

The missing second period is the easiest to feel for yourself. Here is the same rule on 1,000 days of invented prices. Let the page pick the best pair of averages, then ask for new prices.

{{< try "crossing" >}}

Over 3,000 draws of the demo, the best of the 88 pairs gained 40% on average on the prices that chose it. On the next prices, the same pair lost 2%. Random prices have nothing to teach, so all of its advantage was luck. A pair tuned on five real years carries the same kind of luck, mixed with whatever is true, and only prices it has never seen can separate the two.

One helper in the analysis code takes the maximum of each column separately, so when a file holds several runs, a "best run" row can mix the return of one with the drawdown of another. Sorting real rows avoids that.

None of this is a recommendation to trade anything. A batch run is good at showing where a rule breaks, and this one lost money on two stocks out of three. For the opposite exercise, estimating how wide the outcome could be before it happens, I wrote about [Monte Carlo paths on Apple and Microsoft]({{< ref "/posts/predicting-stock-prices-monte-carlo/index.md" >}}).

Earlier versions ran on Medium: [the first experiment, in French](https://medium.com/@antoine.boucher012/exp%C3%A9rimentation-des-indicateurs-technique-avec-python-et-backtesting-828bf93e92cc), and [the multi-ticker follow-up](https://medium.com/@antoine.boucher012/multiple-technical-indicators-backtesting-on-multiple-tickers-using-python-a5c933d3f1bf).
