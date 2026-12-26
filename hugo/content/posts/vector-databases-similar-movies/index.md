---
title: "Finding similar movies, and what a similarity score hides"
date: 2024-05-14T16:55:00-04:00
lastmod: 2026-12-24T12:00:00-05:00
description: "Five text encoders, 631 films, PostgreSQL and Qdrant: why a 0.8 similarity can mean nothing, and what MovieLens vectors really contain."
translationKey: vector-databases-similar-movies
post_kind: article
topic: ai-data
images: ["images/gradio-matrix-results.png"]
image_alt: "Movie search page listing films similar to The Matrix: its two sequels at about 75 and 73 percent, then The Mummy at 56 percent"
aliases:
  - /posts/dense-sparse-vectors-qdrant-movielens/
  - /posts/rag-movies-pgvector-langchain-ollama/
tags:
  - PostgreSQL
  - pgvector
  - Qdrant
  - Embeddings
  - RAG
---

Search for films like *The Matrix* and my notebook answers with its two sequels at 75% and 73%, then *The Mummy* at 56%. The ranking looks reasonable. The percentages are harder to defend, and working out what they meant became the most useful part of a teaching project I built for AlgoÉTS on vector search.

<!--more-->

## A film becomes one line of text

The [notebooks](https://github.com/AlgoETS/SimilityVectorEmbedding) start from a catalog of 631 films. For each one I join the title, year, genres, cast, director and summary into a single text, and an encoder turns that text into a vector. Two films are similar when their vectors point in nearly the same direction, which is what cosine similarity measures.

A vector is a list of numbers, and you can picture it as an arrow. Cosine similarity looks only at the angle between two arrows. It is 1 when they point the same way and 0 when they are at a right angle. So 75% is not a probability, and it does not mean that three quarters of the two films match. It says how small the angle is between two texts, as one particular encoder reads them.

Here are three invented films with two numbers each. Change their lengths first, then turn one of them.

{{< try "cosine" >}}

I stored the vectors in PostgreSQL with pgvector, beside the ordinary columns, so that finding neighbours stayed plain SQL (simplified here):

```sql
SELECT title,
       1 - (embedding_minilm <=> (
         SELECT embedding_minilm FROM movies WHERE title = $1
       )) AS similarity
FROM movies
WHERE title IS DISTINCT FROM $1
ORDER BY similarity DESC
LIMIT 10;
```

For teaching, this beat an opaque API. When a neighbour looked wrong, students could open the row, read the text that had been encoded and see why.

<figure class="article-figure">
<video controls muted loop playsinline preload="metadata" width="1546" height="1006" style="width:100%;height:auto" aria-label="Recording of the movie search page: a search on The Matrix, then on The Matrix and The Mummy together, then the same two films weighted by ratings">
  <source src="images/gradio-search.mp4" type="video/mp4">
</video>
<figcaption>One film, then two, then two with ratings that pull the results toward <em>The Mummy</em>.</figcaption>
</figure>

## Five encoders, five meanings of 0.8

I kept one vector column per model to compare BART, GTE, MiniLM, RoBERTa and e5-large on the same catalog. Asked for the film closest to *The Incredibles*, BART put *Toy Story* first, GTE and MiniLM chose *Up*, RoBERTa *Shark Tale* and e5-large *Ice Age*. All of them are family animation, and the bar charts of top matches looked almost identical.

The difference appeared when I plotted the score of every film in the catalog instead of the best ones.

![Histogram of BART cosine scores against The Incredibles, with most films between 0.85 and 0.93](images/scores-bart.png "BART: nearly every film scores above 0.8 against The Incredibles.")

![Histogram of MiniLM cosine scores against The Incredibles, spread from 0.1 to 0.75](images/scores-minilm.png "MiniLM: the same films, spread from 0.1 to 0.75. Note the different horizontal scale.")

BART gives almost everything a high score. A rule such as "keep films above 0.8" would return nearly the whole catalog. With MiniLM the same rule returns nothing, because its best match sits near 0.75. A score only makes sense against the distribution of the encoder that produced it, so a threshold has to be chosen on that distribution, one model at a time.

| Encoder | Scores across the catalog | "Keep above 0.8" returns | "Keep above 0.5" returns |
| --- | --- | --- | --- |
| BART | About 0.80 to 0.93 | Almost everything | Everything |
| e5-large | About 0.68 to 0.87 | Only the top of its range | Everything |
| MiniLM | About 0.1 to 0.75 | Nothing | More than half of the films |

The rank travels better than the score. "The ten closest films" means the same thing with every encoder, even when "above 0.8" does not.

## MovieLens had no plots in it

The second part moved to Qdrant and the MovieLens datasets, behind a small FastAPI application. I had been describing the dense search as "find films that feel like this description". Then I looked at what was being encoded. In the 1M dataset it was the title and genres; in the 100K one, the title and release date. No summary anywhere. The search was matching names and labels, and nothing in the interface said so.

The ratings side was more interesting. Each user becomes a sparse vector with one value per film they rated, and a search returns the 20 users with the closest taste. Adding up their ratings for films you have not seen gives a recommendation without training a model. Ratings are centred before they are stored, so a film someone disliked counts against it.

*Sparse* means mostly empty. Nobody rates every film, so the database stores only the few positions that hold a value.

{{< sequence title="From your ratings to five films" >}}
actors: You | Web app | Qdrant
You -> Web app: Ratings for films you have seen
Web app -> Qdrant: Who rates films like this?
Qdrant --> Web app: The 20 closest users, with their ratings
Web app -> Web app: Adds up their ratings, film by film
Web app -> Web app: Leaves out the films you have rated
Web app --> You: The five best totals
{{< /sequence >}}

Rereading that code later, I found I had not centred the query. The form sends raw ratings from 1 to 5, so a one-star rating is still a positive number and pulls you toward people who *liked* the film. The fix is to run the query through the same normalization as the stored data. Nothing crashes and five titles still come back, which is why the mistake is easy to miss.

Take one film that you gave a single star. The stored ratings run from -1 (hated it) to 1 (loved it), and two people match when the product of their numbers is positive.

| Your one-star rating | Against someone who loved it (1) | Against someone who hated it (-1) |
| --- | --- | --- |
| Sent as it is: 1 | 1 × 1 = 1, closer to you | 1 × -1 = -1, further away |
| Centred first: -1 | -1 × 1 = -1, further away | -1 × -1 = 1, closer to you |

The first row is what my form did. It sent you toward the wrong crowd.

How wrong? Take the same search, replayed in a small script on the 100K ratings, with five stars for *Fargo* and one for *Independence Day*. Sent as they are, the ratings lead to 20 neighbours who all liked *Independence Day*, and *Star Wars* comes out on top. Centred first, they lead to 20 people who all disliked it, and the first suggestion becomes *The Shawshank Redemption*.

## A local model on top of the same rows

The last notebook puts a language model in front of the database. It embeds a question, fetches the nearest films with SQL and passes the rows to Llama 2 13B through LangChain and Ollama. The saved output shows where that breaks: LangChain does not recognize the `vector` column type, the model sometimes writes SQL that pgvector rejects, and the larger models time out.

This pattern is called retrieval-augmented generation, or RAG. The program first looks up a few facts, then asks the model to write an answer from them, a bit like an exam with an open book.

I kept those errors in the notebook. They show students that retrieval can work while the generation step fails, and that each needs its own check.

## Read the input before the score

If I taught this again, I would begin with two exercises: print the exact text sent to the encoder, then draw the histogram of all the scores. Together they take a few lines of Python and would have caught both the missing plots and the meaningless 0.8. A confident number with the wrong meaning is easy to miss: [a news program of mine]({{< ref "/posts/ainewstracker-financial-news/index.md" >}}) kept one for three years. The [project page]({{< ref "/projects/notes/similityvectorembedding/index.md" >}}) goes through the pipeline in detail, including the BM25 and Neo4j versions.

An earlier version of the first part ran on [Medium](https://medium.com/@antoine.boucher012/using-vector-databases-to-find-similar-movies-algorithm-part-1-f14a244bb23d).
