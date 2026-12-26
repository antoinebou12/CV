# How I copied my GTA 6 saves from Xbox to my PC

> A read-only copy of my GTA 6 saves, from the Xbox cloud to my PC, with no USB stick or console hacking, and how I checked that nothing changed.

- HTML page: https://antoineboucher.info/CV/blog/posts/xbox-gta-6-saves-to-pc/
- Language: en
- Translation (fr): https://antoineboucher.info/CV/blog/fr/posts/xbox-gta-6-saves-to-pc/index.md
- Published: 2026-12-24
- Updated: 2026-12-24
- Tags: Xbox, GTA 6, PowerShell, Open Source, Claude Code
- Author: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)



I wanted to move my GTA 6 game from my Xbox to VODKA, an unofficial way to run it on a PC, and for that I needed my save. I pointed Claude Code at two open-source projects, [Save Garage](https://github.com/NotHGM/save-garage) and [GTA 6 Save to Anything](https://github.com/Noamb15/gta6-save-to-anything), and had it work out where my save was and download it. It took no USB stick and no console hacking: the saves were already in the Xbox cloud, and the Xbox app on my PC could reach them.

## What I got

Four story saves came down, plus my game settings and player profile: 12 files, about 2.5 MB in total.

| Save | Title in the load menu | Progress | Saved on | Name in the Xbox cloud |
| --- | --- | --- | --- | --- |
| Slot 3 | Party Hard | 74.2% | Dec 21, 2026 | `SARC0002` |
| Autosave | Party Hard | 74.2% | Dec 21, 2026 | `SARC0015` |
| Slot 2 | Bricked Up | 66.3% | Dec 9, 2026 | `SARC0001` |
| Slot 1 | Lab Fees | 4.9% | Nov 18, 2026 | `SARC0000` |

The names look cryptic, but the pattern is simple: slot numbers start at zero, and 15 is the autosave.

## Where the saves were

The Xbox uploads a copy of your saves to Microsoft's cloud, so you can pick up your game on another console. That cloud copy is the one I downloaded. Nothing was read from the console itself.

Each save is stored as a small bundle of two files: `Save Game Data`, which holds the progress, and `Save Game Header`, a short label of 296 bytes. They belong together, so I kept them in pairs.

## How the copy worked

1. **Use the sign-in that was already there.** I was signed in to the Xbox app on my PC. Save Garage's helper script runs inside that app and lets it sign each request, so I didn't have to give it a password.
2. **Find the game.** The script looked through my Xbox game history for GTA 6 and its ID, `7952987A`.
3. **List the saves.** The cloud answered with six items: four story saves, the settings and the player profile.
4. **Download and check them.** Each saved file was checked against a fingerprint (a SHA-256 hash) taken as it downloaded, to catch any damage.
5. **Make them easy to use.** Each save went into a Desktop folder named after its slot, title, progress and date, and every file was marked read-only. A zip holds the same saves for use in other tools.

The first and fourth steps hide a small relay. The script that wants the file never talks to the cloud itself:

**One file, from the cloud to my PC**

```text
actors: Script | Helper | Xbox app | Xbox cloud
Script -> Helper: GET this file
Helper -> Helper: Checks that the word is allowed
Helper -> Xbox app: Sign this request for me
Xbox app --> Helper: A signature, never my password
Helper -> Xbox cloud: The signed request
Xbox cloud --> Helper: The file
Helper --> Script: The file
Script -> Script: Takes its fingerprint and saves it
```

## Keeping it read-only

Save Garage can also send edited saves back to the Xbox, and I didn't want that to be possible even by accident. So Claude ran a separate copy of its download code with one line changed.

The original line allows reading, writing and deleting:

```powershell
if ($method -notin @('GET', 'POST', 'PUT', 'DELETE')) { throw 'Unsupported broker HTTP method' }
```

The changed line allows reading only:

```powershell
if ($method -cne 'GET') { throw 'READ-ONLY: only GET is permitted' }
```

`GET` is the web's word for "show me this", and `PUT` for "store this here". Anything other than `GET` now stops with an error. A second check in the download script did the same job, in case the first one failed.

Here is a pretend cloud to try both lines on. Copy a save, replace it, then switch to the changed line and try again.

`PUT` is the one to worry about: it takes the place of the save that was there. [The line that follows this check](https://github.com/NotHGM/save-garage/blob/main/engine/xbox_cloud/windows/native_storage_broker.ps1) in Save Garage already limits `DELETE` to giving back a lock, the sign it leaves on the cloud while it works there.

## How I know nothing changed

- **Only reads were sent.** The download took 28 requests, and all 28 were `GET`.
- **The cloud looked the same afterwards.** A second listing showed the same six items with the same versions, sizes and dates. Microsoft gives each file a version stamp that changes when the file is written, so matching stamps mean nobody wrote to it.
- **The copies are exact.** Every save file in the Desktop folder matches the download, byte for byte.

## How to do it yourself

You don't need my modified version: Save Garage has a download button of its own. These steps come from [its guide](https://github.com/NotHGM/save-garage#xbox-cloud-saves-on-windows). I used its code directly, not the app. You need Windows 10 or 11.

1. On the Xbox, save, close GTA 6 and give it time to sync.
2. On the PC, sign in to the Xbox app with the account you play on.
3. Get Save Garage from its [official releases page](https://github.com/NotHGM/save-garage/releases). It also needs a key file, which it offers to download.
4. Choose **Xbox Series X|S**, read the notes and tick the box that says it is experimental, then choose **Check Xbox account** and **Use this account**.
5. Click **Download saves**. **Save timestamped backup** then copies them to a folder you choose.
6. Stop there. **Send to Xbox** replaces the saves in the cloud, so leave it alone if you only want a copy.

## Good to know

- **It's a snapshot.** Anything you play later isn't in the copy until you download again.
- **It's unofficial.** Microsoft doesn't offer this access to other apps, and Save Garage warns that it could stop working at any time.
- **I haven't loaded these copies in a game.** I know they're identical to the cloud saves, which isn't the same as testing them.
- **There is no VODKA link here.** GitHub blocked its repository on December 22, 2026, after a [takedown notice from Take-Two](https://github.com/github/dmca/blob/master/2026/12/2026-12-22-take-two.md), the owner of Rockstar Games. The notice says these projects rely on console copies of the game that were shared without permission. Copying your own saves doesn't need any of that.

## Credits

[Save Garage](https://github.com/NotHGM/save-garage) is free, open source (GPL-3.0) and made by NotHGM. Its Xbox cloud support [came from LotteWS](https://github.com/NotHGM/save-garage/pull/120). The zip follows the backup layout of [GTA 6 Save to Anything](https://github.com/Noamb15/gta6-save-to-anything) by Noamb15.

For two other jobs done with Claude Code, see [how I measured my home Wi-Fi](https://antoineboucher.info/CV/blog/posts/home-wifi-audit-with-claude/) and [how I got my TV's setup back](https://antoineboucher.info/CV/blog/posts/lg-tv-chromecast-setup/).

