# AINewsTracker : noter le ton des nouvelles financières

> Un service FastAPI d'AlgoÉTS qui collecte des nouvelles boursières, les étiquette positives, négatives ou neutres et les sert à d'autres programmes.

- Page HTML: https://antoineboucher.info/CV/blog/fr/projects/notes/ainewstracker/
- Langue: fr
- Traduction (en): https://antoineboucher.info/CV/blog/projects/notes/ainewstracker/index.md
- Publié: 2026-10-24
- Mis à jour: 2026-12-24
- Auteur: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Dépôt: https://github.com/AlgoETS/AINewsTracker
- Créé: 2023-05-26. Dernière activité: 2026-11-26
- Commits : 83. Étoiles : 25. Licence : MIT
- Langages : Python 89%, Shell 8%, Dockerfile 3%



## Pourquoi ce projet

Un club de trading sait écrire des stratégies qui regardent les prix. Les nouvelles sont plus difficiles, parce que c'est du texte. Pour tester une idée comme « que se passe-t-il après une série de mauvaises manchettes ? », un programme a besoin de chaque manchette traduite en nombres, avec sa date.

AINewsTracker est la tentative d'AlgoÉTS. AlgoÉTS est le club étudiant de trading algorithmique de l'ÉTS, que j'ai dirigé. Le README donne comme but le backtest de l'influence des nouvelles financières sur la bourse. Aujourd'hui, le projet réalise surtout la première moitié de ce but : collecter, étiqueter, ranger et servir.

## Traduire une phrase en trois nombres

