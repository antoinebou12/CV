# Le homelab qui a fini par avoir besoin de son tableau de bord

> Un serveur rack sur une tablette de placard, des services Docker dans un seul fichier compose, puis un tableau de bord écrit en Rust et Vue.

- Page HTML: https://antoineboucher.info/CV/blog/fr/posts/home-networking-evolution/
- Langue: fr
- Traduction (en): https://antoineboucher.info/CV/blog/posts/home-networking-evolution/index.md
- Publié: 2023-07-09
- Mis à jour: 2026-12-29
- Tags: Homelab, Docker, Proxmox, WireGuard, Rust
- Auteur: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)



J’ai monté un homelab parce que je payais des factures infonuagiques pour des tâches qu’un vieil ordinateur pouvait faire. C’est devenu un serveur rack sur une tablette de placard, une longue liste d’applications web auto-hébergées, puis un tableau de bord que j’ai écrit moi-même, parce que dix onglets ouverts mangeaient ma mémoire vive. Voici comment une étape a mené à l’autre, et ce qui a cassé en chemin.

## Un serveur sur une tablette de placard

Mes cours couvraient IP, le routage et les VPN sur papier. Je voulais un endroit où me tromper pour vrai, sans recevoir de facture. Le premier matériel : un serveur Dell pas cher et une machine plus vieille, de 2004.

