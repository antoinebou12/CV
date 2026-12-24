# AINewsTracker: score the mood of financial news

> A FastAPI service from AlgoÉTS that collects stock news, labels each article positive, negative or neutral, and serves it to other programs.

- HTML page: https://antoineboucher.info/CV/blog/projects/notes/ainewstracker/
- Language: en
- Translation (fr): https://antoineboucher.info/CV/blog/fr/projects/notes/ainewstracker/index.md
- Published: 2026-10-24
- Updated: 2026-12-24
- Author: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Repository: https://github.com/AlgoETS/AINewsTracker
- Created: 2023-05-26. Last activity: 2026-11-26
- Commits: 83. Stars: 25. License: MIT
- Languages: Python 89%, Shell 8%, Dockerfile 3%



## Why it exists

A trading club can write strategies that look at prices. News is harder, because it is text. To test an idea such as "what happens after a run of bad headlines?", a program needs each headline turned into numbers, with the date it came out.

AINewsTracker is AlgoÉTS's attempt at that. AlgoÉTS is the student algorithmic trading club at ÉTS, which I led. The README describes the goal as backtesting the influence of financial news on the stock market. Today the project is mostly the first half of that goal: fetch, label, store and serve.

## Turning a sentence into three numbers

The sentiment model is [FinBERT](https://huggingface.co/ProsusAI/finbert), a language model trained on financial text. A general model may read "shares fell less than feared" as bad news because of "fell". A model that has seen many financial sentences has a better chance.

FinBERT gives three raw scores, one per label. A function called softmax turns them into probabilities that add up to 1: take the exponential of each score, then divide by the total. With invented raw scores of 2.0, -0.5 and 1.0:

| Label | Raw score | Exponential | Probability |
| --- | --- | --- | --- |
| positive | 2.0 | 7.39 | 0.69 |
| negative | -0.5 | 0.61 | 0.06 |
| neutral | 1.0 | 2.72 | 0.25 |

The total of the exponentials is 10.71, and 7.39 / 10.71 is 0.69. The article is labelled positive with a score of 0.69.

That score says how sure the model is about its label. It does not say how much a price will move. A sentiment label is not investment advice.

Try the first two headlines below, then push the sliders until the label changes. Tick the box last: it brings back an old mistake of this project.

Two labels can look the same and rest on very different numbers. That is why the service stores all three probabilities next to the label.

[app/core/services/metrics.py](https://github.com/AlgoETS/AINewsTracker/blob/74a8366f5c19e352277a74381559e310e9cf959c/app/core/services/metrics.py#L107-L128)

```python
def analyze_sentiment(self, text: str) -> Dict[str, Any]:
    inputs = self.sentiment_tokenizer.encode_plus(
        text,
        add_special_tokens=True,
        truncation=True,
        max_length=512,
        padding="longest",
        return_tensors="pt",
    ).to(device)
    outputs = self.sentiment_model(
        inputs["input_ids"],
        token_type_ids=inputs["token_type_ids"],
        attention_mask=inputs["attention_mask"],
    )
    logits = outputs.logits
    probabilities = torch.softmax(logits, dim=1).tolist()[0]
    logger.info(f"Probabilities: {probabilities}")
    return {
        "positive": probabilities[0],
        "negative": probabilities[1],
        "neutral": probabilities[2],
    }
```

- Lines 2-9: The text is cut into tokens, small pieces of words. Anything past 512 tokens is dropped, so only the start of a long article is read.
- Lines 10-14: One pass through the network.
- Lines 15-16: Softmax, the step computed by hand above.
- Lines 18-22: The order of the three labels is the model's own. All three numbers are kept, not only the winner.

## From a news feed to the database

The path that fills the data properly starts with a seed route. It asks Financial Modeling Prep for stock news and keeps the first five articles.

**Seeding the news collection**

```text
actors: You | API | News provider | FinBERT | MongoDB
You -> API: `POST /seed/seed_news`
API --> You: "Seeding news in background"
API -> News provider: Latest stock news, with your key
News provider --> API: Title, text, link, ticker symbol
API -> FinBERT: Text of one article
FinBERT --> API: Three probabilities
API -> API: Adds id, UTC times and model name
API -> MongoDB: Insert or update, matched on the link
```

Two details are worth copying. The article id is a SHA-256 hash of the link, and saving is an upsert on that link, so running the seed twice does not duplicate articles. Each record also remembers which model and which version labelled it, so old labels can be told apart from new ones.

## How it is put together

*Diagram: Follow the arrows into MongoDB: the seed path writes, and /v1/articles only reads.*

`TextMetrics` also loads a second model to spot ticker symbols, a third to summarise, and spaCy to pick out organisation names. The seed path uses only FinBERT, and takes the ticker from the provider.

## Reading the results page by page

Another program asks `GET /v1/articles`, filtered by ticker and time window, with a secret token. Raw article text is not sent. Results come in pages with a cursor, a bookmark that means "continue after this article". Counting pages ("give me rows 101 to 150") would skip or repeat items when new articles arrive between two requests.

[app/core/repo/article.py](https://github.com/AlgoETS/AINewsTracker/blob/74a8366f5c19e352277a74381559e310e9cf959c/app/core/repo/article.py#L49-L78)

```python
filters = [
    {"article_id": {"$exists": True, "$ne": None}},
    {"published_at": {"$exists": True, "$ne": None}},
    {"ingested_at": {"$exists": True, "$ne": None}},
    {"sentiment_probabilities": {"$exists": True, "$ne": None}},
]
if symbols:
    filters.append({"tickers": {"$in": symbols}})
if from_time is not None:
    filters.append({"published_at": {"$gte": from_time}})
if to_time is not None:
    filters.append({"published_at": {"$lt": to_time}})
if cursor_published_at is not None and cursor_article_id is not None:
    filters.append(
        {
            "$or": [
                {"published_at": {"$gt": cursor_published_at}},
                {
                    "published_at": cursor_published_at,
                    "article_id": {"$gt": cursor_article_id},
                },
            ]
        }
    )

cursor = collection.find({"$and": filters}).sort(
    [("published_at", 1), ("article_id", 1)]
)
articles = await cursor.to_list(length=limit + 1)
return [Article(**article) for article in articles]
```

- Lines 1-6: Only fully processed articles are served. Records saved by older paths, without these fields, stay hidden.
- Lines 7-12: `from` is included and `to` is not, so two neighbouring windows never share an article.
- Lines 13-24: The bookmark: later date, or same date and a larger id. The id breaks ties between articles published at the same second.
- Lines 26-28: Same order as the bookmark, and one extra row. That extra row tells the route whether a next page exists.

### One article, as another program receives it

The project's contract for this feed gives an example, shortened here:

```json
{
  "publishedAt": "2026-10-02T20:00:00Z",
  "ingestedAt": "2026-10-02T20:02:15Z",
  "tickers": ["AAPL"],
  "sentimentLabel": "positive",
  "sentimentProbabilities": { "positive": 0.78, "negative": 0.04, "neutral": 0.18 },
  "modelName": "ProsusAI/finbert"
}
```

The two dates look redundant and are not. The article came out at 20:00:00, and the service knew about it 135 seconds later. A backtest that lets a rule react at 20:00:00 gives it news it did not have. `ingestedAt` is the honest clock, with one catch: seeding again updates the record, and the date moves to the latest run.

### Three years of swapped labels

Until 2 October 2026, the code gave FinBERT's first probability the name "negative" and the second one "positive". Every score was right and those two names were wrong. The feed came three days after the fix, and it hides records that lack the three probabilities, a field added with the feed. Records labelled the old way therefore never leave through it. [The article](https://antoineboucher.info/CV/blog/posts/ainewstracker-financial-news/) tells that story and shows the fix.

## What works and what does not

I read the code for this table; I did not run it.

| Part | State |
| --- | --- |
| Seeding stock news and labelling it | The complete path |
| `/v1/articles` for other programs | Complete, with tests in the repository |
| `/news` routes for RSS, GNews and named feeds | Unfinished. They pass values of the wrong shape, and one calls a method that does not exist |
| `/articles/{id}/score` | Reads a `score` field that the article model does not have |
| Backtesting | A sentiment strategy class is written, but it is not connected to the application |
| `/health` | Calls asynchronous checks without waiting for them, so it cannot be trusted to detect a dead database |

The strategy sketch shows the intent. Every fifth price bar it looks at a company's news and counts clearly positive and clearly negative articles. Take five scores of 0.7, 0.2, -0.6, 0.8 and 0.5, a threshold of 0.3 and a required share of 0.5. Three of the five are clearly positive. That is 0.6, above 0.5, so the rule would call buy. This is an example of a rule, not a strategy known to make money, and even a good backtest would not promise future results.

## Run it

You need Python 3.10 (the project excludes 3.11), Poetry and a running MongoDB. The commands come from the README.

```bash
cp .env.example .env
pip install poetry
poetry install
poetry run pytest
poetry run uvicorn app.main:app --reload
```

The interactive API page is then at `http://localhost:8000/api/v1/docs`. The first start downloads the models, which takes time and disk space. A graphics card is optional.

With Docker, `docker-compose up --build` starts the API, MongoDB and Redis. The Compose file does not tell the API where MongoDB is, so set `MONGODB_URL` in `.env` to the `mongo` service first. `deploy/` holds a variant that adds Prometheus.

## Access and safety

| Needs | For | Care to take |
| --- | --- | --- |
| Financial Modeling Prep key (`FMP_API_KEY`) | Stock news | Keep it in `.env`. The `/news` routes take keys inside the address, where logs keep them |
| `AINEWSTRACKER_SERVICE_TOKEN` | `/v1/articles` | Without it the route answers 503 |
| MongoDB, Redis | Storage and cache | The Compose files publish their ports with example passwords. Change them |
| `SECRET_KEY` | User login tokens | The code has a default value. Always set your own |

The seed, article and company routes need no login, so anyone who can reach them can call them, and the API accepts requests from any web origin. Run it on your own machine or behind a gateway, not open on the internet. News feeds and APIs also have their own terms of use.

## What comes next

The README's list still has open items: user accounts with roles, more tests, pages for the feed routes, subscriptions with email updates, several languages, live updates over WebSockets and database backups.

The companion article, [Following financial news through AINewsTracker](https://antoineboucher.info/CV/blog/posts/ainewstracker-financial-news/), follows one story through the service.


