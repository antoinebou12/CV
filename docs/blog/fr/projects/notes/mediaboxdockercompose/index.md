# MediaBoxDockerCompose : un serveur multimédia maison en un fichier

> Un fichier Docker Compose qui démarre un serveur multimédia maison avec gestionnaires, lecteurs et outils d'administration, sur sa propre machine.

- Page HTML: https://antoineboucher.info/CV/blog/fr/projects/notes/mediaboxdockercompose/
- Langue: fr
- Traduction (en): https://antoineboucher.info/CV/blog/projects/notes/mediaboxdockercompose/index.md
- Publié: 2026-10-23
- Mis à jour: 2026-12-24
- Auteur: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Dépôt: https://github.com/antoinebou12/MediaBoxDockerCompose
- Créé: 2020-05-02. Dernière activité: 2023-09-19
- Commits : 41. Étoiles : 11. Licence : MIT
- Langages : 



## Une vingtaine de programmes, une commande

Un serveur multimédia maison est rarement un seul programme. L'un fait jouer la bibliothèque, un autre classe les séries, un troisième s'occupe des sous-titres, un quatrième montre à quel point la machine est occupée. Les installer un par un, c'est vingt jeux de dépendances et vingt façons de mettre à jour.

Docker place chaque programme dans sa propre boîte, un conteneur, avec tout ce qu'il lui faut. Compose est la liste des boîtes : quelle image lancer, quels dossiers partager et quels ports ouvrir. Ce dépôt est cette liste, et `docker-compose up -d` démarre l'ensemble. Servez-vous-en avec des médias que vous avez le droit de conserver.

## Ce qu'il y a dans la boîte

| Rôle | Services |
| --- | --- |
| Gestionnaires de bibliothèque | Sonarr (séries), Radarr (films), Lidarr (musique), Readarr (livres), Bazarr (sous-titres), Whisparr, CouchPotato |
| Indexeurs et clients de téléchargement | Jackett, Prowlarr, NZBHydra2, Deluge, NZBGet |
| Lecteurs et demandes | Plex, Jellyfin, Ombi, Jellyseerr, Tautulli |
| Outils de bibliothèque | Tdarr (conversion), Stash (organisation) |
| Administration | Netdata, FileBrowser, Dashmachine |
| Fichiers facultatifs | Portainer, Samba, WireGuard sous `extra/`, un service Whisper de transcription |

Le fichier rassemble des images toutes faites, surtout de LinuxServer et de Hotio. Ma part est le câblage : dossiers, ports, utilisateurs et configuration du mandataire inverse. C'est une installation personnelle, modifiée la dernière fois en 2023, et certains de ces projets ont évolué ou cessé depuis.

## Le câblage

*Schéma : Chaque flèche qui finit au dossier est un montage de volume. Le dossier est ce qui fait de conteneurs séparés un seul système.*

## Un dossier sur le disque, plusieurs noms

Un conteneur ne voit pas votre disque sans un dossier monté chez lui, et il peut le voir sous un autre nom. Imaginez une pièce avec une affiche différente sur chaque porte.

*Schéma : Trois conteneurs, trois noms, les mêmes fichiers sur l'hôte. Un mauvais montage explique d'habitude qu'un fichier existe pour une application et pas pour la suivante.*

**De la demande à l'écran**

```text
actors: Vous | Ombi | Radarr | Client de téléchargement | Plex
Vous -> Ombi: Demande un titre
Ombi -> Radarr: L'ajoute à la liste voulue
Radarr -> Client de téléchargement: Confie la tâche
Client de téléchargement -> Client de téléchargement: Écrit dans `downloads`
Radarr -> Radarr: Renomme et classe dans `movies`
Plex -> Plex: Repère le nouveau fichier
Vous -> Plex: Lance la lecture
```

Ces liens ne sont pas dans le fichier Compose. On les fait une fois dans la page web de chaque application, avec adresses et clés d'accès.

## Lire un service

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

- Lignes 2-3 : Quel conteneur, à partir de quelle image. `latest` suit les nouvelles versions : une mise à jour peut surprendre.
- Lignes 4 : Redémarre après une panne ou un redémarrage, sauf si vous l'avez arrêté.
- Lignes 5-6 : `hôte:conteneur`. Ouvre la page web de Radarr à votre réseau.
- Lignes 7-10 : L'utilisateur et le groupe propriétaires des fichiers écrits, et le fuseau horaire, tirés de `.env`.
- Lignes 12-15 : Les montages : horloge (lecture seule), réglages, bibliothèque de films et dossier de téléchargement.

Comme `/movies` et `/downloads` sont deux montages distincts, Linux ne peut pas créer de lien physique de l'un à l'autre : classer un film veut dire le copier. Monter un seul dossier parent commun évite cela.

### À changer vous-même : un montage au lieu de deux

