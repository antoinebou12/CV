---
title: "Un petit paquet .NET qui a dépassé 300 000 téléchargements"
date: 2026-10-20T10:00:00-04:00
lastmod: 2026-12-24T12:00:00-05:00
description: "Serilog.Sinks.SentrySDK envoie les journaux .NET à Sentry avec leur contexte. Ce qu’il fait, ses choix, et ce que valent 302 931 téléchargements."
translationKey: serilog-sentrysdk-structured-errors
project_docs: serilog-sinks-sentrysdk
post_kind: article
topic: platform
tags: [".NET", "Serilog", "Sentry", "Observability"]
images: ["images/cover.png"]
image_alt: "Dessin d'une phrase où le nombre 512 se perd, transformée en une entrée où OrderId a son propre champ"
---

En décembre 2026, les cinq paquets NuGet de Serilog.Sinks.SentrySDK totalisent 302 931 téléchargements. Le dépôt GitHub, lui, a deux étoiles. J’aime bien cet écart : c’est de la plomberie, le genre de code qu’on installe pour régler un problème et auquel on ne pense plus. Voici le problème qu’il règle et les décisions qu’il contient.

<!--more-->

## Deux outils qui ne se parlaient pas

Serilog est une bibliothèque de journalisation pour .NET. Sa force, c’est qu’une entrée conserve ses données : « la commande 512 a échoué » est enregistrée avec le numéro de commande dans un champ qu’on peut chercher, plutôt que dans une phrase à déchiffrer plus tard. Sentry travaille à l’autre bout. Il recueille les erreurs, regroupe celles qui se ressemblent et montre de quelle version elles viennent.

Voici le même échec, conservé des deux façons :

| | Une simple phrase | Une entrée Serilog |
| --- | --- | --- |
| Message | `la commande 512 a échoué` | `La commande {OrderId} a échoué` |
| Numéro de commande | Noyé dans le texte | Un champ, `OrderId = 512` |
| Trouver tous les échecs de la commande 512 | Chercher la phrase, qui a pu changer | Filtrer sur le champ |

Vous pouvez l’essayer ici. Remplacez 512 par un autre numéro de commande : la phrase change, mais pas le message que reçoit Sentry, et le numéro reste dans son propre champ.

{{< try "logevent" >}}

Utilisés séparément, ils détiennent chacun la moitié de l’histoire. Le journal sait ce que l’application était en train de faire, et Sentry sait ce qui a explosé. Dans Serilog, un composant qui envoie les journaux quelque part s’appelle un *sink*. La pièce manquante était donc un sink qui livre à Sentry.

Il en existait déjà un, [serilog-sinks-sentry](https://github.com/serilog-contrib/serilog-sinks-sentry), et je suis parti de celui-là. Ma version repose sur le SDK .NET de Sentry et se configure depuis `appsettings.json`. Le premier commit date du 5 juin 2023. Ce même été, j’étais [développeur infonuagique chez IONODES]({{< ref "/posts/software-engineering-journey/index.fr.md" >}}), où l’intégration de Sentry avec Serilog en C# faisait partie de mon travail.

## Quelqu’un doit démarrer Sentry, une seule fois

Ajouter le sink prend une ligne, `WriteTo.Sentry` (exemple abrégé du README) :

```csharp
var log = new LoggerConfiguration()
    .WriteTo.Sentry("Sentry DSN")
    .Enrich.FromLogContext()
    .CreateLogger();
```

Derrière cette ligne, le sink démarre lui-même le SDK de Sentry. La configuration reste courte, mais c’est aussi le seul piège à connaître. Beaucoup d’applications web démarrent déjà Sentry ailleurs, et deux démarrages indépendants dans le même processus vont se disputer les réglages. Le README le dit clairement : laissez le sink s’en charger, ou coordonnez le tout à un seul endroit.

Le sink refuse aussi d’être créé sans DSN, l’adresse que Sentry fournit pour chaque projet. Je préfère une application qui se plaint au premier lancement à une application qui ne signale rien pendant un mois sans le dire.

Tout ce que le sink demande à Sentry passe par une petite interface à trois méthodes : capturer un message, capturer une exception, démarrer une transaction. Le sink devient ainsi testable, parce qu’un test peut mettre son propre objet derrière l’interface et regarder ce qui aurait été envoyé.

Une *exception* est le nom que .NET donne à une erreur qui interrompt le travail en cours, et elle transporte la liste des appels qui y ont mené. Une *transaction*, dans Sentry, est un travail dont on mesure la durée.

## Choisir ce qui sort de l’application

Une erreur se comprend mieux quand on voit la requête qui l’a causée. Un paquet complémentaire pour ASP.NET Core joint cette requête à l’entrée du journal. Il manque encore une étape : le connecteur ne la recopie pas dans les champs de Sentry prévus pour la requête et l’utilisateur. Les classes existent, mais rien ne les appelle.

Ce sont aussi les champs les plus susceptibles de contenir quelque chose de privé. Il y a donc une fonction `beforeSend`, appelée sur chaque événement juste avant son départ, qui peut le modifier ou l’abandonner. Elle s’exécute après que le sink a fait son propre travail. Si elle passait avant, le sink pourrait écraser vos changements, ou vous pourriez effacer les identifiants qu’il vient d’ajouter. L’ordre est documenté à côté du code, parce que personne ne le devinerait.

{{< diagram "article-before-send" "Votre fonction a le dernier mot. Elle voit l’événement tel que Sentry le recevrait, avant que quoi que ce soit sorte de l’application." >}}

Une équipe pourrait par exemple effacer toutes les adresses courriel et laisser passer le reste du rapport. Pour abandonner complètement un événement, la fonction renvoie `null`.

## Deux versions de .NET en même temps

Les applications qui journalisent des erreurs en production sont rarement les premières à être mises à niveau. Quand j’ai publié la version .NET 10 en avril 2026, j’ai donc gardé .NET 6 à côté. Le paquet principal contient les deux, et NuGet choisit celle qui correspond au projet. Des paquets séparés, terminés par `.6` et `.10`, n’en contiennent qu’une pour les équipes qui préfèrent ça.

C’est pour cette raison que le total compte cinq entrées. Le paquet principal représente 240 514 téléchargements, et les deux paquets .NET 6 presque tout le reste.

## Ce que dit ce chiffre

Un téléchargement n’est pas une personne. Les serveurs de compilation téléchargent le même paquet encore et encore, et un projet actif peut en ajouter des centaines sans que personne lise le README. Le total ne me dit pas combien d’applications utilisent vraiment celui-ci.

Il me dit par contre qu’un changement incompatible atterrirait dans des compilations que je ne verrai jamais. C’est une bonne raison de garder l’ancienne version de .NET fonctionnelle, de lancer les tests à chaque changement et de publier les paquets depuis une version GitHub plutôt que depuis mon portable. Le reste de la configuration, avec les options et les démos, se trouve dans les [notes du projet]({{< ref "/projects/notes/serilog-sinks-sentrysdk/index.fr.md" >}}) et [sur GitHub](https://github.com/antoinebou12/Serilog.Sinks.SentrySDK).
