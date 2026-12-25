# Salary : comparer la paie canadienne à partir des guides salariaux

> Des scripts et carnets Python qui extraient les tableaux des guides salariaux canadiens en PDF et comparent les postes par région et niveau.

- Page HTML: https://antoineboucher.info/CV/blog/fr/projects/notes/salary/
- Langue: fr
- Traduction (en): https://antoineboucher.info/CV/blog/projects/notes/salary/index.md
- Publié: 2026-11-05
- Mis à jour: 2026-12-25
- Auteur: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Dépôt: https://github.com/AlgoETS/Salary
- Créé: 2023-02-24. Dernière activité: 2026-11-26
- Commits : 50. Étoiles : 0. Licence : MIT
- Langages : HTML 51%, Jupyter Notebook 48%



## Pourquoi ce projet

« Combien gagne un architecte infonuagique à Montréal ? » La réponse se trouve souvent dans un guide salarial : un long PDF où une firme de recrutement imprime, pour chaque région, un tableau de postes et de fourchettes. On peut lire un tableau. On ne peut pas le trier, le filtrer ni mettre deux régions côte à côte.

Salary est un projet de données d'[AlgoÉTS](https://github.com/AlgoETS), le club étudiant de trading algorithmique de l'ÉTS, que j'ai dirigé. Une autre personne, mrBlackHat777, y a aussi des commits. Il transforme des guides en PDF et des tableaux de salaires fédéraux (CSV) en tableaux de données, puis compare les postes entre provinces, régions et niveaux d'expérience. Le README annonce un but de plus, un modèle qui prédit le salaire selon la région, l'expérience et la scolarité. Ce modèle n'est pas encore dans le dépôt.

## Lire une fourchette : un petit exemple

Un guide donne une fourchette par niveau. Pour comparer deux lignes, on prend le milieu. Voici les chiffres du guide 2023 pour un architecte infonuagique à Montréal, en milliers de dollars par an :

| Niveau | Fourchette imprimée | Milieu |
| --- | --- | --- |
| Débutant | 99,1 à 125,0 | (99,1 + 125,0) / 2 = 112,05 |
| Intermédiaire | 112,2 à 143,1 | 127,65 |
| Senior | 127,6 à 160,0 | 143,8 |

Senior divisé par débutant donne 143,8 / 112,05, environ 1,28 : un milieu senior supérieur d'environ 28 % au milieu débutant. La *médiane* fait l'étape suivante. Elle trie de nombreux milieux et prend celui du centre, de sorte qu'une valeur bizarre ne la déplace pas beaucoup.

## Ce qui marche aujourd'hui

| Élément | Rôle | État |
| --- | --- | --- |
| Scripts d'extraction 2023 et 2024 | Lisent un guide avec PyPDF2, suivent province et région, enregistrent un pickle | Produisent des fichiers, avec des erreurs d'analyse (plus bas) |
| `src/pdf.py` | Essai antérieur avec PyMuPDF qui étiquette le texte par taille de police | Essai |
| `src/wages_in_time.py` | Réunit les fichiers de salaires 2012 à 2022 du Guichet-Emplois | Écrit pour une ancienne version de Polars |
| `src/stackoverflow_scraper.py` | Lit le tableau des salaires du sondage Stack Overflow 2022 | Petit et à part |
| Carnets de `sandbox/` | Classent les postes, filtrent l'ingénierie et le Québec, comparent les régions | Sorties enregistrées |
| `api/app.py` | Doit servir les données 2023 et 2024 en JSON | Deux routes qui répondent par une erreur (plus bas) |
| Modèle de prédiction | Le but du README | Pas écrit |

## D'une page PDF à un tableau

**Extraire le guide 2023**

