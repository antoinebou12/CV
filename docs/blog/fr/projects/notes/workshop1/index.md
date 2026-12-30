# Workshop1 : de la première ligne de Python au graphique boursier

> Neuf notebooks Jupyter d'AlgoÉTS en français, pour débuter en Python et aller jusqu'aux API, à pandas et aux graphiques de cours boursiers.

- Page HTML: https://antoineboucher.info/CV/blog/fr/projects/notes/workshop1/
- Langue: fr
- Traduction (en): https://antoineboucher.info/CV/blog/projects/notes/workshop1/index.md
- Publié: 2026-10-24
- Mis à jour: 2026-12-30
- Auteur: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Dépôt: https://github.com/AlgoETS/Workshop1
- Créé: 2023-09-07. Dernière activité: 2026-11-26
- Commits : 50. Étoiles : 3. Licence : MIT
- Langages : Jupyter Notebook 100%



## Un atelier où chaque idée sert à quelque chose

Apprendre Python à coups de listes de règles est ennuyant. Cet atelier d'[AlgoÉTS](https://github.com/AlgoETS) donne un travail à chaque nouvelle idée : une requête web devient un tableau, le tableau gagne une colonne de moyennes, la colonne devient une courbe. Les notebooks sont en français et s'adressent aux gens qui débutent en Python, surtout ceux que les marchés intriguent. L'histoire du club est racontée dans [cet article](https://antoineboucher.info/CV/blog/fr/posts/algoets-markets-first-competition/).

Un notebook est un document où le texte et le code exécutable alternent. On lance un bloc, on regarde le résultat, on change un nombre et on relance.

## Le parcours à travers les dossiers

| Dossier | Notebooks | Ce qu'on pratique |
| --- | --- | --- |
| `0.0-install` | 2 | Environnements virtuels, Anaconda, Jupyter dans le nuage |
| `1.0-basic` | 2 | Variables, boucles, classes, puis générateurs, décorateurs, tests, asynchrone, moissonnage web, SQLite |
| `2.0-api` | 1 | Authentification, `requests` et `httpx`, services de données boursières, WebSockets |
| `3.0-data` | 1 | DataFrames pandas, nettoyage, indicateurs techniques, un coup d'œil à Polars |
| `4.0-visualisation` | 2 | Matplotlib, Seaborn, Plotly et graphiques en chandeliers |
| `5.0-project` | 1 | Moyennes mobiles exponentielles du cours d'Apple |

Chaque notebook a une copie Markdown à côté, lisible sur GitHub sans rien exécuter.

*Schéma : Chaque dossier passe quelque chose au suivant. Le projet final les réutilise presque tous.*

## Le projet final en une image

**Tracer des moyennes mobiles**

```text
actors: Vous | Notebook | API boursière | Fichier CSV
Vous -> Notebook: Lance les premières cellules
Notebook -> API boursière: Demande l'historique du cours d'Apple
API boursière --> Notebook: JSON, ou une erreur
Notebook -> Fichier CSV: En cas d'erreur, lit les prix sauvegardés
Notebook -> Notebook: Trie les lignes par date
Notebook -> Notebook: Ajoute une colonne par moyenne
Notebook --> Vous: Trace le prix et les moyennes
Vous -> Notebook: Change une période et relance
```

Le fichier CSV sauvegardé fait survivre la leçon : sans clé, avec une clé expirée ou un service modifié, il reste des données.

## Ce qu'une moyenne mobile retient

Une moyenne mobile exponentielle (EMA) est une moyenne courante qui fait davantage confiance aux jours récents. Avec une période de 20, chaque nouveau prix pèse 2 / 21, soit environ 0,095, et la moyenne précédente garde le reste. Si la moyenne valait 100 et que la clôture du jour est 110, la nouvelle moyenne vaut environ 100,95. Elle avance vers le prix, lentement. Avec une période de 200, encore plus lentement.

Le projet trace les moyennes de 9, 12, 20, 26, 50, 100 et 200 jours pour qu'on voie ce retard. Un croisement de deux courbes ne prouve pas qu'une transaction rapporterait de l'argent.

