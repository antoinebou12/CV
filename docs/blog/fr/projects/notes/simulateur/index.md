# Simulateur : un jeu boursier que vous animez

> Une plateforme Django d’AlgoÉTS où un admin scénarise un marché fictif et où des équipes échangent ses actions simulées en direct.

- Page HTML: https://antoineboucher.info/CV/blog/fr/projects/notes/simulateur/
- Langue: fr
- Traduction (en): https://antoineboucher.info/CV/blog/projects/notes/simulateur/index.md
- Publié: 2026-11-05
- Mis à jour: 2026-12-24
- Auteur: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Dépôt: https://github.com/AlgoETS/Simulateur
- Créé: 2024-06-17. Dernière activité: 2026-11-26
- Commits : 92. Étoiles : 2. Licence : MIT
- Langages : Jupyter Notebook 57%, Python 31%, HTML 12%



## Pourquoi ce projet

Apprendre à transiger avec du vrai argent est une façon coûteuse d’apprendre ce qu’est un ordre. Simulateur est un marché qui n’existe pas : les entreprises sont inventées, les nouvelles sont écrites par la personne qui anime la partie et les cours viennent d’un générateur de nombres aléatoires. C’est un dépôt d’AlgoÉTS, le club étudiant de trading algorithmique de l’ÉTS que j’ai dirigé.

Une personne, l’admin, écrit un scénario : entreprises, actions, équipes, nouvelles et événements. Les joueurs rejoignent une équipe, regardent bouger les chandelles et passent des ordres d’achat et de vente. On y apprend comment fonctionne un jeu de marché. Cela ne dit rien des vrais marchés et n’est pas un conseil de placement.

## Ce qui tourne où {#overview}

Le projet Django se trouve dans `simulateur/`. `simulateur/settings.py` déclare deux applications locales, `simulation` et `backtesting`, et utilise SQLite sauf si `DATABASE_ENGINE=postgresql` est défini.

- **Moteur de prix.** `simulation/logic/simulation_manager.py` garde un `SimulationManager` par simulation. Tant que l’état est `ongoing`, il attend le pas de temps configuré, saute au besoin les heures de fermeture de la Bourse de New York et écrit une chandelle OHLC par action à partir du modèle de bruit choisi (`brownian`, `perlin`, `random_walk`, `fbm`, `random` ou `monte_carlo` dans `logic/noise_patterns/`). Chaque chandelle est enregistrée dans `StockPriceHistory` puis poussée vers la couche WebSocket.
- **Cycle de vie.** `manage.py start_simulation <ids>` passe les simulations à l’état `ongoing`, vérifie leur état toutes les cinq secondes et applique les réglages modifiés. Les états sont initialized, created, published, ongoing, stopped et finished.
- **Mises à jour en direct.** `simulation/channels/consumers.py` sert `ws/simulation/<room>/` et relaie cours, actualités, événements et déclencheurs vers le tableau de jeu.
- **Échanges.** `simulation/api/portfolio.py` traite les ordres d’achat et de vente selon le dernier prix et le solde du portefeuille, et expose positions, rendement et classements.
- **Création de scénarios.** Le tableau de bord admin suit cinq étapes (réglages, entreprises et actions, équipes, événements, révision). `simulation/api/ai_llm.py` peut rédiger actualités, événements, déclencheurs, entreprises ou scénarios complets avec un modèle Ollama (`OLLAMA_MODEL`, `llama3` par défaut).
- **Application de backtesting.** `backtesting/` ajoute une recherche de graphiques, la gestion de stratégies et une page bac à sable, des points d’accès de données nommés pour FMP, CoinGecko et yfinance, ainsi que des tâches Celery pour exécuter les stratégies.

`run.py` relie le tout : il installe les dépendances, applique les migrations, crée un superadmin, charge les CSV de `data/`, puis démarre Daphne (et, au besoin, les simulations et le CMS Wagtail sur le port 8001) dans des fils d’exécution séparés. Dans l’image Docker, `run.sh` exécute les mêmes étapes de migration, de chargement et de superadmin avant `run.py --start-simulation 1`.

*Schéma : La boucle de simulation écrit chaque chandelle dans la base et la pousse aussi vers les navigateurs par Redis.*

## Comment bougent les cours {#price-engine}

