---
title: "How my website's infrastructure works"
date: 2026-12-24T12:30:00-05:00
lastmod: 2026-12-24T12:30:00-05:00
description: "The path of a visit, the three tools that build the server, what GitHub automates, and a small version to run on your own computer."
translationKey: infrastructure-as-code-guide
post_kind: article
topic: platform
tags:
  - Terraform
  - Ansible
  - Caddy
  - GitHub Actions
  - Docker
images: ["images/cover.png"]
image_alt: "Drawing of three text files leading to a server, which leads to three websites with padlocks"
---

I could delete the server in front of this site today and get it back with one command. It is described in a handful of text files: which machine to rent, what to install on it, and which site answers to which name. That is what people call infrastructure as code. Here is how the pieces fit together, followed by a small version you can run on your own computer, without renting anything.

<!--more-->

## Follow one visit

You have just made this trip. Your browser asked for this page, and the request went through three places before the page came back.

{{< diagram "article-architecture" "The path of a visit. Caddy is the only part I have to look after." >}}

1. **Cloudflare** knows which address hides behind the name of the site. It answers first, so visitors never see the address of my server.
2. **Caddy** runs on a small server I rent. It works like the front desk of a building: it reads the name you asked for and sends you to the right door.
3. **GitHub Pages** keeps [this site and the blog]({{< ref "/posts/portfolio-hugo-website-refonte/index.md" >}}). Caddy fetches the page there and hands it back to you. Other names lead to private apps of mine.

You can see the trip from a terminal. Ask for the headers of the home page, the notes a server attaches to its answer. On Windows, write `curl.exe`.

```bash
curl -I https://antoineboucher.info/
```

Among the lines that come back, these three name each stop:

```text
server: cloudflare
via: 2.0 Caddy
x-github-request-id: ...
```

## Three tools, three questions

Each tool answers one question and leaves the others alone.

| Question | Who answers | When it runs |
| --- | --- | --- |
| What should exist? | Terraform | When there is no server yet |
| What should be installed on it? | Ansible | At every deployment |
| Who goes where? | Caddy | All the time |

The files below are shortened, with made-up names. The shape is the one I use.

### Terraform: what should exist

You describe the result and Terraform finds the steps. Here, one server and one name that leads to it.

{{< walk lang="hcl" file="server.tf, shortened" >}}
resource "digitalocean_droplet" "web" {
  name   = "my-server"
  region = var.region
  size   = "s-1vcpu-1gb"
  image  = "ubuntu-22-04-x64"
}

resource "cloudflare_record" "everything" {
  zone_id = var.zone_id
  name    = "*"
  type    = "A"
  content = digitalocean_droplet.web.ipv4_address
  proxied = true
}
===
1-6 | One small machine: one processor and one gigabyte of memory. That is plenty for passing requests along.
10 | The star means "any name in front of the domain". A new site needs no new record.
12 | Nobody types the address. Terraform reads it from the server it has just created, so the name always follows the machine.
13 | Traffic goes through Cloudflare, which keeps the address out of sight.
{{< /walk >}}

### Ansible: what should be installed

A new server is empty. Ansible connects to it and compares it with a list. If Docker is already there, it moves on. This is why the same command can run ten times without harm.

{{< walk lang="yaml" file="site.yml, shortened" >}}
- hosts: web
  become: true
  tasks:
    - name: Docker is installed
      ansible.builtin.apt:
        name: docker.io
        state: present
        update_cache: true

    - name: The list of sites is in place
      ansible.builtin.template:
        src: Caddyfile.j2
        dest: /srv/caddy/Caddyfile
      notify: Reload Caddy

  handlers:
    - name: Reload Caddy
      ansible.builtin.command: docker exec caddy caddy reload --config /etc/caddy/Caddyfile
===
4-8 | Each task describes a state: "is installed", and not "install".
10-14 | The file is copied only if it differs. Only then does Ansible call the last step.
16-18 | Caddy takes the new file without cutting the visits in progress. My own files still stop Caddy and start it again, a short interruption I want to remove.
{{< /walk >}}

### Caddy: who goes where

One block per site. Caddy also gets the certificate behind the padlock in your browser, and renews it on its own.

{{< walk lang="text" file="Caddyfile, shortened" >}}
example.com {
	reverse_proxy https://my-account.github.io {
		header_up Host my-account.github.io
	}
}

notes.example.com {
	reverse_proxy notes:80
}
===
1-5 | The public site lives on GitHub Pages. Caddy tells GitHub which site it wants, then returns the answer under my own name.
7-9 | A private app runs in a container called `notes`, beside Caddy. It has no door of its own on the internet.
{{< /walk >}}

