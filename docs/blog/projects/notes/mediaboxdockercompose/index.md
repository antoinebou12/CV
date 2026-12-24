# MediaBoxDockerCompose: a home media server in one file

> A Docker Compose file that starts a home media server with library managers, players and admin tools, for someone running it on their own machine.

- HTML page: https://antoineboucher.info/CV/blog/projects/notes/mediaboxdockercompose/
- Language: en
- Translation (fr): https://antoineboucher.info/CV/blog/fr/projects/notes/mediaboxdockercompose/index.md
- Published: 2026-10-23
- Updated: 2026-12-24
- Author: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Repository: https://github.com/antoinebou12/MediaBoxDockerCompose
- Created: 2020-05-02. Last activity: 2023-09-19
- Commits: 41. Stars: 11. License: MIT
- Languages: 



## Two dozen programs, one command

A home media server is rarely one program. One plays the library, another organizes series, a third handles subtitles, a fourth shows how busy the machine is. Installing each by hand means twenty sets of dependencies and twenty ways to update.

Docker puts each program in its own box, called a container, with everything it needs inside. Compose is the list of boxes: which image to run, which folders to share and which ports to open. This repository is that list, so `docker-compose up -d` starts the whole set. Use it with media you have the right to keep.

## What is in the box

| Role | Services |
| --- | --- |
| Library managers | Sonarr (series), Radarr (movies), Lidarr (music), Readarr (books), Bazarr (subtitles), Whisparr, CouchPotato |
| Indexers and download clients | Jackett, Prowlarr, NZBHydra2, Deluge, NZBGet |
| Players and requests | Plex, Jellyfin, Ombi, Jellyseerr, Tautulli |
| Library tools | Tdarr (conversion), Stash (organizer) |
| Administration | Netdata, FileBrowser, Dashmachine |
| Optional files | Portainer, Samba, WireGuard under `extra/`, a Whisper speech-to-text service |

The file collects ready-made images, mostly from LinuxServer and Hotio. My part is the wiring: the folders, ports, users and the reverse proxy configuration. It is a personal setup, last changed in 2023, and some of these projects have moved on or stopped since.

## The wiring

*Diagram: Every arrow that ends in the folder is a volume mount. The folder is what turns separate containers into one system.*

## One disk folder, several names

A container cannot see your disk unless a folder is mounted into it, and it may see that folder under another name. Think of one room with a different sign on each door.

*Diagram: Three containers, three names, the same files on the host. A wrong mount is the usual reason a file exists for one app and not for the next.*

**From a request to the screen**

```text
actors: You | Ombi | Radarr | Download client | Plex
You -> Ombi: Ask for a title
Ombi -> Radarr: Adds it to the wanted list
Radarr -> Download client: Hands over the job
Download client -> Download client: Saves into `downloads`
Radarr -> Radarr: Renames and files it under `movies`
Plex -> Plex: Finds the new file
You -> Plex: Press play
```

These links are not in the Compose file. You make them once in each app's web page, giving addresses and access keys.

## Reading one service

