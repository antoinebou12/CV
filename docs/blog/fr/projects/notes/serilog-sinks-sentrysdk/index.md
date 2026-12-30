# Serilog.Sinks.SentrySDK : envoyer les journaux .NET à Sentry

> Un puits Serilog qui envoie vos journaux et vos exceptions .NET à Sentry, pour les développeurs qui journalisent déjà avec Serilog.

- Page HTML: https://antoineboucher.info/CV/blog/fr/projects/notes/serilog-sinks-sentrysdk/
- Langue: fr
- Traduction (en): https://antoineboucher.info/CV/blog/projects/notes/serilog-sinks-sentrysdk/index.md
- Publié: 2026-10-23
- Mis à jour: 2026-12-30
- Auteur: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Dépôt: https://github.com/antoinebou12/Serilog.Sinks.SentrySDK
- Créé: 2023-06-05. Dernière activité: 2026-12-21
- Commits : 267. Étoiles : 2. Licence : MIT
- Langages : C# 98%, PowerShell 2%



## Pourquoi ce projet

Serilog est une bibliothèque de journalisation populaire en .NET. Au lieu d'écrire des phrases, on écrit des gabarits comme `"Order {OrderId} failed"`, et les valeurs restent à part pour qu'on puisse les chercher. Sentry est un service qui recueille les erreurs des applications en marche et vous en avise.

