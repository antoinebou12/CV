---
title: "Lire l'actualité financière avec FinBERT, étiquettes inversées"
date: 2026-10-24T12:00:00-04:00
lastmod: 2026-12-24T12:00:00-05:00
description: "AINewsTracker tire des articles un sentiment, des symboles boursiers et un résumé. Pendant trois ans, il a classé les bonnes nouvelles comme mauvaises."
translationKey: ainewstracker-financial-news
topic: ai-data
post_kind: article
project_docs: ainewstracker
tags: ["Python", "IA", "Finance"]
images: ["images/cover.png"]
image_alt: "Dessin d'un article de presse noté sur trois barres, où les flèches des bonnes et des mauvaises nouvelles ont changé de place"
---

L'actualité financière arrive plus vite qu'on ne peut la lire, et la plus grande partie n'a pas d'importance. En mai 2023, j'ai commencé AINewsTracker à AlgoÉTS, le club de trading de l'ÉTS, pour confier le premier tri à un programme : récupérer chaque article, dire de quelle entreprise il parle et deviner si la nouvelle est bonne ou mauvaise. La chaîne fonctionnait. Une de ses réponses était à l'envers, et elle l'est restée pendant trois ans.

<!--more-->

## Un article, quatre questions

Le service est écrit en Python avec FastAPI. L'idée est de lui donner un flux ou une recherche. Il télécharge chaque article, retire les menus et les scripts de la page, puis passe le texte restant à quatre modèles. Tout n'est pas terminé. Le chemin qui remplit la base aujourd'hui prend ses nouvelles chez un seul fournisseur et n'utilise que le premier modèle.

Chacun répond à une seule question. FinBERT, un modèle entraîné sur des textes financiers, décide si le ton est positif, négatif ou neutre. Un deuxième modèle cherche les symboles boursiers. Un troisième écrit un court résumé. Le dernier, spaCy, relève les organisations nommées dans le texte, que le projet utilise comme sujets.

{{< figure src="images/article-processing.svg" alt="Schéma en anglais : obtenir le sentiment, garder l'étiquette au score le plus élevé, détecter les symboles, classer les sujets, résumer, créer l'article" caption="Le parcours d'un article, tiré de la documentation du projet." loading="lazy" >}}

Les réponses sont enregistrées dans MongoDB à côté du texte original, de son adresse, de son éditeur et de sa date. Quand un score paraît bizarre, la première chose dont on a besoin est la phrase qui l'a produit.

## Ce que les modèles ne voient pas

Prendre des modèles tout faits, c'est accepter leurs limites. FinBERT lit au plus 512 jetons : la chaîne coupe donc les articles plus longs et juge le ton sur les premiers paragraphes. Le modèle de résumé en reçoit deux fois plus. Un texte qui commence par des ventes record et finit par une poursuite sera classé comme une bonne nouvelle.

Un *jeton* est un mot court ou un morceau de mot plus long. Les modèles comptent leur lecture en jetons, et ici tout ce qui suit le 512e est retiré avant que FinBERT commence.

Les modèles s'attendaient aussi à une carte graphique, et [une carte passe une bonne partie de sa journée à attendre]({{< ref "/posts/runai-aws-inference-webinar/index.fr.md" >}}) quand un seul modèle s'en sert. Faire coopérer CUDA a demandé quelques séries de correctifs en juin et en juillet 2023, dont un message clair dans les journaux quand il manque.

## Les bonnes nouvelles classées mauvaises

FinBERT renvoie trois probabilités dans un ordre fixe. Sa configuration publiée indique positif, négatif, neutre. Mon code lisait négatif, positif, neutre.

Prenons une nouvelle sur des profits qui ont doublé, avec des chiffres inventés pour l'exemple. FinBERT répond 0,91, 0,03 et 0,06. Les chiffres sont bons, mais pas les noms que mon code leur donnait :

| Position | Score | Ce que FinBERT veut dire | Ce que mon code enregistrait |
| --- | ---: | --- | --- |
| Première | 0,91 | Positif | Négatif |
| Deuxième | 0,03 | Négatif | Positif |
| Troisième | 0,06 | Neutre | Neutre |