À chaque pas, `SimulationManager.apply_changes` lit la dernière clôture `P` de l’action (ou `0.0` si l’action n’a pas encore d’historique) et demande une chandelle au modèle de bruit choisi. Chaque modèle implémente `NoiseStrategy.generate_noise(price, fluctuation_rate, time_index)`. Dans les formules ci-dessous, `σ` est le `fluctuation_rate` de la simulation (0,1 par défaut), `N(0, σ)` un tirage normal et `U(a, b)` un tirage uniforme. L’ouverture vaut toujours `P`.

| Réglage | Classe | Clôture | Haut et bas |
| --- | --- | --- | --- |
| `brownian` | `BrownianMotion` | `P + N(0, σ)` | max/min de l’ouverture et de la clôture, élargis de `U(0, 2σ)` |
| `perlin` | `Perlin` | `P + pnoise1(0.1 · t) · 10σ` | mêmes mèches que `brownian` |
| `random_walk` | `RandomWalk` | `P ± U(0, 5σ)`, signe tiré à pile ou face | max/min de l’ouverture et de la clôture, sans mèche |
| `fbm` | `Fbm` | uniforme entre le bas et le haut | `P + U(0, 5σ)` et `P − U(0, 5σ)` |
| `random` | `RandomCandle` | même code que `fbm` | même code que `fbm` |
| `monte_carlo` | `MonteCarlo` | moyenne de 100 trajectoires simulées | max et min de ces trajectoires |

Ce que chaque modèle donne en pratique :

- **Mouvement brownien.** Chaque clôture ajoute un pas gaussien à la précédente. Les pas sont indépendants : la série erre sans mémoire ni tendance. Le pas est absolu (en dollars), pas un pourcentage.
- **Bruit de Perlin.** `noise.pnoise1` renvoie une valeur lisse et continue pour une entrée donnée : les chandelles successives dérivent par vagues au lieu de sauter. `t` est un compteur unique partagé par toutes les actions de la simulation et incrémenté après chaque chandelle ; avec trois actions, chacune lit donc un échantillon sur trois de la même courbe.
- **Marche aléatoire.** Un pile ou face choisit la hausse ou la baisse, puis un montant uniforme jusqu’à `5σ` fixe l’amplitude. Les chandelles ont un corps mais pas d’ombres.
- **« Mouvement brownien fractionnaire » et aléatoire.** Les deux tirent un haut et un bas autour de l’ouverture, puis placent la clôture n’importe où entre les deux. Rien ne relie l’accroissement d’une chandelle à celui de la suivante : la corrélation à long terme qui définit le mouvement brownien fractionnaire n’est pas modélisée, et les deux classes sont identiques ligne pour ligne.
- **Monte-Carlo.** La classe simule 100 trajectoires de mouvement brownien géométrique sans dérive, `S(t) = S(t−1) · exp(−σ²/2 · dt + σ · √dt · Z)`, et les résume en une chandelle. C’est le seul modèle multiplicatif, donc le seul qui ne peut pas passer sous zéro. Avec l’horizon par défaut `time_horizon=1`, toutefois, la boucle `for t in range(1, 1)` ne s’exécute jamais : toutes les trajectoires restent à `P` et la chandelle est plate.

Comme les cinq premiers modèles ajoutent un pas absolu au prix, rien n’empêche un cours de devenir négatif. La capture du tableau de jeu ci-dessous le montre : l’action Cambridge City Football Club s’échange autour de −146.

Les données de départ s’y prêtent. Cette action commence à 4,83, et la première simulation utilise le mouvement brownien avec un taux de 0,6. Un pas de 0,6 n’est rien pour une action qui vaut 100, et le huitième d’une action qui vaut 5. Essayez les deux prix ci-dessous, puis comparez les modèles.

Une vraie action ne peut pas valoir moins que rien. La correction habituelle consiste à multiplier au lieu d’additionner : un pas de plus ou moins 2 % rapetisse avec le cours, qui n’atteint donc jamais zéro. La classe Monte-Carlo contient déjà cette formule.

### Un pas, dans le code

Un pas lit la dernière clôture, demande une chandelle au modèle et avance un compteur.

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

- Lignes 2-3 : La clôture précédente devient la nouvelle ouverture. Une action sans historique part de zéro.
- Lignes 5-7 : Le modèle est un objet stratégie : toute classe qui offre `generate_noise` peut être branchée. Ajouter un modèle demande donc un fichier et une ligne dans un dictionnaire.
- Lignes 8 : Un seul compteur pour toutes les actions. Le bruit de Perlin s’en sert comme position sur la courbe.
- Lignes 10-17 : Le résultat est une chandelle : ouverture, haut, bas, clôture et heure.

