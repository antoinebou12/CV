---
title: "Audit your home Wi-Fi with Claude before you buy a new router"
date: 2026-12-24T13:00:00-05:00
description: "What a modem, router and mesh do, how to test speed, delay and noise, a prompt to audit your Wi-Fi with Claude, and what to buy if you must."
translationKey: home-wifi-audit-with-claude
post_kind: article
topic: platform
tags:
  - Wi-Fi
  - Mesh
  - Networking
  - Claude Code
images: ["images/cover.png"]
image_alt: "Drawing of a flat seen from above: the signal is strong around two Wi-Fi boxes and fades behind each wall"
---

My home Wi-Fi kept cutting out for every device at once, and I was sure the mesh was overloaded. I spent a day measuring it with Claude Code. My uploads are now almost three times faster, and I know the crashes come from the Wi-Fi boxes and not from the internet line. I haven't stopped the crashes yet.

This is the guide I wish I had read first: what each box does, how to test it, a prompt you can copy, and what is worth buying. My own network is the example all the way through.

<!--more-->

## Modem, router, access point

People say "the Wi-Fi is down" for very different problems, because three jobs hide behind one word.

| Box | Its job | When it fails |
| --- | --- | --- |
| Modem | Connects your home to your provider's line | Wi-Fi stays on, but nothing loads |
| Router | Shares that one connection and gives each device an address | Every device loses the internet, wired ones too |
| Access point | Turns the wired network into Wi-Fi | Wi-Fi drops, but a computer on a cable still works |

{{< diagram "article-boxes" "The path of every page you load. The router and the access point are often in the same box, and some providers put all three together." >}}

The box from your provider may do all three jobs. If you add your own router behind it, only one of the two should act as the router. Either turn off the router part of the provider's box, usually called bridge mode, or set yours to access point mode. At home, the modem is only a modem and my mesh does the rest.

## What a mesh does, and where to put it

A mesh is several access points that share one network name. One box is plugged into the modem. The others extend the Wi-Fi, and your phone moves from one to the next.

The extra boxes need a link back to the main one. Over Wi-Fi, that link uses some of the airtime your devices need. Over an Ethernet cable, it doesn't. That is why a cable between the boxes can be a better upgrade than new boxes.

I have two TP-Link Deco X10. The main one is in the living room with the modem, and the second is in the bedroom.

{{< diagram "article-mesh" "The second box repeats what it receives. Put it where the signal is still good, before the dead zone and not inside it." >}}

To place them:

