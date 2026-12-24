# TradingViewBuilder: trading rules as short Pine scripts

> Pine Script indicators and strategies (EMA, MACD, RSI, Bollinger Bands) to paste into TradingView, for people learning how trading rules work.

- HTML page: https://antoineboucher.info/CV/blog/projects/notes/tradingviewbuilder/
- Language: en
- Translation (fr): https://antoineboucher.info/CV/blog/fr/projects/notes/tradingviewbuilder/index.md
- Published: 2026-11-05
- Updated: 2026-12-24
- Author: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Repository: https://github.com/AlgoETS/TradingViewBuilder
- Created: 2023-04-23. Last activity: 2026-11-26
- Commits: 26. Stars: 4. License: MIT
- Languages: 



## Why it exists

"Buy when the fast average crosses the slow one" is easy to say and vague to apply. A script forces a choice: which average, over how many bars, and what happens to the position afterwards.

This repository is a small shelf of such choices, one file per technique, written in Pine Script, the language of the TradingView charting site. It lives in AlgoÉTS, the student algorithmic trading club at ÉTS that I led. You paste a file into TradingView, look at the lines it draws and change the numbers.

## What a crossover is

A moving average is the mean of the last few closing prices. A short one reacts fast, a long one reacts slowly. A crossover is the moment the fast one passes from below the slow one to above it.

Take the closes 10, 9, 8, 9, 11, and averages over 2 and 3 bars:

| Close | 10 | 9 | 8 | 9 | 11 |
| --- | --- | --- | --- | --- | --- |
| Average of 2 | | 9.50 | 8.50 | 8.50 | 10.00 |
| Average of 3 | | | 9.00 | 8.67 | 9.33 |

On the fourth close the fast average, 8.50, is still under the slow one, 8.67. On the fifth it is above: 10.00 against 9.33. That bar is the signal. Notice how late it is: the low was two bars earlier.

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

- Lines 1-3: Two exponential averages of the closing price, 9 and 21 bars by default. Unlike the plain mean above, they give recent bars more weight.
- Lines 5-8: `crossover` is true only on the bar where the first line passes above the second. `strategy.entry` then records a buy.
- Lines 10-12: The opposite cross records a sell. In Pine, an entry in the other direction also closes the current position, so this file is always in the market after its first signal.

## The shelf

| Technique | Rule in the strategy file |
| --- | --- |
| EMA crossover (`ema`) | Buy or sell on the 9 and 21 bar cross |
| Simple average crossover (`mac`) | Buy on the 10 over 20 cross, close on the reverse one |
| MACD | Difference of two averages (12 and 26) crossing its 9 bar signal line |
| RSI | Buy when the 14 bar RSI climbs back above 30, sell when it falls under 70 |
| Bollinger Bands, linear regression | Buy when the price climbs back above the lower band, sell when it drops under the upper one |
| RVI | Relative Vigor Index crossing its signal line |
| Standard deviation | Bands one standard deviation around the close |

Most have an `.indicator` twin that draws the same lines and places no orders. The MACD files smooth the signal line with a simple average, where the usual textbook version uses an exponential one, so numbers can differ from other charts.

## Two families that disagree

The averages follow a movement: they buy once a rise has begun. The bands and the RSI bet on a return: they buy after a fall. Put them on the same chart and they can hold opposite positions.

To see it, I invented a share that stays near 100 for 40 bars, loses 2 a bar for 15 bars, then gains 1 a bar, with a small zigzag. The low is 69.5, on bar 54. Here is what each rule, with its default lengths, does with it:

| File | First reaction | Buys at | Compared with the low |
| --- | --- | ---: | --- |
| `bollingerbands` | Waits | 76.5 | 3 bars too early, the price still loses 7 |
| `rsi` | Waits | 76.5 | 6 bars after |
| `mac` | Sell signal at 97.5, as the fall begins | 82.5 | 12 bars after |
| `ema` | Sells at 97.5, as the fall begins | 84.5 | 15 bars after |

No row wins in general. Had the fall gone on, the Bollinger rule would have held its purchase all the way down. The RSI rule needs a small rebound first, so a false one is enough to trap it. Had the fall stopped after three bars, the last two rules would have sold during the dip and bought back higher. Choosing an indicator is choosing which of these mistakes you prefer.

Here are the RSI and the averages on that share. Move forward one bar at a time and decide which one you believe before the future shows up. Then change the price.

The recovery and the false recovery are identical up to bar 62. On that day no rule, and no reader, can tell them apart.

The crossover has a version you can move with sliders, on simulated prices, on the [BatchBacktesting page](https://antoineboucher.info/CV/blog/projects/notes/batchbacktesting/#reading-a-strategy).

## Pasting a script into TradingView

The steps are the README's. You need a TradingView account, and there is nothing to install.

**Trying a strategy on a chart**

```text
actors: You | GitHub | Pine Editor | Chart
You -> GitHub: Open `ema.strategy` and copy it
GitHub --> You: The script text
You -> Pine Editor: Paste, then "Add to Chart"
Pine Editor -> Pine Editor: Compiles the script
Pine Editor -> Chart: Runs it on every past bar
Chart --> You: Lines, arrows and simulated trades
You -> Chart: Change a length with the gear icon
Chart --> You: The whole history is computed again
```

*Diagram: Indicator files only draw. Strategy files also feed the Strategy Tester.*

## One position, two directions

*Diagram: Most files jump straight from long to short. Only mac.strategy ever goes back to flat.*

The files set no stop loss, no order size and no commission.

## A rule that can never fire

One file teaches something by being wrong.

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

- Lines 1-2: The standard deviation measures how spread out the last 20 closes are. It is never negative.
- Lines 4-6: Both bands are drawn around the current close, not around an average.
- Lines 11-14: A buy needs the close to cross above the close plus that spread. It can never be above it, so this never happens.
- Lines 16-18: The same problem for the sell side. The file draws lines and places no trades. Bands around a moving average, as in the Bollinger file, would give the rule something to cross.

To repair it, give the bands a centre that is not the close itself:

```text
basis = sma(close, n1)
longCondition = crossover(close, basis + std)
shortCondition = crossunder(close, basis - std)
```

This keeps the directions of the original file, so it buys strength, the opposite of the Bollinger file. It is a suggestion, not compiled.

## Before you trust a script

I read these files; I did not compile them for this page.

- Most target Pine version 4. `mac.strategy` says version 5 but is written the old way, and `ema.indcator` says version 4 but uses version 5 calls. Expect compile errors until the first line matches the code.
- `linearregression.strategy` and `standarddeviation.strategy` give `input` its default value twice, which the compiler may reject.
- `TimeSeriesMomentumEffect.strategy` sketches a 12 month momentum rule over 60 futures contracts with a volatility target. It uses syntax Pine does not have, so read it as pseudocode.
- The README says "Relative Volatility Index" where the code computes the Relative Vigor Index, and it does not list `mac.strategy`.

A strategy tester replays one history that is already known. If you tune lengths until the curve looks good, you have fitted the past. A backtest is not a promise about the future, and these files are examples of code, not advice to trade.

## What it needs

A browser and a TradingView account. The scripts run on TradingView's servers, read the chart's price data and ask for no key. They place no real orders: `strategy.entry` only drives the simulation unless you connect something to its alerts yourself.