Jusqu’où un tel cours s’éloigne-t-il ? Des pas indépendants ne s’additionnent pas en ligne droite : après `n` pas, la distance typique croît comme `σ · √n`. Avec `σ` = 0,1 et un pas toutes les 10 secondes, une heure fait 360 pas, et 0,1 × √360 donne environ 1,9. C’est peu pour un cours de 100 et énorme pour un cours de 1.

## Cycle de vie d’une simulation {#lifecycle}

`SimulationManager.state` est un champ Django `TextChoices`. `ChangeSimulationManagerState`, dans `simulation/api/simulation_manager.py`, n’accepte que les transitions ci-dessous, et les boutons « Move to … » du tableau admin proposent la même liste. La boucle de simulation réagit à l’état qu’elle lit dans la base : elle démarre sur `ongoing`, sort de sa boucle sur `stopped` ou `finished`, et le fil de surveillance s’arrête définitivement sur `finished`.

*Schéma : Seule une partie arrêtée peut être terminée à la main. La boucle termine une partie en cours quand son temps est écoulé.*

Deux boucles pilotent ce cycle. `manage.py start_simulation <ids>` passe chaque simulation à `ongoing` dans une transaction `select_for_update`, puis lance un fil par simulation. Ce fil relit la ligne toutes les cinq secondes, appelle `start_simulation()` quand l’état est `ongoing` et réapplique les `SimulationSettings` quand ils changent. Dans `start_simulation()`, chaque itération relit la ligne, vérifie l’état, écrit les chandelles, puis dort `timer_step × unité` secondes (10 secondes par défaut). Si `close_stock_market_at_night` est activé, elle saute le calcul des prix pendant la fermeture de la Bourse de New York : les fins de semaine, et hors de 9 h à 16 h, heure de l’Est. Après `run_duration` (100 000 secondes), la boucle écrit elle-même `finished`.

## Mises à jour en direct par WebSocket {#websocket}

Les cours arrivent au navigateur par Django Channels, avec une couche de canaux Redis pub/sub (`channels_redis.pubsub.RedisPubSubChannelLayer`, hôte `redis` par défaut).

**Un cours qui arrive jusqu’au joueur**

```text
actors: Joueur | Serveur | Base | Redis
Joueur -> Serveur: Ouvre `ws/simulation/1/`
Serveur -> Redis: Rejoint le groupe de la salle 1
== à chaque pas
Serveur -> Serveur: Le modèle de bruit crée une chandelle
Serveur -> Base: Enregistre la chandelle
Serveur -> Redis: Publie la mise à jour
Redis --> Serveur: La remet à chaque membre
Serveur --> Joueur: JSON : ouverture, haut, bas, clôture
== ordre
Joueur -> Serveur: Acheter 10 actions
Serveur -> Base: Ordre, solde et positions
Serveur --> Joueur: Succès et numéro d’ordre
```

Le consommateur (`simulation/channels/consumers.py`) rejoint un groupe par salle et répartit les messages entrants selon leur `type` : `stock`, `news`, `trigger`, `event` et `transaction`. Chaque gestionnaire rediffuse au groupe, et la méthode `*_update` correspondante renvoie le contenu à chaque navigateur connecté. Le tableau de jeu (`templates/dashboard/game_dashboard.html`) lit l’identifiant de simulation dans le paramètre `simulation_manager_id` de l’URL (`1` par défaut), se reconnecte jusqu’à dix fois toutes les cinq secondes et envoie au tampon du graphique les messages qui portent un `ticker` et un `timestamp`.

## Acheter une action, et une leçon sur la confiance {#trust}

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

- Lignes 1-5 : Le serveur cherche la dernière chandelle. Sans historique de prix, pas de transaction.
- Lignes 8 : Le prix vient de la requête quand elle en contient un. La clôture enregistrée ne sert que de repli.
- Lignes 9-10 : Un prix qui n’est pas un nombre est refusé.
- Lignes 12-13 : La quantité doit être positive.
- Lignes 15-19 : Le coût est comparé au solde du portefeuille avant toute écriture.

La ligne 8 est à corriger avant une vraie partie. Le navigateur appartient au joueur : rien de ce qu’il envoie n’est une preuve. Un serveur devrait tirer les prix de ses propres données et n’accepter du client que l’action et la quantité.

