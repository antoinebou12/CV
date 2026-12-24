# marketwatch: trade a virtual portfolio from Python

> A Python library that plays the MarketWatch stock market game for you: read prices, place virtual orders and follow your portfolio from a script.

- HTML page: https://antoineboucher.info/CV/blog/projects/notes/marketwatch/
- Language: en
- Translation (fr): https://antoineboucher.info/CV/blog/fr/projects/notes/marketwatch/index.md
- Published: 2026-10-23
- Updated: 2026-12-24
- Author: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Repository: https://github.com/antoinebou12/marketwatch
- Created: 2023-03-23. Last activity: 2026-03-03 (archived)
- Commits: 239. Stars: 20. License: Apache-2.0
- Languages: Python 78%, Jupyter Notebook 13%, Jinja 8%, Dockerfile 1%



## Why it exists

MarketWatch runs a free game where you trade real stocks with pretend money. It has no public API, so a player who wants to test a trading idea has to click through the site for every order.

This library does the clicking. You write `buy(game, "AAPL", 100)` and it opens the right pages, fills in the order and sends it. That turns the game into a safe place to try an automated strategy against live prices.

## What works today

The site has since added a captcha to its login page. The library cannot pass it, and should not, so I archived the project in March 2026.

| Feature | Works without login | State |
| --- | --- | --- |
| Read a stock price | Yes | Working, according to the README |
| Games, portfolio, leaderboard, settings | No | Blocked by the captcha |
| Buy, sell, short, cover, cancel orders | No | Blocked by the captcha |
| Watchlists | No | Blocked by the captcha |

It still shows how to build a client for a site that offers no API, and what can go wrong when you do.

## From one line of Python to an order

This is what `buy()` does when the session is valid. The interesting part is the third step: the order needs two identifiers that only exist inside the page's HTML form.

**Placing a virtual order**

```text
actors: Your script | marketwatch | Game page | Trading API
Your script -> marketwatch: `buy(game, "AAPL", 100)`
marketwatch -> Game page: Asks for the stock page
Game page --> marketwatch: HTML with the stock's internal id
marketwatch -> Game page: Opens the order form for that stock
Game page --> marketwatch: A form carrying two keys
marketwatch -> marketwatch: Reads both keys and builds the order
marketwatch -> Trading API: Sends the order as JSON
Trading API --> marketwatch: Status of the order
marketwatch --> Your script: That status, or a `MarketWatchException`
```

## How it is put together

One class, `MarketWatch`, holds the session and does all the work. Everything else makes it nicer to use: `MarketWatchGame` remembers which game you are in, the schemas name the order types, and a small web app turns the same calls into HTML cards.

*Diagram: The library in the middle, what calls it on the left, and the MarketWatch pages it reads on the right.*

## Reading an order form like a browser

This is the heart of the library. It asks for a page made for people, finds the form inside it, and reuses the hidden values.

[marketwatch/__init__.py](https://github.com/antoinebou12/marketwatch/blob/9a8bd76c464501f249aff141f1e105e7345155c6/marketwatch/__init__.py#L1229-L1256)

```python
ticker_uid = self._get_ticker_uid(ticker)
response = self.session.post(
    f"https://www.marketwatch.com/games/{game_id}/tradeorder?chartingSymbol={ticker_uid}"
)
if response.status_code != 200:
    raise MarketWatchException("Error while getting search")
    # Parse form payload

soup = BeautifulSoup(response.text, "html.parser")
form = soup.findAll("form")[0]
# with form payload
payload = {
    "djid": form["data-djkey"],
    "ledgerId": form["data-pub"],
    "tradeType": orderType.value,
    "shares": shares,
    "expiresEndOfDay": term == Term.DAY,
    "orderType": priceType.value,
}

if priceType in [PriceType.LIMIT, PriceType.STOP]:
    payload["limitStopPrice"] = str(price)

return self._submit(
    game_id=game_id,
    payload=payload,
)
```

- Lines 1: The game does not use "AAPL". It has its own id for each stock, found in the chart on the stock's page.
- Lines 2-6: Opens the same order window a player sees. Anything but a normal answer stops here with a clear error.
- Lines 9-10: Takes the first form in the page. This is the fragile part: if the site moves its forms around, the library breaks.
- Lines 12-14: The two keys the site expects back. `ledgerId` says which player's account in this game the order belongs to.
- Lines 15-18: The order itself. Enums such as `OrderType.BUY` keep typing mistakes out of the values.
- Lines 21-22: Only limit and stop orders carry a price. A market order must not send one.
- Lines 24-27: Sends the finished order to the trading address and returns the status it gives back.

### Limit or stop?

Those two words are easy to mix up. Keep the same price, switch from one to the other, and move the share.

For a purchase, a limit waits for the share to fall to your price, and a stop waits for it to climb there. In the message the two orders differ by one word. Mix them up and you buy at the wrong moment.

## What comes back

A page made for people gives back text made for people, and the library passes most of it on as it is. `get_price("AAPL")` returns the sentence `AAPL : $137.00`, not the number 137. The two strategy notebooks in the repository need a regular expression to dig the number out again.

A line of the portfolio looks like this, with the example written in the code:

| Key | Value |
| --- | --- |
| `ticker`, `quantity` | `AAPL`, `200 Shares` |
| `price`, `price_gain` | `$160.25`, `1.32` |
| `value` | `$32,050.00` |

You can check it by hand: 200 × 160.25 = 32,050. A script has to remove the word, the dollar sign and the comma first. A client meant for scripts serves its callers better by returning a number.

Three mistakes are easy to meet. The `portfolio_allocation` list always comes back empty, because the code clears the variable just before reading it. And the notebooks call `short_sell` and `cover_short`, while the library names them `short` and `cover`. The third is the worst, because nothing fails: on `MarketWatchGame`, `game.buy("AAPL", 100, "limit", price=130)` sends a market order. The class passes the word "limit" where `buy()` expects the duration, so the order type stays at its default and the price is dropped.

## Install and run

You need Python and `pip`. Reading a price needs no account.

```bash
pip install marketwatch
```

```python
from marketwatch import MarketWatch

market = MarketWatch(email="", password="", skip_login=True)
print(market.get_price("AAPL"))
```

These lines come from the project's README; I did not run them again for this page. If the site changes its layout, `get_price` answers with a `MarketWatchException`.

## Hosting the card server

The `api` folder holds a small FastAPI app that shows a game, a portfolio, a leaderboard or a watchlist as an HTML card you can put on another page. It ships with a Dockerfile and a Compose file.

The browser asks for a name and password: they are your MarketWatch ones, and the server uses them to log in for that request. So put it behind HTTPS, and expect the captcha to stop it too.

## Access it needs

| It uses | For | What to know |
| --- | --- | --- |
| Your MarketWatch email and password | Everything about games | Sent to the site's own login. The project reads them from an `.env` file, so they stay out of the script |
| The network | Every call | It reads public pages on marketwatch.com. An optional proxy can be set |
| The same email and password | The card server | Typed in the browser and passed on. Never run it over plain HTTP |

It trades pretend money only. No broker, no bank.

## What I would do differently

Scraping puts the site in charge. A renamed CSS class was enough to break a feature, and one captcha ended the project. Today I would record a few real pages as test data, so a test fails the day the site changes instead of a user's script.