Un puits (« sink ») est, chez Serilog, une destination : un fichier, la console, ou ici Sentry. Avec celui-ci, le code qui appelle déjà `log.Error(...)` ne change pas. On ajoute une ligne à la configuration du journal, et les erreurs arrivent dans le projet Sentry. Il part du puits communautaire [serilog-contrib/serilog-sinks-sentry](https://github.com/serilog-contrib/serilog-sinks-sentry), et il initialise lui-même le SDK de Sentry.

## Ce qu'il fait

| Fonction | État, d'après le code et mes essais |
| --- | --- |
| Envoyer messages et exceptions | Fonctionne. Les niveaux sont traduits en niveaux Sentry |
| Transformer les propriétés en extras et en étiquettes | Fonctionne. Les noms listés dans `tags` deviennent des étiquettes |
| Fils d'Ariane, la trace des étapes avant une erreur | Fonctionne |
| Filtrer les événements avant leur départ | Fonctionne, avec le rappel `beforeSend` |
| Une transaction et une étendue par journal | Actif par défaut. Voir les limites plus bas |
| Détails de la requête HTTP avec ASP.NET Core | L'intergiciel les joint, mais le puits n'en fait pas des données de requête Sentry |

Il se divise en deux : le puits, et un compagnon `AspNetCore` pour les applications web. Les deux existent pour .NET 6 et .NET 10, et des paquets terminés par `.6` et `.10` permettent de n'en prendre qu'un.

## D'une ligne de journal à Sentry

**Une erreur, traçage désactivé**

```text
actors: Votre code | Serilog | SentrySink | SDK Sentry
Votre code -> Serilog: `log.Error(ex, "Order {OrderId}", 42)`
Serilog -> SentrySink: `Emit(logEvent)`
SentrySink -> SentrySink: Vérifie le niveau minimal
SentrySink -> SDK Sentry: Ouvre une portée temporaire
SentrySink -> SDK Sentry: Ajoute niveau, étiquettes et extras
SentrySink -> SDK Sentry: Ajoute un fil d'Ariane
SentrySink -> SDK Sentry: `CaptureException(ex)`
SDK Sentry -> SDK Sentry: Exécute `beforeSend`
SDK Sentry --> Votre code: Continue ; l'envoi se fait en arrière-plan
```

Une portée est un aide-mémoire collé que Sentry lit quand il enregistre un événement. Le puits écrit sur un aide-mémoire neuf, enregistre l'événement, puis le jette : les détails d'un journal ne débordent pas sur le suivant.

## Comment c'est construit

*Schéma : L'enveloppe est la couture : les tests la remplacent et vérifient ce qui serait envoyé, sans compte Sentry.*

`SentrySinkExtensions` ajoute `WriteTo.Sentry(...)` avec une trentaine de réglages, la plupart avec une valeur par défaut. `SentrySink` fait la traduction. `SentrySdkWrapper` est une mince couche sur la classe statique `SentrySdk`.

*Schéma : Le chemin dans `Emit`. La première branche garde les journaux discrets hors de votre quota Sentry.*

## La traduction, ligne par ligne

Voici la fin de la méthode utilisée quand le traçage est désactivé. Elle montre toute l'idée d'un puits : prendre un événement structuré, répartir ses parties dans les champs de Sentry, puis capturer.

[src/Serilog.Sinks.SentrySDK/SentrySink.cs](https://github.com/antoinebou12/Serilog.Sinks.SentrySDK/blob/d0b5c252b942f61f097feccef10ac2d2b43aad7b/src/Serilog.Sinks.SentrySDK/SentrySink.cs#L485-L511)

```csharp
    scope.SetExtras(ExceptionDataToScopeExtrasDictionary(logEvent.Exception?.Data));

    scope.SetExtras(logEvent.MessageTemplate.Tokens
        .OfType<PropertyToken>()
        .Select(pt => new KeyValuePair<string, object?>(pt.PropertyName, logEvent.Properties[pt.PropertyName]))
        .Where(pair => _tags.All(t => t != pair.Key))
        .ToDictionary(pair => pair.Key, pair => pair.Value));

    scope.AddBreadcrumb(
        new Breadcrumb(
            message: logEvent.MessageTemplate.Text,
            type: "log",
            data: RenderPropertyValuesToStringDictionary(logEvent.Properties, _formatProvider),
            category: logEvent.Level.ToString(),
            level: GetBreadcrumbLevel(logEvent)
        ));

    if (logEvent.Exception == null)
    {
        _sentrySdkWrapper.CaptureMessage(logEvent.MessageTemplate.Text, level);
    }
    else
    {
        _sentrySdkWrapper.CaptureException(logEvent.Exception);
        scope.SetTag("exception_type", logEvent.Exception.GetType().Name);
    }
});
```

- Lignes 1 : Tout ce que vous avez rangé dans le dictionnaire `Data` de l'exception devient un extra.
- Lignes 3-7 : Les valeurs nommées dans le gabarit, comme `{OrderId}`, sont aussi ajoutées aux extras, sauf celles listées comme étiquettes.
- Lignes 9-16 : Un fil d'Ariane garde le gabarit et ses valeurs comme une étape du parcours.
- Lignes 18-21 : Sans exception, Sentry reçoit le gabarit et non la phrase remplie. Les valeurs voyagent dans les extras.
- Lignes 24-25 : Avec une exception, la pile d'appels compte. L'étiquette `exception_type` est ajoutée après la capture : elle n'atteint pas cet événement.

### Essayer la traduction {#try}

Remplacez 512 par un autre nombre et comparez les deux côtés. Réglez ensuite le niveau sur Debug, ou retirez la deuxième valeur.

Le message de droite garde ses accolades. C'est voulu : Sentry regroupe les événements qui ont le même message. Mille commandes refusées deviennent un seul problème avec mille occurrences, et le numéro de commande reste un champ à filtrer.

## Une panne, un problème

L'écran principal de Sentry est une liste de problèmes, et chaque problème réunit les événements qui se ressemblent. C'est ce regroupement qui le rend lisible. Avec les réglages d'origine de ce puits, il se brise : chaque événement porte son propre cachet, appelé empreinte, et une panne qui arrive 40 fois remplit 40 lignes.

*Schéma : La même commande refusée, trois fois. Seul le réglage du traçage change.*

Déplacez les curseurs, puis changez les deux cases l'une après l'autre.

Pour en avoir le cœur net, j'ai fait tourner le paquet publié, version 1.0.7.2, face à un petit programme qui joue le rôle de Sentry et note ce qu'il reçoit :

| Essai | Ce qui est arrivé |
| --- | --- |
| La même erreur trois fois, réglages d'origine | 3 événements avec 3 empreintes différentes, et 3 mesures de performance |
| La même erreur trois fois, sans traçage | 3 événements sans empreinte, que Sentry regroupe selon leur message |
| 100 lignes `Information`, réglages d'origine | 100 événements et 100 mesures de performance |
| Une valeur manquante, ou un nom employé deux fois | Rien |
| `$"Order {id} failed"` au lieu d'un gabarit | Un message différent à chaque fois, et aucun numéro de commande à filtrer |

La dernière rangée est une habitude à perdre. Le signe de dollar remplit la phrase avant que Serilog la voie, et le numéro de commande n'est plus un champ.

## Installer et lancer

```bash
dotnet add package Serilog.Sinks.SentrySDK
```

```csharp
using Serilog;
using Serilog.Sinks.SentrySDK;

var log = new LoggerConfiguration()
    .WriteTo.Sentry("Sentry DSN",
        enableTracing: false,
        restrictedToMinimumLevel: "Error",
        sendDefaultPii: false,
        debug: false)
    .CreateLogger();

log.Error("Order {OrderId} failed", 512);
```

Le DSN est l'adresse et la clé de votre projet Sentry. J'ai compilé et exécuté ces réglages avec la version 1.0.7.2 : un événement par erreur, sans cachet particulier, et sans le nom de la personne connectée à la machine.

Gardez les deux lignes `using`, et au moins un réglage nommé comme `enableTracing`. Le paquet amène avec lui deux autres puits Sentry, et chacun a son propre `WriteTo.Sentry`. La forme courte du README, avec le DSN seul, ne compile pas avec cette version, car le compilateur ne sait pas lequel vous voulez.

Les mêmes réglages peuvent aller dans la section `Serilog` de `appsettings.json`.

Par défaut, le puits transmet `Information` et plus. Le README dit que seules les erreurs sont capturées par défaut, mais le code passe `Information` ; réglez `restrictedToMinimumLevel: "Error"` si vous ne voulez que les erreurs.

Pour une application web, ajoutez le paquet compagnon et `app.AddSentryContext()`. Deux démos dans `demos/` montrent un programme en console et un site MVC. Pour travailler sur la bibliothèque, il faut le SDK .NET 10, puis `dotnet test` sur les deux projets de tests. Publier une version GitHub construit les paquets et les pousse vers NuGet.

## Ce qu'il envoie, et les précautions

| Réglage ou donnée | Par défaut | À savoir |
| --- | --- | --- |
| `dsn` | Obligatoire | Le puits refuse de démarrer sans lui. Gardez-le hors du dépôt |
| `sendDefaultPii` | `true` | Permet au SDK d'inclure des renseignements personnels. Dans mes essais, le désactiver a suffi pour retirer le nom d'utilisateur |
| `isEnvironmentUser` | `true` | Signale le nom d'utilisateur du système avec chaque événement |
| `serverName` | Le nom de la machine | Envoyé avec chaque événement. Donnez-lui un nom que vous acceptez de partager |
| `debug` | `true` | Le SDK écrit ses propres messages de diagnostic, et le déconseille en production |
| `enableTracing` | `true` | Chaque journal crée une transaction, avec un échantillonnage de 1,0 |
| Réseau | HTTPS sortant | Vers le serveur Sentry nommé par le DSN |

Le puits appelle lui-même `SentrySdk.Init`. N'initialisez pas aussi le SDK ailleurs dans le même processus.

## Limites

La première, la deuxième et la quatrième sont apparues dans mes essais. Les autres viennent de la lecture du code. Je n'ai pas fait d'essai avec le vrai service Sentry.

- Avec le traçage actif, chaque événement reçoit une empreinte faite du gabarit et de l'identifiant de la nouvelle étendue. Cet identifiant change à chaque fois : les répétitions d'une même erreur arrivent comme des problèmes distincts. Désactiver le traçage évite cela.
- Une transaction par ligne de journal épuise vite le quota de performance d'un service occupé.
- L'intergiciel ASP.NET joint la requête comme une propriété nommée `SinkHttpContext`. Le puits n'a pas de code qui la relit vers les champs de requête et d'utilisateur de Sentry, même si des classes fabriques existent pour cela.
- Chaque nom du gabarit a besoin d'exactement une valeur. S'il en manque une, ou si le même nom revient deux fois sans être une étiquette, le code qui bâtit les extras lève une exception, et cet événement n'est pas capturé. Les autres puits de Serilog écrivent quand même la ligne. La perte passe facilement inaperçue : testez vos gabarits.
- Sans la `HttpContextDestructingPolicy`, Serilog copierait les propriétés publiques de la requête, en-têtes et témoins compris, dans cette propriété. Vérifiez ce qui parvient à Sentry avant de vous en servir avec de vraies personnes.


