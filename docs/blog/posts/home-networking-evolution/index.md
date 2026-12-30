# The homelab that grew until it needed its own dashboard

> A cheap rack server on a closet shelf, Docker services in one compose file, and the Rust and Vue dashboard I wrote when the tabs piled up.

- HTML page: https://antoineboucher.info/CV/blog/posts/home-networking-evolution/
- Language: en
- Translation (fr): https://antoineboucher.info/CV/blog/fr/posts/home-networking-evolution/index.md
- Published: 2023-07-09
- Updated: 2026-12-29
- Tags: Homelab, Docker, Proxmox, WireGuard, Rust
- Author: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)



I started a homelab because I was paying cloud bills for things an old computer could do. It grew into a rack server on a closet shelf, a long list of self-hosted web apps, and finally a dashboard I wrote myself because keeping ten browser tabs open was eating my RAM. This is how one led to the next, and what broke along the way.

## A server on a closet shelf

My courses covered IP, routing and VPNs on paper. I wanted a place where I could get them wrong for real without receiving an invoice. The first hardware was a cheap Dell server and an older machine from 2004.

I reinstalled them often, so I wrote Bash scripts for Ubuntu, CentOS and Proxmox to make each restart less painful. Some of that work is still public in [another-install-script](https://github.com/antoinebou12/another-install-script), a menu that installs one container or one piece of system configuration at a time.

![Closet shelf seen from the front: a network switch, a modem and a router on the left, a rack server on the right and a UPS underneath, each labelled in French](https://antoineboucher.info/CV/blog/posts/home-networking-evolution/images/homelab-shelf-labelled.jpg "October 2022. I labelled the photo while I was still learning what plugged into what.")

The Dell is a PowerEdge R710 with two quad-core Xeon X5667 processors and 24 GB of RAM. The specs are written on a strip of paper taped to the front, which was my whole inventory system. It is a machine designed for a server room, and mine sat close to a bedroom. That is why there is acoustic foam around it, and why I learned to care about fan curves.

![Front of a Dell PowerEdge R710 surrounded by acoustic foam, with a handwritten note listing its processors and memory](https://antoineboucher.info/CV/blog/posts/home-networking-evolution/images/dell-poweredge-r710.jpg "Two Xeon X5667, 24 GB of RAM and some acoustic foam.")

## One compose file, one folder on disk

Docker is what made these two computers useful. I listed the jobs I was paying a cloud service to do and looked for a free container that did the same thing. The first commit of [my media server project](https://antoineboucher.info/CV/blog/projects/notes/mediaboxdockercompose/) dates from May 2020: one compose file in which every service keeps its data under the same root folder.

A container is a program packed with everything it needs and kept apart from the others on the same machine. You can delete it and start a new copy in moments, as long as its data lives outside it, in a folder on the disk. A compose file is the list of containers to start, with the folders each one is allowed to see.

Here are two services from that file, cut down to the lines that matter:

```yaml
jellyfin:
    volumes:
        - '${ROOT}/complete/movies:/data/movies'
filebrowser:
    volumes:
        - '${ROOT}:/srv'
```

On the left of the colon is a real folder on the disk. On the right is the name the program sees. One film then has three names and takes up the space of one:

| Who is looking | Where the film is |
| --- | --- |
| The disk | `${ROOT}/complete/movies/film.mkv` |
| Jellyfin, the media player | `/data/movies/film.mkv` |
| File Browser | `/srv/complete/movies/film.mkv` |

That shared folder is the decision that lasted. A media player and a file browser need to see the same files, and with a single root path they do, without copying anything. When a service misbehaved, I recreated that container and left the rest of the machine alone. It was also the quickest way to find out what had really been saved to disk.

Around the media library I ran small tools: Netdata to see whether the disk was full again, FreshRSS for feeds, BookStack for notes about the lab, Gitea for experiments that were not ready for GitHub, Firefly III for my budget. My list of things to try reached 86 Docker images, and plenty of them never left the list. Starting a container once is easy. Keeping it running is a different job.

You can see the difference on a small model of a server like mine. Start with month zero, then let time pass. Add the virtual machines after that.

Memory is settled on the first day. What runs out later is whatever keeps adding up. A real server is less tidy, because Docker [sets no memory limit on a container](https://docs.docker.com/engine/containers/resource_constraints/) unless you ask for one, and a single greedy service can take what the others needed.

Compose was not always the right shape. When I wanted strict isolation instead of shared files, I created a separate container on Proxmox, often with the [community helper scripts](https://github.com/community-scripts/ProxmoxVE). Both approaches ended up on the same server.

## Reaching it from outside

I did not want my home connection to be the address people typed in. A small rented server took the public traffic, with Caddy handling HTTPS, and a WireGuard tunnel carried the requests that had to reach the house. WireGuard was annoying to configure the first time and fast once it was up. I contributed small setup helpers so that friends could connect without reading manual pages for a week.

A VPN tunnel is an encrypted link between two machines. Anyone watching the network in between sees that data goes by, and cannot read it.

*Diagram: The principle only. Visitors meet the rented server, and administration stays on the other side of the VPN.*

Other things I learned by doing them badly. I exposed administration pages before learning that they belong behind the VPN. I also ran for a while on a single disk with no backup, until one bad upgrade cost me a weekend of restoring everything from scratch.

Here is the first of those mistakes, along with the setup that prevents it. Try to open the administration page as a stranger, then untick the last box.

The safest page is the one that has no public address at all. A password still matters, but nobody gets to try it.

The front server eventually became a project of its own, which I tell in [the story of my reverse proxy](https://antoineboucher.info/CV/blog/posts/reverse-proxy-infrastructure/).

## The whole map, outside and inside {#map}

By then the lab had three layers, and most of my confusion came from mixing them up:

| Layer | What is in it | What it depends on |
| --- | --- | --- |
| Outside | The rented server with Caddy, friends, and me when I am away | Somebody else's building |
| Real machines at home | Modem, router, switch, rack server, battery | The power and the Internet line |
| Virtual, inside the server | Proxmox, the virtual machines, the containers | One rack server |

Two kinds of links hold this together. A cable or a tunnel connects two things that stand side by side. A virtual machine is different: it lives *inside* the server, and a container lives inside a machine that is itself virtual. Cut a cable and a road closes. Stop the server and everything it contains stops too.

Pick something to switch off, then look at who can still work.

I like this exercise because the answer is rarely the one I expect. The Internet line can be dead while the film plays on. The rented server can disappear and I still reach the house. And the small router, which I never thought about, is the one thing everybody needs.

## Ten tabs, then a dashboard

Every one of these services is a web page. In March 2021 I started [DasherControl](https://antoineboucher.info/CV/blog/projects/notes/dashercontrol/) so I could stop keeping ten of them open: a dashboard where each service is a panel you can move and resize, and where the arrangement is saved as a workspace. The interface is written in Vue, the server in Rust with Rocket, and the layouts are stored in PostgreSQL. Nearly all of its 131 commits were made in three months.

![DasherControl with a list of saved workspaces and three panels: a music player, the 2048 game and a text editor](https://antoineboucher.info/CV/blog/posts/home-networking-evolution/images/dashercontrol-workspace.png "An early version, cropped. Each panel is a web page or a small built-in tool.")

I also wanted to manage the containers from the same place, so DasherControl got a Docker panel that lists them and starts or stops each one.

![DasherControl's Docker panel listing two containers, one running and one stopped, with a start or stop button beside each](https://antoineboucher.info/CV/blog/posts/home-networking-evolution/images/dashercontrol-docker.png "The Docker panel in May 2021, cropped to leave out the network columns.")

The idea came with a limit I could not program away. A site can refuse to be displayed inside another one, and logins inside a frame often fail even when the page appears. The README lists it as a known issue. Those services need a button that opens a normal tab.

The other problem was mine. This is how the server asked Docker for its images, and the container list worked the same way:

```rust
match self.docker.images().list(&Default::default()).await {
    Ok(images) => return images,
    Err(e) => {
        eprintln!("{}", e);
        return vec![];
    },
}
```

If Docker does not answer, the error goes to the server's output and the dashboard receives an empty list. On screen, "nothing is running" and "I cannot reach Docker" look exactly the same. For a tool whose job is to show the state of a server, that is a bad place to be vague. In a new version I would return the error and display it.

## What stayed at home

After a move, the lab grew again, with more virtual machines on Proxmox, some of them for student club projects. In July 2023 I redrew the whole thing as a C4 diagram written in text, so that it could live in version control.

Then I made part of it smaller on purpose. My public sites did not need a server running day and night, so I moved them to static hosting. The lab kept what belongs at home: private services, and data I would rather not leave with a vendor, like [the readings from my bathroom scale](https://antoineboucher.info/CV/blog/posts/renpho-health-api-blueprint/).

| What | Where it belongs | Why |
| --- | --- | --- |
| Public sites | Static hosting | Nothing at home has to stay on for them |
| Private services | At home | They are not meant for the public |
| Personal data, like weigh-ins | At home | I would rather not leave it with a vendor |
| Administration pages | Behind the VPN | I learned this one by getting it wrong |

If I rebuilt it tomorrow, I would start with the backup and finish with the dashboard.

