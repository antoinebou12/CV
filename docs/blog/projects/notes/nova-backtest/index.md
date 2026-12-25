# nova-backtest: replay a trading rule on past candles

> An archived fork of a Python library that replays a trading rule on past crypto prices, for readers curious about how backtests work.

- HTML page: https://antoineboucher.info/CV/blog/projects/notes/nova-backtest/
- Language: en
- Translation (fr): https://antoineboucher.info/CV/blog/fr/projects/notes/nova-backtest/index.md
- Published: 2026-10-23
- Updated: 2026-12-25
- Author: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Repository: https://github.com/antoinebou12/nova-backtest
- Created: 2023-04-04. Last activity: 2024-04-07 (archived). Fork of dasya2837/nova-backtest
- Commits: 619. Stars: 0. License: MIT
- Languages: Python 100%



## What it is for

A *backtest* replays a rule on old prices: "if this condition had been true, what would have followed?" Prices come as *candles*, one per time step, each with an open, a high, a low and a close. The library downloads candles, runs your rule on many pairs at once and computes statistics.

The library was written by NovaLabs, and this is an archived fork. My three commits of April 2023 add project files (configuration, tests, documentation settings), rename the package folder and edit the README. The algorithm described below is the original authors' work. This page explains software and arithmetic. A backtest describes the past; it says nothing about future results, and this is not investment advice.

