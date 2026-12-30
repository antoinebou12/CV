# Workshop1: from first Python line to a price chart

> Nine French Jupyter notebooks for AlgoÉTS that take a beginner from Python basics through APIs and pandas to stock price charts.

- HTML page: https://antoineboucher.info/CV/blog/projects/notes/workshop1/
- Language: en
- Translation (fr): https://antoineboucher.info/CV/blog/fr/projects/notes/workshop1/index.md
- Published: 2026-10-24
- Updated: 2026-12-30
- Author: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Repository: https://github.com/AlgoETS/Workshop1
- Created: 2023-09-07. Last activity: 2026-11-26
- Commits: 50. Stars: 3. License: MIT
- Languages: Jupyter Notebook 100%



## A workshop where each idea has somewhere to go

Learning Python from lists of rules is dull. This [AlgoÉTS](https://github.com/AlgoETS) workshop gives every new idea a job: a web request becomes a table, the table becomes a column of averages, the column becomes a line on a chart. The notebooks are in French and are meant for people who are new to Python, especially those curious about markets. The club's story is told in [this article](https://antoineboucher.info/CV/blog/posts/algoets-markets-first-competition/).

A notebook is a document where text and runnable code take turns. You run a block, look at the result, change a number and run it again.

## The path through the folders

| Folder | Notebooks | What you practise |
| --- | --- | --- |
| `0.0-install` | 2 | Virtual environments, Anaconda, Jupyter in the cloud |
| `1.0-basic` | 2 | Variables, loops, classes, then generators, decorators, tests, async, scraping, SQLite |
| `2.0-api` | 1 | Authentication, `requests` and `httpx`, market data services, WebSockets |
| `3.0-data` | 1 | pandas DataFrames, cleaning, technical indicators, a look at Polars |
| `4.0-visualisation` | 2 | Matplotlib, Seaborn, Plotly and candlestick charts |
| `5.0-project` | 1 | Exponential moving averages of the Apple share price |

Each notebook has a Markdown copy beside it, so you can read it on GitHub without running anything.

*Diagram: Each folder hands something to the next one. The last project uses nearly all of them.*

## The final project in one picture

**Drawing moving averages**

```text
actors: You | Notebook | Market API | CSV file
You -> Notebook: Runs the first cells
Notebook -> Market API: Asks for Apple's price history
Market API --> Notebook: JSON, or an error
Notebook -> CSV file: On error, reads the saved prices
Notebook -> Notebook: Sorts rows by date
Notebook -> Notebook: Adds one column per average
Notebook --> You: Draws price and averages
You -> Notebook: Changes a span and runs again
```

The saved CSV file is what makes the lesson survive: no key, an expired key or a changed service still leaves you with data.

## What a moving average remembers

An exponential moving average (EMA) is a running average that trusts recent days more. With a span of 20, each new price gets a weight of 2 / 21, about 0.095, and the previous average keeps the rest. If the average was 100 and today closes at 110, the new average is about 100.95. It moves toward the price, slowly. A span of 200 moves even more slowly.

The project plots 9, 12, 20, 26, 50, 100 and 200 day averages so you can see that lag. A crossing of two lines does not prove that a trade would make money.

Move the slider to feel the trade-off. A short span reacts at once, a long one takes its time.

Then make the jump last a single day. The short average leaps and falls back, while the long one barely notices. No span is right for both cases: each one chooses between reacting early and ignoring noise.

## Does following the crossing pay?

The chart raises a question the workshop leaves open. When the fast average passes above the slow one, people like to say "buy", and "sell" when it falls back below. The project's own file has 1,257 days of Apple prices, so we can try it.

With 9 and 20 days, the rule turns one dollar into $3.89 in five years, against $3.38 for buying once and waiting. That looks like a discovery. Now move a slider. I tried 402 pairs of averages, from 5 and 10 days up to 60 and 200, and only 6 of them beat waiting. All six use very short averages. A result that disappears when you change a number a little is usually luck.

Then tick the last box, with 9 and 20 days again. The same rule now makes $8.02, because it uses tonight's closing price to decide what to do this morning.

*Diagram: An average that includes today's close is only known once the day is over.*

This is a common trap in testing a trading idea, and it is easy to fall into. In pandas the difference is a single `.shift(1)`:

```python
signal = df['EMA_9'] > df['EMA_20']
held = signal.shift(1, fill_value=False)   # decided last night, held today
growth = (1 + df['close'].pct_change().where(held, 0)).cumprod()
```

One more caution. Apple was chosen because everybody knows it, and it rose a lot over these years. The same test on a share that fell would tell another story.

## The same share, once backwards

Two notebooks draw Apple's price with a 20-day average, from the same data. Their saved charts tell opposite stories.

![Black price line that starts near 180 and falls to about 55, with red and green 20-day averages beside it and an axis numbered from 0 to 1200](https://antoineboucher.info/CV/blog/projects/notes/workshop1/images/newest-first.webp "Chapter 4. The horizontal axis is a row number.")

![Blue price line that climbs from about 55 in 2018 to about 180 in 2023, with a red 20-day average behind it](https://antoineboucher.info/CV/blog/projects/notes/workshop1/images/oldest-first.webp "Chapter 5. The horizontal axis is a date.")

Apple did not fall. The price service sends the newest day first, and chapter 4 draws the rows as they arrive, so time runs from right to left. The averages are wrong too: the one for a given day is built from the days that came after it. Chapter 5 adds the missing line, `df.sort_values('date', inplace=True)`.

The pair makes a good exercise. Before you trust an indicator, look at the axis.

## Indicators in a few lines

The visualisation notebook computes two classic indicators on eight made-up prices. It is small enough to check by hand.

[4.0-visualisation/4.2_visualisation_analyse.md](https://github.com/AlgoETS/Workshop1/blob/7858d0e73ce4bee9bff9d6cf455118b8a6cef5f1/4.0-visualisation/4.2_visualisation_analyse.md#L164-L190)

```python
import pandas as pd
import matplotlib.pyplot as plt

# Sample data
donnees = pd.DataFrame({'Clôture': [100, 110, 105, 115, 120, 130, 125, 135]})

# Calculate RSI (simplified)
delta = donnees['Clôture'].diff(1)
gain = (delta.where(delta > 0, 0)).rolling(window=3, min_periods=1).mean()
loss = (-delta.where(delta < 0, 0)).rolling(window=3, min_periods=1).mean()
rs = gain / loss
donnees['RSI'] = 100 - (100 / (1 + rs))

# Calculate MACD (simplified)
donnees['EMA_12'] = donnees['Clôture'].ewm(span=12, adjust=False).mean()
donnees['EMA_26'] = donnees['Clôture'].ewm(span=26, adjust=False).mean()
donnees['MACD'] = donnees['EMA_12'] - donnees['EMA_26']

# Plotting
plt.subplot(2, 1, 1)
plt.plot(donnees['Clôture'], label='Prix')
plt.legend()

plt.subplot(2, 1, 2)
plt.plot(donnees['RSI'], label='RSI')
plt.plot(donnees['MACD'], label='MACD')
plt.legend()
```

- Lines 4-5: Eight closing prices, typed in so the result never changes.
- Lines 8: Each day's change from the day before.
- Lines 9-10: Average of the rises and of the falls over the last 3 days.
- Lines 11-12: RSI squeezes the ratio of rises to falls into a number from 0 to 100.
- Lines 15-17: MACD is the gap between a fast average and a slow one.
- Lines 20-27: Price on top, the two indicators below.

With only eight prices, a 26-day average is mostly a lesson about the formula, not about a market.

## Run it

You can open the [Python basics notebook in Colab](https://colab.research.google.com/github/AlgoETS/Workshop1/blob/main/1.0-basic/1.1_python_basic.ipynb) without installing anything. To work locally, the README gives these commands, which I did not run for this page:

```bash
git clone https://github.com/AlgoETS/Workshop1.git
cd Workshop1
pip install -r requirements.txt
jupyter notebook
```

It asks for Python 3.10 or newer.

## Keys, network and care

| Some cells need | For |
| --- | --- |
| Internet | Every call to a web service |
| A Financial Modeling Prep key | Price history and company figures |
| Finnhub or Binance keys | The API examples |
| Disk access | Small text, SQLite and CSV files written by the examples |

Replace the placeholder keys in your own copy and never commit a real one. A Binance key can have trading rights; for learning, create it read-only.

## Known rough edges {#limits}

- The project notebook looks for its backup file at `./5.0-project/apple_stock_data.csv`. Jupyter usually starts a notebook in its own folder, where that path does not exist. Shorten it to the file name.
- The next cell of that notebook builds its table again from `historical_data`, a name that only exists inside the download function. In a fresh session it stops with a `NameError`. Delete that line, because `df` already holds the prices.
- Some examples use addresses such as `api.exemple.com` that are placeholders and will not answer.
- Versions in `requirements.txt` are not fixed, and market services change. Older cells may need updating.
- The final cell of the Markdown copy of the indicator example has a missing parenthesis.
- The notebooks have no automated tests.

## Sources {#sources}

- [README](https://github.com/AlgoETS/Workshop1/blob/main/README.md)
- [EMA project notebook](https://github.com/AlgoETS/Workshop1/blob/main/5.0-project/5.1_project_ema.ipynb)
- [`requirements.txt`](https://github.com/AlgoETS/Workshop1/blob/main/requirements.txt)


