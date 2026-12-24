# Simulateur: a stock market game you run yourself

> A Django platform from AlgoÉTS where an admin scripts a fictional market and teams trade its simulated stocks with live prices.

- HTML page: https://antoineboucher.info/CV/blog/projects/notes/simulateur/
- Language: en
- Translation (fr): https://antoineboucher.info/CV/blog/fr/projects/notes/simulateur/index.md
- Published: 2026-11-05
- Updated: 2026-12-24
- Author: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Repository: https://github.com/AlgoETS/Simulateur
- Created: 2024-06-17. Last activity: 2026-11-26
- Commits: 92. Stars: 2. License: MIT
- Languages: Jupyter Notebook 57%, Python 31%, HTML 12%



## Why it exists

Learning to trade with real money is an expensive way to learn what an order is. Simulateur is a market that does not exist: the companies are invented, the news is written by whoever runs the game, and the prices come from a random number generator. It is a repository of AlgoÉTS, the student algorithmic trading club at ÉTS that I led.

One person, the admin, writes a scenario: companies, stocks, teams, news and events. Players join a team, watch candles move and place buy and sell orders. It teaches how a market game works. It says nothing about real markets and is not investment advice.

## What runs where {#overview}

The Django project lives in `simulateur/`. `simulateur/settings.py` registers two local apps, `simulation` and `backtesting`, and uses SQLite unless `DATABASE_ENGINE=postgresql` is set.

- **Price engine.** `simulation/logic/simulation_manager.py` holds one `SimulationManager` per simulation. While the state is `ongoing`, it sleeps for the configured timer step, skips New York market-closed hours if asked, and writes an OHLC candle per stock from the chosen noise model (`brownian`, `perlin`, `random_walk`, `fbm`, `random` or `monte_carlo` in `logic/noise_patterns/`). Each candle is stored as `StockPriceHistory` and pushed to the WebSocket layer.
- **Lifecycle.** `manage.py start_simulation <ids>` sets the simulations to `ongoing`, polls their state every five seconds and applies changed settings. The states are initialized, created, published, ongoing, stopped and finished.
- **Live updates.** `simulation/channels/consumers.py` serves `ws/simulation/<room>/` and relays stock updates, news, events and triggers to the game dashboard.
- **Trading.** `simulation/api/portfolio.py` handles buy and sell orders against the latest price and the portfolio balance, and exposes holdings, performance and leaderboards.
- **Scenario authoring.** The admin dashboard walks through five steps (settings, companies and stocks, teams, events, review). `simulation/api/ai_llm.py` can draft news, events, triggers, companies or whole scenarios with an Ollama model (`OLLAMA_MODEL`, `llama3` by default).
- **Backtesting app.** `backtesting/` adds chart search, strategy management and a sandbox page, data endpoints named for FMP, CoinGecko and yfinance, and Celery tasks for strategy runs.

`run.py` ties it together: it installs requirements, applies migrations, creates a superadmin, seeds the CSV files in `data/`, then starts Daphne (and optionally simulations and the Wagtail CMS on port 8001) in separate threads. In the Docker image, `run.sh` runs the same migrate, seed and superadmin steps before `run.py --start-simulation 1`.

*Diagram: The simulation loop writes each candle to the database and also pushes it through Redis to the browsers.*

## How prices move {#price-engine}

Every tick, `SimulationManager.apply_changes` reads the stock's last close `P` (or `0.0` when the stock has no history yet) and asks the selected noise model for one candle. Each model implements `NoiseStrategy.generate_noise(price, fluctuation_rate, time_index)`. In the formulas below, `σ` is the simulation's `fluctuation_rate` (0.1 by default), `N(0, σ)` is a normal draw and `U(a, b)` a uniform draw. The open is always `P`.

