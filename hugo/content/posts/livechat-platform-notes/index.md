---
title: "Choosing a live chat for a bilingual online store"
date: 2020-09-15T10:00:00-04:00
lastmod: 2026-12-25T12:00:00-05:00
description: "3CX, ManyChat, Kommunicate and Chatwoot all put a chat bubble on a website. How I chose between them for a store that sells in French and English."
translationKey: livechat-platform-notes
post_kind: article
topic: platform
tags:
  - Live Chat
  - Chatbot
  - Customer Support
  - Open Source
images:
  - images/chatwoot-inbox.png
image_alt: "Chatwoot settings page listing inboxes for Telegram, Line, WhatsApp, Messenger and website chat"
show_hero: false
---

In 2020 I worked on the website of a store that sells in French and English, and the team needed a live chat, a bot, and something its agents could really work with. Four products promised a chat bubble on the site. They turned out to be four different kinds of product, and knowing which was which made the choice.

<!--more-->

## Four products behind the same bubble

3CX is a phone system. It handles extensions, call routing and meetings, and its web chat goes to the same agents who answer the phone.

ManyChat is a marketing tool. It automates conversations on Instagram and Facebook to collect leads and run campaigns. It is good at starting conversations, and it was never meant to be a support desk.

Kommunicate puts a bot first. The bot answers what it can, then hands the conversation to a person. The company hosts all of it, so there is nothing to run yourself.

Chatwoot is a shared inbox. Website chat, email and messaging apps arrive in one list that a team can divide up. The core is open source under the MIT licence, and you can pay for the hosted version or run it on your own server.

![Chatwoot settings page listing inboxes for Telegram, Line, website chat, WhatsApp and Messenger](images/chatwoot-inbox.png "Chatwoot treats each channel as an inbox. Screenshot from the project, with its 2024 interface.")

Side by side, the four look like this:

| Product | What it is first | Strongest when | Think twice if |
| --- | --- | --- | --- |
| 3CX | A phone system | The same people answer calls and chats | Requests last several days |
| ManyChat | A marketing tool | You run campaigns on social media | You need a support desk |
| Kommunicate | A bot, then a person | Many questions repeat | You want to host it yourself |
| Chatwoot | A shared inbox | A team splits many channels | Nobody can look after a server and you don't want to pay for hosting |

## What the team needed

I compared them on four questions. How long would it take to train the people answering? Could they work in both languages? Who would look after the server? And who would own the bot, support or marketing?

No product won on every line. ManyChat was built for campaigns, and our problem was answering questions. Chatwoot gave the most control, but hosting it means taking on the backups, the upgrades and the security, and that is a real job for a team whose job is selling.

## Why the phone system won

The business already paid for 3CX. Adding its chat meant no new supplier and no second screen to watch, and the people who knew the customers would be the ones replying. I set up the chat on the store's site and added a 3CX bot for the simple questions, so that customers could help themselves first.

{{< sequence title="A question on the store's site" >}}
actors: Customer | Bot | Person at the store
Customer -> Bot: Asks a question
Bot --> Customer: Answers if it is a simple one
Bot -> Person at the store: Otherwise, passes it on
Person at the store --> Customer: Replies, in French or English
{{< /sequence >}}

There was a price. A phone system with a chat attached is weaker than a real support tool at following a request over several days, and it is harder to connect to anything else. For this team, having the fewest new things to learn mattered more.

## If you are choosing today

I would ask the same four questions today, and one before them: what do you already pay for? Read from the top, the first yes is where I would start looking.

{{< diagram "article-choice" "A first direction only. Try the product with the people who will answer before you sign anything." >}}

For a store like this one but with no phone system, I would start with Chatwoot. Check prices and channels on each vendor's site, because both change often. If you do host it yourself, [a reverse proxy]({{< ref "/posts/reverse-proxy-infrastructure/index.md" >}}) can give it an address and a certificate. Then send the chat a real question in each language, late in the evening. What happens to that message until morning tells you more than the list of features.

Here is that test in small. Move the hour, change the question, then turn the bot off.

{{< try "nightchat" >}}

The last box costs one sentence in the settings, and it helps in every case the bot cannot. It is worth writing before any bot is configured.
