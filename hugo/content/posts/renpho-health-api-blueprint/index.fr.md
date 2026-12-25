---
title: "Brancher mon pèse-personne à Home Assistant"
date: 2023-09-14T12:00:00-04:00
lastmod: 2026-12-24T12:00:00-05:00
description: "J’ai repris une intégration Home Assistant endormie pour les balances Renpho, fouillé l’API de l’application et bâti une prévision de poids ratée."
translationKey: renpho-health-api-blueprint
project_docs: hass-renpho
post_kind: article
topic: platform
tags:
  - Home Assistant
  - API
  - Reverse Engineering
  - Health
images:
  - images/lovelace-dashboard.jpeg
image_alt: "Tableau de bord Home Assistant avec le poids, la masse grasse, les muscles et l’eau mesurés par une balance Renpho"
show_hero: false
---

Mon pèse-personne mesure bien plus que le poids, et tout était enfermé dans une application mobile. Je voulais ces mesures dans Home Assistant, à côté du reste de mon appartement. Pour y arriver, j’ai adopté une intégration sur laquelle plus personne ne travaillait, lu ce qu’une application Android raconte à son serveur, puis essayé de prédire mon propre poids. Plutôt mal.

<!--more-->

## Quelqu’un avait déjà ouvert la porte

Une balance Renpho fait passer un faible courant dans le corps et estime la masse grasse, les muscles et l’eau à partir de la résistance. Les chiffres partent vers les serveurs de Renpho, et aucune documentation publique n’explique comment les récupérer.

{{< diagram "article-path" "Le trajet d’une mesure. Elle sort de l’appartement et y revient, parce que l’intégration parle aux serveurs de Renpho et jamais à la balance." >}}

