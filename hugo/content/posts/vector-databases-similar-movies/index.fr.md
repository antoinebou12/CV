---
title: "Trouver des films similaires, et ce que cache un score"
date: 2024-05-14T16:55:00-04:00
lastmod: 2026-12-24T12:00:00-05:00
description: "Cinq encodeurs de texte, 631 films, PostgreSQL et Qdrant : pourquoi un score de 0,8 peut ne rien dire, et ce que MovieLens encode vraiment."
translationKey: vector-databases-similar-movies
post_kind: article
topic: ai-data
images: ["images/gradio-matrix-results.png"]
image_alt: "Page de recherche listant les films proches de The Matrix : ses deux suites à environ 75 et 73 %, puis The Mummy à 56 %"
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

Quand je cherche des films proches de *La Matrice*, mon notebook répond avec ses deux suites, à 75 % et 73 %, puis *La Momie*, à 56 %. Le classement se tient. Les pourcentages sont plus difficiles à défendre, et comprendre ce qu’ils voulaient dire est devenu la partie la plus utile d’un projet d’enseignement que j’ai monté pour AlgoÉTS sur la recherche vectorielle.

<!--more-->

## Un film devient une ligne de texte

Les [notebooks](https://github.com/AlgoETS/SimilityVectorEmbedding) partent d’un catalogue de 631 films. Pour chacun, je réunis le titre, l’année, les genres, la distribution, la réalisation et le résumé en un seul texte, qu’un encodeur transforme en vecteur. Deux films se ressemblent quand leurs vecteurs pointent presque dans la même direction : c’est ce que mesure la similarité cosinus.

Un vecteur est une liste de nombres, qu’on peut imaginer comme une flèche. La similarité cosinus ne regarde que l’angle entre deux flèches. Elle vaut 1 quand elles pointent du même côté et 0 quand elles sont à angle droit. Un score de 75 % n’est donc pas une probabilité, et il ne veut pas dire que les trois quarts des deux films se ressemblent. Il dit à quel point l’angle est petit entre deux textes, tels qu’un encodeur précis les lit.

Voici trois films inventés, avec deux nombres chacun. Changez d’abord leur longueur, puis tournez-en un.

{{< try "cosine" >}}

J’ai rangé les vecteurs dans PostgreSQL avec pgvector, à côté des colonnes ordinaires. Chercher des voisins restait ainsi du simple SQL (version allégée) :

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

Pour enseigner, c’était mieux qu’une API opaque. Quand un voisin semblait absurde, on pouvait ouvrir la ligne, lire le texte encodé et comprendre pourquoi.

<figure class="article-figure">
<video controls muted loop playsinline preload="metadata" width="1546" height="1006" style="width:100%;height:auto" aria-label="Enregistrement de la page de recherche : une recherche sur The Matrix, puis sur The Matrix et The Mummy ensemble, puis sur les deux mêmes films pondérés par des notes">
  <source src="../../../posts/vector-databases-similar-movies/images/gradio-search.mp4" type="video/mp4">
</video>
<figcaption>Un film, puis deux, puis deux avec des notes qui tirent les résultats vers <em>La Momie</em>.</figcaption>
</figure>

## Cinq encodeurs, cinq sens du même 0,8

J’ai gardé une colonne de vecteurs par modèle pour comparer BART, GTE, MiniLM, RoBERTa et e5-large sur le même catalogue. Pour le film le plus proche des *Incroyable* (*The Incredibles*), BART plaçait *Histoire de jouets* en tête, GTE et MiniLM choisissaient *Là-haut*, RoBERTa *Gang de requins* et e5-large *L’ère de glace*. Tous sont des films d’animation familiaux, et les graphiques des meilleurs résultats se ressemblaient presque trait pour trait.

La différence est apparue quand j’ai tracé le score de tous les films du catalogue, au lieu des meilleurs seulement.

![Histogramme des scores cosinus de BART pour The Incredibles, la plupart des films entre 0,85 et 0,93](images/scores-bart.png "BART : presque tous les films dépassent 0,8 par rapport à The Incredibles.")

![Histogramme des scores cosinus de MiniLM pour The Incredibles, étalés de 0,1 à 0,75](images/scores-minilm.png "MiniLM : les mêmes films, étalés de 0,1 à 0,75. L’échelle horizontale est différente.")

BART donne un score élevé à presque tout. Une règle comme « garder les films au-dessus de 0,8 » renverrait la quasi-totalité du catalogue. Avec MiniLM, la même règle ne renvoie rien, car son meilleur résultat se situe autour de 0,75. Un score n’a de sens que par rapport à la distribution de l’encodeur qui l’a produit. Un seuil se choisit donc sur cette distribution, un modèle à la fois.

| Encodeur | Scores dans le catalogue | « Au-dessus de 0,8 » renvoie | « Au-dessus de 0,5 » renvoie |
| --- | --- | --- | --- |
| BART | Environ 0,80 à 0,93 | Presque tout | Tout |
| e5-large | Environ 0,68 à 0,87 | Seulement le haut de son échelle | Tout |
| MiniLM | Environ 0,1 à 0,75 | Rien | Plus de la moitié des films |

Le rang voyage mieux que le score. « Les dix films les plus proches » veut dire la même chose avec tous les encodeurs, même quand « au-dessus de 0,8 » change de sens.

## MovieLens ne contenait aucun synopsis

La deuxième partie passait à Qdrant et aux jeux de données MovieLens, derrière une petite application FastAPI. Je décrivais la recherche dense comme un moyen de « trouver des films dans l’esprit de cette description ». Puis j’ai regardé ce qui était encodé. Dans le jeu 1M, c’était le titre et les genres ; dans le jeu 100K, le titre et la date de sortie. Aucun résumé nulle part. La recherche rapprochait des noms et des étiquettes, et rien dans l’interface ne le disait.

Le côté des notes était plus intéressant. Chaque utilisateur devient un vecteur creux, avec une valeur par film noté, et une recherche renvoie les 20 utilisateurs aux goûts les plus proches. En additionnant leurs notes pour les films que vous n’avez pas vus, on obtient une recommandation sans entraîner de modèle. Les notes sont centrées avant d’être stockées, si bien qu’un film détesté perd des points.

*Creux* veut dire presque vide. Personne ne note tous les films, alors la base ne garde que les quelques positions qui ont une valeur.

{{< sequence title="De vos notes à cinq films" >}}
actors: Vous | Application web | Qdrant
Vous -> Application web: Des notes pour des films déjà vus
Application web -> Qdrant: Qui note les films comme ça ?
Qdrant --> Application web: Les 20 personnes les plus proches, avec leurs notes
Application web -> Application web: Additionne leurs notes, film par film
Application web -> Application web: Écarte les films que vous avez notés
Application web --> Vous: Les cinq meilleurs totaux
{{< /sequence >}}

En relisant ce code plus tard, j’ai vu que je n’avais pas centré la requête. Le formulaire envoie des notes brutes de 1 à 5 : une seule étoile reste donc un nombre positif, qui vous rapproche des gens qui ont *aimé* le film. La correction consiste à faire passer la requête par la même normalisation que les données stockées. Rien ne plante et cinq titres reviennent quand même : c’est pour ça que l’erreur passe facilement inaperçue.

Prenons un film auquel vous avez donné une seule étoile. Les notes stockées vont de -1 (détesté) à 1 (adoré), et deux personnes se rapprochent quand le produit de leurs nombres est positif.

| Votre note d’une étoile | Face à quelqu’un qui a adoré (1) | Face à quelqu’un qui a détesté (-1) |
| --- | --- | --- |
| Envoyée telle quelle : 1 | 1 × 1 = 1, plus proche de vous | 1 × -1 = -1, plus loin |
| Centrée d’abord : -1 | -1 × 1 = -1, plus loin | -1 × -1 = 1, plus proche de vous |

La première ligne est ce que faisait mon formulaire. Il vous envoyait vers les mauvaises personnes.

À quel point ? Prenons la même recherche, refaite dans un petit script sur les notes de la version 100K, avec cinq étoiles pour *Fargo* et une pour *Independence Day*. Envoyées telles quelles, les notes mènent à 20 voisins qui ont tous aimé *Independence Day*, et *Star Wars* arrive en tête. Centrées d’abord, elles mènent à 20 personnes qui l’ont toutes mal noté, et la première suggestion devient *The Shawshank Redemption*.

## Un modèle local sur les mêmes lignes

Le dernier notebook place un modèle de langage devant la base. Il encode une question, récupère les films les plus proches en SQL et transmet les lignes à Llama 2 13B avec LangChain et Ollama. La sortie enregistrée montre où ça casse : LangChain ne reconnaît pas le type de colonne `vector`, le modèle écrit parfois du SQL que pgvector refuse, et les plus gros modèles dépassent le délai.

Cette façon de faire s’appelle la génération augmentée par récupération, ou RAG. Le programme cherche d’abord quelques faits, puis demande au modèle de rédiger une réponse à partir d’eux, un peu comme un examen à livre ouvert.

J’ai laissé ces erreurs dans le notebook. Elles montrent que la récupération peut fonctionner alors que la génération échoue, et que chacune demande sa propre vérification.

## Lire l’entrée avant le score

Si je redonnais cet atelier, je commencerais par deux exercices : afficher le texte exact envoyé à l’encodeur, puis tracer l’histogramme de tous les scores. À eux deux, ils prennent quelques lignes de Python et auraient révélé autant les synopsis absents que le 0,8 vide de sens. Un nombre sûr de lui mais mal compris passe facilement inaperçu : [un de mes programmes de nouvelles]({{< ref "/posts/ainewstracker-financial-news/index.fr.md" >}}) en a gardé un pendant trois ans. La [page du projet]({{< ref "/projects/notes/similityvectorembedding/index.fr.md" >}}) détaille toute la chaîne, y compris les versions BM25 et Neo4j.

Une version antérieure de la première partie a paru sur [Medium](https://medium.com/@antoine.boucher012/using-vector-databases-to-find-similar-movies-algorithm-part-1-f14a244bb23d), en anglais.