```text
actors: Vous | Script | Guide PDF | Fichier pickle
Vous -> Script: Lancez l'extraction 2023
Script -> Guide PDF: Extrait le texte page par page
Guide PDF --> Script: Des lignes de texte en minuscules
Script -> Script: Retient la province et la région vues
Script -> Script: Sépare chaque ligne en poste et nombres
Script -> Fichier pickle: Enregistre une ligne par poste
Vous -> Fichier pickle: Ouvrez-le dans un carnet
Fichier pickle --> Vous: Des données à trier et comparer
```

## Comment c'est construit

Il n'y a pas de programme central. Chaque script lit des fichiers de `data/`, écrit un pickle (un objet Python sauvegardé), et les carnets comme l'API lisent ces pickles.

*Schéma : Les fichiers pickle sont le point de rencontre : les scripts les écrivent, les carnets et l'API les lisent.*

## Découper une ligne de texte

Le texte d'un PDF n'a pas de cellules. Une rangée arrive comme une seule chaîne, par exemple `administrative assistant 43.6 - 56.4 49.9 - 61.3 55.2 - 66.7`. Ce code la redécoupe en un poste et trois fourchettes.

[src/pdf_salary_scraper_2023_1.py](https://github.com/AlgoETS/Salary/blob/40b10f4d6a2a6670400b960c2476d9b7e494eaa1/src/pdf_salary_scraper_2023_1.py#L54-L81)

```python
regex = r"^(\D+)(.*)$"

# Extract job title
match = re.match(regex, line)
job_title = match.group(1).strip()

# Split remaining numbers
numbers = match[2]

# 14.25 - 18.0 16.0 - 21.0 18.0 -21.0
pattern = r'(\d+\.\d+)\s*-\s*(\d+\.\d+)'

# Find all matches of the pattern in the line
numbers = re.findall(pattern, numbers)

if len(numbers) == 3:
    entry_range = numbers[0][0] + "-" + numbers[1][1]
    mid_range = numbers[1][0] + "-" + numbers[1][1]
    senior_range = numbers[2][0] + "-" + numbers[2][1]
elif (len(numbers) == 4):
    continue
#print(f"job: {job_title}, entry: {entry_range}, mid: {mid_range}, senior: {senior_range}")
data['job'].append(job_title)
data['entry'].append(entry_range)
data['mid'].append(mid_range.strip())
data['senior'].append(senior_range.strip())
data['province'].append(current_province)
data['region'].append(current_region)
```

- Lignes 1 : Le motif coupe au premier chiffre : les lettres à gauche, les nombres à droite.
- Lignes 4-5 : La partie gauche est le titre du poste.
- Lignes 8 : La partie droite est tout ce qui suit.
- Lignes 11 : Une fourchette, ce sont deux nombres décimaux autour d'un tiret, avec ou sans espaces.
- Lignes 14 : Toutes les fourchettes de la ligne, dans l'ordre.
- Lignes 16-19 : Trois fourchettes : débutant, intermédiaire et senior. La ligne 17 est fautive : elle termine la première avec le maximum de la deuxième.
- Lignes 20-21 : Les lignes à quatre fourchettes sont sautées.
- Lignes 23-28 : Ajoute la rangée. Avec moins de trois fourchettes, les valeurs de la ligne précédente resservent.

La ligne 17 a des conséquences. Pour l'architecte infonuagique de Montréal, la fourchette débutant devient 99,1 à 143,1. Son milieu vaut 121,1 au lieu de 112,05, environ 8 % de trop.

Essayez cette rangée, avec et sans l'erreur. Enlevez ensuite une fourchette, ou mettez un chiffre dans le titre de l'emploi.

La plupart de ces erreurs sont muettes. Le script n'affiche rien quand il saute une rangée ou répète la précédente, et le tableau a l'air complet. Compter les fourchettes trouvées sur chaque ligne révélerait les deux cas.

Le dépôt garde un résultat de chaque sorte, ce qui rend l'erreur facile à voir :

| Fichier enregistré | Fourchette débutant de cette rangée | Qui le lit |
| --- | --- | --- |
| `salary_guide.pkl` | 99,1 à 143,1, fausse | Personne |
| `salary_guide_2023.pkl` | 99,1 à 125,0, comme imprimé | Les carnets et l'API |

Dans le premier fichier, les 18 605 rangées ont toutes une fourchette débutant qui finit où finit l'intermédiaire. Le deuxième script, `pdf_salary_scraper_2023_2.py`, prend les trois fourchettes telles quelles et n'a pas ce problème. Les deux scripts écrivent sous le même nom, `salary_guide_2023.pkl` : lancer le premier remplace donc le bon fichier par un mauvais.

## Ce que montre une seconde lecture du guide 2023

Le dépôt garde aussi le texte brut du guide 2023, que le README attribue à Randstad, dans `sandbox/output/output.txt`. Le relire en conservant les en-têtes, au lieu de supposer que chaque rangée est débutant, intermédiaire et senior, donne des chiffres plus propres. L'article [Ce que dit un guide salarial canadien quand on lit bien ses tableaux](https://antoineboucher.info/CV/blog/fr/posts/salary-guide-2023-results/) raconte cette analyse avec plus de contexte. Les montants sont en milliers de dollars par an, en médianes des milieux de fourchette.

| Décompte | Lignes |
| --- | --- |
| Lignes avec des fourchettes | 19 387 |
| Dans des tableaux débutant, intermédiaire et senior | 17 915 |
| Dans des tableaux par années d'expérience | 760 |
| Dans des tableaux par chiffre d'affaires | 677 |
| Doublons exacts (même poste, région et province) | 3 607 |
| Fourchettes cassées | 3 |
| Lignes poste et région propres restantes | 14 305 |

Au moins 35 lignes n'entrent dans aucun de ces trois types de tableaux. Les 1 437 lignes des tableaux par expérience et par chiffre d'affaires concernent la finance et les RH. Lues comme débutant, intermédiaire et senior, elles transforment un chef des finances d'une très grande entreprise (594,1 k$ en haut) en salaire « senior ». Parmi les lignes propres, 1 242 sont des taux horaires ; elles sont donc séparées des 13 063 lignes annuelles, qui couvrent 371 postes dans 57 régions.

Le milieu médian vaut 66,2 k$ au niveau débutant, 75,9 k$ au niveau intermédiaire et 86,8 k$ au niveau senior. Pour le poste médian, le salaire senior vaut 1,30 fois le salaire débutant.

![Diagramme en barres horizontales du salaire intermédiaire médian par famille d'emplois : technologies 97,2 k$, ingénierie 81,8 k$, marketing 81,7 k$, ressources humaines 76,5 k$, fabrication 75,3 k$, ventes 64,7 k$, santé 57,0 k$, soutien administratif 54,8 k$, expérience client 54,8 k$](https://antoineboucher.info/CV/blog/projects/notes/salary/images/pay-by-job-family-fr.svg "Salaire intermédiaire médian par famille d'emplois dans le guide 2023.")

![Diagramme en barres horizontales du salaire intermédiaire médian par province, de l'Alberta à 85,2 k$ à l'Île-du-Prince-Édouard à 70,3 k$](https://antoineboucher.info/CV/blog/projects/notes/salary/images/pay-by-province-fr.svg "Par province. Les postes listés varient d'une province à l'autre : comparez un même poste avant de conclure.")

Comparer un même poste d'une ville à l'autre retire ce mélange. Un développeur full stack intermédiaire est à 112,4 k$ à Montréal, 120,2 k$ dans le Grand Toronto, 115,1 k$ dans le Grand Vancouver et 111,7 k$ à Calgary. Un analyste de centre d'assistance intermédiaire est à 61,6 k$ à Montréal contre 78,7 k$ dans le Grand Toronto.

![Diagramme en barres groupées du salaire intermédiaire de sept postes technos à Montréal, dans le Grand Toronto, le Grand Vancouver et à Calgary](https://antoineboucher.info/CV/blog/projects/notes/salary/images/tech-pay-by-city-fr.svg "Sept postes technos dans quatre métropoles. La paie des développeurs est proche d'une ville à l'autre ; celle du soutien, non.")

Parmi les postes listés dans au moins 25 régions, les médianes intermédiaires les plus hautes sont directeur des opérations (190,4 k$), directeur du commerce électronique (159,7 k$) et directeur de construction (153,6 k$). En technologie, le directeur des TI mène (151,8 k$), suivi du responsable technique (143,1 k$).

## Un piège dans le carnet de comparaison

`sandbox/compare_2023_to_2024.ipynb` affiche 713 k$ comme salaire maximal de « receptionist (bilingual) » pour les deux années. La valeur 2023 vient d'une ligne cassée. Celle de 2024 apparaît parce que les listes 2024 du carnet lisent leur valeur senior dans le tableau 2023. De plus, le guide 2024 est en français et celui de 2023 en anglais : les titres de postes ne s'apparient pas.

![Graphique en barres du carnet, salaires maximums 2023 et 2024, avec 713 k$ pour les deux années au niveau senior](https://antoineboucher.info/CV/blog/projects/notes/salary/images/notebook-max-salaries.png "Les deux barres senior montrent la même valeur aberrante, celle de 2024 à cause d'un copier-coller.")

Un graphique ne vaut que l'analyse de texte qui l'alimente. Une valeur pareille est une raison d'ouvrir le PDF.

## Le lancer

Ces étapes viennent du dépôt. Je ne les ai pas relancées pour cette page. Partez de la racine, car les scripts utilisent des chemins comme `data/pdf/2023_salary_guide.pdf`.

```bash
pip install -r requirements.txt
python src/pdf_salary_scraper_2023_2.py
jupyter notebook
```

Il manque à `requirements.txt` PyMuPDF, Polars et BeautifulSoup, que certains scripts importent. Le README nomme aussi deux scripts qui n'existent pas sous ces noms. Pour l'API :

```bash
cd api
uvicorn app:app --reload
```

Démarrez-la depuis `api/` : elle lit les pickles par `../data`. Les deux routes de données demandent ensuite une réparation. L'objet enregistré est un simple dictionnaire Python, et le code lui demande `to_json`, que seul un tableau de données possède. Il suffit de l'envelopper d'abord dans `pd.DataFrame(...)`. Les fichiers Docker et Vercel ne concordent pas avec cette arborescence (le Dockerfile appelle `unicorn`, Compose publie un autre port) ; prévoyez de les corriger avant d'héberger.

## Les accès nécessaires

| Il utilise | Pour | À surveiller |
| --- | --- | --- |
| Des fichiers locaux de `data/` | Guides, tableaux, résultats | Le dépôt est volumineux |
| Des fichiers pickle | Partager les données entre étapes | Charger un pickle peut exécuter du code. Ne chargez que des fichiers sûrs ou produits par vous |
| Le réseau | L'extraction Stack Overflow | Une page publique |
| Un port HTTP | L'API | Aucune connexion demandée, et tout site peut l'appeler (CORS ouvert) |

Les guides salariaux appartiennent aux firmes qui les publient. Lisez leurs conditions avant de réutiliser leurs tableaux.

## Où regarder dans le code

- [`src/pdf_salary_scraper_2024_1.py`](https://github.com/AlgoETS/Salary/blob/main/src/pdf_salary_scraper_2024_1.py) : l'extraction 2024.
- [`src/wages_in_time.py`](https://github.com/AlgoETS/Salary/blob/main/src/wages_in_time.py) : les salaires dans le temps. Il annualise un taux horaire avec 40 × 45 heures dans une fonction et 45 × 45 dans une autre.
- [`src/analyse.py`](https://github.com/AlgoETS/Salary/blob/main/src/analyse.py) : classements et comparaisons.
- [`data/csv/README.md`](https://github.com/AlgoETS/Salary/blob/main/data/csv/README.md) : les colonnes des salaires.


