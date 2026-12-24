# Film suggestions, by taste and by meaning

> A small web app that suggests films in two ways: from people who rated like you, or from titles close in meaning.

- HTML page: https://antoineboucher.info/CV/blog/projects/notes/film-suggestions/
- Language: en
- Translation (fr): https://antoineboucher.info/CV/blog/fr/projects/notes/film-suggestions/index.md
- Published: 2026-12-24
- Updated: 2026-12-24
- Author: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)



## Why I built it

I made this over a few days in May 2024 to understand **vector search**, the technique behind many "you may also like" lists. Films are a good subject, because you can judge the answer yourself: you know whether a suggestion makes sense.

A **vector** is a list of numbers that places something on a map. Two things that resemble each other land close together. The app uses that idea in two different ways.

*Diagram: One app, two searches, and a database made for finding neighbours.*

## First way: people who rated like you

You say which films you liked and which you did not. Each person becomes one point on the map, placed by their ratings. The app finds the 20 people closest to you, then adds up what they thought of the films you have not rated. The five best totals become your suggestions.

The stored ratings, from 1 to 5, are first moved to a scale from -1 to 1. A 5 becomes 1, a 3 becomes 0 and a 1 becomes -1. A bad rating now counts against a film, and a lukewarm one counts for nothing.

Here is a tiny made-up example. You liked film A and disliked film B:

| Person | Film A | Film B | Film C | Close to you? |
| --- | --- | --- | --- | --- |
| You | 1 | -1 | not seen | That is you |
| Person 1 | 1 | -1 | 1 | Yes, same taste |
| Person 2 | -1 | 1 | -1 | No, the opposite |

Person 1 agrees with you and loved film C, so film C is suggested. Nobody had to describe what the films are about.

### The mistake that still gave good-looking answers

The ratings in the database are moved to the new scale. Yours are not: the page sends them as you typed them. A 1 is still a positive number, so hating a film brought you closer to the people who loved it.

Here is that search replayed on the public MovieLens file of 100,000 ratings, with a small script instead of the app. You give *Fargo* 5 stars and *Independence Day* 1 star:

| | Your 1 to 5, sent as it is | Your ratings moved to the new scale |
| --- | --- | --- |
| The 20 people found | All 20 liked *Independence Day* | All 20 disliked it |
| Suggestion 1 | *Star Wars* | *The Shawshank Redemption* |
| Suggestion 2 | *Return of the Jedi* | *Pulp Fiction* |
| Suggestion 3 | *Contact* | *The Godfather* |

Both columns look like sensible films, so nothing on the screen gives the mistake away. You see it only by checking who the 20 people are. The fix is to move your ratings to the same scale before the search.

The same mistake fits in eight people. You loved *Titanic* and hated *Alien*. Look at who comes first, then untick the box.

The sum is right in both cases. Only the meaning of a 1 changes, from "I hated it" to "one more point".

## Second way: titles with the same meaning

You type a title or a few words. A language model turns the text into 384 numbers that sum up its meaning, and the app looks for the films whose numbers are closest. Words do not need to match, only their sense.

**Asking for films close to a title**

```text
actors: You | Web app | Language model | Vector database
You -> Web app: A title or a few words
Web app -> Web app: Removes punctuation and small words
Web app -> Language model: The words that are left
Language model --> Web app: 384 numbers
Web app -> Vector database: What is close to this point?
Vector database --> Web app: The 20 nearest films
Web app --> You: The five closest, with their score
```

## The data

The ratings come from [MovieLens](https://grouplens.org/datasets/movielens/), a public dataset made for research by the University of Minnesota. The project also has a loader for the public IMDb files, for actors, directors and genres.

Visitors create an account and can keep a list of films. The recommendations need that sign-in, and each list belongs to one account.

## Its limits

- The meaning search on MovieLens only knows the title and the release date, not the plot. It finds similar titles more than similar stories. Adding plot summaries would be the first improvement.
- The first way adds up ratings, so a film that many people have seen starts with an advantage. *Star Wars* and *Pulp Fiction* come back for very different tastes.
- A film that nobody rated can never come from the first way. This is the classic **cold start** problem.
- It was a learning project of a few days, not a service. It is not online, and I have not measured how good its suggestions are.

I tell what I learned about this kind of search in [Finding similar movies, and what a similarity score hides](https://antoineboucher.info/CV/blog/posts/vector-databases-similar-movies/).

## In short

| | |
| --- | --- |
| Period | May 2024 |
| Language | Python |
| Main tools | FastAPI for the site, Qdrant for vectors, MongoDB for accounts and films, a MiniLM sentence model |
| Where it runs | On a computer, with Docker |

