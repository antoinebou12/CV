---
title: "Un client Python pour un jeu boursier, jusqu'au captcha"
date: 2023-03-27T12:00:00-04:00
lastmod: 2026-12-24T12:00:00-05:00
description: "Comment j'ai publié marketwatch, un client Python pour un jeu boursier sans API publique, et ce qui est arrivé quand la connexion a fermé."
translationKey: marketwatch-python-trading
topic: ai-data
post_kind: article
tags: ["Python", "MarketWatch", "Trading", "Open Source"]
images: ["images/featured.png"]
image_alt: "Logo MarketWatch en blanc et vert sur fond sombre"
---

MarketWatch propose un jeu gratuit où l'on négocie de vraies actions avec de l'argent fictif. C'est un bon endroit pour essayer un robot de trading sans faire de dégâts, sauf que le jeu n'a pas d'API publique. En mars 2023, j'ai écrit [marketwatch](https://github.com/antoinebou12/marketwatch), un client Python qui se connecte et joue à partir d'un script. Il a tenu un peu plus d'un an, jusqu'à ce que le site place un captcha sur sa page de connexion.

<!--more-->

## Un jeu sans porte d'entrée

Dans le jeu, tout passe par des pages web : s'inscrire à une partie, acheter, vendre, consulter le classement. Deux projets antérieurs, [MarketWatch_API](https://github.com/kevindong/MarketWatch_API) et [pymarketwatch](https://github.com/bwees/pymarketwatch), avaient déjà montré qu'on pouvait imiter le navigateur. Je suis parti de leur code en visant un paquet qui s'installe en une commande.

Une *API* est une entrée faite pour les programmes. On demande un prix et on reçoit un nombre, sans page autour. Sans elle, un programme doit faire ce que fait un navigateur : ouvrir la page, garder les témoins et chercher le nombre dans le HTML.

Le dépôt a ouvert le 23 mars 2023 et la première version est arrivée sur PyPI quatre jours plus tard. Les listes de suivi ont suivi dans la semaine, puis la création de parties à partir du code, la documentation et des tests exécutés contre une vraie partie.

```python
# Tiré du README, raccourci
marketwatch = MarketWatch(username, password)

print(marketwatch.get_price("AAPL"))
print(marketwatch.get_leaderboard("game-name"))
marketwatch.buy("game-name", "AAPL", 100)
```

Derrière ces trois appels, il y a une connexion par l'authentification unique de Dow Jones, des témoins transportés de page en page et du HTML analysé pour trouver un identifiant caché dans un élément de graphique. J'ai volontairement laissé les stratégies hors du paquet. Il transmet des ordres, et le choix des ordres revient à celui qui l'appelle.

Un *témoin* (*cookie*) est ici le petit jeton qu'un site vous remet après la connexion. Le client le présente de nouveau à chaque page, et c'est ainsi que le site sait que l'ordre vient de vous. Tout ce qui touche à votre compte dépend de ce jeton.

{{< sequence title="Acheter 100 actions, avant et après le captcha" >}}
actors: Votre script | marketwatch | Page de connexion | Site du jeu
Votre script -> marketwatch: Démarre, avec un nom et un mot de passe
marketwatch -> Page de connexion: Se connecte comme un navigateur
Page de connexion --> marketwatch: Des témoins qui prouvent qui vous êtes
Votre script -> marketwatch: Achète 100 actions d'Apple
marketwatch -> Site du jeu: Ouvre le formulaire d'ordre, avec les témoins
Site du jeu --> marketwatch: Une page avec les identifiants cachés
marketwatch -> Site du jeu: Envoie l'ordre
== À partir de juin 2024
marketwatch -> Page de connexion: Se connecte comme un navigateur
Page de connexion --> marketwatch: Un captcha, et aucun témoin
marketwatch --> Votre script: Une erreur
{{< /sequence >}}

## Un robot réveillé toutes les cinq minutes

Un client n'a d'intérêt que si quelque chose s'en sert. J'ai ajouté au dépôt un workflow GitHub Actions planifié toutes les cinq minutes, censé suivre neuf grandes entreprises dans une partie créée pour l'occasion, et acheter ou vendre 100 actions chaque fois qu'une moyenne mobile sur 20 périodes croisait celle sur 80. C'était la règle que j'avais [passée sur tout le S&P 500]({{< ref "/posts/batchbacktesting-engine/index.fr.md" >}}) quelques mois plus tôt, cette fois avec des ordres plutôt qu'avec de l'historique.

Une moyenne mobile est la moyenne des derniers prix, recalculée chaque fois qu'il en arrive un nouveau. Ici, une période correspond à une lecture de prix. La moyenne sur 20 lectures tourne vite, celle sur 80 tourne lentement, et la règle voit dans leur croisement le signe d'un changement de direction.

{{< diagram "article-bot" "Ce que le robot se demande pour chacune des neuf entreprises. La plupart du temps, la réponse est de ne rien faire." >}}

Les deux mêmes nombres veulent dire autre chose ici, parce que l'horloge a changé :

| | Test sur le S&P 500 | Robot du jeu |
| --- | --- | --- |
| Une période | Un jour de bourse | Une lecture, à une minute d'écart |
| La moyenne sur 20 couvre | Environ un mois | 20 minutes |
| La moyenne sur 80 couvre | Environ quatre mois | 80 minutes |
| Mémoire | Cinq ans de prix | Aucune, chaque exécution part de zéro |

La dernière ligne est la plus sérieuse. Une exécution dure 160 lectures, environ deux heures quarante, et ne peut rien décider avant la 80e. Pendant ce temps, le planificateur demande une nouvelle exécution toutes les cinq minutes. Si GitHub les démarrait toutes, une trentaine de copies du robot surveilleraient en même temps les neuf mêmes titres, chacune avec sa propre mémoire et chacune libre de passer le même ordre.

{{< try "copies" >}}

Un verrou, pour qu'une seule copie tourne à la fois, est la réparation évidente, et ce n'est que la moitié du travail. Chaque nouvelle copie passerait encore ses 80 premières minutes à ramasser des prix, et environ la moitié des croisements passeraient inaperçus. Il faut aussi garder les prix dans un fichier que la copie suivante ouvre.

La version encore présente dans le dépôt est une ébauche. Elle est passée à une autre source de prix et oublie de l'importer : elle s'arrêterait à la première cote. L'idée tient quand même. Un planificateur gratuit, un jeu gratuit et une centaine de lignes suffisent pour regarder une stratégie échouer en direct.

D'autres ont aussi trouvé le paquet. PyPI l'a servi 39 461 fois en date de décembre 2026, selon [pepy](https://pepy.tech/projects/marketwatch), un compte qui inclut les miroirs et les installations automatisées.

## Puis la connexion a cessé

Le 19 mars 2024, un rapport de bogue est arrivé sous le titre « REALLY broken » : les parties ne se chargeaient plus et les prix renvoyaient des erreurs. MarketWatch avait changé ses pages et commencé à bloquer selon l'emplacement. En avril, un autre annonçait « Broken (again) », cette fois avec tous les appels redirigés ailleurs. C'est la vie ordinaire d'un client bâti sur des pages que quelqu'un d'autre contrôle. Le site change, on ouvre l'onglet réseau du navigateur, on corrige.

En juin, j'y ai passé deux jours, un commit après l'autre sur la connexion, le nonce et le proxy. Le 24 juin, le README a reçu une nouvelle première ligne : « Broken login by captcha ». Il n'y avait plus rien à corriger. Un captcha, c'est un site qui dit vouloir une personne au clavier, et j'avais écrit un robot.

La dernière version, en août 2024, a ajouté une option pour sauter la connexion et annoté chaque méthode dans le README. La lecture d'un prix était la seule encore marquée comme fonctionnelle. Le dépôt est maintenant archivé.

## Ce que je ferais autrement

Je chercherais d'abord une API officielle, et je verrais son absence comme une réponse sur la durée de vie du projet. Les conditions du jeu et sa page de connexion allaient toujours avoir le dernier mot.

Je séparerais aussi le paquet en deux dès le départ. Lire un prix public et piloter un compte privé n'ont pas cassé ensemble, alors qu'ils partageaient un seul constructeur qui exigeait la connexion. L'option ajoutée dans la dernière version aurait dû exister dans la première.

Le code reste en ligne avec sa [documentation](https://antoinebou12.github.io/marketwatch/) pour qui veut voir comment ce genre de client se construit, et la [fiche du projet]({{< ref "/projects/notes/marketwatch/index.fr.md" >}}) en détaille les morceaux.