- **Put the second box about halfway** to the room with bad Wi-Fi. Inside the dead zone, it only has a bad signal to repeat.
- **Keep it in the open**, away from metal, microwaves and thick walls. [TP-Link's placement guide](https://www.tp-link.com/us/support/faq/1446/) also suggests keeping the boxes at the same height.
- **Check the link in the app.** In the Deco app, open Network, tap the line that says everything looks good, then the second box. TP-Link recommends a signal of two bars. Other brands show something similar.
- **Move one box, then test again** in the room that matters.

## Four things to measure

A single speed test tells you very little. These four together tell you a lot.

**Speed.** Run a test next to the main box, then in the bad room, then on a cable if you can. Good on a cable and bad on Wi-Fi means the problem is inside your home. Try a few different hours. My plan is 400 Mbps down and 50 up, and that evening I measured 411 and 58. Windows also shows a link speed, 1,201 Mbps for me. That is the radio's maximum, and real downloads are always slower.

**Delay.** This is how long a small message takes to come back, in milliseconds. Measure it when the network is quiet, then during a big download. If it jumps from 20 to several hundred, calls and games will stutter even with a fast plan.

**Signal.** It is a negative number in dBm, and closer to zero is better. As a rule of thumb, −50 is strong, −67 is fine for video calls, and below −75 you can expect trouble.

**Noise.** Your neighbours' Wi-Fi shares the same air. The gap between your signal and the background noise matters more than the signal alone. [NetSpot's scale](https://www.netspotapp.com/help/what-is-the-signal-to-noise/) calls 25 dB or more good.

From the living room, my PC heard 113 Wi-Fi radios, and 105 of them belonged to neighbours. These are the channels people use most:

| Channel | Neighbours' radios |
| --- | --- |
| 2.4 GHz, channel 1 | 10 |
| 2.4 GHz, channel 6 | 14 |
| 2.4 GHz, channel 11 | 12 |
| 5 GHz, channels 36 to 48 | 15 |
| 5 GHz, channels 149 to 161 | 36 |

On Windows, these two commands show your own link and everything around you. Windows may ask you to allow location access first.

```powershell
netsh wlan show interfaces
netsh wlan show networks mode=bssid
```

On a Mac, hold Option, click the Wi-Fi icon and open [Wireless Diagnostics](https://support.apple.com/guide/mac-help/use-wireless-diagnostics-mchlf4de377f/mac).

### Two kinds of map

A **network map** shows what is connected. Your router's app or web page usually has one, and [Nmap](https://nmap.org/) can make the list from a computer. Use it to spot a device you don't recognize. Only scan a network that is yours.

A **heat map** shows where the signal is good. You load a floor plan in an app such as [NetSpot](https://www.netspotapp.com/), walk around, and click where you are standing. It is the clearest way to choose where the second box goes. Check which edition includes it before you pay. For a small home, a sheet of paper with the signal written in each room does the job.

### My home, audited with NetLens

[NetLens](https://play.google.com/store/apps/details?id=com.netlens) is an Android app that needs no floor plan. You hold the phone in front of you and walk. The camera follows your movement, so each reading lands in the right place and the map fills in as you go. It needs a phone that supports ARCore, Google's augmented reality service.

I scanned two spots at home in August. The app took 75 readings and heard 119 different network names. This is what they say:

| What I checked | What the scans show | Verdict |
| --- | --- | --- |
| Can the phone always hear my network? | Yes, in 75 readings out of 75 | Good |
| Is 2.4 GHz crowded? | Two other networks reach −49 dBm, the level NetLens calls excellent | Weak point |
| Do neighbours use tidy channels? | Two of the six 2.4 GHz readings are on channels 3 and 9, which overlap the usual 1, 6 and 11 | Weak point |
| Is 5 GHz quieter? | The four readings I have are between −79 and −90 dBm, poor or dead for NetLens | Good |
| How strong is my own signal? | Not in the free export. My PC gives it: −58 dBm on channel 36 | Fine for video calls |

A strong neighbour is bad news and a weak one is good news, because everyone shares the same air. So the plan is simple:

1. Put the PC, the TV and the console on 5 GHz.
2. Leave 2.4 GHz to the small devices, on channel 1, 6 or 11 and 20 MHz wide.
3. Walk through each room with the app before moving a box.

Take your time when you scan. Each reading of mine heard between 22 and 40 networks, and new ones kept appearing for two minutes:

{{< try "scanlong" >}}

These scans have a limit. The free version of NetLens gives the signal for the first ten lines of an export only, and the paid one unlocks the rest. That is why the signal and channel rows above rest on ten readings. An export also lists your neighbours' network names, so remove them before you share it or give it to an assistant.

### Read the number, not the colour

NetLens comes with an example map of a floor of about 118 m², built from 2,880 readings. It is a good one to practise on, because its colours are easy to misread:

{{< try "heatscale" >}}

The colours were stretched to fit that house, so everything below −51 dBm turns red. Its weakest point is −60, which is still better than the −67 needed for a video call. Before you buy a second box because of a red corner, tap it and read the number.

## Which box went silent?

This helped me more than anything else. Ping every step at the same time, and look for the first one that stops answering. Tick what still answers at your place:

{{< try "wifipath" >}}

Crashes rarely happen while you are watching, so record them. This Windows script checks four addresses about every five seconds and writes the result to a file. Replace the first three with your own. The router's address is the "default gateway" in `ipconfig`, and the second box's is usually in the router's app.

```powershell
$checks = [ordered]@{
  Router    = '192.168.1.1'
  SecondBox = '192.168.1.2'
  Modem     = '192.168.100.1'
  Internet  = '1.1.1.1'
}
$file = 'wifi-log.csv'
'Time,' + ($checks.Keys -join ',') | Set-Content $file
while ($true) {
  $row = foreach ($ip in $checks.Values) {
    try { $r = [Net.NetworkInformation.Ping]::new().Send($ip, 1000) } catch { $r = $null }
    if ($r.Status -eq 'Success') { $r.RoundtripTime } else { 'lost' }
  }
  (Get-Date -Format 'yyyy-MM-dd HH:mm:ss') + ',' + ($row -join ',') | Add-Content $file
  Start-Sleep 5
}
```

Let it run for a day and stop it with Ctrl+C. Use a computer on a cable if you have one. Otherwise, a problem with that computer's own Wi-Fi looks exactly like a router crash.

Windows also remembers the past. Run `netsh wlan show wlanreport` as administrator and you get [a page with every Wi-Fi event of the last three days](https://support.microsoft.com/en-us/help/4000462). Its event logs can go back much further. Mine held almost four months.

## Let Claude do the audit

[Claude Code](https://code.claude.com/docs) is an AI assistant that can run commands on your computer, with your permission. It is good at the boring part: reading thousands of log lines, writing the recorder, repeating the same test ten times.

My first message was vague. I said the mesh kept crashing, that I didn't know why, and that I thought it was overloaded. We got there, with detours. This is what I would send today. Replace everything in brackets.

```text
Audit my home Wi-Fi and find out why it is slow or keeps dropping.

My setup
- Internet plan: [400] Mbps down, [50] Mbps up
- Modem: [model]. Router or mesh: [model, number of boxes]
- Main box is in [room], second box is in [room]
- This computer is in [room], on [Wi-Fi / cable]
- What happens: [everything drops at once, several times a day]
- What I suspect: [too many devices]. Check it, don't assume it.

Step 1: look only. Change nothing.
- Draw the path from this computer to the internet: each box, its address, its job.
- List the connected devices and point out any I should identify.
- Read this computer's Wi-Fi history. Show drops by hour and by length.
- Measure signal, channel, nearby networks, speed, and delay when idle and under load.

Step 2: record.
- Write a small script that pings each box, the modem and the internet every
  5 seconds and saves a CSV file with exact times.
- After a drop, tell me which step went silent first.

Step 3: test one setting at a time.
- Tell me what you want to change, why, and how to undo it. Wait for my yes.
- Measure before, after, and after switching back. Repeat each test.
- Throw out failed tests and say so.

Rules
- Only touch my own network.
- Never ask for my passwords. I will log in to the router myself.
- No firmware update, factory reset or purchase without asking me.
- Leave network names, device addresses and my public IP out of the report.

Finish with a table: what you found, the proof, how sure you are, and what to do
next. Keep facts and guesses apart.
```

No Claude Code? Run the commands and the recorder yourself, then give the results to any assistant with the same prompt. Remove network names and addresses first.

Three habits made the difference:

- **Log in yourself.** Type the router's password on its own page, never in the chat.
- **Ask for proof.** Overload was my theory, and the numbers didn't support it. Only 14 devices were connected, and about half an hour after a crash the main box was using 9% of its processor and 40% of its memory.
- **Switch it back.** If the problem follows a setting both ways, you have found a cause.

## The settings with strange names

**QoS** means quality of service. The router shares out your connection so that one download can't block a call. To do that, it needs to know your real speed, and a wrong number becomes a speed limit. Mine was set to 20 Mbps up on a 50 Mbps plan.

| Test, in order | Upload |
| --- | --- |
| Limit on, first three tests | 52, 55 and 56 Mbps |
| Limit off | 57 and 56 Mbps |
| Limit on again | 21 and 21 Mbps |
| Limit off again | 58 and 54 Mbps |

The first line nearly fooled us, because the limit was listed as on and did nothing. Switching it off and on again exposed it. There is a cost, though. Without the limit, the worst delays during a big download rose from about 87 to 150 milliseconds. If your calls stutter, keep QoS and correct the number. [OpenWrt's guide](https://openwrt.org/docs/guide-user/network/traffic-shaping/sqm) suggests starting at about 90% of the speed you measure.

**Beamforming** makes the box concentrate its signal toward your device, a bit like cupping your hands around your mouth. It usually helps phones and laptops. Some smart home devices handle it badly, and [TP-Link suggests turning it off](https://www.tp-link.com/us/support/faq/4420/) if a device keeps disconnecting. My upload was 57 Mbps with it and 60 without, which is no real difference.

**Fast Roaming** helps a phone change boxes quickly. Some simpler devices refuse to connect when it is on.

**2.4 and 5 GHz** are the two bands most routers offer. 2.4 GHz reaches further, but it is slower and more crowded. 5 GHz is fast at short range. In the living room, a message to the main box took about 3 milliseconds on 5 GHz and 14 to 34 on 2.4. My PC kept jumping between the two, 14 times in 30 minutes, until I turned off 2.4 GHz on the PC.

**Channel and width.** On 2.4 GHz, choose channel 1, 6 or 11, because the ones in between overlap their neighbours. Keep the width at 20 MHz there, as [Apple also recommends](https://support.apple.com/en-us/102766). On 5 GHz, automatic is fine for most homes. I compared two channels and the difference was too small to matter.

## What we found at my place

I was convinced it dropped at 4 and 11 every day. Here are the 259 drops my PC had logged since September.

{{< try "wifidrops" >}}

The tall bar matches a nightly restart built into the Deco's settings. The rest has no favourite hour. The five crashes we caught do share something, though. They all began within 10 seconds of a 10-minute mark:

| Crash | Box | Distance from the mark | Silent for |
| --- | --- | --- | --- |
| Dec 23, 10:20 AM | Main | 4 seconds before | At least 1 min |
| Dec 23, 12:50 PM | Main | 8 seconds before | About 1 min 45 s |
| Dec 23, 9:10 PM | Main | 3 seconds before | About 2 min |
| Dec 24, 12:30 AM | Bedroom | 5 seconds before | About 2 min 10 s |
| Dec 24, 8:00 AM | Bedroom | 1 second after | About 2 min 35 s |

The modem had been running for 26 days, right through the first two crashes, so I ruled it out. The bedroom box's log shows it losing the main one at those same moments, so it wasn't only my PC.

Both boxes run the same software. My best guess is that something in it runs every 10 minutes and sometimes brings the box down. I can't prove it, because the main box erases its log when it restarts. I also haven't read the bedroom box's log for its own two outages, so those could be a lost wireless link instead.

I turned off the upload limit, Fast Roaming and Beamforming, and picked fixed channels. Six hours later, the main box crashed again. Changing settings gave me my speed back. It didn't cure the crashes.

## What to buy, and in what order

Start with the cheapest thing that fits what you measured.

| What you measured | What to try first |
| --- | --- |
| Slow on a cable too | Call your provider, because new Wi-Fi won't help |
| Good near the box, bad in one room | Move the box, then add an access point or a mesh box |
| Bad only behind the second box | Run an Ethernet cable between the boxes |
| Fast, but calls stutter during downloads | Correct QoS, then look for a router with smart queue management (SQM) |
| A box freezes or restarts | Update its software, then use the warranty |
| Your router no longer gets updates | Replace it |

If you do need new equipment:

- **One good router** is enough for a small home. Put it in the middle, not in a closet.
- **A cabled access point** beats a wireless mesh box, if you can run the cable.
- **For a wireless mesh, look for three bands.** The boxes then have more room to talk to each other. [Mine has two](https://www.tp-link.com/us/home-networking/deco/deco-x10/), and its link shares them with my devices.
- **Wi-Fi 6 is plenty for a 400 Mbps plan.** Wi-Fi 7 makes more sense with a much faster plan and recent devices. Read the box, because some Wi-Fi 7 models leave out the 6 GHz band.
- **Check for Ethernet ports** on every box, how long the maker promises updates, and the return policy. Do your tests at home before that period ends.

I'm not buying anything yet. TP-Link has newer software for the X10, but its page for my region doesn't offer it, and the update can't be undone. If I install it, the bedroom box goes first, because fewer devices depend on it. If that fails, I have times and logs to back up a replacement request.

## If you only have 20 minutes

1. Test your speed beside the main box, then in the worst room.
2. Compare the QoS numbers in your router's app with your plan.
3. Check the signal between your mesh boxes, and move one if it is weak.
4. Start the recorder and leave it on until the next drop.
5. Save the router's log if you can, before a restart erases it.

After that, change one thing at a time. If you like this kind of tinkering, [my homelab story]({{< ref "/posts/home-networking-evolution/index.md" >}}) is where mine started. I have also used Claude Code to [bring my TV's setup back]({{< ref "/posts/lg-tv-chromecast-setup/index.md" >}}) and to [copy my game saves from the Xbox cloud]({{< ref "/posts/xbox-gta-6-saves-to-pc/index.md" >}}).