La nouvelle entre dans la base comme une mauvaise nouvelle, avec un score de 0,91 pour l'appuyer. Le correctif remet les deux premiers noms dans l'ordre :

```diff
 return {
-    "positive": probabilities[1],
-    "negative": probabilities[0],
+    "positive": probabilities[0],
+    "negative": probabilities[1],
     "neutral": probabilities[2],
 }
```

Rien n'a planté. Chaque article recevait une étiquette, un score assuré et une place dans la base. L'erreur est restée de 2023 jusqu'en octobre 2026, quand une personne a envoyé ce correctif, quelques jours avant d'ajouter un flux destiné à un autre service.

Vous pouvez remettre l'erreur en place. Choisissez « Le profit double », puis cochez la dernière case.

{{< try "sentiment" >}}

Les barres ne bougent pas. Seuls les noms changent de place, et rien à l'écran n'a l'air brisé.

Je sais comment l'attraper. Un seul test aurait suffi : donner à la fonction une phrase comme « les profits ont doublé ce trimestre » et vérifier que la réponse est positive. Les tests du dépôt couvraient la base, les routes et les modèles de données, et aucun ne posait au modèle de sentiment une question dont on connaissait la réponse. Il pourrait ressembler à ceci, une ébauche qui n'est pas dans le dépôt :

```python
def test_good_news_is_positive():
    scores = TextMetrics().analyze_sentiment("Profits doubled this quarter.")
    assert max(scores, key=scores.get) == "positive"
```

Deux lignes de travail, sans avoir à connaître l'ordre des étiquettes. C'est tout l'intérêt : le test vérifie la réponse et non la tuyauterie.

## De l'étiquette à la transaction

L'ambition de départ était plus grande. Je voulais rejouer les nouvelles passées contre les prix passés et voir si le sentiment valait quelque chose. Le dépôt contient une première classe de stratégie pour cela : toutes les cinq barres, elle lit les articles récents sur une entreprise et achète quand assez d'entre eux sont positifs.

{{< diagram "article-signal" "La règle de la classe de stratégie inachevée. Avec les deux premières étiquettes inversées, une série de bonnes nouvelles aurait mené à Vendre." >}}

Cette partie n'a jamais été terminée. Sa route n'est pas branchée à l'application, et la classe attend un seul nombre signé par article alors que la chaîne enregistre une étiquette et une probabilité. Un pont simple serait la probabilité positive moins la négative : 0,91 − 0,03 = +0,88 pour la nouvelle de tout à l'heure. Avec les noms inversés, la même nouvelle obtient −0,88, aussi loin que possible de la vérité et tout aussi sûre d'elle.

Je n'ai donc aucun rendement à montrer et, avec les étiquettes inversées, il n'aurait rien voulu dire. Mes [backtests par lots]({{< ref "/posts/batchbacktesting-engine/index.fr.md" >}}) m'avaient déjà montré à quel point un mauvais résultat peut convaincre.

Ce qui a pris sa place est plus modeste et plus utile. Depuis octobre 2026, le service offre un flux que d'autres programmes peuvent interroger par symbole et par période, et chaque article y porte les trois probabilités et le nom du modèle qui les a produites. Un service nommé TickerTools doit s'en servir pour calculer une humeur quotidienne du S&P 500.

## Ce que je bâtirais d'abord aujourd'hui

Je commencerais par cinquante articles étiquetés à la main. L'ordre inversé aurait sauté aux yeux dès la première minute, et je pourrais comparer FinBERT à des modèles plus récents sans me fier à mon impression. Je séparerais aussi dès le premier jour la date de publication et la date de collecte, comme le fait le nouveau flux, parce qu'un backtest qui utilise une nouvelle avant qu'elle soit disponible ne vaut rien.

La [fiche du projet]({{< ref "/projects/notes/ainewstracker/index.fr.md" >}}) couvre l'architecture, et le code est sur [GitHub](https://github.com/AlgoETS/AINewsTracker).
