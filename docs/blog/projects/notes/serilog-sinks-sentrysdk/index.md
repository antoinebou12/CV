# Serilog.Sinks.SentrySDK: send .NET logs to Sentry

> A Serilog sink that sends your .NET logs and exceptions to Sentry, for developers who already write logs with Serilog.

- HTML page: https://antoineboucher.info/CV/blog/projects/notes/serilog-sinks-sentrysdk/
- Language: en
- Translation (fr): https://antoineboucher.info/CV/blog/fr/projects/notes/serilog-sinks-sentrysdk/index.md
- Published: 2026-10-23
- Updated: 2026-12-30
- Author: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Repository: https://github.com/antoinebou12/Serilog.Sinks.SentrySDK
- Created: 2023-06-05. Last activity: 2026-12-21
- Commits: 267. Stars: 2. License: MIT
- Languages: C# 98%, PowerShell 2%



## Why it exists

Serilog is a popular logging library for .NET. Instead of writing sentences, you write templates such as `"Order {OrderId} failed"`, and the values stay separate so you can search them. Sentry is a service that collects errors from running applications and tells you about them.

A sink is Serilog's word for a destination: a file, the console, or here Sentry. With this one, the code that already calls `log.Error(...)` does not change. You add one line to the logger setup and the errors start to arrive in your Sentry project. It builds on the earlier community sink [serilog-contrib/serilog-sinks-sentry](https://github.com/serilog-contrib/serilog-sinks-sentry), and it sets up the Sentry SDK itself.

## What it does

| Feature | State, from the code and my trials |
| --- | --- |
| Send messages and exceptions | Works. Levels are translated to Sentry levels |
| Turn log properties into extras and tags | Works. Names listed in `tags` become tags |
| Breadcrumbs, the trail of steps before an error | Works |
| Filter events before they leave | Works, with the `beforeSend` callback |
| One transaction and span per log | On by default. See the limits below |
| HTTP request details from ASP.NET Core | The middleware attaches them, but the sink does not turn them into Sentry request data |

It comes in two parts: the sink, and an `AspNetCore` companion for web apps. Both exist for .NET 6 and .NET 10, and there are packages named `.6` and `.10` if you want only one of them.

## From a log line to Sentry

**An error, with tracing turned off**

```text
actors: Your code | Serilog | SentrySink | Sentry SDK
Your code -> Serilog: `log.Error(ex, "Order {OrderId}", 42)`
Serilog -> SentrySink: `Emit(logEvent)`
SentrySink -> SentrySink: Checks the minimum level
SentrySink -> Sentry SDK: Opens a temporary scope
SentrySink -> Sentry SDK: Adds level, tags and extras
SentrySink -> Sentry SDK: Adds a breadcrumb
SentrySink -> Sentry SDK: `CaptureException(ex)`
Sentry SDK -> Sentry SDK: Runs `beforeSend`
Sentry SDK --> Your code: Carries on; sending happens in the background
```

A scope is a sticky note that Sentry reads when it records an event. The sink writes on a fresh note, records the event, and throws the note away, so one log's details do not leak into the next.

## How it is put together

*Diagram: The wrapper is the seam: tests replace it, so they can check what would be sent without a Sentry account.*

`SentrySinkExtensions` adds `WriteTo.Sentry(...)` with about thirty settings, most with a default. `SentrySink` does the translation. `SentrySdkWrapper` is a thin layer over the static `SentrySdk` class.

*Diagram: The path through `Emit`. The first branch keeps quiet logs out of your Sentry quota.*

## The translation, line by line

This is the end of the method used when tracing is off. It shows the whole idea of a sink: take a structured event, spread its parts over Sentry's fields, then capture.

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

- Lines 1: Anything you stored in the exception's `Data` dictionary becomes an extra.
- Lines 3-7: The values named in the message template, such as `{OrderId}`, are added as extras too, except those listed as tags.
- Lines 9-16: A breadcrumb keeps the template and its values as a step in the trail.
- Lines 18-21: Without an exception, Sentry receives the template, not the filled-in sentence. The values travel in the extras.
- Lines 24-25: With an exception, the stack trace is what matters. The `exception_type` tag is added after the capture, so it does not reach this event.