Déplacez le curseur pour sentir le compromis. Une période courte réagit tout de suite, une longue prend son temps.

Faites ensuite durer le saut un seul jour. La moyenne courte bondit et retombe, la longue le remarque à peine. Aucune période ne convient aux deux cas : chacune choisit entre réagir tôt et ignorer le bruit.

## Suivre le croisement, est-ce payant ?

Le graphique pose une question que l'atelier laisse ouverte. Quand la moyenne rapide passe au-dessus de la lente, on aime dire « acheter », et « vendre » quand elle repasse dessous. Le fichier du projet contient 1 257 jours de prix d'Apple : on peut donc essayer.

Avec 9 et 20 jours, la règle change un dollar en 3,89 $ en cinq ans, contre 3,38 $ pour qui achète une fois et attend. Cela ressemble à une découverte. Bougez maintenant un curseur. J'ai essayé 402 paires de moyennes, de 5 et 10 jours jusqu'à 60 et 200, et seulement 6 font mieux que l'attente. Les six emploient des moyennes très courtes. Un résultat qui disparaît dès qu'on change un peu un nombre est le plus souvent de la chance.

Cochez ensuite la dernière case, de nouveau avec 9 et 20 jours. La même règle donne maintenant 8,02 $, parce qu'elle se sert du prix de ce soir pour décider quoi faire ce matin.

*Schéma : Une moyenne qui contient la clôture du jour n'est connue qu'une fois la journée finie.*

C'est un piège courant quand on teste une idée de placement, et on y tombe facilement. Avec pandas, la différence tient dans un seul `.shift(1)` :

```python
signal = df['EMA_9'] > df['EMA_20']
held = signal.shift(1, fill_value=False)   # décidé hier soir, détenu aujourd'hui
growth = (1 + df['close'].pct_change().where(held, 0)).cumprod()
```

Une dernière prudence. Apple a été choisie parce que tout le monde la connaît, et son cours a beaucoup monté pendant ces années. Le même essai sur une action qui a chuté raconterait autre chose.

## La même action, une fois à l'envers

Deux notebooks tracent le cours d'Apple avec une moyenne sur 20 jours, à partir des mêmes données. Leurs graphiques enregistrés racontent des histoires contraires.