Le modèle de sentiment est [FinBERT](https://huggingface.co/ProsusAI/finbert), un modèle de langue entraîné sur des textes financiers. Un modèle général peut lire « l'action a moins baissé que prévu » comme une mauvaise nouvelle à cause du mot « baissé ». Un modèle qui a vu beaucoup de phrases financières a de meilleures chances.

FinBERT donne trois notes brutes, une par étiquette. La fonction softmax les change en probabilités dont la somme est 1 : on prend l'exponentielle de chaque note, puis on divise par le total. Avec des notes inventées de 2,0, -0,5 et 1,0 :

| Étiquette | Note brute | Exponentielle | Probabilité |
| --- | --- | --- | --- |
| positive | 2,0 | 7,39 | 0,69 |
| negative | -0,5 | 0,61 | 0,06 |
| neutral | 1,0 | 2,72 | 0,25 |

Le total des exponentielles est 10,71, et 7,39 / 10,71 donne 0,69. L'article est étiqueté positif avec un score de 0,69.

Ce score dit à quel point le modèle est sûr de son étiquette. Il ne dit pas de combien un prix va bouger. Une étiquette de sentiment n'est pas un conseil de placement.

Essayez les deux premiers titres ci-dessous, puis poussez les curseurs jusqu'à changer l'étiquette. Cochez la case en dernier : elle ramène une ancienne erreur du projet.

Deux étiquettes identiques peuvent reposer sur des nombres très différents. C'est pourquoi le service enregistre les trois probabilités à côté de l'étiquette.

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

- Lignes 2-9 : Le texte est découpé en jetons, de petits morceaux de mots. Au-delà de 512 jetons, tout est coupé : seul le début d'un long article est lu.
- Lignes 10-14 : Un seul passage dans le réseau.
- Lignes 15-16 : Softmax, le calcul fait à la main plus haut.
- Lignes 18-22 : L'ordre des trois étiquettes est celui du modèle. Les trois nombres sont conservés, pas seulement le gagnant.

## D'un fil de nouvelles à la base de données

Le parcours qui remplit correctement les données part d'une route d'amorçage. Elle demande des nouvelles boursières à Financial Modeling Prep et garde les cinq premiers articles.

**Amorcer la collection de nouvelles**

```text
actors: Vous | API | Fournisseur | FinBERT | MongoDB
Vous -> API: `POST /seed/seed_news`
API --> Vous: « Seeding news in background »
API -> Fournisseur: Dernières nouvelles, avec votre clé
Fournisseur --> API: Titre, texte, lien, symbole boursier
API -> FinBERT: Texte d'un article
FinBERT --> API: Trois probabilités
API -> API: Ajoute identifiant, heures UTC et modèle
API -> MongoDB: Insère ou met à jour, selon le lien
```

Deux détails méritent d'être repris. L'identifiant d'un article est une empreinte SHA-256 de son lien, et l'enregistrement est un « upsert » sur ce lien : relancer l'amorçage ne crée pas de doublons. Chaque fiche retient aussi le modèle et la version qui l'ont étiquetée, ce qui permet de distinguer les anciennes étiquettes des nouvelles.

## Comment c'est construit

*Schéma : Suivez les flèches vers MongoDB : l'amorçage écrit, et /v1/articles ne fait que lire.*

`TextMetrics` charge aussi un deuxième modèle pour repérer les symboles boursiers, un troisième pour résumer, et spaCy pour relever les noms d'organisations. L'amorçage n'utilise que FinBERT et prend le symbole fourni par le service de nouvelles.

## Lire les résultats page par page

Un autre programme interroge `GET /v1/articles`, filtré par symbole et par période, avec un jeton secret. Le texte brut des articles n'est pas envoyé. Les résultats arrivent par pages avec un curseur, un signet qui veut dire « continuer après cet article ». Compter les pages (« les lignes 101 à 150 ») sauterait ou répéterait des éléments quand de nouveaux articles arrivent entre deux demandes.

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

- Lignes 1-6 : Seuls les articles traités au complet sont servis. Les fiches venues d'anciens parcours, sans ces champs, restent cachées.
- Lignes 7-12 : `from` est inclus et `to` ne l'est pas : deux périodes voisines ne partagent jamais un article.
- Lignes 13-24 : Le signet : une date plus récente, ou la même date et un identifiant plus grand. L'identifiant départage les articles publiés à la même seconde.
- Lignes 26-28 : Le même ordre que le signet, et une ligne de plus. Cette ligne indique à la route s'il existe une page suivante.

### Un article, tel qu'un autre programme le reçoit

Le contrat du projet pour ce flux donne un exemple, raccourci ici :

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

Les deux dates semblent faire double emploi, et ce n'est pas le cas. L'article est paru à 20:00:00, et le service l'a connu 135 secondes plus tard. Un backtest qui laisse une règle réagir à 20:00:00 lui donne une nouvelle qu'elle n'avait pas. `ingestedAt` est l'horloge honnête, avec un piège : relancer l'amorçage met la fiche à jour, et la date devient celle de la dernière exécution.

### Trois ans d'étiquettes inversées

Jusqu'au 2 octobre 2026, le code nommait « négative » la première probabilité de FinBERT et « positive » la deuxième. Tous les scores étaient justes, et ces deux noms étaient faux. Le flux est arrivé trois jours après le correctif, et il cache les fiches qui n'ont pas les trois probabilités, un champ ajouté avec lui. Les fiches étiquetées à l'ancienne n'en sortent donc jamais. [L'article](https://antoineboucher.info/CV/blog/fr/posts/ainewstracker-financial-news/) raconte cette histoire et montre le correctif.

## Ce qui marche et ce qui ne marche pas

J'ai lu le code pour ce tableau ; je ne l'ai pas exécuté.

| Partie | État |
| --- | --- |
| Amorçage et étiquetage des nouvelles boursières | Parcours complet |
| `/v1/articles` pour d'autres programmes | Complet, avec des tests dans le dépôt |
| Routes `/news` pour RSS, GNews et les flux nommés | Inachevées. Elles transmettent des valeurs de la mauvaise forme, et l'une appelle une méthode qui n'existe pas |
| `/articles/{id}/score` | Lit un champ `score` que le modèle d'article n'a pas |
| Backtest | Une classe de stratégie fondée sur le sentiment est écrite, mais elle n'est pas branchée à l'application |
| `/health` | Appelle des vérifications asynchrones sans les attendre : on ne peut pas s'y fier pour détecter une base arrêtée |

L'ébauche de stratégie montre l'intention. À chaque cinquième barre de prix, elle lit les nouvelles d'une entreprise et compte les articles nettement positifs et nettement négatifs. Prenons cinq scores de 0,7, 0,2, -0,6, 0,8 et 0,5, un seuil de 0,3 et une part exigée de 0,5. Trois articles sur cinq sont nettement positifs. Cela fait 0,6, plus que 0,5 : la règle demanderait un achat. C'est un exemple de règle, pas une stratégie reconnue comme rentable, et même un bon backtest ne promettrait rien pour l'avenir.

## Lancer le service

Il faut Python 3.10 (le projet exclut la 3.11), Poetry et un MongoDB en marche. Les commandes viennent du README.

```bash
cp .env.example .env
pip install poetry
poetry install
poetry run pytest
poetry run uvicorn app.main:app --reload
```

La page interactive de l'API se trouve ensuite à `http://localhost:8000/api/v1/docs`. Le premier démarrage télécharge les modèles, ce qui prend du temps et de l'espace disque. Une carte graphique est facultative.

Avec Docker, `docker-compose up --build` démarre l'API, MongoDB et Redis. Le fichier Compose n'indique pas à l'API où se trouve MongoDB : pointez d'abord `MONGODB_URL` vers le service `mongo` dans `.env`. Le dossier `deploy/` propose une variante avec Prometheus.

## Accès et prudence

| Il faut | Pour | À surveiller |
| --- | --- | --- |
| Une clé Financial Modeling Prep (`FMP_API_KEY`) | Les nouvelles boursières | Gardez-la dans `.env`. Les routes `/news` reçoivent les clés dans l'adresse, que les journaux conservent |
| `AINEWSTRACKER_SERVICE_TOKEN` | `/v1/articles` | Sans lui, la route répond 503 |
| MongoDB, Redis | Stockage et cache | Les fichiers Compose publient leurs ports avec des mots de passe d'exemple. Changez-les |
| `SECRET_KEY` | Les jetons de connexion | Le code contient une valeur par défaut. Mettez toujours la vôtre |

Les routes d'amorçage, d'articles et d'entreprises ne demandent aucune connexion : quiconque peut les joindre peut les appeler, et l'API accepte les requêtes de n'importe quelle origine web. Faites-la tourner sur votre machine ou derrière une passerelle, pas ouverte sur Internet. Les fils et les API de nouvelles ont aussi leurs conditions d'utilisation.

## La suite

La liste du README garde des éléments ouverts : comptes avec rôles, davantage de tests, pagination des routes de flux, abonnements avec courriels, plusieurs langues, mises à jour en direct par WebSockets et sauvegardes de la base.

L'article associé, [Suivre l'actualité financière avec AINewsTracker](https://antoineboucher.info/CV/blog/fr/posts/ainewstracker-financial-news/), suit une nouvelle à travers le service.


