# SimilityVectorEmbedding : trouver des films proches avec des vecteurs

> Des carnets Jupyter qui transforment un catalogue de films en vecteurs et comparent des façons de trouver des films proches, pour apprendre.

- Page HTML: https://antoineboucher.info/CV/blog/fr/projects/notes/similityvectorembedding/
- Langue: fr
- Traduction (en): https://antoineboucher.info/CV/blog/projects/notes/similityvectorembedding/index.md
- Publié: 2026-11-05
- Mis à jour: 2026-12-24
- Auteur: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Dépôt: https://github.com/AlgoETS/SimilityVectorEmbedding
- Créé: 2024-05-06. Dernière activité: 2026-11-26
- Commits : 41. Étoiles : 1. Licence : MIT
- Langages : Jupyter Notebook 100%



## Pourquoi ce projet

« Des films comme The Matrix » : la demande est simple pour une personne, difficile pour une base de données. Elle sait comparer un genre ou un titre, mais ignore que deux résumés racontent le même genre d'histoire. Ce projet essaie une réponse : transformer chaque film en une liste de nombres, puis chercher les listes qui pointent dans la même direction.

C'est un ensemble de carnets d'[AlgoÉTS](https://github.com/AlgoETS), le club étudiant de trading algorithmique de l'ÉTS, que j'ai dirigé. Il s'adresse à qui veut voir la recherche vectorielle sur de vraies fiches de films et la comparer aux mots-clés et à un graphe. L'article [Similarité entre films et recherche vectorielle](https://antoineboucher.info/CV/blog/fr/posts/vector-databases-similar-movies/) raconte le même travail, avec les animations de démonstration d'origine.

## L'idée, avec trois nombres

Un modèle de texte lit une description et renvoie un vecteur, une liste de nombres. Des films aux descriptions voisines reçoivent des vecteurs de directions voisines. Les vrais vecteurs ont ici 384 nombres. Imaginons-en trois, des notes inventées pour la science-fiction, les arts martiaux et l'animation :

| Film (notes inventées) | Vecteur |
| --- | --- |
| Celui que vous aimez | (3, 1, 0) |
| Un second film d'action | (4, 1, 1) |
| Un dessin animé | (0, 1, 3) |

La *similarité cosinus* mesure l'angle entre deux vecteurs : on multiplie terme à terme, on additionne, puis on divise par les deux longueurs. Pour les deux premiers films, la somme vaut 3×4 + 1×1 + 0×1 = 13, les longueurs √10 et √18, et 13 / (√10 × √18) donne environ 0,97. Face au dessin animé, la somme n'est que de 1, les deux longueurs valent √10, et le score est de 0,10. La première paire pointe presque dans la même direction. La seconde est presque à angle droit.

Deux nombres par film suffisent pour le dessiner. Ci-dessous, le film A est une flèche courte, et le film B une longue qui finit tout près de la vôtre. Changez la longueur de l'une ou de l'autre : le classement ne bouge pas. Puis tournez-en une.

Cela convient au texte : un long résumé et un court sur la même histoire doivent compter comme proches, même si l'une des flèches est plus longue.

## Ce qui marche, et ce qui ne marche pas

| Carnet | Ce qu'il essaie | État, d'après la lecture du code |
| --- | --- | --- |
| `postgres/0.simple.ipynb` | Vecteurs MiniLM dans PostgreSQL, trois recherches, une page Gradio | Le parcours le plus complet, avec résultats enregistrés |
| `postgres/1.create_table.ipynb` | Cinq modèles rangés côte à côte | Une comparaison ; trois modèles sont agrégés moins soigneusement |
| `postgres/2.analyse.ipynb` | Étalement des scores et autres distances | Graphiques enregistrés |
| `postgres/3.LLMS.ipynb` | Une question en mots courants, une requête vectorielle et un LLM local | Demande qu'Ollama tourne |
| `qdrant/0.simple.ipynb` | La même recherche dans Qdrant, avec t-SNE et k-means | Autonome |
| `bm25/0.bm25.ipynb` | Classement par mots-clés, sans vecteurs | Une référence à comparer |
| `neo4j/1.create_db.ipynb` | Films et personnes en graphe | Note les genres, réalisateurs, scénaristes et acteurs partagés |

Le README demande aussi un `requirements.txt` et un carnet `Similarity_Vector_Embedding.ipynb`. Aucun des deux n'est dans le dépôt.

## D'un titre saisi à dix films

On tape les titres approximativement. L'extension `pg_trgm` de PostgreSQL trouve le titre le plus proche en comparant des groupes de trois lettres ; la recherche vectorielle ne commence qu'ensuite.

**Chercher des films proches d'un titre**

```text
actors: Lecteur | Carnet | PostgreSQL | scikit-learn
Lecteur -> Carnet: Un titre, par exemple « The Matrix »
Carnet -> PostgreSQL: Titre le plus proche par trigrammes
PostgreSQL --> Carnet: Meilleur titre et son score
Carnet -> Carnet: S'arrête si le score est sous 0,3
Carnet -> PostgreSQL: Lit le vecteur de ce film
Carnet -> PostgreSQL: Lit tous les films
PostgreSQL --> Carnet: Titres, années, affiches et vecteurs
Carnet -> scikit-learn: Similarité cosinus avec chaque autre film
scikit-learn --> Carnet: Un score par film
Carnet --> Lecteur: Les dix meilleurs scores au-dessus de 0,5
```

## Comment c'est construit

Chaque dossier associe un carnet à la base dont il a besoin. Tous lisent un fichier `movies.json` dont les fiches ont des clés en français (`titre`, `annee`, `genre`, `realisateur`, `synopsis` …) sous `films.film`. Le fichier contient 631 films.

*Schéma : Toutes les approches partent du même catalogue : leurs résultats se comparent.*

## D'une fiche à un vecteur

`preprocess_movie_data` renomme les clés françaises et rassemble les noms des acteurs. `generate_embedding` colle ensuite titre, année, genres, acteurs, réalisateur, résumé, pays, langue et scénaristes en une seule chaîne. Les mots vides anglais sont retirés du titre et du résumé.

*Schéma : Le vecteur de chaque film est calculé une fois. Chaque recherche compare ensuite un vecteur de requête à tous les autres.*

Le modèle `all-MiniLM-L6-v2` renvoie un vecteur par jeton (un mot ou un morceau de mot). Le carnet en fait la moyenne et saute le remplissage ajouté pour que tous les textes aient la même longueur :

```python
token_embeddings = model_output[0]
mask = attention_mask.unsqueeze(-1).expand(token_embeddings.size()).float()
sentence = (token_embeddings * mask).sum(1) / mask.sum(1).clamp(min=1e-9)
```

`F.normalize` ramène ensuite chaque vecteur à la longueur 1. Après cela, similarité cosinus et produit scalaire donnent le même nombre.

Deux variantes couvrent les autres recherches. Pour plusieurs titres, la requête est la moyenne simple de leurs vecteurs. Pour des titres notés, c'est une moyenne pondérée : un film choisi reçoit `(note − 1) × 2`, les autres gardent leur note. Avec The Matrix, Toy Story 2 et The Lion King notés 100, 100 et 1, les poids sont 198, 100 et 1. La requête tient pour environ deux tiers de The Matrix et un tiers de Toy Story 2.

![Diagramme en barres des neuf films au-dessus de 50 pour cent pour The Matrix, menés par ses deux suites à environ 75 et 73 pour cent](https://antoineboucher.info/CV/blog/projects/notes/similityvectorembedding/images/similar-to-the-matrix.png "Résultat enregistré pour The Matrix : les deux suites obtiennent environ 75 % et 73 %, puis viennent The Mummy, Speed et Con Air autour de 55 %.")

![Diagramme en barres de la requête pondérée sur The Matrix, Toy Story 2 et The Lion King, avec Toy Story et Dinosaur près des suites de Matrix](https://antoineboucher.info/CV/blog/projects/notes/similityvectorembedding/images/similar-weighted-titles.png "Résultat de la requête notée : les suites de Matrix restent en tête, et Toy Story, Dinosaur et Hook apparaissent, car un tiers de la requête vient de Toy Story 2.")

## Une base de données qui comprend les vecteurs

PostgreSQL n'a pas de type vecteur à lui. L'extension `pgvector` en ajoute un, et le dépôt la compile dans sa propre image.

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

- Lignes 2 : Télécharge le source de pgvector. Il prend le code le plus récent : deux constructions peuvent différer.
- Lignes 3-5 : Compile l'extension pour le serveur, l'installe et retire le source.
- Lignes 8-10 : Ajoute le paquet contrib, qui fournit `pg_trgm` pour la recherche approximative de titres.
- Lignes 13 : Les scripts de ce dossier s'exécutent une fois, à la création de la base.
- Lignes 16 : Démarre le serveur.

Un point à vérifier : `init-db.sh` lance `CREATE EXTENSION pgvector`, alors que l'extension s'enregistre sous le nom `vector`. Je m'attends à ce que ce premier démarrage échoue ; je ne l'ai pas lancé. Les carnets créent `vector` eux-mêmes.

## Pourquoi le choix du modèle compte

`1.create_table.ipynb` range cinq vecteurs par film : BART, GTE et e5-large avec `AutoModel`, MiniLM-L12 et RoBERTa avec `SentenceTransformer`. `2.analyse.ipynb` trace le score de chaque film face à une même requête. L'étalement compte plus que le niveau : si tous les scores tiennent dans une bande étroite, un seuil fixe ne sépare pas un film proche d'un film sans rapport.

![Histogramme des scores cosinus face à The Incredibles avec BART, serrés entre 0,80 et 0,93](https://antoineboucher.info/CV/blog/projects/notes/similityvectorembedding/images/cosine-distribution-bart.png "BART : presque tous les films obtiennent entre 0,80 et 0,93 ; un seuil de 0,5 garderait tout le catalogue.")

![Histogramme des scores cosinus face à The Incredibles avec MiniLM, étalés de 0,1 à 0,75](https://antoineboucher.info/CV/blog/projects/notes/similityvectorembedding/images/cosine-distribution-minilm.png "MiniLM : les scores s'étalent d'environ 0,1 à 0,75, donc un seuil peut départager les films. À 0,5, il reste généreux.")

![Histogramme des scores cosinus face à The Incredibles avec e5-large, entre 0,68 et 0,87](https://antoineboucher.info/CV/blog/projects/notes/similityvectorembedding/images/cosine-distribution-e5-large.png "e5-large : des scores d'environ 0,68 à 0,87, une bande plus étroite que MiniLM.")

Le carnet Qdrant place les vecteurs sur un plan avec t-SNE et les regroupe avec k-means. Ce n'est qu'une image : les distances sur ce plan ne sont pas les scores cosinus de la recherche.

![Nuage de points t-SNE des vecteurs de films avec quelques titres étiquetés](https://antoineboucher.info/CV/blog/projects/notes/similityvectorembedding/images/tsne-qdrant.png "Projection t-SNE des vecteurs MiniLM tirée du carnet Qdrant.")

La cellule Gradio réunit les trois recherches dans une page avec affiches, années et scores. Cet enregistrement vient de l'article associé.

![Démonstration animée de l'interface Gradio de recherche de films](https://antoineboucher.info/CV/blog/projects/notes/similityvectorembedding/images/demo-gradio.gif "Recherches simple, multiple et notée dans la table PostgreSQL.")

## Le lancer

Il faut Docker, Python et Jupyter. Ces commandes suivent le dépôt ; je ne les ai pas relancées pour cette page.

```bash
git clone https://github.com/AlgoETS/SimilityVectorEmbedding.git
cd SimilityVectorEmbedding/postgres
docker-compose up -d
jupyter notebook
```

Les carnets installent leurs paquets avec des cellules `!pip install`. `qdrant/` et `neo4j/` ont leurs propres fichiers Compose, et `neo4j/install_ollama.sh` installe Ollama sous Linux pour le carnet LLM. Les modèles sont téléchargés de Hugging Face à la première utilisation.

## Les accès nécessaires

| Il utilise | Pour | À surveiller |
| --- | --- | --- |
| Le port 5432 | PostgreSQL | Publié sur la machine avec `postgres/postgres` comme identifiants |
| Les ports 6333 et 6334 | Qdrant | Aucune clé définie |
| Les ports 7474 et 7687 | Neo4j | Le mot de passe est `password`, dans le fichier Compose |
| Internet | Modèles, mots vides NLTK, affiches | Gros téléchargements pour les grands modèles |
| `launch(share=True)` | La page Gradio | Ouvre un lien public vers votre machine. Mettez `False` pour un usage local |
| Les droits administrateur | Le script Ollama | Il installe un service système et, avec une carte NVIDIA, des pilotes. Lisez-le d'abord |

Les carnets suppriment puis recréent la table `movies` et la collection Qdrant. Ne les pointez pas vers une base qui compte.

## Limites et leçons

- Le schéma du README montre une colonne `VECTOR(768)` ; les carnets créent des colonnes de 384 ou 1 024 dimensions.
- Les vecteurs BART, GTE et e5 incluent le remplissage dans la moyenne, ce qui dilue les résumés courts. La fiche du modèle e5 demande aussi un préfixe `passage: ` que le carnet n'ajoute pas.
- La recherche exclut le titre tel que tapé, mais cherche le titre le plus proche. Saisir « the matrix » en minuscules peut renvoyer The Matrix comme son propre meilleur voisin.
- Le carnet simple lit tous les vecteurs et les note en Python. Aucun index vectoriel n'est construit. Pour 631 films, c'est correct ; pour des millions, non.
- Il n'y a pas de tests. Les sorties enregistrées montrent des exécutions passées, pas des bancs d'essai.

## Où regarder dans le code

- [`postgres/0.simple.ipynb`](https://github.com/AlgoETS/SimilityVectorEmbedding/blob/main/postgres/0.simple.ipynb) : vecteurs, titres, recherches et Gradio.
- [`postgres/1.create_table.ipynb`](https://github.com/AlgoETS/SimilityVectorEmbedding/blob/main/postgres/1.create_table.ipynb) et [`2.analyse.ipynb`](https://github.com/AlgoETS/SimilityVectorEmbedding/blob/main/postgres/2.analyse.ipynb) : la comparaison des modèles.
- [`postgres/3.LLMS.ipynb`](https://github.com/AlgoETS/SimilityVectorEmbedding/blob/main/postgres/3.LLMS.ipynb) : question, requête vectorielle et LangChain avec Ollama.
- [`qdrant/0.simple.ipynb`](https://github.com/AlgoETS/SimilityVectorEmbedding/blob/main/qdrant/0.simple.ipynb) et [`neo4j/1.create_db.ipynb`](https://github.com/AlgoETS/SimilityVectorEmbedding/blob/main/neo4j/1.create_db.ipynb).