[docker-compose.yml](https://github.com/antoinebou12/MediaBoxDockerCompose/blob/57d930a836819f7fd3a3421ee5ece5efe3e41778/docker-compose.yml#L76-L90)

```yaml
radarr:
    container_name: radarr
    image: 'linuxserver/radarr:latest'
    restart: unless-stopped
    ports:
        - '7878:7878'
    environment:
        - 'PUID=${PUID}'
        - 'PGID=${PGID}'
        - 'TZ=${TZ}'
    volumes:
        - '/etc/localtime:/etc/localtime:ro'
        - '${ROOT}/config/radarr:/config'
        - '${ROOT}/complete/movies:/movies'
        - '${ROOT}/downloads:/downloads'
```

- Lines 2-3: Which container, from which image. `latest` follows new releases, so an update can surprise you.
- Lines 4: Restarts after a crash or a reboot, unless you stopped it.
- Lines 5-6: `host:container`. Opens Radarr's web page to your network.
- Lines 7-10: The user and group that own the files it writes, and the time zone, all from `.env`.
- Lines 12-15: The mounts: clock (read-only), its settings, the movie library and the download folder.

Because `/movies` and `/downloads` are two separate mounts, Linux cannot hard-link a file from one to the other, so filing a movie means copying it. Mounting one common parent folder avoids that.

### Change it yourself: one mount instead of two

A hard link is a second name for the same file. With one, a 20 GB movie stays in the download folder and appears in the library, and the disk still holds 20 GB. With a copy it holds 40.

In both Radarr and the download program, replace the separate mounts by the parent:

```yaml
    volumes:
        - '${ROOT}/config/radarr:/config'
        - '${ROOT}:/data'
```

Then correct the folders in the settings of each program, since the old names are gone:

| Program | Folder | Before | After |
| --- | --- | --- | --- |
| Deluge | Finished downloads | `/downloads` | `/data/downloads` |
| Radarr | Library | `/movies` | `/data/complete/movies` |

Both must use the same name for the same folder, because Deluge tells Radarr where a file is and Radarr takes it at its word. The price is that each program can now see everything under `ROOT`, the other services' settings included. I have not tested this change on this project. Try it with one small file first.

Here is the same film with both arrangements. Pick one, then delete one of the two names and watch the disk.

With a link, deleting a file can free nothing at all, because the space comes back only with the last name. If a disk stays full after a cleanup, look for the other name.

## Watching the machine

Most services only need their folders. A monitoring tool needs to look at the host itself.

[docker-compose.yml](https://github.com/antoinebou12/MediaBoxDockerCompose/blob/57d930a836819f7fd3a3421ee5ece5efe3e41778/docker-compose.yml#L248-L258)

```yaml
ports:
    - '19999:19999'
cap_add:
    - SYS_PTRACE
security_opt:
    - 'apparmor:unconfined'
volumes:
    - '/etc/passwd:/host/etc/passwd:ro'
    - '/etc/group:/host/etc/group:ro'
    - '/proc:/host/proc:ro'
    - '/sys:/host/sys:ro'
```

- Lines 1-2: The dashboard port.
- Lines 3-4: Lets Netdata inspect other processes.
- Lines 5-6: Turns off the AppArmor safety profile for this container.
- Lines 7-11: Read-only views of the host's users, processes and hardware.

Read-only still means readable: the dashboard shows a lot about the machine to anyone who opens it.

## Run it

You need Linux, Docker and Compose. Edit `.env` first: `ROOT` is where everything is stored, `PUID` and `PGID` are your user's numbers from `id`, `TZ` is your time zone.

```bash
git clone https://github.com/antoinebou12/MediaBoxDockerCompose
cd MediaBoxDockerCompose
touch /media/MediaBox/config/filebrowser/database.db
docker compose config
docker compose up -d
```

I did not run these for this page. The `touch` line creates the FileBrowser database file first (adjust the path to your `ROOT`); otherwise Docker makes a folder with that name. `docker compose config` checks the file without starting anything. Starting a few services at a time is easier to debug.

## Access and what to change first

| Grant | Who has it | Why it matters |
| --- | --- | --- |
| Published ports on all interfaces | Most services | Plain HTTP, reachable by your whole network |
| Host network | Deluge, NZBGet, Bazarr | They use the machine's network directly, with every port they open |
| The whole `ROOT` folder | FileBrowser | It can change or delete everything, settings included |
| Extra inspection rights | Netdata | See above |
| Docker socket | Portainer (extra) | In practice, full control of the host |
| Network administration | WireGuard (extra) | It creates a VPN interface |
| Guest read and write share | Samba (extra) | No password needed to change files |

Change every default password on first start, and replace the ones written in the repository's sample files. Do not forward these ports on your router. For remote access, a VPN is the safer door.

## Rough edges

- The Caddy file, a reverse proxy that gives each service a subdomain with a password, is not started by Compose. It uses rate limit and cache directives that a standard Caddy build does not include.
- The Caddy file points Tautulli at port 8181 while Compose publishes it on 8063, and the README gives another NZBGet port than the proxy uses.
- Jellyseerr is mapped to port 8097 inside the container; its usual port is 5055, so I expect this one to need a fix.
- Among the extras, Portainer collides with Whisper on port 9000 and with WireGuard on port 8000.

For a fresh setup with an install script, see [another-install-script](https://github.com/antoinebou12/another-install-script).


