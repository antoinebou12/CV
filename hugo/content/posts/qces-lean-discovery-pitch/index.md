---
post_kind: article
title: "Learning to ask before pitching, at QcES"
date: 2024-06-15T12:00:00-04:00
lastmod: 2026-12-25T12:00:00-05:00
description: "In spring 2024 I joined QcES, a Québec program that introduces researchers to entrepreneurship. What stayed with me most were the interviews."
translationKey: qces-lean-discovery-pitch
topic: career
tags:
  - QcES
  - Entrepreneurship
  - Lean Startup
  - Pitch
images: ["images/cover.png"]
image_alt: "Drawing of four washing machines, three busy and one free, under a speech bubble with a question mark"
---

Give an engineer an idea for a product and we start building it. In the spring of 2024, during my master's degree, I joined QcES, a Québec program that introduces researchers to entrepreneurship, and was asked a different question: who has this problem, and have you talked to them? I finished it in June 2024. This is what I kept from it.

<!--more-->

## A canvas that is supposed to be wrong

QcES is short for *Programme québécois d'entrepreneuriat scientifique*. It is run by [V1 Studio](https://www.concordia.ca/research/d3/v1-studio.html), at Concordia, for people who come from a lab rather than a business school.

It starts with the [Business Model Canvas](https://www.strategyzer.com/library/what-is-a-business-model), one page divided into nine boxes. It looks like a form, so the temptation is to fill it in once and be done. The program treats it as a list of guesses. You write down what you believe, starting with the customer and the promise, then go and find out which boxes are wrong.

Here is what a first page could look like for an idea I made up, an app that tells you when a washing machine is free in your building. Every line is a guess:

| Box | A first guess |
| --- | --- |
| Customers | Tenants who share a laundry room |
| Promise | No more trips downstairs for nothing |
| How they find you | A poster next to the machines |
| Relationship | A page that works without calling anybody |
| Money coming in | A monthly fee for each building |
| What you need | Sensors and a small server |
| What you have to do | Install the sensors and keep the page running |
| Partners | Building managers |
| Costs | Sensors, hosting, a visit when one breaks |

Two of these lines already argue with each other. The tenants use the app, and the building pays for it. The person who pays is often not the person who uses the thing, and that is easier to notice on one page than in your head.

The customer box is the easiest one to get wrong. "Doctors" or "parents" sounds like an answer until you have to pick one to write to. A useful group is one you can find, contact and sit down with.

## The interview is not a sales call

This was the heart of the program for me, and it goes against instinct. In a discovery interview you do not present your solution. You ask how the other person deals with the problem today, what they have already tried, and you let them talk.

The line that stuck with me was: connect, don't convince. The moment you start defending your idea, people become polite, and polite answers are useless. The best sign is somebody who has already patched together a workaround of their own, because that person knows the problem is real.

The washing machines show the difference:

| A question that sells | A question that learns |
| --- | --- |
| Would you use an app that shows free machines? | How did your last laundry day go? |
| Do you hate waiting for a machine? | The last time they were all taken, what did you do? |
| Would you pay for it? | What have you already tried so you don't wait? |

The left column asks about the future, where saying yes is free. The right column asks about something that already happened. Someone who shrugs and says they do their laundry on Tuesday mornings has just told you a lot, possibly that they don't need you.

Now it is your turn. This tenant has time for three questions.

{{< try "tenant" >}}

The kind answers are the ones that feel best to hear. The useful ones are a little disappointing, and they arrive before anything has been built.

The people worth talking to go beyond the obvious customer: users of a substitute, experts, suppliers. And it does not end after the first round. Every change of direction sends you back to ask again.

{{< diagram "article-loop" "The canvas and the interviews feed each other. Building waits until the answers stop changing the page." >}}

## Ninety seconds, no slides

Then comes saying it out loud, in about ninety seconds, with nothing on the screen. Without slides there is nowhere to hide a vague sentence.

The structure that kept coming back was Hook, Believe, Join. Begin with the problem and who it hurts, before mentioning any product. Then give people a reason to believe you: what you offer, what makes it different, what you have already done. Finish with a specific request, such as an introduction, access to a lab, or money for a stated purpose.

Here is the washing machine idea again, in that order. Every detail is made up:

> **Hook.** In my building, forty apartments share four washing machines. On Sundays people carry their basket down three floors, find everything taken, and carry it back up.
>
> **Believe.** We put a small sensor on each machine and a page that says which ones are free. We ran it for a month in one laundry room.
>
> **Join.** We are looking for two building managers who would let us try it in theirs this fall.

The product arrives in the second part, and the request is small enough that someone in the room can say yes.

Feedback followed a rule too. Name one thing that worked, then one thing that would make it stronger. It is a small constraint, and it makes criticism much easier to hear.

## The smallest useful test

The last thing I kept is a vocabulary. The program separates three things that engineers tend to mix up. A proof of concept shows that the approach can work. A prototype shows how people would use it. A minimum viable product goes in front of real users to find out whether they care.

With the washing machines, a proof of concept is one sensor that can tell whether one machine is running. A prototype is a few screens on a phone that people can tap through, with nothing behind them. A minimum viable product might be one laundry room with a page that really updates, and a count of who comes back to it the next week.

It is easy to use all three words for the same thing. Choosing one means saying what you are trying to learn, and that is a question worth asking before writing any code, company or not.

The first question of all comes even earlier, and it was already part of the entrepreneurship course I took in 2021, listed with [the others at ÉTS]({{< ref "/posts/ets-courses-timeline/index.md" >}}): who needs this, and what is it worth to them?
