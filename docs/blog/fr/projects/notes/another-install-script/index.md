# another-install-script : monter un serveur à partir d'un menu

> Un menu Bash qui installe outils de base, Docker et services auto-hébergés sur un serveur Linux personnel, pour ne plus refaire la même installation.

- Page HTML: https://antoineboucher.info/CV/blog/fr/projects/notes/another-install-script/
- Langue: fr
- Traduction (en): https://antoineboucher.info/CV/blog/projects/notes/another-install-script/index.md
- Publié: 2026-10-23
- Mis à jour: 2026-12-30
- Auteur: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Dépôt: https://github.com/antoinebou12/another-install-script
- Créé: 2020-01-10. Dernière activité: 2026-12-09
- Commits : 87. Étoiles : 3. Licence : GPL-3.0
- Langages : Shell 94%, Dockerfile 3%, Python 3%



## Encore un serveur neuf

Le README raconte le début : je venais d'acheter un serveur virtuel pour héberger TeamSpeak et Minecraft, j'ai parcouru la communauté de l'auto-hébergement et trouvé bien des services que Docker peut installer. Chacun demandait ses propres commandes. Ce projet en fait des cases à cocher.

On choisit dans une fenêtre texte qui fonctionne par SSH, et le script tape les commandes. Il convient à un utilisateur de Linux qui veut essayer des services vite sur une machine qu'il peut se permettre de réinstaller.

