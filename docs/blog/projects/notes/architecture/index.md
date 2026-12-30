# architecture: a home lab drawn as text

> An archived snapshot of my home lab as diagrams: a text version in C4 PlantUML and a drawn version in draw.io, for anyone who documents servers.

- HTML page: https://antoineboucher.info/CV/blog/projects/notes/architecture/
- Language: en
- Translation (fr): https://antoineboucher.info/CV/blog/fr/projects/notes/architecture/index.md
- Published: 2026-10-23
- Updated: 2026-12-30
- Author: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Repository: https://github.com/antoinebou12/architecture
- Created: 2022-08-16. Last activity: 2023-07-09 (archived)
- Commits: 13. Stars: 1. License: MIT
- Languages: HTML 100%



## Why draw your own servers

A home lab grows one machine at a time: a small rented server, a hypervisor at home (software that runs virtual machines), a storage box, a few containers. Six months later, you no longer remember what talks to what. A diagram is the map you read before you unplug something.

This repository holds such a map, as I had it in 2022 and 2023. It is archived, so treat it as a picture of that time and not of what runs today. For that, see [Website infrastructure](https://antoineboucher.info/CV/blog/projects/notes/infrastructure/), where the servers are described by files that also build them. It is useful to someone who wants an example of documenting a lab, with two tools side by side.

## Two ways to draw the same thing

| File | What it is |
| --- | --- |
| `architecture.plantuml` | Text that generates a diagram, using the C4 deployment style |
| `home architecture.png` | A rendering of that kind of diagram |
| `architecture.drawio` | A diagram moved around by hand, in draw.io |
| `architecture.drawio.html`, `.png` | Its web viewer and its exported image |

Text diagrams are easy to compare between versions, but the computer decides where the boxes go. Hand-drawn ones look the way you want, but a change is hard to read in Git. C4 is a convention for drawing software at different zoom levels: people, systems, containers, and the lines between them.

## The way in

*Diagram: Only one path leads in from the Internet, and it passes through the rented server.*

**Two kinds of visitors**

```text
actors: Visitor | Cloudflare | VPS | Home
Visitor -> Cloudflare: Asks for a page over HTTPS
Cloudflare -> VPS: Forwards it over HTTPS
VPS -> Home: Passes it through a WireGuard tunnel
Home --> VPS: Answer
VPS --> Cloudflare: Answer
Cloudflare --> Visitor: Page
== the administrator
VPS -> VPS: Admin connects with SSH through Teleport
```

Cloudflare stands in front as a doorman. WireGuard is a private tunnel between two machines. Teleport controls who may open a remote shell. This is what the diagram describes; I have not verified any of it against a running system.

## A trap in the text format

[architecture.plantuml](https://github.com/antoinebou12/architecture/blob/a511b1a730ced19f6340548d5a46e20ae6e2df9b/architecture.plantuml#L40-L57)

```plantuml
System_Boundary(cloud, "Cloud", $tags="cloud") {
    Deployment_Node(azure, "Azure", $tags="azure") {
        Container(blob, "Blob Storage", "Stores CVs & papers", $tags="storage")
        AddProperty("Storage Capacity", "10GB")
    }
}

System_Boundary(ovh, "OVH", $tags="cloud") {
    AddProperty("Cost", "$6 per month")
    AddProperty("CPU", "1")
    AddProperty("RAM", "2GB")
    AddProperty("Disk", "20GB")
    Deployment_Node(vps, "OVH VPS", "Virtual Private Server", $tags="hypervisor") {
        Container(teleport, "Teleport", "Access management for SSH", $tags="teleport")
        Container(uptime, "Uptime Kuma", "Uptime monitoring", $tags="docker")
        Container(caddy, "Caddy", "Reverse Proxy", $tags="docker")
    }
}
```

- Lines 1-4: A boundary named Cloud, with Azure file storage inside.
- Lines 3-4: The property is written after the storage box. In this library a property attaches to the next element declared, so it lands elsewhere.
- Lines 8-11: Cost, processor, memory and disk, written before the server.
- Lines 12: The rented server. In the rendered picture it also shows the storage capacity meant for Azure.
- Lines 13-15: The three services on it: remote access, uptime checks and a reverse proxy, the program that sends each web request to the right place.

The rendered picture shows it at once. Azure has no figure at all, and the small rented server claims ten gigabytes of storage on top of its own twenty:

![Two parts of the rendered diagram: an Azure box without any property, and an OVH VPS box whose table starts with Storage Capacity 10GB](https://antoineboucher.info/CV/blog/projects/notes/architecture/images/misplaced-property.webp "Two pieces cut from the rendered picture. The first line of the server's table belongs to the box on the left.")

The repair is to swap two lines, so that the property comes before the box it describes:

```plantuml
Deployment_Node(azure, "Azure", $tags="azure") {
    AddProperty("Storage Capacity", "10GB")
    Container(blob, "Blob Storage", "Stores CVs & papers", $tags="storage")
}
```

The text looked right and no error was raised. Only the picture tells, so read both.

Move the line up and down, and watch which box picks it up.

Reading the braces does not help here. The library looks only at the order of the lines, so a property goes just above the thing it describes, like a label on a shelf.

## Let the map check itself {#sums}

A drawing can only be looked at. A text can also be read by a program. I wrote a short script that gives each property to the next box, as the library does, then adds up the memory that the guests of each machine ask for:

| Machine on the map | Memory it has | Its guests ask for |
| --- | --- | --- |
| XCP-ng, the hypervisor at home | 4 GB | **8 GB** |
| QNAP, the storage box | 8 GB | 4 GB |
| Proxmox, the second hypervisor | 24 GB | 22 GB |

The first line does not add up. Two guests of 4 GB do not fit in a machine of 4 GB, unless they share their memory or never run together. One of the numbers is probably wrong, and a snapshot cannot tell me which.

The script found two more things. Thirteen boxes carry figures, and only one of them wears a figure meant for its neighbour. And Home Assistant is drawn twice, once on each hypervisor. In a picture of 47 boxes, neither is easy to see.

Three sums are not much. But they can run each time the map changes, and nobody recounts a drawing by hand every month.

## If one machine dies {#failover}

The same numbers answer a question a drawing never raises. If a machine stops, can the two others take its guests?

*Diagram: The three machines at home and the memory promised to each guest, as the text file gives them.*

With every guest using all its memory, losing Proxmox leaves five guests with nowhere to go. Losing the storage box leaves two, and losing the small hypervisor leaves one. Nothing is spare, because one machine holds two thirds of the memory.

Lower the slider and the answer changes. A virtual machine rarely uses all it was promised. Still, Proxmox can only be replaced when the guests use 30% of their share or less.

For a home lab, that is acceptable. What the exercise gives you is an order: decide today which two guests must come back first, and write it next to the map.

## Two maps, a year apart {#year}

The drawn version was last saved in August 2022. The text version entered the repository in July 2023. I read the names in both files and compared them:

| Services | Which ones |
| --- | --- |
| On both maps (12) | Caddy, Teleport, Uptime Kuma, Jellyfin, Deluge, Jackett, Radarr, Sonarr, Bazarr, NZBHydra2, Portainer, Minecraft |
| Only drawn, in 2022 (2) | FileStash, WordsEnigma |
| Only in the text, in 2023 (14) | OpenVPN, Home Assistant, Go2RTC, Plex, Netdata, Prometheus, Grafana, JupyterNotebook, AI News Tracker, Marketwatch, Freqtrade, Parsec, Steam, Blob Storage |

In a year, the lab learned to run the house, watch itself and host the trading bots of a student club. No single picture tells that story. Two dated ones do, so keep the old map when you draw the next.

## Draw it yourself

```bash
git clone https://github.com/antoinebou12/architecture
plantuml architecture/architecture.plantuml
```

I did not run these commands for this page. PlantUML needs Java, and this file downloads icon and C4 libraries from GitHub while it renders. Open `architecture.drawio` in [diagrams.net](https://app.diagrams.net/).

## Care when you publish a map

A diagram of your own network tells a stranger what to look for. Leave out addresses, names of accounts and exact versions, or keep the detailed copy private.

## Limits {#limits}

- It is a snapshot. Nothing checks it against the real machines.
- The two versions show the lab at two dates, so [they do not list the same services](#year).
- One property sits on the wrong box, and the memory of one machine does not add up, as shown above.
- The README's first link points to an older account name and may not work.

## Sources {#sources}

- [README](https://github.com/antoinebou12/architecture/blob/main/README.md)
- [`architecture.plantuml`](https://github.com/antoinebou12/architecture/blob/main/architecture.plantuml)
- [Rendered picture](https://github.com/antoinebou12/architecture/blob/main/home%20architecture.png)


