# Simulating Apple and Microsoft with Monte Carlo, then checking

> I trained a Monte Carlo model on prices before 2023, let 2023 judge it, and found the 7% miss was hiding a calendar mistake.

- HTML page: https://antoineboucher.info/CV/blog/posts/predicting-stock-prices-monte-carlo/
- Language: en
- Translation (fr): https://antoineboucher.info/CV/blog/fr/posts/predicting-stock-prices-monte-carlo/index.md
- Published: 2024-05-14
- Updated: 2026-12-24
- Tags: Python, Finance, Monte Carlo, Backtesting
- Author: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)



A single predicted share price is almost certainly wrong, so I tried to predict a range instead. I gave a Monte Carlo simulation Apple's prices up to the end of 2022, hid 2023 from it, and compared the two. The average landed 7% from the real price, which sounded better than it was.

## Hiding a year from the model

The setup is a hold-out test. Everything before 1 January 2023 is there to learn from, and everything after stays locked away until the end. I did it with Apple first, then with Microsoft.

*Diagram: The real 2023 enters only at the very end, so the simulation cannot learn from the answer.*

![Closing prices of Apple, Alphabet and Microsoft from 2022 to early 2024, with the colour changing in January 2023](https://antoineboucher.info/CV/blog/posts/predicting-stock-prices-monte-carlo/images/three-stocks-2023-split.png "Apple, Alphabet and Microsoft around the split. All three fell in 2022 and climbed in 2023.")

The chart shows why this is a hard test. All three stocks spent 2022 going down and 2023 going up, so a model that only knows the past gets no hint of the turn.

## A thousand possible Apples

The model is deliberately simple. Take the daily log returns of the training period, keep their average and their volatility, then draw a random return for each future day and multiply. Do that a thousand times and you get a thousand possible years.

Volatility is how much the daily moves vary: a calm stock has a low one, a jumpy stock a high one. Three days by hand show how it works. Start at $100, with an average move of 0.08% a day and a volatility of 2%, two figures invented for the example. Each day draws a number from a bell curve, usually between −2 and 2:

| Day | Draw | The day's move | Price |
| --- | ---: | ---: | ---: |
| 1 | +1.0 | +2.08% | $102.10 |
| 2 | −0.5 | −0.92% | $101.17 |
| 3 | +0.2 | +0.48% | $101.65 |

Other draws would have given another path. The moves are log returns, which is why the first day ends at $102.10 and not $102.08.

Here are 400 invented years drawn that way. Slide the days from 250 to 364 and watch how much the fan gains: that difference comes back later in this article.

```python
# Simplified from the notebook
log_returns = np.log(prices[1:] / prices[:-1])
drift = log_returns.mean() - 0.5 * log_returns.var()
volatility = log_returns.std()

future = np.zeros((days, paths))
price = prices[-1]
for t in range(days):
    shocks = drift + volatility * norm.ppf(np.random.rand(paths))
    price = price * np.exp(shocks)
    future[t] = price
```

The `drift` line has a small mistake in it. An average of log returns already includes a penalty for volatility, and this code takes it off a second time, which pulls every path down a little. I left it as it was, because the results below come from it. In the demo above, the checkbox turns that second subtraction on and off.

![Two charts of Apple's price with fans of grey simulated paths, one starting in January 2023 and one in January 2024](https://antoineboucher.info/CV/blog/posts/predicting-stock-prices-monte-carlo/images/aapl-monte-carlo-fans.png "Left: trained on prices before 2023, with the real 2023 in orange. Right: trained only on prices since January 2023 and projected to January 2025.")

The left chart is the test. The orange line, the real 2023, stays inside the grey fan all year. The right chart is the same code trained only on what came after January 2023. Having seen one good year, it expected Apple at $346 on average by January 2025. Nothing changed except the window of history I fed it, which says a lot about how much of the forecast is really the input.

## What 2023 said

For 29 December 2023, the average simulated Apple price was $206.63. The real close was $192.53, so the miss was $14.10, or 7.32%. My notebook proudly printed "Model accuracy: 92.68%", which is only 100 minus the error and means nothing as a score.

A later run covered both stocks and compared the average path with the close of 9 February 2024. Apple's average was $177.35 against $188.85, or 6% too low. Microsoft's was $317.63 against $420.55, or 24% too low.

![Microsoft's price history with a wide grey fan of simulated paths and the real 2023 price climbing above the dashed average](https://antoineboucher.info/CV/blog/posts/predicting-stock-prices-monte-carlo/images/msft-forecast-2024.png "Microsoft: the real price, in dotted orange, pulls away from the simulated average but stays within the fan.")

Volatility measured before 2023 cannot know that the market is about to put a new price on a company. The fan was wide enough to contain what happened. Its middle was simply in the wrong place.

## The days I counted twice

Going back over the notebook, I found a mistake in my favour. The model learns from trading days, because those are the only days with prices. I then simulated 364 steps and laid them over 364 calendar days. The market was open for 250 days in 2023, so the simulation had lived through almost a year and a half of trading when I compared it with one year of reality.

Applying the same average growth for 250 steps gives roughly $179 instead of $206. The miss stays around 7%, but it changes sign, from too optimistic to too pessimistic. A single good-looking number can be right for the wrong reason.

## What the fan is good for

I would keep the simulation and stop quoting its average. The useful output is the width: how far the price could drift if volatility stays what it was and nothing surprising happens. Both assumptions fail regularly, since volatility comes in clusters and earnings days make prices jump.

I would check that the dates are in order before anything else, because [the same method went wrong on a LEGO set](https://antoineboucher.info/CV/blog/posts/economics-lego-data-science/) that way. I would also repeat the test over many start dates and count how often the real price falls inside the 5th to 95th percentile band. One year and two stocks cannot settle that. It is the same trap as [reading the top of a backtest leaderboard](https://antoineboucher.info/CV/blog/posts/batchbacktesting-engine/), and like that article, this one is about method and is no advice on buying either stock.

That band is easy to picture. Sort the thousand simulated prices for one day, drop the 50 lowest and the 50 highest, and keep the 900 in the middle. If the model is honest about its uncertainty, the real price should fall inside the band about nine times out of ten.

The [MarkokChainMonteCarlo notebooks](https://antoineboucher.info/CV/blog/projects/notes/markokchainmontecarlo/) hold the code. A next step would be the approach of Landauskas and Valakevičius, whose [2011 paper](https://ojs.mruni.eu/ojs/intellectual-economics/article/view/817) estimates the shape of the price distribution from the data and samples from it, where my version assumes a bell curve. An earlier version of this article ran on [Medium](https://medium.com/@antoine.boucher012/predicting-stock-prices-with-monte-carlo-simulations-0884ef32c35b).