![Courbe de prix noire qui part de 180 environ et descend vers 55, avec des moyennes sur 20 jours en rouge et en vert et un axe numéroté de 0 à 1200](https://antoineboucher.info/CV/blog/projects/notes/workshop1/images/newest-first.webp "Chapitre 4. L'axe horizontal est un numéro de ligne.")

![Courbe de prix bleue qui monte d'environ 55 en 2018 à environ 180 en 2023, suivie d'une moyenne sur 20 jours en rouge](https://antoineboucher.info/CV/blog/projects/notes/workshop1/images/oldest-first.webp "Chapitre 5. L'axe horizontal est une date.")

Apple n'a pas chuté. Le service de prix envoie le jour le plus récent en premier, et le chapitre 4 trace les lignes dans l'ordre d'arrivée : le temps va de droite à gauche. Les moyennes sont fausses aussi, car celle d'un jour donné est faite avec les jours qui l'ont suivi. Le chapitre 5 ajoute la ligne manquante, `df.sort_values('date', inplace=True)`.

La paire fait un bon exercice. Avant de se fier à un indicateur, on regarde l'axe.

## Des indicateurs en quelques lignes

Le notebook de visualisation calcule deux indicateurs classiques sur huit prix inventés. C'est assez petit pour vérifier à la main.

[4.0-visualisation/4.2_visualisation_analyse.md](https://github.com/AlgoETS/Workshop1/blob/7858d0e73ce4bee9bff9d6cf455118b8a6cef5f1/4.0-visualisation/4.2_visualisation_analyse.md#L164-L190)

```python
import pandas as pd
import matplotlib.pyplot as plt

# Sample data
donnees = pd.DataFrame({'Clôture': [100, 110, 105, 115, 120, 130, 125, 135]})

# Calculate RSI (simplified)
delta = donnees['Clôture'].diff(1)
gain = (delta.where(delta > 0, 0)).rolling(window=3, min_periods=1).mean()
loss = (-delta.where(delta < 0, 0)).rolling(window=3, min_periods=1).mean()
rs = gain / loss
donnees['RSI'] = 100 - (100 / (1 + rs))

# Calculate MACD (simplified)
donnees['EMA_12'] = donnees['Clôture'].ewm(span=12, adjust=False).mean()
donnees['EMA_26'] = donnees['Clôture'].ewm(span=26, adjust=False).mean()
donnees['MACD'] = donnees['EMA_12'] - donnees['EMA_26']

# Plotting
plt.subplot(2, 1, 1)
plt.plot(donnees['Clôture'], label='Prix')
plt.legend()

plt.subplot(2, 1, 2)
plt.plot(donnees['RSI'], label='RSI')
plt.plot(donnees['MACD'], label='MACD')
plt.legend()
```

- Lignes 4-5 : Huit prix de clôture écrits à la main, pour que le résultat ne change jamais.
- Lignes 8 : La variation de chaque jour par rapport à la veille.
- Lignes 9-10 : Moyenne des hausses et des baisses sur les 3 derniers jours.
- Lignes 11-12 : Le RSI ramène le rapport des hausses aux baisses entre 0 et 100.
- Lignes 15-17 : Le MACD est l'écart entre une moyenne rapide et une moyenne lente.
- Lignes 20-27 : Le prix en haut, les deux indicateurs en bas.

Avec seulement huit prix, une moyenne sur 26 jours enseigne surtout la formule, pas le marché.

## Lancer les notebooks

On peut ouvrir le [notebook des bases de Python dans Colab](https://colab.research.google.com/github/AlgoETS/Workshop1/blob/main/1.0-basic/1.1_python_basic.ipynb) sans rien installer. Pour travailler sur sa machine, le README donne ces commandes, que je n'ai pas relancées pour cette page :

```bash
git clone https://github.com/AlgoETS/Workshop1.git
cd Workshop1
pip install -r requirements.txt
jupyter notebook
```

Il demande Python 3.10 ou plus récent.

## Clés, réseau et précautions

| Certaines cellules demandent | Pour |
| --- | --- |
| Internet | Tous les appels à un service web |
| Une clé Financial Modeling Prep | L'historique des prix et les chiffres des entreprises |
| Des clés Finnhub ou Binance | Les exemples d'API |
| L'accès au disque | De petits fichiers texte, SQLite et CSV écrits par les exemples |

Mettez vos clés à la place des valeurs d'exemple dans votre propre copie et n'en envoyez jamais une vraie dans Git. Une clé Binance peut permettre de passer des ordres ; pour apprendre, créez-la en lecture seule.

## Aspérités connues {#limits}

- Le notebook du projet cherche son fichier de secours à `./5.0-project/apple_stock_data.csv`. Jupyter démarre habituellement un notebook dans son propre dossier, où ce chemin n'existe pas. Gardez seulement le nom du fichier.
- La cellule suivante de ce notebook reconstruit son tableau à partir de `historical_data`, un nom qui n'existe que dans la fonction de téléchargement. Dans une session neuve, elle s'arrête sur une `NameError`. Supprimez cette ligne : `df` contient déjà les prix.
- Certains exemples utilisent des adresses fictives comme `api.exemple.com`, qui ne répondront pas.
- Les versions de `requirements.txt` ne sont pas fixées et les services boursiers changent. Des cellules plus anciennes peuvent demander une mise à jour.
- Dans la copie Markdown de l'exemple d'indicateurs, il manque une parenthèse à la dernière cellule.
- Les notebooks n'ont pas de tests automatisés.

## Sources {#sources}

- [README](https://github.com/AlgoETS/Workshop1/blob/main/README.md)
- [Notebook du projet EMA](https://github.com/AlgoETS/Workshop1/blob/main/5.0-project/5.1_project_ema.ipynb)
- [`requirements.txt`](https://github.com/AlgoETS/Workshop1/blob/main/requirements.txt)


