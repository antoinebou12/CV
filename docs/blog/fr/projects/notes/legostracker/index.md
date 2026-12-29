# LegosTracker : suivre le prix des ensembles LEGO dans le temps

> Un collecteur, un export de catalogue et des carnets qui suivent le prix des ensembles LEGO au fil des ans, pour collectionneurs et curieux.

- Page HTML: https://antoineboucher.info/CV/blog/fr/projects/notes/legostracker/
- Langue: fr
- Traduction (en): https://antoineboucher.info/CV/blog/projects/notes/legostracker/index.md
- Publié: 2026-11-05
- Mis à jour: 2026-12-29
- Auteur: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Dépôt: https://github.com/AlgoETS/LegosTracker
- Créé: 2024-02-27. Dernière activité: 2026-11-26
- Commits : 15. Étoiles : 1. Licence : MIT
- Langages : Jupyter Notebook 99%, Python 1%



## Pourquoi ce projet

Un ensemble LEGO quitte le magasin et garde un prix. Certains se revendent plus cher des années plus tard, d'autres moins. Pour le voir, il faut deux choses : la liste de ce qui existe, et le prix de chaque ensemble à différentes dates.

LegosTracker est un projet de données d'[AlgoÉTS](https://github.com/AlgoETS), le club étudiant de trading algorithmique de l'ÉTS, que j'ai dirigé. La liste vient des exports du catalogue Rebrickable, les prix du site BrickEconomy, et des carnets les explorent. Il vise les collectionneurs et ceux qui apprennent la science des données sur un sujet sympathique. L'article [Économie des boîtes LEGO avec science des données](https://antoineboucher.info/CV/blog/fr/posts/economics-lego-data-science/) raconte la démarche avec des graphiques. Rien ici ne dit ce que vaudra un ensemble.

## Le catalogue, table par table {#catalog}

Le catalogue est une vraie base de données : 12 tables et plus d'un million de lignes. Neuf d'entre elles répondent à presque toutes les questions.

*Schéma : Les neuf tables principales, avec leur nombre de lignes. Un trait qui finit en fourche veut dire plusieurs lignes de ce côté.*

Un ensemble ne donne pas directement ses briques. Il a un **inventaire**, et l'inventaire a une ligne par sorte de pièce et par couleur. Ce détour existe parce que LEGO change parfois le contenu de la boîte : 1 057 ensembles ont plus d'un inventaire.

### Une question, suivie de table en table

De quelles couleurs est fait le Galaxy Explorer, le vaisseau bleu de 1979 ? On part de `sets`, on passe par `inventories` pour arriver à `inventory_parts`, puis on cherche les noms dans `colors` :

```sql
SELECT c.name, SUM(p.quantity) AS pieces
FROM sets s
JOIN inventories i     ON i.set_num = s.set_num AND i.version = '1'
JOIN inventory_parts p ON p.inventory_id = i.id AND p.is_spare = 'f'
JOIN colors c          ON c.id = p.color_id
WHERE s.set_num = '497-1'
GROUP BY c.name
ORDER BY pieces DESC;
```

J'ai posé la même question pour la version de 2022, l'ensemble 10497 :

| | 1979, ensemble 497 | 2022, ensemble 10497 |
| --- | ---: | ---: |
| Couleur la plus présente | Gris clair, 136 | Gris bleuté clair, 515 |
| Deuxième | Bleu, 134 | Bleu, 285 |
| Troisième | Rouge transparent, 17 | Blanc, 124 |
| Pièces libres | 322 | 1 234 |
| Astronautes | 4, de 5 pièces chacun | 4, de 5 pièces chacun |
| Total | **342** | **1 254** |

Les totaux sont bien ceux que le catalogue donne pour les deux ensembles, 342 et 1 254. Ils ne tombent juste que si l'on ajoute les figurines, rangées dans une autre table. Oubliez-les, et tout ensemble avec des personnages paraît incomplet.

## Suivre un prix : un petit exemple

L'historique de l'ensemble 001-1, sorti en 1965, indique 67,50 dollars canadiens le 28 juin 2016 et 108,00 le 22 mars 2018.

- La variation est de 108 / 67,5 = 1,60, soit 60 % de plus.
- Ces dates sont séparées d'environ 1,73 an. Le taux annuel constant qui donne le même résultat vaut 1,60 à la puissance 1 / 1,73, environ 1,31, soit 31 % par an.
- Le *rendement logarithmique* vaut ln(1,60), environ 0,47. On s'en sert souvent parce que ces rendements s'additionnent : deux étapes de suite, c'est leur somme.

Deux points donnent un taux, pas une tendance. Le choix des points change aussi la réponse. Le même fichier contient d'autres valeurs pour la même période, toujours datées du 1er juin ou du 1er décembre : 266,51 en juin 2016 et 370,14 en juin 2018. Avec elles, la variation est de 39 % et non de 60 %. Les dates régulières ressemblent aux estimations du site, les autres à des ventes. Le projet garde tous les points qu'il trouve, et c'est au lecteur de se demander ce que chacun représente.

## Ce qui marche aujourd'hui

| Élément | Rôle | État |
| --- | --- | --- |
| `brickeconomy.py` | Enregistre l'historique de valeur et les panneaux de chaque ensemble | Dépend du HTML actuel du site |
| `general.ipynb` | Trace des décomptes à partir des tables Rebrickable | Marche sur l'export enregistré |
| `analyse.ipynb` | Nettoie les prix, ajuste des modèles, trace des bandes de prix | Modélise un seul ensemble, le 001-1 |
| `price.ipynb` | Met à jour la valeur d'une collection personnelle | Ne lit que le premier tableau d'une page de recherche |

Les données collectées couvrent neuf ensembles. Aucun fichier de dépendances : elles viennent des cellules `!pip install`. Je n'ai pas lancé le collecteur pour cette page ; je ne peux donc pas dire si le site a encore la même mise en page.

## D'un numéro d'ensemble à un fichier CSV

**Collecter un ensemble**

```text
actors: Vous | Collecteur | BrickEconomy | Fichiers CSV
Vous -> Collecteur: Inscrivez les numéros dans `set_list.txt`
Collecteur -> BrickEconomy: Cherche le numéro dans un navigateur visible
BrickEconomy --> Collecteur: Une liste d'ensembles
Collecteur -> BrickEconomy: Ouvre la page correspondante
BrickEconomy --> Collecteur: Page avec les données du graphique
Collecteur -> Collecteur: Extrait les lignes datées
Collecteur -> Fichiers CSV: Écrit le fichier d'historique
Collecteur -> Fichiers CSV: Ajoute les détails de l'ensemble
Fichiers CSV --> Vous: Des données pour les carnets
```

Le chemin normal est court. Le chemin complet a trois autres sorties, et deux d'entre elles surprennent :

*Schéma : Ce que fait le script pour chaque numéro. Un seul lien manquant met fin à tout le passage.*

- Une recherche **sans lien** arrête tout. Les ensembles déjà lus sont enregistrés, et les suivants ne sont jamais essayés.
- Un lien vers **un autre ensemble** est ignoré sans message : un fichier absent peut donc venir d'un mauvais numéro.
- Seules certaines pages ont le **second bloc** de prix. Sur les neuf ensembles du dépôt, un seul l'a.

## Comment c'est construit

*Schéma : Les prix viennent d'un site, le catalogue d'un téléchargement. Les deux ne se rejoignent que dans les carnets.*

`brickeconomy.ipynb` contient le même collecteur que le script, avec les commandes d'installation.

Une classe fait le travail, et quatre petites décrivent ce qu'elle rapporte :

*Schéma : Les cinq classes de brickeconomy.py.*

`HistoryEntry` et `NewEntry` deviennent des lignes dans les fichiers de prix. `LegoSet` devient une ligne de `lego_sets.csv`, avec ses panneaux rangés à l'intérieur en listes de noms et de valeurs. Grâce à ces listes, une nouvelle ligne sur le site ne demande aucun nouveau code. En échange, chaque prix de ces panneaux reste un texte tant qu'un carnet ne l'a pas nettoyé.

## Lire les données derrière un graphique

La page dessine son graphique de prix en JavaScript : les nombres se trouvent donc dans un script, sous la forme `data.addRows([...])`. Le collecteur lit ce texte plutôt que l'image.

[brickeconomy.py](https://github.com/AlgoETS/LegosTracker/blob/c24d7e7693e838f9fd3888dd566926e7dea1fd7d/brickeconomy.py#L99-L123)

```python
pattern = r"data\.addRows\((\[.*?\]\));"
matches = re.findall(pattern, desired_script_content, re.DOTALL)
if matches:
    history_data = matches[0].replace("\n", "").replace("null", "'null'")

    history_entries = []
    pattern_date = re.compile(r"new Date\((\d+), (\d+), (\d+)\), (\d+\.?\d*), '([^']*)', '([^']*)'(?:, '([^']*)')?(?:, '([^']*)')?")

    for match in pattern_date.finditer(history_data):
        year, month, day = map(int, match.groups()[:3])
        month += 1
        date = datetime(year, month, day)
        value = match.group(4)
        currency_value = match.group(5)
        status = match.group(6) if match.group(6) else None
        description = match.group(7) if match.group(7) else None
        history_entries.append(
            HistoryEntry(
                date=date,
                number=value,
                tooltip=currency_value,
                annotation=status,
                annotationText=description,
            )
        )
```

- Lignes 1 : Repère le bloc de lignes qui alimente le graphique.
- Lignes 2 : `DOTALL` permet à la recherche de franchir les sauts de ligne.
- Lignes 4 : Retire les sauts de ligne et met `null` entre guillemets pour le motif suivant.
- Lignes 7 : Une ligne : une date JavaScript, un nombre, deux textes et deux textes facultatifs.
- Lignes 10-11 : JavaScript compte les mois à partir de 0. Sans le 1 ajouté, chaque prix tomberait un mois trop tôt.
- Lignes 13-14 : Le nombre tracé et son étiquette, comme `C$67.50`.
- Lignes 17-25 : Chaque ligne devient un `HistoryEntry`. Pydantic vérifie les types : un texte qui n'est pas un nombre lève une erreur.

Si la page a un second bloc, le collecteur l'enregistre aussi, avec quatre courbes de prix. Les carnets les nomment le plus bas, moyen, au-dessus de la moyenne et le plus haut.

## Ce que les carnets en font

`analyse.ipynb` tire trois sortes de courbes de l'historique de l'ensemble 001-1 :

- Une **régression linéaire** fait passer une droite par les points, puis la prolonge jusqu'en 2030.
- Un modèle de **gradient boosting** additionne de nombreux petits arbres de décision. Il colle au passé, mais au-delà de la dernière date un arbre ne peut que répéter une valeur déjà vue.
- Une simulation **Monte Carlo** tire des pas futurs au hasard selon la moyenne et la dispersion des rendements passés. Ici, cinq trajectoires sur trois jours.

![Graphique du carnet pour l'ensemble 001-1 : une ligne bleue qui revient de 2023 à 1974 et, tout à droite, un pic rouge et gris jusqu'à 5 800](https://antoineboucher.info/CV/blog/projects/notes/legostracker/images/monte-carlo.webp "Résultat enregistré dans le carnet. La ligne bleue remonte le temps : voilà l'indice.")

Ce graphique cache une erreur qu'un tableau ne montrerait pas. Le fichier donne d'abord les dates irrégulières, puis les régulières : il n'est donc pas en ordre chronologique. La simulation mesure le pas d'une ligne à la suivante, et l'un de ces pas revient de 597,24 en décembre 2023 à 8,31 en décembre 1974. Son rendement logarithmique vaut ln(8,31 / 597,24), environ -4,27, comme si l'ensemble avait perdu 99 % de sa valeur en une nuit. Trier d'abord les lignes par date ramène la dispersion des pas de 0,65 à 0,41. Le carnet les trie bien, deux cellules plus loin.

Ce sont des exercices sur le comportement de chaque méthode, pas des prévisions. Un seul ensemble et 79 points de deux sortes ne permettent pas davantage. Deux détails à connaître : le carnet renomme les valeurs en `C$` « USD Value » sans les convertir, et il traite des points irrégulièrement espacés comme des pas quotidiens.

La droite est la plus facile à mettre à l'épreuve. Voici les 79 points, en groupes. Cochez et décochez-les, et regardez où la droite arrive en 2030.

La prévision dépend plus des lignes auxquelles on fait confiance que de la méthode. L'[article sur ce projet](https://antoineboucher.info/CV/blog/fr/posts/economics-lego-data-science/) explique d'où vient chaque groupe.

## Le lancer

Ces étapes viennent du dépôt. Je ne les ai pas relancées pour cette page.

```bash
pip install playwright pydantic aiohttp pandas matplotlib seaborn scikit-learn
playwright install
python brickeconomy.py
```

Le script écrit ses CSV dans le dossier courant, mais les carnets les lisent dans `data/` : déplacez-les d'abord. Ouvrez ensuite `jupyter notebook`. `price.ipynb` demande aussi `requests` et `beautifulsoup4`.

## Les accès nécessaires

| Il utilise | Pour | À surveiller |
| --- | --- | --- |
| Le réseau vers BrickEconomy | Les prix | Lisez les conditions du site et limitez les requêtes |
| Une fenêtre Chromium visible | Le collecteur | Tel quel, il ne tourne pas sur un serveur sans écran |
| Des fichiers CSV locaux | Données et résultats | `lego_sets.csv` est vidé à chaque démarrage |
| `mycollection.csv` | Vos ensembles et prix d'achat | C'est personnel. Gardez votre copie hors d'un dépôt public |

Aucun compte ni clé n'est nécessaire.

## Limites et leçons

Un collecteur est lié aux sélecteurs de la page : quand une recherche ne renvoie aucun lien, le script s'arrête sur une erreur. Les fichiers du catalogue sont un instantané daté, et aucun script ne les met à jour.

## Où regarder dans le code

- [`analyse.ipynb`](https://github.com/AlgoETS/LegosTracker/blob/main/analyse.ipynb) : nettoyage, modèles et bandes de prix.
- [`general.ipynb`](https://github.com/AlgoETS/LegosTracker/blob/main/general.ipynb) : les tables du catalogue.
- [`price.ipynb`](https://github.com/AlgoETS/LegosTracker/blob/main/price.ipynb) : la mise à jour de la collection.
- [Exploring the data of LEGO history](https://github.com/hevalhazalkurt/exploring_the_data_of_LEGO_history), cité dans le README.


