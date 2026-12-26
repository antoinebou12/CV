---
title: "A small .NET package that passed 300,000 downloads"
date: 2026-10-20T10:00:00-04:00
lastmod: 2026-12-24T12:00:00-05:00
description: "Serilog.Sinks.SentrySDK sends .NET logs to Sentry with their context. What it does, the choices inside it, and what 302,931 downloads really mean."
translationKey: serilog-sentrysdk-structured-errors
project_docs: serilog-sinks-sentrysdk
post_kind: article
topic: platform
tags: [".NET", "Serilog", "Sentry", "Observability"]
images: ["images/cover.png"]
image_alt: "Drawing of a sentence with the number 512 lost in it, turned into an entry where OrderId has its own field"
---

As of December 2026, the five NuGet packages of Serilog.Sinks.SentrySDK add up to 302,931 downloads. The repository on GitHub has two stars. I like that gap: this is plumbing, the kind of code people install to solve a problem and then stop thinking about. Here is the problem it solves and the decisions inside it.

<!--more-->

## Two tools that did not talk to each other

Serilog is a logging library for .NET. Its strength is that a log entry keeps its data: "order 512 failed" is stored with the order number as a field you can search, instead of a sentence to decode later. Sentry works at the other end. It collects errors, groups the ones that look alike, and shows which release they came from.

Here is the same failure, kept both ways:

| | A plain sentence | A Serilog entry |
| --- | --- | --- |
| Message | `order 512 failed` | `Order {OrderId} failed` |
| Order number | Buried in the text | A field, `OrderId = 512` |
| Finding every failure of order 512 | Search the wording, which may have changed | Filter on the field |

You can try it here. Replace 512 with another order number: the sentence changes, but the message that Sentry receives does not, and the number stays in its own field.

{{< try "logevent" >}}

Used separately, they each hold half of the story. The log knows what the application was doing, and Sentry knows what blew up. Serilog has a name for a component that sends logs somewhere, a *sink*, so the missing piece was a sink that delivers to Sentry.

One already existed, [serilog-sinks-sentry](https://github.com/serilog-contrib/serilog-sinks-sentry), and I started from it. My version is built on Sentry's own .NET SDK and can be configured from `appsettings.json`. The first commit is from June 5, 2023. That same summer I was [a cloud developer at IONODES]({{< ref "/posts/software-engineering-journey/index.md" >}}), where integrating Sentry with Serilog in C# was part of my work.

## Someone has to start Sentry, once

Adding the sink takes one line, `WriteTo.Sentry` (shortened from the README):

```csharp
var log = new LoggerConfiguration()
    .WriteTo.Sentry("Sentry DSN")
    .Enrich.FromLogContext()
    .CreateLogger();
```

Behind that line, the sink starts the Sentry SDK itself. This keeps the setup short, and it creates the one trap worth knowing about. Many web applications already start Sentry somewhere else, and two independent starts in the same process will compete over the settings. The README says it plainly: let the sink do it, or coordinate a single place.

The sink also refuses to be created without a DSN, the address Sentry gives you for a project. I prefer an application that complains on the first run to one that quietly reports nothing for a month.

Everything the sink asks of Sentry goes through a small interface with three methods: capture a message, capture an exception, start a transaction. That makes the sink testable, because a test can put its own object behind the interface and look at what would have been sent.

An *exception* is .NET's name for an error that interrupts the work in progress, and it carries the list of calls that led there. A *transaction* is Sentry's name for a timed piece of work.

## Deciding what leaves the application

An error is easier to understand when you can see the request that caused it. A companion package for ASP.NET Core attaches that request to the log event. One step is still missing: the sink does not yet copy it into Sentry's own fields for the request and the user. The classes for it exist, but nothing calls them.

Those are also the fields most likely to contain something private. So there is a `beforeSend` function, called on each event just before it leaves, which can edit the event or drop it. It runs after the sink has done its own work on the event. If it ran earlier, the sink could overwrite your changes, or you could erase the identifiers it had just attached. The order is documented next to the code, because nobody would guess it.

{{< diagram "article-before-send" "Your function has the last word. It sees the event as Sentry would, before anything has left the application." >}}

For example, a team could blank every email address and let the rest of the report through. To drop an event completely, the function returns `null`.

## Two versions of .NET at the same time

Applications that log errors in production are rarely the first ones to be upgraded. So when I published the .NET 10 version in April 2026, I kept .NET 6 beside it. The main package contains both builds, and NuGet picks the one that matches the project. Separate packages ending in `.6` and `.10` carry a single build for teams that want exactly one.

That is why there are five entries in the total. The main package accounts for 240,514 downloads, and the two .NET 6 packages for nearly all the rest.

## What the number says

A download is not a person. Build servers download the same package again and again, and a busy project can add hundreds without anyone reading the README. I cannot tell from the total how many applications really use this one.

What it does tell me is that a breaking change would land in builds I will never see. That is a good reason to keep the old runtime working, to run the tests on every change, and to publish the packages from a GitHub release instead of from my laptop. The rest of the setup, with the options and the demos, is in the [project notes]({{< ref "/projects/notes/serilog-sinks-sentrysdk/index.md" >}}) and [on GitHub](https://github.com/antoinebou12/Serilog.Sinks.SentrySDK).