| Setting | Class | Close | High and low |
| --- | --- | --- | --- |
| `brownian` | `BrownianMotion` | `P + N(0, σ)` | max/min of open and close, pushed out by `U(0, 2σ)` |
| `perlin` | `Perlin` | `P + pnoise1(0.1 · t) · 10σ` | same wicks as `brownian` |
| `random_walk` | `RandomWalk` | `P ± U(0, 5σ)`, sign chosen by a coin flip | max/min of open and close, no wicks |
| `fbm` | `Fbm` | uniform between low and high | `P + U(0, 5σ)` and `P − U(0, 5σ)` |
| `random` | `RandomCandle` | same code as `fbm` | same code as `fbm` |
| `monte_carlo` | `MonteCarlo` | mean of 100 simulated paths | max and min of those paths |

What each one means in practice:

- **Brownian motion.** Each close adds a Gaussian step to the previous close. Steps are independent, so the series wanders with no memory and no trend. The step is absolute (dollars), not a percentage.
- **Perlin noise.** `noise.pnoise1` returns a smooth, continuous value for a given input, so successive candles drift in waves instead of jumping. `t` is one counter shared by every stock in the simulation and incremented after each candle, so with three stocks each one reads every third sample of the same curve.
- **Random walk.** A coin flip picks up or down, then a uniform amount up to `5σ` sets the size. Candles have bodies but no shadows.
- **"Fractional Brownian motion" and random.** Both draw a high and a low around the open, then drop the close anywhere between them. Nothing links one candle's increment to the next, so the long-range correlation that defines fractional Brownian motion is not modelled; the two classes are line-for-line the same.
- **Monte Carlo.** The class simulates 100 geometric Brownian motion paths with zero drift, `S(t) = S(t−1) · exp(−σ²/2 · dt + σ · √dt · Z)`, and summarises them as a candle. This is the only multiplicative model, so it cannot cross zero. With the default `time_horizon=1`, though, the loop `for t in range(1, 1)` never runs, every path stays at `P`, and the candle is flat.

Because the first five models add an absolute step to the price, nothing stops a price from going below zero. The game-dashboard screenshot below shows exactly that: the Cambridge City Football Club stock trades around −146.

The starting data makes it likely. That stock begins at 4.83, and the first simulation uses Brownian motion with a rate of 0.6. A step of 0.6 is nothing for a share worth 100, and an eighth of a share worth 5. Try both prices below, then compare the models.

A real share cannot be worth less than nothing. The usual repair is to multiply instead of adding: a step of plus or minus 2% shrinks as the price shrinks, so it never reaches zero. The Monte Carlo class already has that formula.

### One tick, in code

A tick reads the last close, asks the model for a candle and moves a counter on.