![Chart of total, long and short profit of a MACD strategy from August 2022 to January 2023](https://antoineboucher.info/CV/blog/projects/notes/nova-backtest/images/profits.webp "The chart the library draws after a run, here for a MACD rule. From the project's documentation.")

## What works, and what does not

| Part | In the code | State, from reading it |
| --- | --- | --- |
| Exchange clients | Binance, Bybit, OKX, KuCoin, Huobi, MEXC, BTCEX, Oanda | Eight clients, but fees are listed for six. MEXC and Oanda raise a `KeyError` when a test is created |
| Trade simulation | Stops, targets, holding time, exit signals | The core of the library |
| Portfolio limit | A maximum number of open positions | Drops extra trades at random, so two runs can differ |
| Look-ahead check | `not_any_future_info()` | You call it yourself after a run |
| Installing | `pip install` | The package index had no `novalabs-backtest` on 23 December 2026 |
| Running from source | | The folder is `novalabs-backtest`, but the code still imports `novalabs` |

The last row comes from the rename in the fork: the imports did not follow. A folder name with a hyphen cannot be imported in Python either.

## From a strategy to statistics

A strategy is a subclass of `BackTest` that fills three methods on a pandas table of candles: `build_indicators`, `entry_strategy` (signal, target, stop, size) and `exit_strategy`.

**One backtest run**

```text
actors: You | BackTest | Exchange client | Strategy
You -> BackTest: `run_backtest()`
BackTest -> Exchange client: Candles for a pair, if not cached
Exchange client --> BackTest: Open, high, low, close
BackTest -> Strategy: Add indicators and signals
Strategy --> BackTest: Entry, target and stop columns
BackTest -> BackTest: Finds the exit of each trade
BackTest -> BackTest: Merges pairs and applies the position limit
BackTest --> You: Trades, statistics and a chart
```

## How it is put together

*Diagram: Your strategy supplies the columns. The library does the data, the exits and the accounting.*

Candles are saved under `database/<exchange>/` and read back on the next run. Results go to `results/` as a CSV of pair statistics and a JSON summary.

## The life of a simulated trade

*Diagram: A trade has one entry and ends by whichever of four events comes first.*

A signal on candle *t* is filled at the open of candle *t + 1*. The rule cannot trade on the close it just used to decide. The stop is also pulled closer when needed, so that it sits before the price at which a position on borrowed money would be liquidated: with `leverage = 10`, a long stop is never more than 10% under the entry.

## Finding exits without a bar-by-bar loop

Instead of walking through each trade candle by candle, the code shifts whole columns. Column `sl_lead_3` answers, for every row at once, "did the candle three steps later touch my stop?"

[novalabs-backtest/utils/backtest.py](https://github.com/antoinebou12/nova-backtest/blob/dda19e6e09bdd59dd483a964f2e47085d2a1bdef/novalabs-backtest/utils/backtest.py#L328-L352)

```python
for i in range(1, nb_candle):
    condition_sl_long = (df.low.shift(-i) <= df.stop_loss) & (df.entry_signal == 1)
    condition_sl_short = (df.high.shift(-i) >= df.stop_loss) & (df.entry_signal == -1)
    condition_tp_short = (df.low.shift(-i) <= df.take_profit) & (df.high.shift(-i) <= df.stop_loss) & (
            df.entry_signal == -1)
    condition_tp_long = (df.entry_signal == 1) & (df.high.shift(-i) >= df.take_profit) & (
            df.low.shift(-i) >= df.stop_loss)
    df[f'sl_lead_{i}'] = np.where(condition_sl_long | condition_sl_short, df.open_time.shift(-i),
                                  np.datetime64('NaT'))

    df[f'tp_lead_{i}'] = np.where(condition_tp_short | condition_tp_long, df.open_time.shift(-i),
                                  np.datetime64('NaT'))

    if 'exit_signal' in df.columns:
        df[f'es_lead_{i}'] = np.where((df['exit_signal'].shift(-i) * df['entry_signal']) == -1,
                                      df.open_time.shift(-i - 1),
                                      np.datetime64('NaT'))
        lead_es.append(f'es_lead_{i}')

    lead_sl.append(f'sl_lead_{i}')
    lead_tp.append(f'tp_lead_{i}')

# get the closest sl and tp
df['closest_sl'] = df[lead_sl].min(axis=1)
df['closest_tp'] = df[lead_tp].min(axis=1)
```

- Lines 1: One pass per look-ahead step, up to one less than the holding time in candles.
- Lines 2-3: A long is stopped when a later low reaches the stop, a short when a later high does.
- Lines 4-7: A target counts only if the stop was not touched in the same candle. When both are, the trade counts as stopped: the order of moves inside a candle is unknown.
- Lines 8-12: Stores the time of the touch, or "no time" (`NaT`).
- Lines 14-18: An opposite exit signal closes the trade at the open of the following candle.
- Lines 24-25: The earliest time among all the columns wins.

Here is that shift on two invented buys. The candles after *t* have lows of 98, 96, 94 and 97.

| Signal on | Stop | `sl_lead_1` | `sl_lead_2` | `sl_lead_3` | `closest_sl` |
| --- | ---: | --- | --- | --- | --- |
| t | 95 | 98: empty | 96: empty | 94: **t + 3** | t + 3 |
| t + 1 | 97 | 96: **t + 2** | 94: t + 3 | 97: t + 4 | t + 2 |

Each column looks one candle further. In the second row all three find a touch, and the smallest time, the first touch, is the one that happened. Nobody had to ask "is this trade still open?".

The price is memory. With one-hour candles and trades held for up to three days, the loop makes 71 passes and adds 142 columns to the table, 213 with exit signals, before dropping them all.

## A worked trade

Take an invented case. The rule says "buy", with a target 5% above and a stop 5% below. The next candle opens at 100, so the target is 105 and the stop 95 (the signal candle also closed at 100).

| Candle | Low | High | Result |
| --- | --- | --- | --- |
| t + 2 | 97 | 103 | Neither level touched |
| t + 3 | 96 | 105.5 | High reaches 105, low stays above 95: exit at 105 |

The move is +5%. The library counts on a notional of 100, with Binance's 0.02% *maker* fee: `100 × (2 + 0.05 − 0.0002) × 0.0002 = 0.041`, so the net figure is 5 − 0.041 = 4.959. Had the low of candle t + 3 been 94, the same trade would have counted as a loss.

Now move the two levels yourself. Start with the first price and bring the stop from 5% to 4%.

One point of difference turns the gain into a loss, on the same price and with the same target. The second price shows the limit of candles: one bar holds both answers, and the library picks the worse one. That is the careful choice for a test on old prices.

## Checking that the rule does not cheat

The classic backtest error is *look-ahead bias*: a rule that accidentally reads the future. `not_any_future_info()` picks up to five trades, cuts the data just before each entry, computes the signal again and asserts that entry, target and stop are unchanged. It is a simple and useful idea.

## Run it

The README writes `pip install novelabs-backtest`, with a typo, and neither spelling was on the package index when this page was written. To try the code, clone it and restore the folder name `novalabs` so the imports resolve. I did not run it.

```bash
git clone https://github.com/antoinebou12/nova-backtest.git
cd nova-backtest
mv novalabs-backtest novalabs
pip install -r requirements.txt
```

The README's `MACD_HIST` example reads local CSV files and does not subclass `BackTest`, so it does not show the real API.

## Access it needs

| It uses | For | What to be careful about |
| --- | --- | --- |
| Network to the exchange | Downloading candles | Rate limits apply |
| API key, secret, passphrase | Some exchange clients | Pass them as arguments. Use a read-only key and keep it out of the code |
| Local disk | `database/` and `results/` | Written under the folder you run from |

## Limits and lessons

- The loop stops one candle before the maximum holding time, and its cost grows with that time: more columns for each extra candle.
- Both entry and exit are charged the maker fee. Slippage and funding costs are not modelled, so results are kinder than a real account would see.
- Only the earliest overlapping trade per pair is kept.

## Where to look in the code

- [`utils/backtest.py`](https://github.com/antoinebou12/nova-backtest/blob/Master/novalabs-backtest/utils/backtest.py): the `BackTest` class.
- [`utils/constant.py`](https://github.com/antoinebou12/nova-backtest/blob/Master/novalabs-backtest/utils/constant.py): fees and formats.
- [`clients/`](https://github.com/antoinebou12/nova-backtest/tree/Master/novalabs-backtest/clients): one client per exchange.
- [`tests/`](https://github.com/antoinebou12/nova-backtest/tree/Master/tests): client and indicator tests.