### Try the translation {#try}

Change 512 to another number and compare the two sides. Then set the level to Debug, or remove the second value.

The message on the right keeps its braces. That is on purpose: Sentry groups events that share a message, so a thousand failed orders become one problem with a thousand occurrences, and the order number stays a field you can filter.

## One fault, one problem

Sentry's main screen is a list of problems, and each problem gathers the events that look alike. That grouping is what makes it readable. With this sink's default settings the grouping breaks: every event carries its own stamp, called a fingerprint, so a fault that happens 40 times fills 40 lines.

*Diagram: The same failed order, three times. Only the tracing setting changes.*

Move the sliders, then change the two boxes one after the other.

To be sure, I ran the published package, version 1.0.7.2, against a small program that stands in for Sentry and writes down what it receives:

| Trial | What arrived |
| --- | --- |
| The same error three times, default settings | 3 events with 3 different fingerprints, and 3 performance records |
| The same error three times, tracing off | 3 events without a fingerprint, so Sentry groups them by their message |
| 100 `Information` lines, default settings | 100 events and 100 performance records |
| A value missing, or one name used twice | Nothing |
| `$"Order {id} failed"` instead of a template | A different message each time, and no order number to filter on |

The last row is a habit to lose. The dollar sign fills the sentence in before Serilog sees it, so the order number is no longer a field.

## Install and run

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

The DSN is the address and key of your Sentry project. I built and ran these settings with version 1.0.7.2: one event per error, no private stamp, and no name of the person logged in to the machine.

Keep both `using` lines, and keep at least one named setting such as `enableTracing`. The package brings two other Sentry sinks along with it, and each has its own `WriteTo.Sentry`. The short form in the README, with the DSN alone, does not compile with this version, because the compiler cannot tell which one you mean.

The same settings can go in the `Serilog` section of `appsettings.json`.

By default the sink forwards `Information` and above. The README says that only errors are captured by default, but the code passes `Information`; set `restrictedToMinimumLevel: "Error"` if errors are all you want.

For a web app, add the companion package and `app.AddSentryContext()`. Two demos in `demos/` show a console program and an MVC site. To work on the library you need the .NET 10 SDK, then `dotnet test` on the two test projects. Publishing a GitHub release builds the packages and pushes them to NuGet.

## What it sends, and what to watch

| Setting or data | Default | What to know |
| --- | --- | --- |
| `dsn` | Required | The sink refuses to start without it. Keep it out of the repository |
| `sendDefaultPii` | `true` | Lets the SDK include personal information. In my trials, turning it off was enough to keep the user name out |
| `isEnvironmentUser` | `true` | Reports the operating system user name with every event |
| `serverName` | The machine's name | Sent with every event. Set it to a name you are willing to share |
| `debug` | `true` | The SDK writes its own diagnostic messages, and advises against it in production |
| `enableTracing` | `true` | Every log creates a transaction, at a sample rate of 1.0 |
| Network | Outbound HTTPS | To the Sentry server named by the DSN |

The sink calls `SentrySdk.Init` itself. Do not also initialize the SDK elsewhere in the same process.

## Limits

The first, second and fourth showed up in my trials. The others come from reading the code. I did not test against the real Sentry service.

- With tracing on, each event gets a fingerprint made of the template and the new span's id. The id is different every time, so repeats of one error arrive as separate issues. Turning tracing off avoids it.
- A transaction per log line uses up performance quota quickly on a busy service.
- The ASP.NET middleware attaches the request as a property named `SinkHttpContext`. The sink has no code that reads it back into Sentry's request and user fields, although factory classes for that exist.
- A name in the template needs exactly one value. If a value is missing, or the same name appears twice and is not a tag, the code that builds the extras throws, and that event is not captured. Serilog's other sinks still write the line. The loss is easy to miss, so test your templates.
- Without the `HttpContextDestructingPolicy`, Serilog would copy the request's public properties, headers and cookies included, into that property. Check what reaches Sentry before you use it with real users.