Un lien physique est un deuxième nom pour le même fichier. Grâce à lui, un film de 20 Go reste dans le dossier de téléchargement et apparaît dans la bibliothèque, et le disque n'en contient toujours que 20 Go. Avec une copie, il en contient 40.

Dans Radarr comme dans le programme de téléchargement, remplacez les montages séparés par le parent :

```yaml
    volumes:
        - '${ROOT}/config/radarr:/config'
        - '${ROOT}:/data'
```

Corrigez ensuite les dossiers dans les réglages de chaque programme, puisque les anciens noms n'existent plus :

| Programme | Dossier | Avant | Après |
| --- | --- | --- | --- |
| Deluge | Téléchargements terminés | `/downloads` | `/data/downloads` |
| Radarr | Bibliothèque | `/movies` | `/data/complete/movies` |

Les deux doivent donner le même nom au même dossier, parce que Deluge dit à Radarr où se trouve un fichier et que Radarr le croit sur parole. En contrepartie, chaque programme voit maintenant tout ce qui est sous `ROOT`, y compris les réglages des autres services. Je n'ai pas testé ce changement sur ce projet. Essayez-le d'abord avec un petit fichier.

Voici le même film avec les deux montages. Choisissez-en un, puis supprimez l'un des deux noms et regardez le disque.

Avec un lien, supprimer un fichier peut ne rien libérer du tout, parce que la place ne revient qu'avec le dernier nom. Si un disque reste plein après un ménage, cherchez l'autre nom.

## Surveiller la machine

La plupart des services n'ont besoin que de leurs dossiers. Un outil de surveillance doit regarder l'hôte lui-même.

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

- Lignes 1-2 : Le port du tableau de bord.
- Lignes 3-4 : Permet à Netdata d'inspecter les autres processus.
- Lignes 5-6 : Désactive le profil de sécurité AppArmor pour ce conteneur.
- Lignes 7-11 : Vues en lecture seule des utilisateurs, processus et composants de l'hôte.

Lecture seule veut quand même dire lisible : le tableau de bord en dit long sur la machine à quiconque l'ouvre.

## Le lancer

Il faut Linux, Docker et Compose. Modifiez d'abord `.env` : `ROOT` est l'endroit où tout est rangé, `PUID` et `PGID` sont les numéros de votre utilisateur donnés par `id`, `TZ` est votre fuseau.

```bash
git clone https://github.com/antoinebou12/MediaBoxDockerCompose
cd MediaBoxDockerCompose
touch /media/MediaBox/config/filebrowser/database.db
docker compose config
docker compose up -d
```

Je ne les ai pas exécutées pour cette page. La ligne `touch` crée d'abord le fichier de base de FileBrowser (adaptez le chemin à votre `ROOT`) ; sinon Docker crée un dossier de ce nom. `docker compose config` vérifie le fichier sans rien démarrer. Démarrer quelques services à la fois facilite le débogage.

## Les accès, et quoi changer d'abord

| Droit | Qui l'a | Pourquoi c'est important |
| --- | --- | --- |
| Ports publiés sur toutes les interfaces | La plupart | HTTP simple, joignable par tout le réseau |
| Réseau de l'hôte | Deluge, NZBGet, Bazarr | Ils utilisent directement le réseau de la machine, avec tous les ports qu'ils ouvrent |
| Tout le dossier `ROOT` | FileBrowser | Peut tout modifier ou supprimer, réglages compris |
| Droits d'inspection supplémentaires | Netdata | Voir plus haut |
| Socket Docker | Portainer (facultatif) | En pratique, le plein contrôle de l'hôte |
| Administration réseau | WireGuard (facultatif) | Il crée une interface de RPV |
| Partage invité en lecture et écriture | Samba (facultatif) | Aucun mot de passe pour modifier des fichiers |

Changez chaque mot de passe par défaut au premier démarrage, et remplacez ceux qui sont écrits dans les fichiers d'exemple du dépôt. Ne redirigez pas ces ports sur votre routeur. Pour l'accès à distance, un RPV est la porte la plus sûre.

## Les aspérités

- Le fichier Caddy, un mandataire inverse qui donne à chaque service un sous-domaine avec mot de passe, n'est pas démarré par Compose. Il utilise des directives de limitation de débit et de cache qu'une version standard de Caddy n'inclut pas.
- Le fichier Caddy envoie Tautulli vers le port 8181 alors que Compose le publie sur 8063, et le README donne pour NZBGet un autre port que celui du mandataire.
- Jellyseerr est relié au port 8097 dans le conteneur ; son port habituel est 5055, je m'attends donc à devoir corriger celui-là.
- Parmi les extras, Portainer entre en conflit avec Whisper sur le port 9000 et avec WireGuard sur le port 8000.

Pour une installation neuve avec un script, voyez [another-install-script](https://github.com/antoinebou12/another-install-script).


