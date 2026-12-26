---
title: "A Python client for a stock game, until the captcha arrived"
date: 2023-03-27T12:00:00-04:00
lastmod: 2026-12-24T12:00:00-05:00
description: "How I published marketwatch, a Python client for a virtual stock game with no public API, and what happened when its login closed."
translationKey: marketwatch-python-trading
topic: ai-data
post_kind: article
tags: ["Python", "MarketWatch", "Trading", "Open Source"]
images: ["images/featured.png"]
image_alt: "White and green MarketWatch wordmark on a dark background"
---

MarketWatch runs a free game where you trade real stocks with fake money. It is a good place to try a trading bot without hurting anyone, except that it has no public API. In March 2023 I wrote [marketwatch](https://github.com/antoinebou12/marketwatch), a Python client that logs in and plays the game from a script. It lasted a little over a year before the site put a captcha on its login.

<!--more-->

## A game with no way in

Everything in the game happens through web pages: joining, buying, selling, checking the leaderboard. Two earlier projects, [MarketWatch_API](https://github.com/kevindong/MarketWatch_API) and [pymarketwatch](https://github.com/bwees/pymarketwatch), had already shown that you could imitate the browser. I built on their code and aimed for something you could install with one command.

An *API* is an entrance made for programs. You ask for a price and get a number back, with no page around it. Without one, a program has to do what a browser does: open the page, keep the cookies, and search the HTML for the number.

The repository opened on 23 March 2023 and the first release reached PyPI four days later. Watchlists followed within the week, then creating a game from code, documentation and tests that ran against a real one.

```python
# From the README, shortened
marketwatch = MarketWatch(username, password)

print(marketwatch.get_price("AAPL"))
print(marketwatch.get_leaderboard("game-name"))
marketwatch.buy("game-name", "AAPL", 100)
```

Behind those three calls sit a login through Dow Jones's single sign-on, cookies carried from page to page, and HTML parsed to find an identifier hidden in a chart element. I kept trading strategies out of the package on purpose. It moves orders, and what to order is the caller's problem.

A *cookie* here is the small token a site hands you after you sign in. The client shows it again on every page, which is how the site knows that the order comes from you. Everything that touches your account depends on receiving that token.

{{< sequence title="Buying 100 shares, before and after the captcha" >}}
actors: Your script | marketwatch | Login page | Game site
Your script -> marketwatch: Start, with a name and password
marketwatch -> Login page: Signs in as a browser would
Login page --> marketwatch: Cookies that prove who you are
Your script -> marketwatch: Buy 100 shares of Apple
marketwatch -> Game site: Opens the order form, with the cookies
Game site --> marketwatch: A page with the hidden identifiers
marketwatch -> Game site: Sends the order
== From June 2024
marketwatch -> Login page: Signs in as a browser would
Login page --> marketwatch: A captcha, and no cookies
marketwatch --> Your script: An error
{{< /sequence >}}

## A bot that woke up every five minutes

A client is only interesting if something uses it. In the repository I added a GitHub Actions workflow scheduled every five minutes. It was meant to follow nine large stocks in a game created for the purpose, and to buy or sell 100 shares whenever a 20-period moving average crossed an 80-period one. It was the same rule I had [run over the whole S&P 500]({{< ref "/posts/batchbacktesting-engine/index.md" >}}) a few months earlier, this time placing orders instead of reading history.

A moving average is the average of the latest prices, recalculated each time a new one arrives. Here a period is one price reading. The average over 20 readings turns quickly, the one over 80 turns slowly, and the rule takes the moment they cross as a sign that the direction has changed.

{{< diagram "article-bot" "What the bot asks about each of the nine stocks. Most of the time the answer is to do nothing." >}}

The same two numbers mean something else here, because the clock changed:

| | S&P 500 test | Game bot |
| --- | --- | --- |
| One period | One trading day | One reading, a minute apart |
| The 20 average covers | About a month | 20 minutes |
| The 80 average covers | About four months | 80 minutes |
| Memory | Five years of prices | None, each run starts empty |

The last line is the serious one. A run lasts 160 readings, about two hours and forty minutes, and cannot decide anything before the 80th. Meanwhile the scheduler asks for a new run every five minutes. If GitHub started them all, some thirty copies of the bot would be watching the same nine stocks at once, each with its own memory, and each free to place the same order.

{{< try "copies" >}}

A lock, so that only one copy runs at a time, is the obvious repair, and it is only half of one. Each new copy would still spend its first 80 minutes collecting prices, so about half of the crossings would pass unseen. The prices also have to be kept in a file that the next copy opens.

The version still in the repository is a sketch. It switched to another price source and forgets to import it, so it would stop at the first quote. The idea still holds: a free scheduler, a free game and a hundred lines are enough to watch a strategy fail in real time.

Other people found the package too. PyPI has served it 39,461 times as of December 2026, according to [pepy](https://pepy.tech/projects/marketwatch), a count that includes mirrors and automated installs.

## Then the login stopped

On 19 March 2024 a bug report arrived under the title "REALLY broken": games would not load and prices returned errors. MarketWatch had changed its pages and started blocking by location. In April another report said "Broken (again)", this time with every call redirected elsewhere. That is the ordinary life of a client built on pages somebody else controls. The site changes, you open the browser's network tab, you patch.

In June I spent two days on it, with one commit after another about the login, the nonce and the proxy. On 24 June the README got a new first line: "Broken login by captcha". There was nothing left to patch. A captcha is a site saying that it wants a person at the keyboard, and I had written a robot.

The last release, in August 2024, added an option to skip the login entirely and marked each method in the README. The price lookup was the only one still labelled as working. The repository is now archived.

## What I would do differently

I would check for an official API first, and treat its absence as an answer about how long the project can live. The game's terms and its login were always going to have the last word.

I would also split the package in two from the start. Reading a public price and controlling a private account did not break together, yet they shared one constructor that insisted on logging in. The option added in the final release should have been there in the first.

The code stays online with its [documentation](https://antoinebou12.github.io/marketwatch/) for anyone curious about how such a client is put together, and the [project page]({{< ref "/projects/notes/marketwatch/index.md" >}}) goes through its parts.
