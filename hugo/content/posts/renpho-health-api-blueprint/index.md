---
title: "Getting my bathroom scale into Home Assistant"
date: 2023-09-14T12:00:00-04:00
lastmod: 2026-12-24T12:00:00-05:00
description: "I took over a dormant Home Assistant integration for Renpho scales, dug through the app's API, and built a weight forecast that was wrong."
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
image_alt: "Home Assistant dashboard with weight, body fat, muscle and water readings from a Renpho scale"
show_hero: false
---

My bathroom scale measures much more than weight, and all of it was locked in a phone app. I wanted those readings in Home Assistant, next to the rest of my apartment. Getting them there meant adopting an integration nobody was working on, reading what an Android app says to its server, and finally trying to predict my own weight, badly.

<!--more-->

## Someone had already opened the door

A Renpho scale sends a small current through your body and estimates body fat, muscle and water from the resistance. The numbers go to Renpho's servers, and there is no public documentation for getting them back.

{{< diagram "article-path" "The path of one reading. It leaves the apartment and comes back, because the integration talks to Renpho's servers and never to the scale." >}}

Neil Allen had solved the hard part. [The first of two posts](https://neilgaryallen.dev/blog/reverse-engineering-the-renpho-app) explains how to run the app in an Android emulator, watch its encrypted traffic through a proxy, and replay the login. [The second](https://neilgaryallen.dev/blog/renpho-to-home-assistant) turns that into a Home Assistant component.

By September 2023 the project had gone quiet, and I needed more values than it exposed. I forked it as [hass_renpho](https://github.com/antoinebou12/hass_renpho) and added most of the missing ones within ten days, while keeping in touch with the original maintainer.

## Reading what the app says

An app like this one asks its server for data through an API: a set of web addresses, and rules for what to send and what comes back. When the maker does not document it, the app itself is the best clue.

To find what was missing, I needed the list of addresses the app calls. [APKLeaks](https://github.com/dwisiswant0/apkleaks) scans an Android package for strings that look like web addresses and keys, without decompiling the whole thing by hand:

```bash
pip install apkleaks
apkleaks -f renpho.apk -o renpho-leaks.txt
```

I compared its output with the data the integration already understood and filled in the gaps. The answer from the server turned out to be generous. One weigh-in contains fat and muscle estimates for each arm, each leg and the trunk, two series of raw resistance values, and a heart rate field. Tape measurements and goals come from two other lists. The integration turns the useful ones into sensors that Home Assistant can chart and react to.

Two problems had nothing to do with parsing. Logging in from Home Assistant logs you out of the phone app, so I set the refresh to once every ten minutes rather than every few seconds. And one evening the integration looked broken when the code was fine: Renpho's servers were turning away my home connection, while the phone worked over cellular data. I added a proxy option that applies only to this integration.

This is the usual price of an interface nobody promised you. It targets the older Renpho app, and the README now warns of reports that it no longer works at all.

## The dashboard I kept

![Home Assistant dashboard with a list of vital statistics, a weight history chart, and gauges for body fat, muscle and water](images/lovelace-dashboard.jpeg "The dashboard in September 2023.")

The dashboard shows a small part of what is available. Weight history has the most space, the body composition gauges sit beside it, and anything I would not act on can be hidden.

It also taught me to distrust a single reading. Clothes alone can move the number by about a kilogram. I weigh myself at the same time of day, in similar clothes, and I look at the slope over weeks. The body composition figures are estimates from a consumer device, useful for a trend and not for a diagnosis.

## A forecast that went wrong four ways

With the history out of the app, I was curious to see what a model would make of it. I wrote a notebook that predicts weight from past weigh-ins, starting with a straight line, then a random forest, then a small neural network of a kind made for sequences, an LSTM.

The last one looked serious. I let a tuner try five configurations, it chose 52 units, and I rolled the winner forward one step at a time for 365 steps. The result was a curve one year long. When I went back over the notebook, I found four reasons not to believe it.

The network never saw a sequence. This line prepares the last 30 readings:

```python
X = np.reshape(X, (X.shape[0], 1, X.shape[1]))   # (samples, 1 timestep, 30 features)
```

An LSTM reads a series one step after the other. I had handed it all 30 readings as a single step, so the part of the model that remembers had nothing to remember. The two dimensions should be swapped.

A step was not a day. The model learned from one weigh-in to the next, however far apart they were, and I drew its forecast as one step per day. I should have built a daily series first.

The test was not a test either. For the two simpler models I had shuffled the dates before splitting them, so they were graded on days that sat between days they already knew. For the network, the tuner picked its favourite using the same data I then used to judge it.

Picture ten weigh-ins, numbered in order.

| How they are split | The model learns from | It is tested on |
| --- | --- | --- |
| Shuffled, as I did | 1, 2, 4, 5, 7, 8, 10 | 3, 6, 9 |
| Cut by date | 1 to 7 | 8, 9, 10 |

Guessing weigh-in 6 is easy when you have seen 5 and 7: aim for the middle. A real forecast never gets to see 7.

Compare the two ways below, then hide the days you like.

{{< try "split" >}}

The model never improved or got worse. Shuffling the days only gave it an easier exam.

And a year was far too long. Each prediction became an input for the next one, so a small error in the first week was still being fed back in at the end of the year.

Suppose each step leans only 0.01 kg too high. Nobody would notice on the first day. After 365 steps the curve is 3.65 kg off, and that is if the error does not grow along the way.

The random forest failed in a more visible way. It can only answer with averages of values it has already seen, so past the last weigh-in its forecast is a flat line. At least a flat line does not pretend.

## What I would keep

I would keep the sensors, the history and the habit. For the forecast I would go back to the straight line, on daily values, tested on the most recent weeks, and I would not draw it past a month. If a more complicated model cannot beat that, it has no reason to be there.

Most of the repair is short. It turns the 30 readings back into 30 steps, and it cuts the history by date:

```python
# samples, 30 timesteps, 1 feature
X = X.reshape(X.shape[0], X.shape[1], 1)

# the first 80 percent, in date order
cut = int(len(X) * 0.8)
X_train, X_test = X[:cut], X[cut:]
y_train, y_test = y[:cut], y[cut:]
```

The tuner then has to choose its favourite inside the first part, without ever touching the last one.

I would also give every model the same opponent, a rule with no learning in it: tomorrow will be the same as today. It costs nothing, and it is hard to beat for a number that moves slowly. A curve that loses to it is decoration.

One last precaution if you do something similar. A raw export contains your birthday, your height, your account number and the scale's hardware address next to every measurement. Remove those before you share a notebook. The readings themselves live on [my homelab]({{< ref "/posts/home-networking-evolution/index.md" >}}), which is where I wanted them in the first place.
