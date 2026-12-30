# architecture : un laboratoire maison dessiné en texte

> Un instantané archivé de mon labo maison en schémas : une version texte en C4 PlantUML et une version dessinée dans draw.io, pour qui documente des serveurs.

- Page HTML: https://antoineboucher.info/CV/blog/fr/projects/notes/architecture/
- Langue: fr
- Traduction (en): https://antoineboucher.info/CV/blog/projects/notes/architecture/index.md
- Publié: 2026-10-23
- Mis à jour: 2026-12-30
- Auteur: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Dépôt: https://github.com/antoinebou12/architecture
- Créé: 2022-08-16. Dernière activité: 2023-07-09 (archivé)
- Commits : 13. Étoiles : 1. Licence : MIT
- Langages : HTML 100%



## Pourquoi dessiner ses propres serveurs

Un laboratoire maison grandit une machine à la fois : un petit serveur loué, un hyperviseur à la maison (un logiciel qui fait tourner des machines virtuelles), une boîte de stockage, quelques conteneurs. Six mois plus tard, on ne sait plus qui parle à qui. Un schéma, c'est la carte qu'on lit avant de débrancher quelque chose.

Ce dépôt contient une telle carte, telle que je l'avais en 2022 et 2023. Il est archivé : voyez-le comme une photo de cette époque, pas de ce qui tourne aujourd'hui. Pour cela, voyez [Infrastructure du site](https://antoineboucher.info/CV/blog/fr/projects/notes/infrastructure/), où des fichiers décrivent les serveurs et les construisent aussi. Il sert à qui cherche un exemple de documentation d'un labo, avec deux outils côte à côte.

## Deux façons de dessiner la même chose

| Fichier | Ce que c'est |
| --- | --- |
| `architecture.plantuml` | Du texte qui produit un schéma, dans le style de déploiement C4 |
| `home architecture.png` | Un rendu de ce genre de schéma |
| `architecture.drawio` | Un schéma placé à la main, dans draw.io |
| `architecture.drawio.html`, `.png` | Sa visionneuse web et son image exportée |

Les schémas en texte se comparent facilement d'une version à l'autre, mais c'est l'ordinateur qui place les boîtes. Ceux dessinés à la main ont l'air voulu, mais un changement se lit mal dans Git. C4 est une convention pour dessiner des logiciels à différents niveaux de zoom : personnes, systèmes, conteneurs et les liens entre eux.

## Le chemin d'entrée

*Schéma : Un seul chemin mène de l'Internet vers l'intérieur, et il passe par le serveur loué.*

**Deux sortes de visiteurs**

```text
actors: Visiteur | Cloudflare | VPS | Maison
Visiteur -> Cloudflare: Demande une page en HTTPS
Cloudflare -> VPS: La transmet en HTTPS
VPS -> Maison: La fait passer par un tunnel WireGuard
Maison --> VPS: Réponse
VPS --> Cloudflare: Réponse
Cloudflare --> Visiteur: Page
== l'administrateur
VPS -> VPS: L'admin se connecte en SSH par Teleport
```

Cloudflare joue le rôle du portier à l'entrée. WireGuard est un tunnel privé entre deux machines. Teleport décide qui peut ouvrir un terminal à distance. Voilà ce que décrit le schéma ; je n'ai rien vérifié sur un système en marche.

## Un piège du format texte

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

- Lignes 1-4 : Une frontière nommée Cloud, avec le stockage de fichiers Azure à l'intérieur.
- Lignes 3-4 : La propriété est écrite après la boîte de stockage. Dans cette bibliothèque, une propriété s'attache à l'élément déclaré ensuite : elle atterrit ailleurs.
- Lignes 8-11 : Coût, processeur, mémoire et disque, écrits avant le serveur.
- Lignes 12 : Le serveur loué. Dans l'image rendue, il affiche aussi la capacité de stockage destinée à Azure.
- Lignes 13-15 : Ses trois services : accès à distance, surveillance de disponibilité et mandataire inverse, le programme qui envoie chaque requête web au bon endroit.

L'image rendue le montre tout de suite. Azure n'affiche aucun chiffre, et le petit serveur loué annonce dix gigaoctets de stockage en plus de ses vingt :

![Deux morceaux du schéma rendu : une boîte Azure sans propriété et une boîte OVH VPS dont le tableau commence par Storage Capacity 10GB](https://antoineboucher.info/CV/blog/projects/notes/architecture/images/misplaced-property.webp "Deux morceaux découpés dans l'image rendue. La première ligne du tableau du serveur appartient à la boîte de gauche.")

La correction consiste à inverser deux lignes, pour que la propriété vienne avant la boîte qu'elle décrit :

```plantuml
Deployment_Node(azure, "Azure", $tags="azure") {
    AddProperty("Storage Capacity", "10GB")
    Container(blob, "Blob Storage", "Stores CVs & papers", $tags="storage")
}
```

Le texte avait l'air juste et aucune erreur n'est apparue. Seule l'image le dit : il faut lire les deux.

Montez et descendez la ligne, et regardez quelle boîte la prend.

Lire les accolades n'aide pas ici. La bibliothèque ne regarde que l'ordre des lignes : une propriété se place juste au-dessus de ce qu'elle décrit, comme une étiquette sur une tablette.

## Laisser la carte se vérifier {#sums}

Un dessin ne peut qu'être regardé. Un texte peut aussi être lu par un programme. J'ai écrit un court script qui donne chaque propriété à la boîte suivante, comme le fait la bibliothèque, puis additionne la mémoire que demandent les invités de chaque machine :

| Machine sur la carte | Mémoire qu'elle a | Ses invités demandent |
| --- | --- | --- |
| XCP-ng, l'hyperviseur à la maison | 4 Go | **8 Go** |
| QNAP, la boîte de stockage | 8 Go | 4 Go |
| Proxmox, le deuxième hyperviseur | 24 Go | 22 Go |

La première ligne ne tient pas. Deux invités de 4 Go n'entrent pas dans une machine de 4 Go, sauf s'ils partagent leur mémoire ou ne roulent jamais ensemble. Un des nombres est sans doute faux, et un instantané ne peut pas me dire lequel.

Le script a trouvé deux autres choses. Treize boîtes portent des chiffres, et une seule porte un chiffre destiné à sa voisine. Et Home Assistant est dessiné deux fois, une fois sur chaque hyperviseur. Dans une image de 47 boîtes, ni l'un ni l'autre ne saute aux yeux.

Trois additions, c'est peu. Mais elles peuvent se refaire à chaque changement de la carte, et personne ne recompte un dessin à la main tous les mois.

## Si une machine tombe en panne {#failover}

Les mêmes nombres répondent à une question qu'un dessin ne pose jamais. Si une machine s'arrête, les deux autres peuvent-elles prendre ses invités ?

*Schéma : Les trois machines de la maison et la mémoire promise à chaque invité, telles que le fichier texte les donne.*

Quand chaque invité utilise toute sa mémoire, perdre Proxmox en laisse cinq sans place. Perdre la boîte de stockage en laisse deux, et perdre le petit hyperviseur en laisse un. Il n'y a rien en réserve, parce qu'une seule machine porte les deux tiers de la mémoire.

Baissez le curseur et la réponse change. Une machine virtuelle utilise rarement tout ce qu'on lui a promis. Malgré cela, Proxmox n'est remplaçable que si les invités se contentent de 30 % de leur part ou moins.

Pour un labo maison, c'est acceptable. Ce que l'exercice donne, c'est un ordre : décidez aujourd'hui quels deux invités doivent revenir en premier, et écrivez-le à côté de la carte.

## Deux cartes, à un an d'écart {#year}

La version dessinée a été enregistrée pour la dernière fois en août 2022. La version texte est entrée dans le dépôt en juillet 2023. J'ai lu les noms dans les deux fichiers et je les ai comparés :

| Services | Lesquels |
| --- | --- |
| Sur les deux cartes (12) | Caddy, Teleport, Uptime Kuma, Jellyfin, Deluge, Jackett, Radarr, Sonarr, Bazarr, NZBHydra2, Portainer, Minecraft |
| Seulement dessinés, en 2022 (2) | FileStash, WordsEnigma |
| Seulement dans le texte, en 2023 (14) | OpenVPN, Home Assistant, Go2RTC, Plex, Netdata, Prometheus, Grafana, JupyterNotebook, AI News Tracker, Marketwatch, Freqtrade, Parsec, Steam, Blob Storage |

En un an, le labo a appris à gérer la maison, à se surveiller et à héberger les robots boursiers d'un club étudiant. Aucune image seule ne raconte cette histoire. Deux images datées, oui : gardez l'ancienne carte quand vous dessinez la suivante.

## Le dessiner soi-même

```bash
git clone https://github.com/antoinebou12/architecture
plantuml architecture/architecture.plantuml
```

Je n'ai pas lancé ces commandes pour cette page. PlantUML demande Java, et ce fichier télécharge des icônes et la bibliothèque C4 depuis GitHub pendant le rendu. Ouvrez `architecture.drawio` dans [diagrams.net](https://app.diagrams.net/).

## Prudence en publiant une carte

Le schéma de votre propre réseau indique à un inconnu quoi chercher. Laissez de côté les adresses, les noms de comptes et les versions exactes, ou gardez la copie détaillée privée.

## Limites {#limits}

- C'est un instantané. Rien ne le compare aux vraies machines.
- Les deux versions montrent le labo à deux dates, alors [elles n'ont pas les mêmes services](#year).
- Une propriété tombe sur la mauvaise boîte, et la mémoire d'une machine ne tient pas le compte, comme on l'a vu.
- Le premier lien du README vise un ancien nom de compte et pourrait ne pas fonctionner.

## Sources {#sources}

- [README](https://github.com/antoinebou12/architecture/blob/main/README.md)
- [`architecture.plantuml`](https://github.com/antoinebou12/architecture/blob/main/architecture.plantuml)
- [Image rendue](https://github.com/antoinebou12/architecture/blob/main/home%20architecture.png)