## Écrans {#screens}

Ces captures viennent du README du dépôt.

![Tableau admin avec le formulaire de scénario en cinq étapes et trois simulations aux états ongoing et published](https://antoineboucher.info/CV/blog/projects/notes/simulateur/images/admin-dashboard.png "Tableau admin : étape 1 du formulaire de scénario (pas de temps, intervalle, fonction de bruit) et liste des simulations avec leurs boutons de transition d’état.")

![Tableau de jeu avec des graphiques en chandelles en direct pour trois actions et le fil des ordres](https://antoineboucher.info/CV/blog/projects/notes/simulateur/images/game-dashboard.png "Tableau de jeu : chandelles en direct reçues par WebSocket, à côté du fil des transactions. Les modèles de bruit additifs laissent le cours de CCFC passer sous zéro.")

![Vue du marché listant entreprises, événements, actualités, transactions récentes, équipes et déclencheurs](https://antoineboucher.info/CV/blog/projects/notes/simulateur/images/market-overview.png "Vue du marché : entreprises, événements, actualités, transactions, équipes et déclencheurs du scénario.")

![Tableau utilisateur avec le formulaire d’achat et de vente, les positions, l’historique des ordres et des diagrammes circulaires de rendement](https://antoineboucher.info/CV/blog/projects/notes/simulateur/images/user-dashboard.png "Tableau utilisateur : formulaire d’achat et de vente, positions avec variation de prix, historique des ordres et rendement par secteur, industrie et pays.")

![Tableau d’équipe avec le solde, le bouton de lien d’invitation et les fiches des membres](https://antoineboucher.info/CV/blog/projects/notes/simulateur/images/team-dashboard.png "Tableau d’équipe : solde de l’équipe, génération du lien d’invitation et soldes des membres.")

## Démarrage {#installation}

Les commandes ci-dessous viennent du README ; je ne les ai pas lancées pour cette page.

Le parcours Docker Compose du README lance Django, Celery, PostgreSQL, un serveur Dragonfly compatible Redis et MinIO. Le fichier Compose et son `.env` se trouvent dans `simulateur/` :

```shell
cd simulateur
cp env-default .env
docker compose --profile all down
docker compose --profile all up -d --build
```

Sans Docker, passez par `run.py` (le README écrit `python3 -m run.py`, mais le script se lance directement) :

```shell
cd simulateur
python3 run.py --install
python3 run.py --start-simulation 1
```

`--install` crée un superadmin de développement local avec l’identifiant d’exemple du README et remplit la base ; changez-le avant d’exposer l’application. Pour créer un autre superadmin avec vos propres valeurs :

```shell
python3 manage.py createsuperadmin --username=<nom> --password=<mot-de-passe> --email=<courriel>
```

Les tests Django de `simulation/tests/` se lancent avec `python3 manage.py test`. Les pages Swagger et ReDoc sont servies à `/swagger/` et `/redoc/`.

## Accès et prudence

| Il faut | Pour | À surveiller |
| --- | --- | --- |
| Les ports 8000, 5432, 6379, 9000 et 9001 | Django, PostgreSQL, Redis, MinIO | Compose les publie tous. Gardez-les hors des réseaux publics |
| Un fichier `.env` avec des secrets | Django, base, stockage | Remplacez chaque valeur d’exemple et mettez `DEBUG` à faux |
| Les compartiments MinIO | Fichiers déposés et statiques | Le script de départ rend les deux lisibles par tous |
| Les réglages OAuth et courriel | Connexion et messages | Seulement si vous les voulez |
| Un serveur Ollama | Rédiger les textes d’un scénario | Tourne sur votre machine, sans clé infonuagique |

Le dépôt fournit aussi un certificat et sa clé privée pour `localhost` dans `scripts/`. Générez les vôtres et ne réutilisez jamais ceux-là ailleurs.

## Guide du dépôt {#reader-guide}

- `simulateur/run.py` : installation, migrations, données initiales et démarrage de Daphne, des simulations ou du CMS.
- `simulateur/simulateur/` : réglages, routes racines, point d’entrée ASGI (`asgi.py`) et application Celery.
- `simulateur/simulation/logic/` : boucle de simulation, modèles de bruit, courtier et file d’achat et de vente.
- `simulateur/simulation/api/` : vues REST des entreprises, actions, scénarios, gestionnaires de simulation, actualités, événements, déclencheurs, équipes, portefeuilles et génération par IA.
- `simulateur/simulation/channels/` : consommateur WebSocket et routage.
- `simulateur/simulation/models/` : modèles de scénario, entreprise, action, équipe, portefeuille, ordre et réglages.
- `simulateur/simulation/management/commands/` : `start_simulation`, `seed_database` et `createsuperadmin`.
- `simulateur/simulation/templates/` : tableaux de bord admin, jeu, équipe et utilisateur, composés de gabarits partiels.
- `simulateur/simulation/tests/` : tests de l’API, des modèles, de la logique, des canaux et des commandes.
- `simulateur/backtesting/` : vues, API de données, modèles et tâches Celery de backtesting.
- `simulateur/cms/` : un projet Wagtail distinct.
- `simulateur/data/` : données initiales en CSV (entreprises, actions, scénarios, équipes, utilisateurs, événements, déclencheurs …).
- `notebooks/` : prototypes du courtier, des agents, du bruit, des graphiques et des stratégies.
- `docs/diagrams/` : diagrammes PlantUML de cas d’utilisation et de séquence.

## Fonctionnalités {#features}

- créer des entreprises avec leur historique, des actions, des équipes et des profils de joueurs ;
- régler par simulation le pas de temps, le taux de fluctuation, la fermeture hors séance et le modèle de bruit ;
- démarrer, arrêter et terminer les simulations depuis le tableau admin ou en ligne de commande ;
- diffuser chandelles OHLC, actualités, événements et déclencheurs aux joueurs par WebSocket ;
- acheter et vendre des actions selon le solde du portefeuille, puis suivre positions et rendement ;
- classer joueurs et équipes et inviter des joueurs avec un lien d’équipe ;
- rédiger le contenu d’un scénario avec un modèle Ollama local ;
- se connecter avec un compte local ou Google, GitHub, Microsoft et Notion grâce à django-allauth ;
- exposer des vérifications de santé, des métriques Prometheus et une description OpenAPI.

## Limites {#limits}

- Le README indique Django 4.2.13 ; `requirements.txt` fixe Django 5.0.8. Le badge du README annonce Python 3.12, alors que l’image Docker utilise Python 3.10.
- Les cours sont diffusés dans la salle WebSocket `1`, quel que soit l’identifiant de simulation : tel qu’écrit, seule la simulation 1 reçoit les mises à jour en direct.
- Le mode d’échange `dynamic` s’appuie sur `logic/broker.py`, qui importe le module `BuySellQueue` au lieu de la classe et omet l’argument `simulation_manager` ; ce chemin semble inachevé. Le mode par défaut est `static`.
- `logic/noise_patterns/` contient aussi des modèles GBM, Heston, Ornstein-Uhlenbeck et Vasicek que le gestionnaire de simulation ne propose pas.
- Le formulaire de réglages propose `other` comme fonction de bruit et le gestionnaire accepte `random` ; aucune des deux listes ne contient l’autre valeur, et choisir `other` lève `Unsupported noise function`.
- Le modèle `monte_carlo` renvoie des chandelles plates avec son horizon par défaut d’un pas, et les modèles additifs permettent des cours négatifs (voir [Comment bougent les cours](#price-engine)).
- Le consommateur envoie les actualités sous la forme `{"type": "news", "message": …}`, mais le tableau de jeu lit `messageData.news_items` et `messageData.transactions` : sur cette page, actualités et transactions reçues par WebSocket valent `undefined`.
- Le réglage `interval` est enregistré et réappliqué, mais la boucle ne dort que `timer_step`.
- La vue d’achat et de vente doit encore tirer son prix du serveur seulement (voir [la leçon sur la confiance](#trust)).
- `backtesting/batchbacktesting.py` importe des modules `src.data` et `strategies` absents du dépôt.
- Les points d’accès IA exigent un serveur Ollama joignable ; `entrypoint.sh` en démarre un et télécharge un modèle, mais ni le Dockerfile ni le fichier Compose ne l’utilisent.
- Les identifiants d’exemple ne conviennent qu’à une démonstration locale, et `scripts/` contient un certificat et une clé pour localhost.
- Les règles d'accès doivent être revues avant d'héberger le jeu publiquement.
- `env-default` pointe Celery vers `localhost`, qui dans un conteneur n’est pas le service Redis.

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