[simulateur/simulation/logic/simulation_manager.py](https://github.com/AlgoETS/Simulateur/blob/77f9e70c9982784327ac522c6dc6fcd050ad2ffc/simulateur/simulation/logic/simulation_manager.py#L177-L193)

```python
def apply_changes(self, stock, current_time):
    last_price_entry = stock.price_history.order_by('-timestamp').first()
    last_price = last_price_entry.close_price if last_price_entry else 0.0

    change = self.noise_strategy.generate_noise(
        last_price, self.fluctuation_rate, self.time_index
    )
    self.time_index += 1

    return {
        "ticker": stock.ticker,
        "open": change["Open"],
        "high": change["High"],
        "low": change["Low"],
        "close": change["Close"],
        "time": current_time.isoformat(),
    }
```

- Lines 2-3: The previous close becomes the new open. A stock with no history starts at zero.
- Lines 5-7: The model is a strategy object: any class with `generate_noise` can be plugged in. This is why adding a model takes one file and one line in a dictionary.
- Lines 8: One counter for all stocks. Perlin noise uses it as its position on the curve.
- Lines 10-17: The result is one candle: open, high, low, close and time.

How far does such a price wander? Independent steps do not add up in a straight line: after `n` steps the typical distance grows like `σ · √n`. With `σ` = 0.1 and a step every 10 seconds, one hour is 360 steps, and 0.1 × √360 is about 1.9. That is small for a price of 100 and huge for a price of 1.

## Simulation lifecycle {#lifecycle}

`SimulationManager.state` is a Django `TextChoices` field. `ChangeSimulationManagerState` in `simulation/api/simulation_manager.py` only accepts the transitions below, and the admin dashboard's "Move to …" buttons offer the same list. The simulation loop reacts to the state it reads from the database: it starts on `ongoing`, leaves its loop on `stopped` or `finished`, and the monitoring thread exits for good on `finished`.

*Diagram: Only a stopped game can be finished by hand. The loop finishes an ongoing one when its time runs out.*

Two loops drive this. `manage.py start_simulation <ids>` sets each simulation to `ongoing` inside a `select_for_update` transaction, then runs one thread per simulation that polls the row every five seconds, calls `start_simulation()` when the state is `ongoing`, and re-applies `SimulationSettings` when they change. Inside `start_simulation()`, each iteration refreshes the row, checks the state, skips pricing while the New York market is closed (weekends, and outside 09:00 to 16:00 Eastern) if `close_stock_market_at_night` is set, writes the candles, then sleeps `timer_step × unit` seconds (10 seconds by default). After `run_duration` (100,000 seconds) the loop itself writes `finished`.

## Live updates over WebSocket {#websocket}

Prices reach the browser through Django Channels with a Redis pub/sub channel layer (`channels_redis.pubsub.RedisPubSubChannelLayer`, host `redis` by default).

**A price reaching a player**

```text
actors: Player | Server | Database | Redis
Player -> Server: Opens `ws/simulation/1/`
Server -> Redis: Joins the group of room 1
== every timer step
Server -> Server: Noise model builds a candle
Server -> Database: Saves the candle
Server -> Redis: Publishes a stock update
Redis --> Server: Delivers it to each member
Server --> Player: JSON with open, high, low, close
== order
Player -> Server: Buy 10 shares
Server -> Database: Order, balance and holdings
Server --> Player: Success and an order id
```

The consumer (`simulation/channels/consumers.py`) joins one group per room and dispatches incoming messages by their `type`: `stock`, `news`, `trigger`, `event` and `transaction`. Each handler re-broadcasts to the group, and the matching `*_update` method sends the payload back down to every connected browser. The game dashboard (`templates/dashboard/game_dashboard.html`) reads the simulation id from the `simulation_manager_id` query parameter (default `1`), reconnects up to ten times at five-second intervals, and routes messages that carry a `ticker` and a `timestamp` to the chart buffer.

## Buying a share, and a lesson about trust {#trust}

[simulateur/simulation/api/portfolio.py](https://github.com/AlgoETS/Simulateur/blob/77f9e70c9982784327ac522c6dc6fcd050ad2ffc/simulateur/simulation/api/portfolio.py#L40-L58)

```python
# Get the latest price from StockPriceHistory
latest_price_history = StockPriceHistory.objects.filter(stock=stock).order_by('-timestamp').first()
if not latest_price_history:
    return JsonResponse({'status': 'error', 'message': 'No price history available for this stock'},
                        status=404)

# Ensure the price is a valid decimal
try:
    price = Decimal(data.get('price', latest_price_history.close_price))
except (ValueError, decimal.InvalidOperation) as e:
    return JsonResponse({'status': 'error', 'message': f'Invalid price value: {str(e)}'}, status=400)

if amount <= 0:
    return JsonResponse({'status': 'error', 'message': 'Amount must be greater than zero'}, status=400)

total_cost = amount * price
user_portfolio = Portfolio.objects.get_or_create(owner=user_profile,simulation_manager=simulation_manager)[0]
if user_portfolio.balance < total_cost:
    return JsonResponse({'status': 'error', 'message': 'Insufficient funds'}, status=400)
```

- Lines 1-5: The server looks up the latest candle. No price history means no trade.
- Lines 8: The price comes from the request when there is one. The stored close is only the fallback.
- Lines 9-10: A price that is not a number is rejected.
- Lines 12-13: The quantity must be positive.
- Lines 15-19: The cost is compared with the portfolio balance before anything is written.

Line 8 is the one to change before a real game. The browser belongs to the player, so nothing it sends is proof of anything. A server should take prices from its own data and accept only the stock and the quantity from the client.

## Screens {#screens}

These screenshots come from the repository README.

![Admin dashboard with the five-step scenario form and three simulations in the ongoing and published states](https://antoineboucher.info/CV/blog/projects/notes/simulateur/images/admin-dashboard.png "Admin dashboard: step 1 of the scenario form (timer step, interval, noise function) and the list of simulations with their state transition buttons.")

![Game dashboard with live candlestick charts for three stocks and the order feed](https://antoineboucher.info/CV/blog/projects/notes/simulateur/images/game-dashboard.png "Game dashboard: live candles pushed over the WebSocket, next to the transaction feed. The additive noise models let the CCFC price drift below zero.")

![Market overview listing companies, events, news, recent transactions, teams and triggers](https://antoineboucher.info/CV/blog/projects/notes/simulateur/images/market-overview.png "Market overview: the scenario's companies, events, news, transactions, teams and triggers.")

![User dashboard with the buy and sell form, holdings, order history and performance pie charts](https://antoineboucher.info/CV/blog/projects/notes/simulateur/images/user-dashboard.png "User dashboard: buy and sell form, holdings with price change, order history, and performance by sector, industry and country.")

![Team dashboard with the team balance, join link button and member cards](https://antoineboucher.info/CV/blog/projects/notes/simulateur/images/team-dashboard.png "Team dashboard: team balance, join-link generation and member balances.")

## Getting started {#installation}

The commands below come from the README; I did not run them for this page.

The README's Docker Compose path runs Django, Celery, PostgreSQL, a Redis-compatible Dragonfly server and MinIO. The compose file and its `.env` live in `simulateur/`:

```shell
cd simulateur
cp env-default .env
docker compose --profile all down
docker compose --profile all up -d --build
```

Without Docker, use `run.py` (the README writes `python3 -m run.py`, but the script is run directly):

```shell
cd simulateur
python3 run.py --install
python3 run.py --start-simulation 1
```

`--install` creates a local-development superadmin with the README's sample login and seeds the database; change it before exposing the app. Another superadmin can be created with your own values:

```shell
python3 manage.py createsuperadmin --username=<name> --password=<password> --email=<email>
```

The Django test suite under `simulation/tests/` runs with `python3 manage.py test`. Swagger and ReDoc pages are served at `/swagger/` and `/redoc/`.

## Access and safety

| Needs | For | Care to take |
| --- | --- | --- |
| Ports 8000, 5432, 6379, 9000 and 9001 | Django, PostgreSQL, Redis, MinIO | Compose publishes all of them. Keep them off public networks |
| `.env` with secrets | Django, database, storage | Replace every sample value and set `DEBUG` to false |
| MinIO buckets | Uploaded and static files | The setup script makes both buckets public to read |
| OAuth and mail settings | Sign-in and email | Only if you want them |
| An Ollama server | Writing scenario text | Runs on your own machine, no cloud key |

The repository also ships a certificate and its private key for `localhost` in `scripts/`. Generate your own and never reuse that one anywhere else.

## Repository guide {#reader-guide}

- `simulateur/run.py`: install, migrate, seed and start Daphne, simulations or the CMS.
- `simulateur/simulateur/`: settings, URL root, ASGI entry (`asgi.py`) and Celery app.
- `simulateur/simulation/logic/`: simulation loop, noise models, broker and buy/sell queue.
- `simulateur/simulation/api/`: REST views for companies, stocks, scenarios, simulation managers, news, events, triggers, teams, portfolios and AI generation.
- `simulateur/simulation/channels/`: WebSocket consumer and routing.
- `simulateur/simulation/models/`: scenario, company, stock, team, portfolio, order and settings models.
- `simulateur/simulation/management/commands/`: `start_simulation`, `seed_database` and `createsuperadmin`.
- `simulateur/simulation/templates/`: admin, game, team and user dashboards built from partials.
- `simulateur/simulation/tests/`: tests for the API, models, logic, channels and commands.
- `simulateur/backtesting/`: backtesting views, data APIs, models and Celery tasks.
- `simulateur/cms/`: a separate Wagtail project.
- `simulateur/data/`: CSV seed data (companies, stocks, scenarios, teams, users, events, triggers …).
- `notebooks/`: prototypes for the broker, agents, noise, charts and strategies.
- `docs/diagrams/`: PlantUML use-case and sequence diagrams.

## Features {#features}

- create companies with backstories, stocks, teams and user profiles;
- configure the timer step, fluctuation rate, market-hours closing and noise model per simulation;
- start, stop and finish simulations from the admin dashboard or the command line;
- stream OHLC candles, news, events and triggers to players over WebSockets;
- buy and sell stocks within a portfolio balance and follow holdings and performance;
- rank players and teams on leaderboards and invite players with team join links;
- draft scenario content with a local Ollama model;
- sign in with accounts or Google, GitHub, Microsoft and Notion through django-allauth;
- expose health checks, Prometheus metrics and an OpenAPI description.

## Limits {#limits}

- The README lists Django 4.2.13; `requirements.txt` pins Django 5.0.8. The README badge says Python 3.12 while the Docker image uses Python 3.10.
- Price broadcasts are sent to WebSocket room `1` regardless of the simulation id, so only simulation 1 receives live updates as written.
- The `dynamic` trading mode relies on `logic/broker.py`, which imports the `BuySellQueue` module instead of the class and omits the `simulation_manager` argument; that path looks unfinished. The default mode is `static`.
- `logic/noise_patterns/` also contains GBM, Heston, Ornstein-Uhlenbeck and Vasicek models that the simulation manager does not offer.
- The settings form offers `other` as a noise function and the manager accepts `random`; neither matches the other list, so choosing `other` raises `Unsupported noise function`.
- The `monte_carlo` model returns flat candles with its default one-step horizon, and the additive models allow negative prices (see [How prices move](#price-engine)).
- The consumer sends news as `{"type": "news", "message": …}`, but the game dashboard reads `messageData.news_items` and `messageData.transactions`, so WebSocket news and transactions arrive as `undefined` on that page.
- The `interval` setting is stored and re-applied but the loop only sleeps for `timer_step`.
- The buy and sell view still has to take its price from the server alone (see [the lesson about trust](#trust)).
- `backtesting/batchbacktesting.py` imports `src.data` and `strategies` modules that are not in the repository.
- The AI endpoints need a reachable Ollama server; `entrypoint.sh` starts one and pulls a model, but the Dockerfile and compose file do not use it.
- The sample credentials are for a local demo only, and `scripts/` contains a localhost certificate and key.
- Access rules need a review before anyone hosts the game in public.
- `env-default` points Celery at `localhost`, which inside a container is not the Redis service.

## Sources {#sources}

- [README](https://github.com/AlgoETS/Simulateur/blob/main/README.md)
- [`simulateur/run.py`](https://github.com/AlgoETS/Simulateur/blob/main/simulateur/run.py)
- [`simulateur/simulation/logic/simulation_manager.py`](https://github.com/AlgoETS/Simulateur/blob/main/simulateur/simulation/logic/simulation_manager.py)
- [`simulateur/simulation/logic/noise_patterns/`](https://github.com/AlgoETS/Simulateur/tree/main/simulateur/simulation/logic/noise_patterns)
- [`simulateur/simulation/api/simulation_manager.py`](https://github.com/AlgoETS/Simulateur/blob/main/simulateur/simulation/api/simulation_manager.py)
- [`simulateur/simulation/channels/consumers.py`](https://github.com/AlgoETS/Simulateur/blob/main/simulateur/simulation/channels/consumers.py)
- [`simulateur/simulation/management/commands/start_simulation.py`](https://github.com/AlgoETS/Simulateur/blob/main/simulateur/simulation/management/commands/start_simulation.py)
- [`simulateur/simulation/urls.py`](https://github.com/AlgoETS/Simulateur/blob/main/simulateur/simulation/urls.py)
- [`simulateur/simulation/api/portfolio.py`](https://github.com/AlgoETS/Simulateur/blob/main/simulateur/simulation/api/portfolio.py)
- [`simulateur/docker-compose.yml`](https://github.com/AlgoETS/Simulateur/blob/main/simulateur/docker-compose.yml)