Je les réinstallais souvent. J’ai donc écrit des scripts Bash pour Ubuntu, CentOS et Proxmox, histoire que chaque nouveau départ fasse un peu moins mal. Une partie de ce travail est encore publique dans [another-install-script](https://github.com/antoinebou12/another-install-script), un menu qui installe un conteneur ou un morceau de configuration système à la fois.

![Tablette de placard vue de face : un switch, un modem et un routeur à gauche, un serveur rack à droite et un onduleur en dessous, chacun étiqueté](https://antoineboucher.info/CV/blog/posts/home-networking-evolution/images/homelab-shelf-labelled.jpg "Octobre 2022. J’ai étiqueté la photo pendant que j’apprenais encore ce qui se branchait où.")

Le Dell est un PowerEdge R710 avec deux processeurs Xeon X5667 à quatre cœurs et 24 Go de mémoire. Les caractéristiques sont écrites sur une bande de papier collée à l’avant : c’était tout mon système d’inventaire. Cette machine est conçue pour une salle de serveurs, et la mienne était installée près d’une chambre. D’où la mousse acoustique, et mon intérêt soudain pour les courbes de ventilateur.

![Façade d’un Dell PowerEdge R710 entouré de mousse acoustique, avec une note manuscrite indiquant ses processeurs et sa mémoire](https://antoineboucher.info/CV/blog/posts/home-networking-evolution/images/dell-poweredge-r710.jpg "Deux Xeon X5667, 24 Go de mémoire et un peu de mousse acoustique.")

## Un fichier compose, un dossier sur le disque

C’est Docker qui a rendu ces deux ordinateurs utiles. J’ai dressé la liste des tâches que je payais un service infonuagique pour accomplir, et j’ai cherché un conteneur gratuit qui faisait la même chose. Le premier commit de [mon projet de serveur multimédia](https://antoineboucher.info/CV/blog/fr/projects/notes/mediaboxdockercompose/) date de mai 2020 : un seul fichier compose, où chaque service range ses données sous le même dossier racine.

Un conteneur est un programme emballé avec tout ce qu’il lui faut et tenu à l’écart des autres sur la même machine. On peut le supprimer et en repartir une copie en quelques instants, à condition que ses données vivent ailleurs, dans un dossier sur le disque. Un fichier compose est la liste des conteneurs à démarrer, avec les dossiers que chacun a le droit de voir.

Voici deux services de ce fichier, réduits aux lignes qui comptent :

```yaml
jellyfin:
    volumes:
        - '${ROOT}/complete/movies:/data/movies'
filebrowser:
    volumes:
        - '${ROOT}:/srv'
```

À gauche du deux-points se trouve un vrai dossier du disque. À droite, le nom que voit le programme. Un film a donc trois noms et prend la place d’un seul :

| Qui regarde | Où est le film |
| --- | --- |
| Le disque | `${ROOT}/complete/movies/film.mkv` |
| Jellyfin, le lecteur multimédia | `/data/movies/film.mkv` |
| File Browser | `/srv/complete/movies/film.mkv` |

Ce dossier partagé est la décision qui a duré. Un lecteur multimédia et un gestionnaire de fichiers doivent voir les mêmes fichiers, et avec une seule racine, c’est le cas, sans rien copier. Quand un service faisait des siennes, je recréais son conteneur et je laissais le reste de la machine tranquille. C’était aussi la façon la plus rapide de découvrir ce qui avait vraiment été enregistré sur le disque.

Autour de la bibliothèque multimédia, je faisais tourner de petits outils : Netdata pour savoir si le disque était encore plein, FreshRSS pour les flux, BookStack pour les notes sur le lab, Gitea pour les essais pas encore prêts pour GitHub, Firefly III pour mon budget. Ma liste de choses à essayer a atteint 86 images Docker, et beaucoup n’ont jamais quitté la liste. Démarrer un conteneur une fois, c’est facile. Le garder en marche est un autre travail.

La différence se voit sur un petit modèle d’un serveur comme le mien. Commencez au mois zéro, puis laissez passer le temps. Ajoutez ensuite les machines virtuelles.

La mémoire se règle le premier jour. Ce qui manque plus tard, c’est ce qui continue de s’accumuler. Un vrai serveur est moins ordonné : Docker [ne limite pas la mémoire d’un conteneur](https://docs.docker.com/engine/containers/resource_constraints/) si on ne le demande pas, et un seul service gourmand peut prendre ce dont les autres avaient besoin.

Compose n’était pas toujours le bon format. Quand je voulais une vraie isolation plutôt que des fichiers partagés, je créais un conteneur séparé sur Proxmox, souvent avec les [scripts de la communauté](https://github.com/community-scripts/ProxmoxVE). Les deux approches ont fini par cohabiter sur le même serveur.

## Y accéder de l’extérieur

Je ne voulais pas que ma connexion résidentielle soit l’adresse que les gens tapent. Un petit serveur loué recevait le trafic public, avec Caddy pour le HTTPS, et un tunnel WireGuard transportait les requêtes qui devaient se rendre à la maison. WireGuard a été pénible à configurer la première fois, puis rapide une fois en place. J’ai contribué à de petits scripts d’installation pour que des amis puissent se connecter sans lire des pages de manuel pendant une semaine.

Un tunnel VPN est un lien chiffré entre deux machines. Quelqu’un qui surveille le réseau entre les deux voit passer des données sans pouvoir les lire.

*Schéma : Le principe seulement. Les visiteurs rencontrent le serveur loué, et l’administration reste de l’autre côté du VPN.*

D’autres choses, je les ai apprises en les faisant mal. J’ai exposé des pages d’administration avant de comprendre que leur place est derrière le VPN. J’ai aussi roulé un temps sur un seul disque, sans sauvegarde, jusqu’à ce qu’une mise à jour ratée me coûte une fin de semaine à tout remonter à partir de zéro.

Voici la première de ces erreurs, avec l’installation qui l’évite. Essayez d’ouvrir la page d’administration comme un inconnu, puis décochez la dernière case.

La page la plus sûre est celle qui n’a aucune adresse publique. Un mot de passe compte toujours, mais personne ne peut l’essayer.

Le serveur de façade est devenu un projet en soi, que je raconte dans [l’histoire de mon proxy inverse](https://antoineboucher.info/CV/blog/fr/posts/reverse-proxy-infrastructure/).

## Le plan complet, dehors et dedans {#map}

À ce moment-là, le laboratoire avait trois couches, et presque toute ma confusion venait de leur mélange :

| Couche | Ce qu’elle contient | De quoi elle dépend |
| --- | --- | --- |
| Dehors | Le serveur loué avec Caddy, les amis, et moi quand je suis absent | Le bâtiment de quelqu’un d’autre |
| Les vraies machines, à la maison | Modem, routeur, commutateur, serveur, batterie | Le courant et la ligne Internet |
| Le virtuel, dans le serveur | Proxmox, les machines virtuelles, les conteneurs | Un seul serveur |

Deux sortes de liens tiennent le tout. Un câble ou un tunnel relie deux choses posées côte à côte. Une machine virtuelle, c’est autre chose : elle vit *dans* le serveur, et un conteneur vit dans une machine elle-même virtuelle. Coupez un câble et une route se ferme. Arrêtez le serveur et tout ce qu’il contient s’arrête aussi.

Choisissez une chose à éteindre, puis regardez qui peut encore travailler.

J’aime cet exercice parce que la réponse est rarement celle que j’attends. La ligne Internet peut être morte pendant que le film continue. Le serveur loué peut disparaître et j’atteins encore la maison. Et le petit routeur, auquel je ne pensais jamais, est la seule chose dont tout le monde a besoin.

## Dix onglets, puis un tableau de bord

Chacun de ces services est une page web. En mars 2021, j’ai commencé [DasherControl](https://antoineboucher.info/CV/blog/fr/projects/notes/dashercontrol/) pour ne plus en garder dix ouvertes : un tableau de bord où chaque service est un panneau qu’on déplace et redimensionne, et où la disposition est enregistrée comme espace de travail. L’interface est en Vue, le serveur en Rust avec Rocket, et les dispositions sont stockées dans PostgreSQL. Presque tous ses 131 commits ont été faits en trois mois.

![DasherControl avec une liste d’espaces de travail et trois panneaux : un lecteur de musique, le jeu 2048 et un éditeur de texte](https://antoineboucher.info/CV/blog/posts/home-networking-evolution/images/dashercontrol-workspace.png "Une des premières versions, recadrée. Chaque panneau est une page web ou un petit outil intégré.")

Je voulais aussi gérer les conteneurs au même endroit. DasherControl a donc reçu un panneau Docker qui les liste et permet de démarrer ou d’arrêter chacun d’eux.

![Panneau Docker de DasherControl listant deux conteneurs, l’un en marche et l’autre arrêté, avec un bouton pour démarrer ou arrêter chacun](https://antoineboucher.info/CV/blog/posts/home-networking-evolution/images/dashercontrol-docker.png "Le panneau Docker en mai 2021, recadré pour retirer les colonnes réseau.")

L’idée venait avec une limite que je ne pouvais pas contourner par du code. Un site peut refuser d’être affiché à l’intérieur d’un autre, et les connexions dans un cadre échouent souvent même quand la page s’affiche. Le README en parle comme d’un problème connu. Ces services ont besoin d’un bouton qui ouvre un onglet normal.

L’autre problème venait de moi. Voici comment le serveur demandait à Docker la liste de ses images, et celle des conteneurs fonctionnait de la même façon :

```rust
match self.docker.images().list(&Default::default()).await {
    Ok(images) => return images,
    Err(e) => {
        eprintln!("{}", e);
        return vec![];
    },
}
```

Si Docker ne répond pas, l’erreur part dans la sortie du serveur et le tableau de bord reçoit une liste vide. À l’écran, « rien ne tourne » et « je n’arrive pas à joindre Docker » sont identiques. Pour un outil dont le travail est de montrer l’état d’un serveur, c’est un mauvais endroit pour être vague. Dans une nouvelle version, je retournerais l’erreur et je l’afficherais.

## Ce qui est resté à la maison

Après un déménagement, le lab a encore grandi, avec plus de machines virtuelles sur Proxmox, dont certaines pour des projets de clubs étudiants. En juillet 2023, j’ai redessiné l’ensemble sous forme de diagramme C4 écrit en texte, pour pouvoir le garder sous gestion de versions.

Ensuite, j’en ai réduit une partie volontairement. Mes sites publics n’avaient pas besoin d’un serveur allumé jour et nuit, alors je les ai déplacés vers de l’hébergement statique. Le lab a gardé ce qui a sa place à la maison : des services privés et des données que je préfère ne pas laisser à un fournisseur, comme [les mesures de mon pèse-personne](https://antoineboucher.info/CV/blog/fr/posts/renpho-health-api-blueprint/).

| Quoi | Où c’est à sa place | Pourquoi |
| --- | --- | --- |
| Sites publics | Hébergement statique | Rien à la maison n’a besoin de rester allumé pour eux |
| Services privés | À la maison | Ils ne sont pas destinés au public |
| Données personnelles, comme les pesées | À la maison | Je préfère ne pas les laisser à un fournisseur |
| Pages d’administration | Derrière le VPN | Celle-là, je l’ai apprise en me trompant |

Si je le remontais demain, je commencerais par la sauvegarde et je finirais par le tableau de bord.

