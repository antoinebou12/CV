# another-install-script: set up a server from a menu

> A Bash menu that installs base tools, Docker and self-hosted services on a personal Linux server, for people tired of repeating the same setup.

- HTML page: https://antoineboucher.info/CV/blog/projects/notes/another-install-script/
- Language: en
- Translation (fr): https://antoineboucher.info/CV/blog/fr/projects/notes/another-install-script/index.md
- Published: 2026-10-23
- Updated: 2026-12-30
- Author: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Repository: https://github.com/antoinebou12/another-install-script
- Created: 2020-01-10. Last activity: 2026-12-09
- Commits: 87. Stars: 3. License: GPL-3.0
- Languages: Shell 94%, Dockerfile 3%, Python 3%



## A new server, again

The README tells how it began: I had just bought a virtual server to host TeamSpeak and Minecraft, browsed the self-hosting community and found many services that Docker can install. Each needed its own commands. This project turns them into check boxes.

You pick what you want in a text window that works over SSH, and the script does the typing. It suits a Linux user who wants to try services quickly on a machine they can afford to wipe.

![Text menu in a terminal: Installation, Add Extra, Uninstall, Help, Exit](https://antoineboucher.info/CV/blog/projects/notes/another-install-script/images/menu.webp "The menu, driven with the arrow keys.")

![List of containers to tick in a terminal, from cloud-torrent to komga](https://antoineboucher.info/CV/blog/projects/notes/another-install-script/images/containers.webp "Ticking the services to install.")

## What it offers

| Menu entry | What happens |
| --- | --- |
| Installation | Base packages, Docker and Compose, plus options such as Cockpit, a desktop, Ansible, Dokku or Vagrant |
| Add Container | A checklist of self-hosted services |
| Remove Container | Stops and removes the chosen ones |
| Uninstall, Backup | Both run `uninstall.sh`; the backup code is not wired to the menu yet |

The menu offers 82 services: password manager, Git servers, notes, media players, monitoring, chat and more. The README calls the project a work in progress, tested only on Ubuntu 18.04.

## The first run

*Diagram: The path through the Installation entry. Choosing Docker leads straight on to the service list.*

**Adding one service**

```text
actors: You | Menu | Service folder | Docker | Firewall
You -> Menu: Tick a service
Menu -> Service folder: Loads its script
Menu -> Service folder: Calls its create function
Service folder -> Docker: `docker-compose up -d`
Docker --> You: Container running
Menu -> Firewall: Allows the ports from `config.yml`
```

## One folder per service

*Diagram: The menu knows nothing about any single service. Everything specific lives in that service's folder.*

This convention is the key idea. A new service is a folder with a Compose file and a short script that defines `create_docker_name` and `remove_docker_name`. The core code finds them by name, like finding a coat by the label on its hook.

[src/containers.sh](https://github.com/antoinebou12/another-install-script/blob/6e1e193260504106593f6b92bb799aacafdf0e2b/src/containers.sh#L69-L84)

```bash
local FUNC_CREATE="create_docker_"
exec_root touch /tmp/containers.txt
containers=()
mapfile -t containers <<<"$1"
for container_name in "${containers[@]}"; do
	echo "$container_name"
	print_line
	echo "$container_name" | exec_root  tee -a /tmp/containers.txt
	source "$(cd "$(dirname "${BASH_SOURCE[0]}")" >/dev/null 2>&1 && pwd)/../containers/$container_name/$container_name.sh"
	"$FUNC_CREATE""$container_name"
	print_line
done

[ -d /home/"$UDOCKER"/ ] && exec_root cp /tmp/containers.txt /home/"$UDOCKER"/config/containers.txt

manage_firewall_ports_allow_list
```

- Lines 1: Every install function starts with this prefix.
- Lines 2-4: A list in `/tmp` remembers what was chosen. The menu's answers arrive one name per line and become an array.
- Lines 8: Keeps a note of the service.
- Lines 9: Loads `containers/name/name.sh`, so its functions exist.
- Lines 10: Glues the prefix to the name and runs the result: `create_docker_sonarr`, for example.
- Lines 14-16: Copies the list into the Docker user's folder, then opens the firewall.

### Add your own service

Say you want `whoami`, a tiny web server that answers with details about the request it received. It is not in the project. Following the existing services, it takes four small pieces:

| Where | What to write | Who reads it |
| --- | --- | --- |
| `containers/whoami/docker-compose.yml` | The image `traefik/whoami` and the port `8085:80` | Docker Compose |
| `containers/whoami/whoami.sh` | `create_docker_whoami` and `remove_docker_whoami` | The loop above |
| `containers/containers.txt` | `whoami,Shows the request it received` | The menu, for its name and description |
| `config.yml`, under `containers` | `name`, `ports: [8085]` and `implemented: yes` | The menu and the firewall |

The script can be a copy of `containers/sonarr/sonarr.sh` with the name and the port changed. Forget the last row and nothing complains: the service is simply missing from the menu, because the menu skips anything not marked `implemented: yes`. This recipe comes from reading the code. I did not run it.

## Do the services get along?

Each folder was written on its own, and a server has only one port 8080. Tick the services you would like and see who arrives first.

Two separate things can go wrong. Two services may ask for the same port, and then the second one does not start. Or `config.yml`, which the firewall step reads, may list another port than the one the Compose file opens. Gitea answers on 3000, but the firewall is told about 8008.

I went through the whole menu with a script, and asked today's Docker Compose to read every file. No service was started.

*Diagram: What becomes of the 82 services offered by the menu. Passing these checks does not prove that a service works.*

| Check | Services | An example |
| --- | --- | --- |
| The menu finds no script or function of that name | 8 | `traefik` is offered, but has no folder |
| Docker Compose refuses the file | 17 | Minecraft mixes two ways of writing its variables |
| No fault found so far | 57 | Jellyfin, Sonarr, FreshRSS |

Among those 57, two groups still collide: DailyNotes and DashMachine both want port 5000, while Heimdall, Mailcow and OpenLDAP all want 8080. For eleven of the 57, the firewall list does not match the Compose file.

The repair is to change the number on the left in `ports`, for example `8081:8080`, and to write the same number in `config.yml`. A better design would read the ports from the Compose file, so the two lists could not drift apart.

## Running as root only when needed

Installing packages needs administrator rights. Most of the script asks for them one command at a time.

[src/utils.sh](https://github.com/antoinebou12/another-install-script/blob/6e1e193260504106593f6b92bb799aacafdf0e2b/src/utils.sh#L107-L121)

```bash
exec_root() {
    local command="$*"
    if [[ ! "$#" -eq 0 ]]; then
        if [[ "$UID" -gt 0 ]]; then
            echo "sudo $command"
            sudo $command
        else
            echo "$command"
            $command
        fi
        return 0
    fi
    return 1

}
```

- Lines 2: Joins all the arguments into one command line.
- Lines 4: `$UID` is 0 for root.
- Lines 5-6: A normal user gets `sudo` added, and the command is printed first, so you see what runs as root.
- Lines 11: It reports success whatever the command did, so a failed install does not stop the script.

Joining the arguments has another effect. Line 2 forgets where each one started, so the quotes you typed are lost. Try a few commands.

The usual repair is to run `"$@"`, which keeps each argument whole, and to return the result of the command. The calls that pass one long quoted text would then have to be written as separate words.

## Install

```bash
git clone https://github.com/antoinebou12/another-install-script.git
cd another-install-script
sudo bash setup.sh
```

This comes from the README; I did not run it. Read `config.yml` and the folders of the services you want before you do. To undo, run `sudo bash uninstall.sh`, and check the result by hand.

## What it takes on your machine

| Access | Why | What to know |
| --- | --- | --- |
| Root, through `sudo` | Packages, users, firewall, files in `/usr/local/bin` | Treat the script as something that owns the machine |
| A new user, `udocker` | Holds the containers' files | It joins the `docker` and `sudo` groups. Because of a bug its password becomes its own user name: change it at once |
| Downloads from the internet | Docker repository, Compose 1.25.0, dry, ctop, emojify and others | Some are piped straight into a shell |
| Docker socket | Portainer and Statping, if you pick them | Control of Docker is control of the host |
| Privileged container | The qBittorrent VPN service, if you pick it | Nearly the same rights as the host |
| Open ports | Each service you add | Plain HTTP by default |
| `ipinfo.io` | Finding the public address to print | A third party learns your server's address |

A warning about the firewall. Docker writes its own network rules, so a published container port can be reachable even when `ufw` seems to block it. The script also sets up `ufw` only when it is not installed yet, which Ubuntu usually has already. Check what is open from another machine.

## What I expect to break

The 25 services above come first. The code also targets an Ubuntu release that is now old. The Ubuntu branch of the Docker step points at Docker's Debian repository, and Compose 1.25.0 is long outdated. Most images have no fixed version either, so what you install today is not what was tested then. The reverse proxy menu functions only print their name.

The roadmap in the README lists Traefik with a subdomain per container, automatic updates and backups, better tests and a rewrite in Python. The README also names [DasherControl](https://github.com/antoinebou12/DasherControl) as the successor.