![Menu en mode texte dans un terminal : Installation, Add Extra, Uninstall, Help, Exit](https://antoineboucher.info/CV/blog/projects/notes/another-install-script/images/menu.webp "Le menu, qui se pilote avec les flèches.")

![Liste de conteneurs à cocher dans un terminal, de cloud-torrent à komga](https://antoineboucher.info/CV/blog/projects/notes/another-install-script/images/containers.webp "On coche les services à installer.")

## Ce qu'il propose

| Entrée du menu | Ce qui se passe |
| --- | --- |
| Installation | Paquets de base, Docker et Compose, et des options comme Cockpit, un bureau, Ansible, Dokku ou Vagrant |
| Add Container | Une liste à cocher de services auto-hébergés |
| Remove Container | Arrête et retire ceux qu'on choisit |
| Uninstall, Backup | Les deux lancent `uninstall.sh` ; le code de sauvegarde n'est pas encore relié au menu |

Le menu propose 82 services : gestionnaire de mots de passe, serveurs Git, notes, lecteurs multimédias, surveillance, clavardage et plus. Le README présente le projet comme un travail en cours, testé seulement sur Ubuntu 18.04.

## La première utilisation

*Schéma : Le parcours de l'entrée Installation. Choisir Docker mène directement à la liste des services.*

**Ajouter un service**

```text
actors: Vous | Menu | Dossier du service | Docker | Pare-feu
Vous -> Menu: Coche un service
Menu -> Dossier du service: Charge son script
Menu -> Dossier du service: Appelle sa fonction de création
Dossier du service -> Docker: `docker-compose up -d`
Docker --> Vous: Conteneur en marche
Menu -> Pare-feu: Autorise les ports de `config.yml`
```

## Un dossier par service

*Schéma : Le menu ne sait rien d'aucun service en particulier. Tout ce qui est propre à un service vit dans son dossier.*

Cette convention est l'idée centrale. Un nouveau service, c'est un dossier avec un fichier Compose et un court script qui définit `create_docker_name` et `remove_docker_name`. Le code principal les trouve par leur nom, comme on trouve un manteau à l'étiquette de son crochet.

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

- Lignes 1 : Toute fonction d'installation commence par ce préfixe.
- Lignes 2-4 : Une liste dans `/tmp` retient les choix. Les réponses du menu arrivent un nom par ligne et deviennent un tableau.
- Lignes 8 : Note le service.
- Lignes 9 : Charge `containers/nom/nom.sh`, pour que ses fonctions existent.
- Lignes 10 : Colle le préfixe au nom et exécute le résultat : `create_docker_sonarr`, par exemple.
- Lignes 14-16 : Copie la liste dans le dossier de l'usager Docker, puis ouvre le pare-feu.

### Ajouter votre propre service

Disons que vous voulez `whoami`, un minuscule serveur web qui répond avec les détails de la requête reçue. Il n'est pas dans le projet. Sur le modèle des services existants, il demande quatre petits morceaux :

| Où | Quoi écrire | Qui le lit |
| --- | --- | --- |
| `containers/whoami/docker-compose.yml` | L'image `traefik/whoami` et le port `8085:80` | Docker Compose |
| `containers/whoami/whoami.sh` | `create_docker_whoami` et `remove_docker_whoami` | La boucle ci-dessus |
| `containers/containers.txt` | `whoami,Montre la requête reçue` | Le menu, pour le nom et la description |
| `config.yml`, sous `containers` | `name`, `ports: [8085]` et `implemented: yes` | Le menu et le pare-feu |

Le script peut être une copie de `containers/sonarr/sonarr.sh` avec le nom et le port changés. Oubliez la dernière rangée et rien ne proteste : le service manque simplement au menu, qui saute tout ce qui n'est pas marqué `implemented: yes`. Cette recette vient de la lecture du code. Je ne l'ai pas exécutée.

## Les services s'entendent-ils ?

Chaque dossier a été écrit de son côté, et un serveur n'a qu'un seul port 8080. Cochez les services qui vous tentent et regardez qui arrive le premier.

Deux choses distinctes peuvent mal tourner. Deux services demandent parfois le même port, et le deuxième ne démarre pas. Ou bien `config.yml`, que lit l'étape du pare-feu, indique un autre port que celui ouvert par le fichier Compose. Gitea répond sur 3000, mais on annonce 8008 au pare-feu.

J'ai passé tout le menu en revue avec un script, et demandé au Docker Compose d'aujourd'hui de lire chaque fichier. Aucun service n'a été démarré.

*Schéma : Ce que deviennent les 82 services offerts par le menu. Passer ces contrôles ne prouve pas qu'un service fonctionne.*

| Contrôle | Services | Un exemple |
| --- | --- | --- |
| Le menu ne trouve ni script ni fonction de ce nom | 8 | `traefik` est offert, mais n'a pas de dossier |
| Docker Compose refuse le fichier | 17 | Minecraft mélange deux façons d'écrire ses variables |
| Aucun défaut trouvé jusqu'ici | 57 | Jellyfin, Sonarr, FreshRSS |

Parmi ces 57, deux groupes se gênent encore : DailyNotes et DashMachine veulent tous deux le port 5000, tandis que Heimdall, Mailcow et OpenLDAP veulent tous le 8080. Pour onze des 57, la liste du pare-feu ne correspond pas au fichier Compose.

La réparation consiste à changer le nombre de gauche dans `ports`, par exemple `8081:8080`, et à écrire le même nombre dans `config.yml`. Une meilleure conception lirait les ports dans le fichier Compose, et les deux listes ne pourraient plus s'écarter.

## N'être root qu'au besoin

Installer des paquets demande les droits d'administrateur. La plus grande partie du script les demande une commande à la fois.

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

- Lignes 2 : Réunit tous les arguments en une ligne de commande.
- Lignes 4 : `$UID` vaut 0 pour root.
- Lignes 5-6 : Un usager normal reçoit `sudo`, et la commande est affichée d'abord : on voit ce qui s'exécute en root.
- Lignes 11 : La fonction annonce un succès quoi qu'il arrive : une installation ratée n'arrête pas le script.

Coller les arguments a un autre effet. La ligne 2 oublie où chacun commençait, et les guillemets que vous avez tapés sont perdus. Essayez quelques commandes.

La réparation habituelle est d'exécuter `"$@"`, qui garde chaque argument entier, et de renvoyer le résultat de la commande. Les appels qui passent un long texte entre guillemets devraient alors être écrits en mots séparés.

## Installer

```bash
git clone https://github.com/antoinebou12/another-install-script.git
cd another-install-script
sudo bash setup.sh
```

Ceci vient du README ; je ne l'ai pas exécuté. Lisez d'abord `config.yml` et les dossiers des services voulus. Pour défaire, lancez `sudo bash uninstall.sh`, puis vérifiez à la main.

## Ce qu'il prend sur votre machine

| Accès | Pourquoi | À savoir |
| --- | --- | --- |
| Root, par `sudo` | Paquets, usagers, pare-feu, fichiers dans `/usr/local/bin` | Considérez que le script est maître de la machine |
| Un nouvel usager, `udocker` | Détient les fichiers des conteneurs | Il entre dans les groupes `docker` et `sudo`. À cause d'un bogue, son mot de passe devient son propre nom : changez-le tout de suite |
| Téléchargements | Dépôt Docker, Compose 1.25.0, dry, ctop, emojify et autres | Certains sont envoyés directement à un interpréteur |
| Socket Docker | Portainer et Statping, si choisis | Contrôler Docker, c'est contrôler l'hôte |
| Conteneur privilégié | Le service qBittorrent avec RPV, si choisi | Presque les mêmes droits que l'hôte |
| Ports ouverts | Chaque service ajouté | HTTP simple par défaut |
| `ipinfo.io` | Trouver l'adresse publique à afficher | Un tiers apprend l'adresse de votre serveur |

Une mise en garde sur le pare-feu. Docker écrit ses propres règles réseau : un port publié par un conteneur peut rester joignable même quand `ufw` semble le bloquer. De plus, le script ne configure `ufw` que s'il n'est pas déjà installé, alors qu'Ubuntu l'a d'habitude. Vérifiez les ports ouverts depuis une autre machine.

## Ce qui risque de casser

D'abord les 25 services ci-dessus. Le code vise aussi une version d'Ubuntu maintenant ancienne. La branche Ubuntu de l'étape Docker pointe vers le dépôt Debian de Docker, et Compose 1.25.0 est dépassé depuis longtemps. La plupart des images n'ont pas de version fixée non plus : ce qu'on installe aujourd'hui n'est pas ce qui a été testé alors. Les fonctions de mandataire inverse ne font qu'afficher leur nom.

La feuille de route du README mentionne Traefik avec un sous-domaine par conteneur, des mises à jour et sauvegardes automatiques, de meilleurs tests et une réécriture en Python. Le README désigne aussi [DasherControl](https://github.com/antoinebou12/DasherControl) comme successeur.


