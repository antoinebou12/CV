# Website infrastructure: a server described in files

> Terraform, Ansible and Caddy files that create, configure and test the server in front of my sites, started with one command.

- HTML page: https://antoineboucher.info/CV/blog/projects/notes/infrastructure/
- Language: en
- Translation (fr): https://antoineboucher.info/CV/blog/fr/projects/notes/infrastructure/index.md
- Published: 2026-12-24
- Updated: 2026-12-24
- Author: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)



## Why I built it

My first server was set up by hand. It worked, and I could not have told you exactly why. If it had died, I would have spent a weekend rebuilding it from memory.

This project replaces my memory with files. They say which machine to rent, which names lead to it, what to install and which site answers to which name. One command reads them and makes the real server match.

New to the subject? The article [How my website's infrastructure works](https://antoineboucher.info/CV/blog/posts/infrastructure-as-code-guide/) starts from zero and ends with a version you can run at home. This page is the reference: what is inside, and what it can and cannot do.

## What I use it for

| I want to | What I do |
| --- | --- |
| Put a new site online | Add one block to the list of sites, then deploy |
| Start again on a clean server | Run the full setup, which deletes the old one and creates another |
| See what would change before paying | Ask Terraform for its plan |
| Know what happened on my sites | Download the logs and turn them into a PDF report |
| Stop paying | Destroy everything, after a confirmation |

## What runs on the server

One small machine, and containers that can be thrown away. Everything worth keeping is in the files.

*Diagram: Inside the server. Visitors come through Cloudflare, and Caddy decides where each one goes.*

- **Caddy** receives every visit, obtains the HTTPS certificates and passes each request to the right place. It is a custom build, with three additions: Cloudflare for certificates, CrowdSec and a filter by country.
- **CrowdSec** reads the access logs, looks for attacks and shares a block list with other servers. Caddy asks it about each visitor.
- **Umami** counts visits, with its own database. It is optional.
- **A private tunnel** (WireGuard) can link the server to another network. It is optional too.
- **The base** is Ubuntu, Docker, a firewall, a program that bans repeated failed logins, and a clock kept on time.

## One command, two paths

The script begins by asking whether the server answers. The rest follows from there.

*Diagram: The same command creates a server or updates it, depending on the answer.*

Try it, with a mistake in the file or without:

Here is a first deployment, from the command to the first page.

**Creating everything from nothing**

```text
actors: Me | Script | Terraform | Ansible | Server
Me -> Script: Deploy
Script -> Script: Loads the keys and tests them
Script -> Server: Do you answer?
Script -> Me: No server. Create one?
Me --> Script: Yes
Script -> Terraform: Create what is missing
Terraform -> Server: Rents it, then points the names at it
Terraform --> Script: Here is its address
Script -> Ansible: Configure this address
Ansible -> Server: Docker, firewall, CrowdSec, Caddy
Ansible -> Server: Is Caddy running and answering?
Ansible --> Me: A summary, line by line
```

## The commands

They are written in a `justfile`, a menu of short names for long commands.

| Command | What it does |
| --- | --- |
| `just infra` | Everything from zero: server, names, programs, sites |
| `just deploy` | Updates the server, or offers to create it |
| `just caddy` | Skips Terraform and the questions, for a server that already runs |
| `just terraform-plan` | Shows what would change, and changes nothing |
| `just validate` | Checks the files on my computer |
| `just check-env` | Says which key or tool is missing |
| `just download-logs`, then `just analyze-logs` | Brings the logs back and makes the PDF report |
| `just terraform-destroy` | Deletes the server and its names, after asking |

`just infra` deserves respect: it deletes the old server first. `just deploy` is the one for every day.

## Who owns what

Terraform and Ansible can both edit the site's names. To avoid a tug of war, Terraform leaves a small flag that says "I manage the main names". Ansible reads it, checks that they exist and does not touch them.

The same idea holds elsewhere. The server's address is written nowhere by hand: Terraform learns it, and Ansible reads it from there.

## The permissions it needs

| Key | What it allows | Good habit |
| --- | --- | --- |
| DigitalOcean | Create and delete servers | Use one key for this project only |
| Cloudflare | Edit the names of one domain | Limit it to that domain, and to names |
| SSH key | Connect to the server | One key per server, created by the script if it is missing |

The keys live in a file that Git ignores, or in GitHub's secrets. They never belong in the files that describe the server.

## Its limits

- **GitHub does not deploy it yet.** Three workflows are written: check, deploy, and create or delete. GitHub shows no run of them so far. Terraform's record of what exists is on my computer, and it must first move to a shared place.
- **Checks come too late.** The file of sites is validated after Caddy has started with it. [An earlier review](https://antoineboucher.info/CV/blog/posts/reverse-proxy-infrastructure/) explains the problem and the order I want.
- **Each deployment restarts Caddy.** The custom build is made again and the container is replaced, so there is a short interruption even when nothing changed.
- **There is one server.** If it stops, the sites behind it are unreachable until it returns or is created again. For personal sites, I accept that.

## In short

| | |
| --- | --- |
| Started | January 2026, by me alone |
| Status | In use, with seven commits so far |
| Languages | Shell, Python for the log report, templates, Terraform, Ansible |
| Runs on | DigitalOcean, with Cloudflare in front |
| Daily command | `just deploy` |