Neil Allen avait réglé le plus difficile. [Le premier de deux articles](https://neilgaryallen.dev/blog/reverse-engineering-the-renpho-app) explique comment exécuter l’application dans un émulateur Android, observer son trafic chiffré à travers un proxy et rejouer la connexion. [Le second](https://neilgaryallen.dev/blog/renpho-to-home-assistant) en fait un composant Home Assistant.

En septembre 2023, le projet s’était endormi, et j’avais besoin de plus de valeurs qu’il n’en exposait. J’en ai fait un fork, [hass_renpho](https://github.com/antoinebou12/hass_renpho), et j’ai ajouté la plupart de celles qui manquaient en dix jours, tout en restant en contact avec le responsable d’origine.

## Lire ce que dit l’application

Une application comme celle-ci demande ses données à un serveur par une API : un ensemble d’adresses web, avec des règles sur ce qu’on envoie et ce qui revient. Quand le fabricant ne la documente pas, l’application elle-même est le meilleur indice.

Pour trouver ce qui manquait, il me fallait la liste des adresses que l’application appelle. [APKLeaks](https://github.com/dwisiswant0/apkleaks) cherche dans un paquet Android les chaînes qui ressemblent à des adresses web ou à des clés, sans qu’on ait à tout décompiler à la main :

```bash
pip install apkleaks
apkleaks -f renpho.apk -o renpho-leaks.txt
```

J’ai comparé le résultat avec les données que l’intégration comprenait déjà, et j’ai comblé les trous. La réponse du serveur s’est révélée généreuse. Une seule pesée contient des estimations de gras et de muscle pour chaque bras, chaque jambe et le tronc, deux séries de résistances brutes et un champ de fréquence cardiaque. Les mesures au ruban et les objectifs viennent de deux autres listes. L’intégration transforme les valeurs utiles en capteurs que Home Assistant peut mettre en graphique et surveiller.

Deux problèmes n’avaient rien à voir avec la lecture des données. Se connecter depuis Home Assistant déconnecte l’application du téléphone ; j’ai donc réglé l’actualisation à une fois toutes les dix minutes plutôt qu’à quelques secondes. Et un soir, l’intégration semblait brisée alors que le code allait bien : les serveurs de Renpho refusaient ma connexion résidentielle, tandis que le téléphone fonctionnait sur le réseau cellulaire. J’ai ajouté une option de proxy qui ne s’applique qu’à cette intégration.

C’est le prix habituel d’une interface que personne ne vous a promise. L’intégration vise l’ancienne application Renpho, et le README avertit maintenant que, selon certains, elle ne fonctionne plus du tout.

## Le tableau de bord que j’ai gardé

![Tableau de bord Home Assistant avec une liste de statistiques, un graphique de l’historique du poids et des jauges de masse grasse, de muscle et d’eau](images/lovelace-dashboard.jpeg "Le tableau de bord en septembre 2023.")

Le tableau de bord montre une petite partie de ce qui est disponible. L’historique du poids occupe le plus de place, les jauges de composition corporelle sont à côté, et tout ce qui ne me ferait rien changer peut être masqué.

Il m’a aussi appris à me méfier d’une mesure isolée. Les vêtements peuvent à eux seuls déplacer le chiffre d’environ un kilogramme. Je me pèse à la même heure, habillé à peu près pareil, et je regarde la pente sur plusieurs semaines. Les chiffres de composition corporelle sont les estimations d’un appareil grand public, utiles pour une tendance et non pour un diagnostic.

## Une prévision ratée de quatre façons

Une fois l’historique sorti de l’application, j’étais curieux de voir ce qu’un modèle en ferait. J’ai écrit un notebook qui prédit le poids à partir des pesées passées, d’abord avec une droite, puis avec une forêt aléatoire, puis avec un petit réseau de neurones conçu pour les séquences, un LSTM.

Ce dernier avait l’air sérieux. J’ai laissé un outil d’optimisation essayer cinq configurations, il a retenu 52 unités, et j’ai fait avancer le modèle gagnant un pas à la fois pendant 365 pas. Le résultat : une courbe d’un an. En relisant le notebook, j’ai trouvé quatre raisons de ne pas y croire.

Le réseau n’a jamais vu de séquence. Cette ligne prépare les 30 dernières mesures :

```python
X = np.reshape(X, (X.shape[0], 1, X.shape[1]))   # (échantillons, 1 pas de temps, 30 variables)
```

Un LSTM lit une série un pas après l’autre. Je lui avais donné les 30 mesures en un seul pas, si bien que la partie du modèle qui se souvient n’avait rien à retenir. Il faut inverser les deux dimensions.

Un pas n’était pas un jour. Le modèle apprenait à passer d’une pesée à la suivante, peu importe le temps écoulé entre les deux, et je traçais sa prévision à raison d’un pas par jour. J’aurais dû construire d’abord une série quotidienne.

Le test n’en était pas un non plus. Pour les deux modèles plus simples, j’avais mélangé les dates avant de les séparer : ils étaient évalués sur des jours situés entre des jours qu’ils connaissaient déjà. Pour le réseau, l’outil d’optimisation choisissait son favori avec les mêmes données que j’utilisais ensuite pour le juger.

Imaginons dix pesées, numérotées dans l’ordre.

| Façon de les séparer | Le modèle apprend avec | On le teste sur |
| --- | --- | --- |
| Mélangées, comme je l’ai fait | 1, 2, 4, 5, 7, 8, 10 | 3, 6, 9 |
| Coupées par date | 1 à 7 | 8, 9, 10 |

Deviner la pesée 6 est facile quand on a vu la 5 et la 7 : il suffit de viser le milieu. Une vraie prévision ne voit jamais la 7.

Comparez les deux façons ci-dessous, puis cachez les jours de votre choix.

{{< try "split" >}}

Le modèle n'est devenu ni meilleur ni pire. Mélanger les jours lui a seulement donné un examen plus facile.

Et un an, c’était beaucoup trop long. Chaque prédiction servait d’entrée à la suivante, donc une petite erreur de la première semaine était encore réinjectée à la fin de l’année.

Supposons que chaque pas vise seulement 0,01 kg trop haut. Personne ne le remarquerait le premier jour. Après 365 pas, la courbe se trompe de 3,65 kg, et encore, si l’erreur ne grossit pas en chemin.

La forêt aléatoire a échoué de façon plus visible. Elle ne peut répondre que par des moyennes de valeurs déjà vues ; après la dernière pesée, sa prévision est donc une ligne plate. Au moins, une ligne plate ne fait pas semblant.

## Ce que je garderais

Je garderais les capteurs, l’historique et l’habitude. Pour la prévision, je reviendrais à la droite, sur des valeurs quotidiennes, testée sur les semaines les plus récentes, et je ne la tracerais pas au-delà d’un mois. Si un modèle plus compliqué ne fait pas mieux, il n’a pas sa place.

L’essentiel de la réparation est court. Les 30 mesures redeviennent 30 pas, et l’historique est coupé par date :

```python
# échantillons, 30 pas, 1 variable
X = X.reshape(X.shape[0], X.shape[1], 1)

# les premiers 80 %, par date
cut = int(len(X) * 0.8)
X_train, X_test = X[:cut], X[cut:]
y_train, y_test = y[:cut], y[cut:]
```

L’outil d’optimisation doit ensuite choisir son favori à l’intérieur de la première partie, sans jamais toucher à la dernière.

Je donnerais aussi le même adversaire à tous les modèles, une règle qui n’apprend rien : demain sera pareil à aujourd’hui. Elle ne coûte rien, et elle est difficile à battre pour un nombre qui bouge lentement. Une courbe qui perd contre elle n’est qu’une décoration.

Une dernière précaution si vous faites quelque chose de semblable. Un export brut contient votre date de naissance, votre taille, votre numéro de compte et l’adresse matérielle de la balance à côté de chaque mesure. Retirez-les avant de partager un notebook. Quant aux mesures, elles vivent dans [mon homelab]({{< ref "/posts/home-networking-evolution/index.fr.md" >}}), là où je les voulais au départ.
