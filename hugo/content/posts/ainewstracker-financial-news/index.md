---
title: "Reading financial news with FinBERT, and a swapped label"
date: 2026-10-24T12:00:00-04:00
lastmod: 2026-12-24T12:00:00-05:00
description: "AINewsTracker turns news articles into sentiment, tickers and summaries. For three years, good news was filed as bad."
translationKey: ainewstracker-financial-news
topic: ai-data
post_kind: article
project_docs: ainewstracker
tags: ["Python", "AI", "Finance"]
images: ["images/cover.png"]
image_alt: "Drawing of a news article scored on three bars, where the arrows for good and bad news have changed places"
---

Financial news arrives faster than anyone can read it, and most of it does not matter. In May 2023 I started AINewsTracker at AlgoÉTS, the ÉTS trading club, to have a program do the first pass: fetch each article, say which company it is about, and guess whether the news is good or bad. The pipeline worked. One of its answers was upside down, and it stayed that way for three years.

<!--more-->

## One article, four questions

The service is written in Python with FastAPI. The idea is to give it a feed or a search query. It downloads each article, strips the menus and scripts from the page, and passes the remaining text to four models. Not all of it is finished. The path that fills the database today takes its news from a single provider and runs only the first model.

Each one answers a single question. FinBERT, a model trained on financial text, decides whether the tone is positive, negative or neutral. A second model looks for stock tickers. A third writes a short summary. The last one, spaCy, lists the organisations named in the text, which the project uses as topics.

{{< figure src="images/article-processing.svg" alt="Flow diagram: get sentiment, keep the label with the highest score, detect tickers, classify topics, summarise, create the article" caption="The path of an article, from the project's own documentation." loading="lazy" >}}

The answers are stored in MongoDB beside the original text, its address, its publisher and its date. When a score looks odd, the first thing you need is the sentence that produced it.

## What the models never see

Using ready-made models meant accepting their limits. FinBERT reads 512 tokens at most, so the pipeline cuts longer articles and judges the tone on the opening paragraphs. The summary model gets twice as much. A piece that starts with record sales and ends with a lawsuit will be filed as good news.

A *token* is a short word or a piece of a longer one. Models count their reading in tokens, and here everything after the 512th is dropped before FinBERT starts.

The models also expected a graphics card, and [a card spends much of its day waiting]({{< ref "/posts/runai-aws-inference-webinar/index.md" >}}) when only one model uses it. Getting CUDA to cooperate took a few rounds of fixes in June and July 2023, including a clear log message for when it is missing.

## Good news filed as bad

FinBERT returns three probabilities in a fixed order. Its published configuration says positive, negative, neutral. My code read them as negative, positive, neutral.

Take a story about doubled profits, with numbers invented for the example. FinBERT answers 0.91, 0.03 and 0.06. The numbers are right, and the names my code gave them are not:

| Position | Score | What FinBERT means | What my code stored |
| --- | ---: | --- | --- |
| First | 0.91 | Positive | Negative |
| Second | 0.03 | Negative | Positive |
| Third | 0.06 | Neutral | Neutral |

The story enters the database as bad news, with a score of 0.91 to back it up. The fix puts the first two names back in order:

```diff
 return {
-    "positive": probabilities[1],
-    "negative": probabilities[0],
+    "positive": probabilities[0],
+    "negative": probabilities[1],
     "neutral": probabilities[2],
 }
```

Nothing crashed. Every article received a label, a confident score and a place in the database. The mistake stayed there from 2023 until October 2026, when a contributor sent this fix, a few days before adding a feed for another service.

You can put the mistake back. Choose "Profit doubles", then tick the last box.

{{< try "sentiment" >}}

The bars do not move. Only the names trade places, and nothing on the screen looks broken.

I know how it should have been caught. One test would have been enough: feed the function a sentence such as "profits doubled this quarter" and check that it comes back positive. The tests in the repository covered the database, the routes and the data models, and none of them asked the sentiment model a question with a known answer. It could look like this, a sketch that is not in the repository:

```python
def test_good_news_is_positive():
    scores = TextMetrics().analyze_sentiment("Profits doubled this quarter.")
    assert max(scores, key=scores.get) == "positive"
```

Two lines of work, and it needs no knowledge of the order of the labels. That is the point: it checks the answer and not the plumbing.

## From a label to a trade

The project's original ambition was larger. I wanted to replay past news against past prices and see whether the sentiment was worth anything. The repository holds a first strategy class for that: every fifth bar, it reads the recent articles about a company and buys when enough of them are positive.

{{< diagram "article-signal" "The rule in the unfinished strategy class. With the first two labels swapped, a run of good news would have led to Sell." >}}

That part was never finished. Its route is not connected to the application, and the class expects one signed number per article while the pipeline stores a label and a probability. A simple bridge would be the positive probability minus the negative one: 0.91 − 0.03 = +0.88 for the story above. With the names swapped, the same story scores −0.88, as far as possible from the truth and just as sure of itself.

So I have no return to show, and with the labels swapped it would have meant nothing anyway. My [batch backtests]({{< ref "/posts/batchbacktesting-engine/index.md" >}}) had already shown me how convincing a wrong result can look.

What took its place is more modest and more useful. Since October 2026 the service has a feed that other programs can query by ticker and period, and each article in it carries the three probabilities and the name of the model behind them. A service called TickerTools is meant to read it to compute a daily mood for the S&P 500.

## What I would build first today

I would start with fifty articles labelled by hand. With them, the swapped order would have shown up in the first minute, and I could compare FinBERT with newer models without relying on my impression. I would keep the date of publication and the date of collection apart from day one, as the new feed does, because a backtest that uses news before it was available is worthless.

The [project page]({{< ref "/projects/notes/ainewstracker/index.md" >}}) covers the architecture, and the code is on [GitHub](https://github.com/AlgoETS/AINewsTracker).
