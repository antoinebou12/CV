---
title: "architecture: a home lab drawn as text"
date: 2026-10-23T12:00:00-04:00
lastmod: 2026-12-25
description: "An archived snapshot of my home lab as diagrams: a text version in C4 PlantUML and a drawn version in draw.io, for anyone who documents servers."
translationKey: repository-note-architecture
repository_note: "architecture"
docs: true
mermaid: true
---

## Why draw your own servers

A home lab grows one machine at a time: a small rented server, a hypervisor at home (software that runs virtual machines), a storage box, a few containers. Six months later, you no longer remember what talks to what. A diagram is the map you read before you unplug something.

This repository holds such a map, as I had it in 2022 and 2023. It is archived, so treat it as a picture of that time and not of what runs today. For that, see [Website infrastructure]({{< ref "/projects/notes/infrastructure/index.md" >}}), where the servers are described by files that also build them. It is useful to someone who wants an example of documenting a lab, with two tools side by side.

## Two ways to draw the same thing

| File | What it is |
| --- | --- |
| `architecture.plantuml` | Text that generates a diagram, using the C4 deployment style |
| `home architecture.png` | A rendering of that kind of diagram |
| `architecture.drawio` | A diagram moved around by hand, in draw.io |
| `architecture.drawio.html`, `.png` | Its web viewer and its exported image |

Text diagrams are easy to compare between versions, but the computer decides where the boxes go. Hand-drawn ones look the way you want, but a change is hard to read in Git. C4 is a convention for drawing software at different zoom levels: people, systems, containers, and the lines between them.

## The way in

{{< diagram "access" "Only one path leads in from the Internet, and it passes through the rented server." >}}

{{< sequence title="Two kinds of visitors" >}}
actors: Visitor | Cloudflare | VPS | Home
Visitor -> Cloudflare: Asks for a page over HTTPS
Cloudflare -> VPS: Forwards it over HTTPS
VPS -> Home: Passes it through a WireGuard tunnel
Home --> VPS: Answer
VPS --> Cloudflare: Answer
Cloudflare --> Visitor: Page
== the administrator
VPS -> VPS: Admin connects with SSH through Teleport
{{< /sequence >}}

Cloudflare stands in front as a doorman. WireGuard is a private tunnel between two machines. Teleport controls who may open a remote shell. This is what the diagram describes; I have not verified any of it against a running system.

## A trap in the text format

{{< walk lang="plantuml" file="architecture.plantuml" url="https://github.com/antoinebou12/architecture/blob/a511b1a730ced19f6340548d5a46e20ae6e2df9b/architecture.plantuml#L40-L57" >}}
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
===
1-4 | A boundary named Cloud, with Azure file storage inside.
3-4 | The property is written after the storage box. In this library a property attaches to the next element declared, so it lands elsewhere.
8-11 | Cost, processor, memory and disk, written before the server.
12 | The rented server. In the rendered picture it also shows the storage capacity meant for Azure.
13-15 | The three services on it: remote access, uptime checks and a reverse proxy, the program that sends each web request to the right place.
{{< /walk >}}

The rendered picture shows it at once. Azure has no figure at all, and the small rented server claims ten gigabytes of storage on top of its own twenty:

![Two parts of the rendered diagram: an Azure box without any property, and an OVH VPS box whose table starts with Storage Capacity 10GB](images/misplaced-property.webp "Two pieces cut from the rendered picture. The first line of the server's table belongs to the box on the left.")

The repair is to swap two lines, so that the property comes before the box it describes:

```plantuml
Deployment_Node(azure, "Azure", $tags="azure") {
    AddProperty("Storage Capacity", "10GB")
    Container(blob, "Blob Storage", "Stores CVs & papers", $tags="storage")
}
```

The text looked right and no error was raised. Only the picture tells, so read both.

Move the line up and down, and watch which box picks it up.

{{< try "nextbox" >}}

Reading the braces does not help here. The library looks only at the order of the lines, so a property goes just above the thing it describes, like a label on a shelf.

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
- The two versions do not show the same services.
- Some properties sit on the wrong boxes in the text version, as shown above.
- The README's first link points to an older account name and may not work.

## Sources {#sources}

- [README](https://github.com/antoinebou12/architecture/blob/main/README.md)
- [`architecture.plantuml`](https://github.com/antoinebou12/architecture/blob/main/architecture.plantuml)
- [Rendered picture](https://github.com/antoinebou12/architecture/blob/main/home%20architecture.png)
