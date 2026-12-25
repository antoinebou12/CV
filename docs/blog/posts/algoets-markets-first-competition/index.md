# From Python evenings to a campus trading competition

> AlgoÉTS, the ÉTS trading club, began with Python workshops. Its first MarkÉTS competition drew 170+ participants and 4,154 orders.

- HTML page: https://antoineboucher.info/CV/blog/posts/algoets-markets-first-competition/
- Language: en
- Translation (fr): https://antoineboucher.info/CV/blog/fr/posts/algoets-markets-first-competition/index.md
- Published: 2026-01-05
- Updated: 2026-12-24
- Tags: AlgoÉTS, MarkÉTS, Trading, ÉTS, Education
- Author: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)



A student trading club attracts two kinds of people: those who can code and have never read a stock chart, and those who follow the market and have never opened a terminal. I was president of [AlgoÉTS](https://github.com/AlgoETS), the algorithmic trading club at ÉTS in Montréal, from January 2023 to January 2025. This is how the club went from teaching both groups the same Python to a campus-wide competition on a platform built by students.

## Three evenings of Python

We began the fall of 2023 with workshops. The poster promised programming and finance, listed seven programs from software to mechanical engineering, and set three evenings from 5:30 to 7 p.m.: two on Python for data, one on analysing a stock.

![AlgoÉTS poster with three workshop evenings: Python for data science on 21 and 27 September, stock analysis on 5 October](https://antoineboucher.info/CV/blog/posts/algoets-markets-first-competition/images/workshop-poster.png "The poster for the workshops. The QR code led to the club's Discord.")

The first risk in a beginner workshop is spending the evening installing Python. So the [material](https://github.com/AlgoETS/Workshop1) opens in Google Colab as well as on a laptop, and setup has its own notebooks that nobody needs in order to start. After that, the nine notebooks follow one path: the basics of the language, a call to an API, cleaning the answer with pandas, then charts.

![Screen in a classroom showing the AlgoÉTS logo and the title Python 101, data science](https://antoineboucher.info/CV/blog/posts/algoets-markets-first-competition/images/python-101-screen.png "The opening slide of Python 101.")

## One chart to finish on

Every step leads to the same small project. You request Apple's price history, turn it into a table, compute exponential moving averages from 9 to 200 days, and draw them over the closing price.

*Diagram: Each notebook builds one box. A saved copy of the prices keeps the evening going when the API does not answer.*

```python
df['EMA_20'] = df['close'].ewm(span=20, adjust=False).mean()
```

That line is short enough for a beginner to own, and it raises good questions. Are the dates in the right order? Why does the 200-day curve react so late? What would happen on another company? I had followed that last question a few months earlier, and running one moving-average rule over hundreds of stocks became our [batch backtests](https://antoineboucher.info/CV/blog/posts/batchbacktesting-engine/).

An exponential moving average is a running average that trusts recent days more. With a span of 20, today's price counts for 2/21, a little under 10%, and yesterday's average keeps the rest. If the average was 100 and the price closes at 110, the new average is about 100.95. With a span of 200, the same jump moves it by only 0.10. That is why the 200-day curve seems to be asleep.

![Apple's closing price from September 2018 to September 2023 with seven exponential averages, from the 9-day line that hugs the price to the grey 200-day line far behind it](https://antoineboucher.info/CV/blog/posts/algoets-markets-first-competition/images/ema-chart.webp "The finished chart, as saved in the notebook. The longer the average, the further it trails.")

The start of 2023 shows the delay. The price touched its low, $125.02, on 5 January. The 20-day average turned upward again on 11 January, and the 200-day one only at the beginning of February, when the price was already well on its way back up.

## Practice needed a market

A notebook teaches you to read a price. It does not make you decide anything. For that you need a market, other players and something to lose, even if it is only a rank.

The pieces came one at a time. In 2023 I wrote a [Python client for MarketWatch's stock game](https://antoineboucher.info/CV/blog/posts/marketwatch-python-trading/), and in 2024 we opened [Simulateur](https://antoineboucher.info/CV/blog/projects/notes/simulateur/), a Django game with fictional companies. Depending on someone else's site has an obvious limit: they can close the door. A platform that belongs to the club can be repaired by the club.

| When | What we had | What you could practise |
| --- | --- | --- |
| Spring 2023 | The MarketWatch client | Sending an order from a script |
| Fall 2023 | The Python workshops | Reading a price and drawing it |
| 2024 | Simulateur | Trading in a game run by the club |
| Results in January 2026 | The first MarkÉTS competition | Deciding, against the rest of the school |

## Four months on MarkÉTS

MarkÉTS is that platform, developed and maintained by students. Its first competition was also the first paper-trading contest open to the whole of ÉTS. It ran for close to four months, with virtual money and a leaderboard.

![People seated in a dark room with glass walls during an AlgoÉTS evening](https://antoineboucher.info/CV/blog/posts/algoets-markets-first-competition/images/evening-audience.png "An AlgoÉTS evening.")

The club published the results in January 2026: 4,154 orders executed by more than 170 participants, returns close to 60% at the top of the leaderboard, and over 99% uptime. ÉTS and FÉRIQUE were partners, and ten participants won.

Paper trading is practice with virtual money: you place an order to buy or sell, the platform records it, and no real share changes hands. The figures are easier to picture per person and per day. 4,154 orders is roughly 24 for each participant. Over four months, 99% uptime leaves room for about 29 hours of outage in total.

The figure I like best is a different one. The team shipped more than 15 features and improvements while the competition was running, with real users waiting for their orders to go through. That is much closer to a software job than any assignment, and six new developers joined the club along the way, bringing it to 20 members.

## What a leaderboard cannot tell you

A leaderboard says who finished first. It does not say why. Good decisions and good luck land in the same column, and one round is not enough to separate them. The trap is not special to MarkÉTS. It waits in every contest, and in every [list of backtests](https://antoineboucher.info/CV/blog/posts/batchbacktesting-engine/), where the best of many rules always looks clever.

An invented competition makes it visible. None of these teams know anything, and each one tosses a coin every day. Look at the winner, then play the second round.

The ten best scatter back into the crowd, because there was nothing to repeat. Now add the team that is right 55 days out of 100. Over 80 days it usually gets lost among the lucky ones. Over 1,000 days it is often near the top. That is a good argument for a long competition, and for holding a second one.

## What I kept from it

As president I looked after the club's infrastructure and website along with its trading and data projects. What I took from it is an order of operations. Teach something small enough to finish in one evening, then give people a place where it matters. A notebook covers the first half, and a leaderboard is one good answer to the second.

For its next steps, the club announced more work on the platform, strategies using machine learning, and other contests. The full summary is on [LinkedIn](https://www.linkedin.com/feed/update/urn:li:ugcPost:7413919859903938561/).

