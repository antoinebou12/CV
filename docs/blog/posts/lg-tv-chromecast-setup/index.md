# The night my LG TV erased its own home screen

> A rooted LG TV deleted my custom launcher overnight. How I found the timer behind it, made the setup survive a reboot, and tuned a Chromecast too.

- HTML page: https://antoineboucher.info/CV/blog/posts/lg-tv-chromecast-setup/
- Language: en
- Translation (fr): https://antoineboucher.info/CV/blog/fr/posts/lg-tv-chromecast-setup/index.md
- Published: 2026-12-24
- Updated: 2026-12-24
- Tags: LG WebOS, Chromecast, Homebrew, Claude Code
- Author: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)



I like my TVs plain: a clean home screen, the five apps I actually use, no ads. I had that on my LG, until I turned it on one evening and everything I had set up was gone. This is how I found out what had deleted it, how I made sure a reboot brings it back, and what I changed on my Chromecast while I was at it. I did all of it with Claude Code.

## The home screen I wanted

The TV is an LG 50UN7000, and it is rooted. Rooting means getting administrator rights on a device you own, so that you can install software its maker did not plan for. Mine starts on a launcher built on [CleanYourTV](https://github.com/lasharor/cleanyourtv-WebOS) instead of LG's own home page.

![TV home screen on a dark background. The time, date and picture settings are at the top, followed by Netflix, YouTube, Disney+, Prime Video and Spotify, two shows to continue, and three HDMI inputs, one of them named Game console](https://antoineboucher.info/CV/blog/posts/lg-tv-chromecast-setup/images/lg-tv-launcher.png "The LG home screen after a full reboot. It came back like this by itself.")

Netflix, YouTube, Disney+, Prime Video and Spotify get the big tiles. Above them, small icons show the Wi-Fi, the volume, the brightness, and the picture and sound modes. They are only there to be glanced at.

The other two rows fill themselves in. Continue Watching follows what is being watched, for each profile. The inputs row detects what is plugged into each HDMI port and names it, which is how my console became "Game console" without my typing anything. All of it is read from the TV, so there is no list for me to maintain.

AirPlay and casting still work. Ads and tracking are blocked in the background, and the streaming apps themselves are untouched.

## Back to stock

Then came the evening when the TV started on LG's home page. The launcher was gone, and so were the app rows, as if I had never installed anything. Restarting it changed nothing.

The cause is a trap that other people with a rooted LG TV could fall into. Homebrew, the software made by hobbyists for these TVs, is installed in a folder called `/media/developer`. That folder belongs to LG's Developer Mode app, which is meant for people testing their own apps, and Developer Mode runs on a timer of [1,000 hours](https://www.webosbrew.org/devmode), a little under six weeks. When the session expires, webOS does more than turn the developer features off. It deletes the whole folder.

My launcher was in there. So was the [Homebrew Channel](https://github.com/webosbrew/webos-homebrew-channel), the program that restores root each time the TV starts.

*Diagram: Before the repair. The tool that could have brought the launcher back was in the folder that got deleted.*

That explains why restarting did not help. The repair tool had been erased along with the thing it was supposed to repair.

The timer is easy to underestimate, because nothing happens for weeks. Move the days forward.

Extending the session works, and it turns the TV into a chore with a deadline. The repair below is the version where the days stop counting.

## Getting it back, for good this time

The repair took three steps:

1. **Root the TV again.** I used [pwnLG](https://github.com/switchboy/pwnLG), which relies on an exploit called SlopBro and reinstalls the Homebrew Channel. My only manual step was to accept a connection request on the TV.
2. **Take root off the timer.** The TV keeps a small marker that says Developer Mode is on. That marker is now a permanent item owned by the administrator account, so there is no countdown behind it.
3. **Uninstall the Developer Mode app.** Without the app there is no session left to expire, and so nothing to trigger the deletion.

I also closed a few doors. Remote access works only with an SSH key, telnet is off, and LG's automatic firmware updates are blocked, because an update could quietly remove root.

Then I did the test that mattered: a full reboot, with nothing plugged in and nobody touching the remote. The launcher came back as the home page. So did Continue Watching, the inputs, the status icons, root access and the ad blocking.

## A tune-up for the Chromecast

The Chromecast with Google TV had not lost anything. It only carried things I did not use, like YouTube Music and a web browser, and it had no shortcuts at the top. Claude Code worked on it through the debugging connection that Android devices offer.

![Chromecast home screen in French with a very large clock, six apps including YouTube Music and a browser called BrowseHere, and buttons for the Play Store, the settings and adding an app](https://antoineboucher.info/CV/blog/posts/lg-tv-chromecast-setup/images/chromecast-before.png "Before: a huge clock, two apps I do not use and no shortcuts.")

![Chromecast home screen in French. YouTube, Prime Video, Disney+, Netflix and Spotify are in the first row, five titles to continue in the second, and shortcuts to Gemini, the account and the settings at the top right](https://antoineboucher.info/CV/blog/posts/lg-tv-chromecast-setup/images/chromecast-after.png "After: my five apps, what I was watching, and the shortcuts at the top right.")

It now has the same five apps as the LG. Everything else I could do without was uninstalled, except Moonlight and Steam Link, which I use to stream games from my PC. (I also [worked on a Moonlight client for the Switch](https://antoineboucher.info/CV/blog/posts/artemis-switch-frame-pacing/).) The top row gained small icons for Gemini, my account and the settings.

The less visible part was the background. Many apps were allowed to start with the device and stay in memory, so I stopped the ones that had no reason to run. We measured how long apps took to open from cold, the free memory and the processor load, before and after. Afterwards there was more memory free at rest, and apps opened faster. Once finished, I turned the debugging access off again.

## Doing it yourself, with Claude Code

Everything here is homebrew for devices you own, and all of it is public. If you want to try the same thing, here is the shape of what I did. Read each tool's own code and instructions first, only touch hardware you own, and never let anything write to the TV's system partitions, because that can break it for good.

Before anything, put all three on the same Wi-Fi: the LG TV, the Chromecast, and the computer running Claude Code. If they are on different networks, the computer cannot reach the devices.

My first prompt was always the same, so I never had to read an address off the TV:

```text
Find my LG TV on the local network and tell me its IP address.
Don't change anything on it yet.
```

### The LG TV, step by step

A few things have to be done on the TV, because they are not Claude's to do. The community's [Developer Mode guide](https://www.webosbrew.org/devmode) covers them in detail; the short version is:

1. Open the **LG Content Store**, search for **Developer Mode**, and install the **Developer Mode** app.
2. Launch it, sign in with a free LG developer account, turn **Dev Mode Status** on, and let the TV restart.
3. Open the app again, confirm **Dev Mode Status** is on, and enable **Key Server**. Note the IP address and the passphrase it shows.

Back at the computer, I had Claude Code do the rooting and, in the same prompt, make it last. The "so it survives a reboot" part is the whole point: that is exactly what was missing the night the TV erased itself.

```text
Root this LG webOS TV with pwnLG, using the IP and passphrase I gave you.
Make root permanent so it still works after a reboot, then walk me through
uninstalling the Developer Mode app before the first restart.
I'll accept the pairing prompt on the TV.
```

The one manual moment is a pairing request that appears on the screen. I accepted it with the remote, and the rest ran from the computer.

### The Chromecast, step by step

The Chromecast is easier, because Google TV has a built-in debugging connection. Menu names move a little between versions, but it is close to this (Android's [developer-options guide](https://developer.android.com/studio/debug/dev-options) is the reference):

1. **Settings > System > About**, then tap **Android TV OS build** seven times, until it says you are a developer.
2. **Settings > System > Developer options**, and turn on **USB debugging**.
3. The IP address is under **Settings > Network & Internet**, next to your Wi-Fi.

After that I just said what I wanted, one prompt at a time, and asked for a screenshot each time so I could see the result on the computer without getting up:

```text
Connect to my Chromecast over ADB at its IP. List the installed apps, then
remove everything except YouTube, Netflix, Disney+, Prime Video, Spotify,
Moonlight and Steam Link. Stop the apps that launch themselves on boot.
```

```text
Add shortcuts for Gemini, my account and Settings to the top row,
then take a screenshot of the home screen so I can check it.
```

The first connection pops an **Allow USB debugging?** box on the TV; I accepted it, the same way as the LG pairing prompt. Asking for a screenshot after each change turned the whole thing into a loop: see it, change the next prompt, see it again. The before-and-after pictures above came straight out of that.

## What I would tell someone with a rooted LG

**Do not put the Developer Mode app back.** Its timer is what erased my setup, and root no longer needs it. The pwnLG instructions do use the app while rooting, then have you remove it before the first reboot. Do not skip that step.

*Diagram: The app is needed at the start and harmful at the end. The reboot in the middle is where the order counts.*

**Installed does not mean permanent.** Anything in `/media/developer` lasts only as long as whatever is in charge of that folder allows.

**Reboot before you call it done.** "It should come back" is a guess. I only believed it after watching it happen.

**Keep a copy somewhere else.** The home page, the icons and the Continue Watching add-on are also saved on my computer. If the TV loses everything again, I run the root tool, accept the request on the screen and send the files back.

The names to know, if you go looking: [webosbrew.org](https://www.webosbrew.org/) is the community hub for LG homebrew, and [Can I RootMyTV](https://cani.rootmy.tv/) tells you which methods work on your model. The best-known primer is [RootMyTV](https://github.com/RootMyTV/RootMyTV.github.io); it explains the subject well, but LG has patched the flaws it used, so it is unlikely to work on firmware newer than mid-2022.