With the star from the first file, adding a site comes down to adding a block here.

## One command, in the right order

Three tools in the right order is still something to remember. A short script does that for me. It begins with one question: does the server answer?

{{< diagram "article-deployment" "Everything starts from the files. The solid lines are what I use today. The dashed line is ready but has not been switched on." >}}

If the server answers, the script skips Terraform and goes straight to Ansible. If nothing answers, it asks me before spending money, creates the machine, points the names at it, waits until it accepts a connection, then carries on as usual.

Try the four situations. Then make a mistake in the file, and see what one check changes.

{{< try "deploy" >}}

## What GitHub does, and what is missing

The files live in a private GitHub repository, with three workflows. A workflow is a list of steps that GitHub runs on a machine it lends you for a few minutes.

- **Check**: at each push, look for mistakes in the files.
- **Deploy**: when the list of sites changes on the main branch, or when I press a button, run the same command as on my computer.
- **Create or delete the server**: only with a button.

A shortened deploy workflow looks like this:

{{< walk lang="yaml" file="deploy.yml, shortened" >}}
on:
  push:
    branches: [main]
    paths: ["ansible/**"]
  workflow_dispatch:

concurrency: production

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: ./deploy.sh
        env:
          CLOUD_TOKEN: ${{ secrets.CLOUD_TOKEN }}
===
1-5 | It starts when a file that matters changes, or with a button.
7 | One deployment at a time. Mine does not have this line yet, and it should.
16 | The key stays in GitHub's safe. The file only says what it is called.
{{< /walk >}}

They are written, but as of today GitHub shows no run of them. I still deploy from my computer, and there is a good reason not to flip the switch yet.

Terraform keeps a notebook of what it created, called the **state**. Mine is a file on my computer. The machine GitHub lends starts empty and is erased at the end. Without the notebook it believes nothing exists, and would order a second server.

The fix is to keep the notebook in a place both can read, with a lock so that only one writes at a time. HashiCorp, who make Terraform, offer such a place:

```hcl
terraform {
  cloud {
    organization = "my-organization"
    workspaces {
      name = "website"
    }
  }
}
```

That is the next step for my own setup. The workflows come after, once a deliberate mistake turns them red. I told that story in [what the review of my reverse proxy found]({{< ref "/posts/reverse-proxy-infrastructure/index.md" >}}).

## Try it on your computer

You need [Docker](https://docs.docker.com/get-started/get-docker/), and nothing else. No account, no domain, no bill. Caddy plays every part here: the front desk, and two tiny sites behind it.

Make a folder with these two files.

`compose.yaml` says what should exist:

```yaml
services:
  caddy:
    image: caddy:2
    ports: ["127.0.0.1:8080:80"]
    volumes: ["./caddy:/etc/caddy:ro"]
    working_dir: /etc/caddy
  blog:
    image: caddy:2
    command: caddy respond --listen :80 "Hello from the blog"
  notes:
    image: caddy:2
    command: caddy respond --listen :80 "Hello from my notes"
```

`caddy/Caddyfile` says who goes where:

```text
http://blog.localhost {
	reverse_proxy blog:80
}

http://notes.localhost {
	reverse_proxy notes:80
}
```

Start everything:

```bash
docker compose up -d
```

Open `http://blog.localhost:8080`, then `http://notes.localhost:8080`. Same machine, same port, two sites. Names ending in `.localhost` always mean your own computer, so nothing is visible from outside. If your browser does not know them, ask with `curl -H "Host: blog.localhost" http://localhost:8080`.

Now play with it.

**Add a site.** Copy a block, call it `http://hello.localhost`, point it at `blog:80`, then check and reload:

```bash
docker compose exec caddy caddy validate --config Caddyfile
docker compose exec caddy caddy reload --config Caddyfile
```

**Break it.** Remove a closing brace and run the first command again. It tells you what is wrong, and your sites are still up because the running Caddy has not read the file.

**Destroy it.** Remove everything, then bring it back:

```bash
docker compose down
docker compose up -d
```

The third one is the point of the whole article. What you deleted was a copy. The original is the two files.

## What stays out of the files

A description you can share is one without secrets in it. Before you put yours on GitHub:

| What | Where it goes |
| --- | --- |
| Keys and passwords | A file Git ignores, and GitHub's secrets |
| Terraform's state | Never in Git: it can contain passwords in plain text |
| The server's real address | In the state. The files only refer to it |
| A key that was in Git once | Replace it. Deleting the line leaves it in the history |

I keep my own repository private, which is why the examples here are shortened. The [project page]({{< ref "/projects/notes/infrastructure/index.md" >}}) goes through each part in more detail: what runs on the server, the commands, the permissions it needs and its limits.
