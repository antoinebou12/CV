# SimilityVectorEmbedding: find similar films with vectors

> Jupyter notebooks that turn a film catalog into vectors and compare ways to find similar films, for readers learning vector search.

- HTML page: https://antoineboucher.info/CV/blog/projects/notes/similityvectorembedding/
- Language: en
- Translation (fr): https://antoineboucher.info/CV/blog/fr/projects/notes/similityvectorembedding/index.md
- Published: 2026-11-05
- Updated: 2026-12-24
- Author: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Repository: https://github.com/AlgoETS/SimilityVectorEmbedding
- Created: 2024-05-06. Last activity: 2026-11-26
- Commits: 41. Stars: 1. License: MIT
- Languages: Jupyter Notebook 100%



## Why it exists

"Films like The Matrix" is an easy request for a person and a hard one for a database. A database can match a genre or a title, but it has no idea that two summaries talk about the same kind of story. This project tries one answer: turn each film into a list of numbers, then look for lists that point the same way.

It is a set of notebooks from [AlgoÉTS](https://github.com/AlgoETS), the student algorithmic trading club at ÉTS, which I led. It is meant for readers who want to see vector search on real film records, and to compare it with keywords and a graph. The article [Exploring movie similarities with vector search algorithms](https://antoineboucher.info/CV/blog/posts/vector-databases-similar-movies/) tells the same work as a story, with the original demo animations.

## The idea, with three numbers

A text model reads a description and returns a vector, a list of numbers. Films with related descriptions get vectors that point in similar directions. The real vectors here have 384 numbers. Picture three instead, made-up scores for science fiction, martial arts and animation:

| Film (invented scores) | Vector |
| --- | --- |
| The one you like | (3, 1, 0) |
| A second action film | (4, 1, 1) |
| A cartoon | (0, 1, 3) |

*Cosine similarity* measures the angle between two vectors: multiply them term by term, add, then divide by both lengths. For the first two films the sum is 3×4 + 1×1 + 0×1 = 13, the lengths are √10 and √18, and 13 / (√10 × √18) is about 0.97. Against the cartoon the sum is only 1, both lengths are √10, and the score is 0.10. The first pair points almost the same way. The second is nearly at a right angle.

Two numbers per film are enough to draw it. Below, Film A is a short arrow and Film B a long one that ends right beside yours. Change the length of either and watch the ranking stay put, then turn one of them.

This suits text: a long summary and a short one about the same story should count as close, even if one arrow is longer.

## What works, and what does not

| Notebook | What it tries | State, from reading the code |
| --- | --- | --- |
| `postgres/0.simple.ipynb` | MiniLM vectors in PostgreSQL, three kinds of search, a Gradio page | The most complete path, with saved results |
| `postgres/1.create_table.ipynb` | Five models stored side by side | A comparison; three models are pooled less carefully |
| `postgres/2.analyse.ipynb` | Score spread per model and other distances | Saved plots |
| `postgres/3.LLMS.ipynb` | A question in plain words, a vector query and a local LLM | Needs Ollama running |
| `qdrant/0.simple.ipynb` | The same search in Qdrant, with t-SNE and k-means | Self-contained |
| `bm25/0.bm25.ipynb` | Keyword ranking without vectors | A baseline to compare with |
| `neo4j/1.create_db.ipynb` | Films and people as a graph | Scores shared genres, directors, writers and actors |

The README also asks for a `requirements.txt` and a `Similarity_Vector_Embedding.ipynb` notebook. Neither file is in the repository.

## From a typed title to ten films

People type titles loosely. PostgreSQL's `pg_trgm` extension finds the closest title by comparing three-letter chunks, and only then does the vector search start.

**Searching for films like a title**

```text
actors: Reader | Notebook | PostgreSQL | scikit-learn
Reader -> Notebook: A title, for example "The Matrix"
Notebook -> PostgreSQL: Closest title by trigrams
PostgreSQL --> Notebook: Best title and its score
Notebook -> Notebook: Stops if the score is below 0.3
Notebook -> PostgreSQL: Reads that film's vector
Notebook -> PostgreSQL: Reads all the films
PostgreSQL --> Notebook: Titles, years, posters and vectors
Notebook -> scikit-learn: Cosine similarity to each other film
scikit-learn --> Notebook: One score per film
Notebook --> Reader: Ten best scores above 0.5
```

## How it is put together

Each folder pairs a notebook with the database it needs. All of them read a `movies.json` file whose records use French keys (`titre`, `annee`, `genre`, `realisateur`, `synopsis` …) under `films.film`. The file holds 631 films.

*Diagram: Every approach starts from the same catalog, so their results can be compared.*

## Turning a record into a vector

`preprocess_movie_data` renames the French keys and collects the actors' names. `generate_embedding` then glues title, year, genres, actors, director, summary, country, language and writers into one string. English stopwords are removed from the title and the summary.

*Diagram: One vector per film is computed once. Each search then compares a query vector with all of them.*

The model, `all-MiniLM-L6-v2`, returns one vector per token (a word or part of a word). The notebook averages them into one, and skips the padding added to make all texts the same length:

```python
token_embeddings = model_output[0]
mask = attention_mask.unsqueeze(-1).expand(token_embeddings.size()).float()
sentence = (token_embeddings * mask).sum(1) / mask.sum(1).clamp(min=1e-9)
```

`F.normalize` then scales every vector to length 1. After that, cosine similarity and the dot product give the same number.

Two variants cover the other searches. For several titles, the query is the plain mean of their vectors. For rated titles it is a weighted mean: one chosen film gets `(rating − 1) × 2`, the others keep their rating. With The Matrix, Toy Story 2 and The Lion King rated 100, 100 and 1, the weights are 198, 100 and 1. The query is about two thirds The Matrix and one third Toy Story 2.

![Bar chart of the nine films scoring above 50 percent for The Matrix, led by its two sequels at about 75 and 73 percent](https://antoineboucher.info/CV/blog/projects/notes/similityvectorembedding/images/similar-to-the-matrix.png "Saved output for The Matrix: the two sequels score about 75% and 73%, then The Mummy, Speed and Con Air in the mid-50s.")

![Bar chart for the weighted query on The Matrix, Toy Story 2 and The Lion King, with Toy Story and Dinosaur appearing next to the Matrix sequels](https://antoineboucher.info/CV/blog/projects/notes/similityvectorembedding/images/similar-weighted-titles.png "Saved output of the rated query: the Matrix sequels stay on top, and Toy Story, Dinosaur and Hook appear because a third of the query comes from Toy Story 2.")

## A database that knows about vectors

PostgreSQL has no vector type of its own. The `pgvector` extension adds one, and the repository builds it into its own image.

[postgres/Dockerfile](https://github.com/AlgoETS/SimilityVectorEmbedding/blob/f3db0326f06dcadc56e0809fa054135f0ecacfc5/postgres/Dockerfile#L20-L35)

```dockerfile
# Clone, build, and install pgvector
RUN git clone https://github.com/pgvector/pgvector.git && \
    cd pgvector && \
    make && make install && \
    cd .. && rm -rf pgvector

# Install pg_trgm extension
RUN apt-get update && \
    apt-get install -y postgresql-contrib && \
    rm -rf /var/lib/apt/lists/*

# Create the extensions in the database
COPY init-db.sh /docker-entrypoint-initdb.d/

# Start the postgres server
CMD ["postgres"]
```

- Lines 2: Downloads the pgvector source. It takes the latest code, so two builds can differ.
- Lines 3-5: Compiles the extension against the server, installs it and removes the source.
- Lines 8-10: Adds the contrib package, which ships `pg_trgm` for the fuzzy title search.
- Lines 13: Scripts in this folder run once, when the database is first created.
- Lines 16: Starts the server.

One thing to check there: `init-db.sh` runs `CREATE EXTENSION pgvector`, but the extension registers itself as `vector`. I expect that first start to fail; I did not run it. The notebooks create `vector` themselves.

## Why the model choice matters

`1.create_table.ipynb` stores five vectors per film: BART, GTE and e5-large through `AutoModel`, MiniLM-L12 and RoBERTa through `SentenceTransformer`. `2.analyse.ipynb` plots the score of every film against one query. The spread matters more than the level: if all scores sit in a narrow band, a fixed threshold cannot separate a close film from an unrelated one.

![Histogram of cosine scores against The Incredibles with BART, packed between 0.80 and 0.93](https://antoineboucher.info/CV/blog/projects/notes/similityvectorembedding/images/cosine-distribution-bart.png "BART: almost every film scores between 0.80 and 0.93, so a 0.5 threshold would keep the whole catalog.")

![Histogram of cosine scores against The Incredibles with MiniLM, spread from 0.1 to 0.75](https://antoineboucher.info/CV/blog/projects/notes/similityvectorembedding/images/cosine-distribution-minilm.png "MiniLM: scores spread from about 0.1 to 0.75, so a threshold can tell films apart. At 0.5 it is still generous.")

![Histogram of cosine scores against The Incredibles with e5-large, between 0.68 and 0.87](https://antoineboucher.info/CV/blog/projects/notes/similityvectorembedding/images/cosine-distribution-e5-large.png "e5-large: scores between about 0.68 and 0.87, a narrower band than MiniLM.")

The Qdrant notebook draws the vectors on a flat map with t-SNE and groups them with k-means. It is only a picture: distances on that map are not the cosine scores used for search.

![t-SNE scatter plot of the movie embeddings with a few titles labelled](https://antoineboucher.info/CV/blog/projects/notes/similityvectorembedding/images/tsne-qdrant.png "t-SNE projection of the MiniLM film vectors from the Qdrant notebook.")

The Gradio cell puts the three searches in one page with posters, years and scores. This recording comes from the companion article.

![Animated demonstration of the Gradio movie search interface](https://antoineboucher.info/CV/blog/projects/notes/similityvectorembedding/images/demo-gradio.gif "Single, multiple and rated searches over the PostgreSQL table.")

## Run it

You need Docker, Python and Jupyter. These commands follow the repository; I did not run them again for this page.

```bash
git clone https://github.com/AlgoETS/SimilityVectorEmbedding.git
cd SimilityVectorEmbedding/postgres
docker-compose up -d
jupyter notebook
```

The notebooks install their packages with `!pip install` cells. `qdrant/` and `neo4j/` have their own Compose files, and `neo4j/install_ollama.sh` installs Ollama on Linux for the LLM notebook. The models are downloaded from Hugging Face on first use.

## Access it needs

| It uses | For | What to be careful about |
| --- | --- | --- |
| Port 5432 | PostgreSQL | Published on the host with `postgres/postgres` as credentials |
| Ports 6333, 6334 | Qdrant | No key is set |
| Ports 7474, 7687 | Neo4j | The password is `password`, in the Compose file |
| Internet | Models, NLTK stopwords, posters | Large downloads for the bigger models |
| `launch(share=True)` | The Gradio page | It opens a public link to your machine. Set it to `False` for local use |
| Administrator rights | The Ollama script | It installs a system service and, with an NVIDIA card, drivers. Read it first |

The notebooks drop and recreate the `movies` table and the Qdrant collection. Do not point them at a database you care about.

## Limits and lessons

- The README schema shows one `VECTOR(768)` column; the notebooks create columns of 384 or 1,024 dimensions.
- The BART, GTE and e5 vectors average the padding too, so short summaries are diluted. The e5 model card also asks for a `passage: ` prefix that the notebook does not add.
- The search excludes the title exactly as you typed it, but looks up the closest one. Typing "the matrix" in lower case can return The Matrix as its own best match.
- The simple notebook reads every vector and scores it in Python. No vector index is built. For 631 films that is fine; for millions it would not be.
- There are no tests. Saved notebook outputs show past runs, not benchmarks.

## Where to look in the code

- [`postgres/0.simple.ipynb`](https://github.com/AlgoETS/SimilityVectorEmbedding/blob/main/postgres/0.simple.ipynb): vectors, title matching, searches and Gradio.
- [`postgres/1.create_table.ipynb`](https://github.com/AlgoETS/SimilityVectorEmbedding/blob/main/postgres/1.create_table.ipynb) and [`2.analyse.ipynb`](https://github.com/AlgoETS/SimilityVectorEmbedding/blob/main/postgres/2.analyse.ipynb): the model comparison.
- [`postgres/3.LLMS.ipynb`](https://github.com/AlgoETS/SimilityVectorEmbedding/blob/main/postgres/3.LLMS.ipynb): question, vector query and LangChain with Ollama.
- [`qdrant/0.simple.ipynb`](https://github.com/AlgoETS/SimilityVectorEmbedding/blob/main/qdrant/0.simple.ipynb) and [`neo4j/1.create_db.ipynb`](https://github.com/AlgoETS/SimilityVectorEmbedding/blob/main/neo4j/1.create_db.ipynb).


