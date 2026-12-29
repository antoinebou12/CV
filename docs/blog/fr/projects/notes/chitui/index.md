# ChitUI : d'une idée à une impression résine, dans le navigateur

> Une page sur votre réseau qui trouve un modèle 3D, le prépare et le tranche, puis l'envoie à une imprimante résine SDCP et suit l'impression.

- Page HTML: https://antoineboucher.info/CV/blog/fr/projects/notes/chitui/
- Langue: fr
- Traduction (en): https://antoineboucher.info/CV/blog/projects/notes/chitui/index.md
- Publié: 2026-10-23
- Mis à jour: 2026-12-29
- Auteur: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Dépôt: https://github.com/antoinebou12/ChitUI
- Créé: 2025-05-01. Dernière activité: 2026-12-26. Fork de jangrewe/ChitUI
- Commits : 23. Étoiles : 0. Licence : -
- Langages : Python 74%, JavaScript 14%, HTML 7%, CSS 5%



## Imprimer sans promener une clé USB

Une imprimante résine construit un objet une mince couche à la fois, en projetant de la lumière dans un bac de liquide. Les modèles récents sont sur le réseau et parlent un protocole appelé SDCP. ChitUI est un petit programme qu'on fait tourner sur un ordinateur à la maison : on ouvre sa page, on choisit l'imprimante, on envoie un fichier, on lance.

ChitUI est le projet de Jan Grewe, et ce dépôt en est un fork. On y trouve deux choses :

- La branche par défaut, `master`, est le code original, inchangé.
- La branche `changes` contient mon travail. Elle a commencé en mai 2025 avec des comptes et des commandes d'impression plus nombreuses. En décembre 2026, elle a reçu Studio, qui fabrique le fichier à imprimer, une nouvelle interface et un moyen pour un assistant IA de s'en servir. Je l'ai proposée au projet d'origine dans la demande de fusion 5, encore ouverte à la mise à jour de cette page.

![La page des imprimantes : une imprimante au travail avec sa couche, le temps restant et les températures, et la liste des fichiers avec de petites images](https://antoineboucher.info/CV/blog/projects/notes/chitui/images/printers.webp "La page des imprimantes, sur la branche changes. L'imprimante est celle, factice, des essais du projet.")

Les chiffres en haut de page décrivent `changes`. La suite précise toujours de quelle branche il s'agit.

## L'application originale

## Ce qu'ajoute la branche changes

| Domaine | `master` | `changes` |
| --- | --- | --- |
| Fabriquer le fichier | Dans un autre programme | Studio : trouver ou créer un modèle, le préparer, le trancher |
| Connexion | Aucune | Comptes admin et utilisateur, page d'administration |
| Commandes d'impression | Démarrer | Démarrer, pause, reprise, arrêt et file d'attente (par l'API web seulement) |
| Trouver les imprimantes | Diffusion au démarrage | Par interface réseau, balayage du réseau local, ajout par adresse |
| Fichiers | Des noms | Une image, les couches, la durée et la résine des fichiers envoyés depuis ChitUI |
| Suivi | L'état | Impressions passées avec la raison d'un échec, usure du film et de l'écran, vidéos en accéléré |
| Caméra | Aucune | Une seule connexion à l'imprimante, partagée entre toutes les personnes qui regardent |
| Assistants IA | Aucun | 19 outils, et une question pour vous avant de lancer ou d'arrêter une impression |
| Stockage | En mémoire | SQLite par défaut |

## Studio : quatre étapes vers un fichier imprimable {#studio}

Une imprimante ne lit pas un modèle 3D. Elle lit une pile d'images en noir et blanc, une par couche. Passer de l'un à l'autre s'appelle trancher, et cela se fait d'habitude dans un programme à part. Studio le fait dans la page.

*Schéma : D'une idée à une impression. Envoyer le fichier et lancer l'impression sont deux décisions séparées.*

**1. Modèle.** On peut partir de plusieurs façons :

- De votre fichier : STL, OBJ, 3MF, GLB, PLY ou un ZIP qui en contient un.
- D'une image transformée en relief, ou en plaque mince qui montre l'image quand la lumière passe au travers. Aucune carte graphique n'est nécessaire.
- D'une image transformée en figurine par un modèle d'IA qui tourne sur votre ordinateur. Il faut une carte NVIDIA, et la licence du modèle exclut l'Union européenne, le Royaume-Uni et la Corée du Sud.
- D'une recherche dans des bibliothèques de modèles. Celle du Smithsonian fonctionne sans rien configurer. D'autres demandent une clé, et certaines ouvrent seulement leur propre page de recherche.

**2. Préparer.** Studio répare les petits trous, puis dit ce qui pourrait mal tourner : des bords ouverts, des parois minces, et des surfaces penchées à plus de 45° sans rien dessous. Les supports sont de fins piliers qui tiennent ces surfaces. On peut aussi changer la taille et imprimer plusieurs copies.

![L'étape Préparer de Studio : un manchot sur le plateau, sa taille, son volume et les avertissements](https://antoineboucher.info/CV/blog/projects/notes/chitui/images/studio-prepare.webp "Préparer. Les surfaces penchées qui demandent un support peuvent être colorées sur le modèle.")

**3. Trancher.** On choisit une imprimante Elegoo parmi dix et une hauteur de couche. Studio écrit le fichier `.goo`, puis montre n'importe quelle couche telle que l'imprimante l'éclairera.

![L'étape Trancher de Studio : le fichier terminé avec sa durée, ses couches et sa résine, et une couche éclairée](https://antoineboucher.info/CV/blog/projects/notes/chitui/images/studio-slicing.webp "Trancher. Le panneau de droite montre la lumière d'une couche.")

**4. Imprimer.** Avant l'envoi, ChitUI vérifie que le fichier a été fait pour la résolution de l'écran de cette imprimante. Envoyer copie le fichier. Lancer est un autre bouton.

## Ce que voit la résine {#layers}

Parcourez les couches d'un pion. La bande du bas suit une seule rangée de pixels et compte les contours : plus un en entrant, moins un en sortant. La lumière est allumée partout où le compte n'est pas zéro.

Ce compte règle un vrai problème. Un pion est une base, un cône, un collet et une boule enfoncés les uns dans les autres. Un programme qui alterne seulement dedans, dehors, dedans, dehors laisserait des trous là où ils se chevauchent. Avec un compte, deux pièces qui se chevauchent donnent 2, ce qui n'est toujours pas zéro : l'intérieur reste plein.

Voici ce compte dans ChitUI, pour toutes les rangées d'une couche à la fois :

[app/studio/slicing.py](https://github.com/antoinebou12/ChitUI/blob/c3c024f9c7be5cd08b6dd70e8924fc67e105f8ee/app/studio/slicing.py#L123-L136)

```python
        order = np.lexsort((cross, row))
        row, cross, sign = row[order], cross[order], sign[order]
        if self.even_odd:
            sign = np.ones_like(sign)
        total = np.cumsum(sign)
        new_row = np.empty(len(row), dtype=bool)
        new_row[0] = True
        new_row[1:] = row[1:] != row[:-1]
        # Restart the count on each row so a hole in the mesh cannot smear downwards.
        base = np.maximum.accumulate(np.where(new_row, np.arange(len(row)), 0))
        winding = total - (total[base] - sign[base])
        inside = (winding % 2 != 0) if self.even_odd else (winding != 0)
        inside[:-1] &= ~new_row[1:]
        inside[-1] = False
```

- Lignes 1-2 : Trie les croisements : par rangée d'abord, puis de gauche à droite.
- Lignes 3-4 : Si les faces du modèle pointent au hasard, les signes ne veulent rien dire. Le code revient alors à dedans, dehors, dedans, dehors.
- Lignes 5 : Le total courant des plus un et des moins un.
- Lignes 6-11 : Repart de zéro à chaque rangée. Sans cela, un seul triangle manquant éclairerait tout ce qui est dessous.
- Lignes 12 : Différent de zéro veut dire plein.
- Lignes 13-14 : L'espace après le dernier croisement d'une rangée est toujours dehors.

Aucune image n'est jamais dessinée. Une couche pour un écran 12K a 58 982 400 pixels, mais ce fichier a seulement besoin de savoir où commence chaque bande de lumière et combien elle dure.

### Ce qui prend du temps, et ce qui n'en prend pas {#time}

J'ai tranché le même pion de trois façons pour une Elegoo Saturn 4 Ultra 12K, avec des couches de 0,05 mm. Le pion fait 24 mm de large et 38,5 mm de haut. Les durées sont les estimations de ChitUI, pas des impressions.

| Sur le plateau | Couches | Durée d'impression | Résine | Fichier | Tranché en |
| --- | --- | --- | --- | --- | --- |
| Un pion | 770 | 2 h 41 | 6,8 ml | 2,6 Mo | 0,8 s |
| Un pion sur 70 supports | 870 | 3 h 01 | 7,2 ml | 3,6 Mo | 2,5 s |
| Douze pions | 770 | 2 h 41 | 82,1 ml | 24,2 Mo | 5,3 s |

Douze pions prennent exactement le même temps qu'un seul. L'écran éclaire tout le plateau d'un coup, donc seul le nombre de couches coûte du temps. Les supports soulèvent le modèle de 5 mm, ce qui ajoute 100 couches et 20 minutes.

## Envoyer un fichier et l'imprimer

**Du navigateur à l'imprimante, sur la branche changes**

```text
actors: Vous | Navigateur | ChitUI | Imprimante
ChitUI -> Imprimante: Diffuse « qui est là ? »
Imprimante --> ChitUI: Nom, modèle et adresse
Vous -> Navigateur: Se connecte, choisit un fichier
Navigateur -> ChitUI: Téléverse le fichier
ChitUI -> Imprimante: L'envoie en blocs, avec une empreinte
ChitUI --> Navigateur: Progression
Vous -> Navigateur: Lance l'impression
Navigateur -> ChitUI: Démarrer ce fichier
ChitUI -> Imprimante: Commande de départ par WebSocket
Imprimante --> ChitUI: État et numéro de couche
```

*Schéma : ChitUI est au milieu : ni le navigateur ni un assistant ne parle directement à l'imprimante.*

### À quoi ressemble la commande de départ

Un clic sur « imprimer » devient un petit message JSON. Voici la forme qu'envoient les deux branches, avec des identifiants inventés :

```json
{
  "Id": "a1b2c3",
  "Data": {
    "Cmd": 128,
    "Data": { "Filename": "vase.goo", "StartLayer": 0 },
    "RequestID": "4f0c9a7be2d1863c",
    "MainboardID": "000000000001",
    "TimeStamp": 1767225600,
    "From": 0
  },
  "Topic": "sdcp/request/000000000001"
}
```

`Cmd` est l'ordre : 128 lance une impression, 129 la met en pause, 130 l'arrête et 131 la reprend. `StartLayer` 0 veut dire à partir du bas. L'imprimante répond sur `sdcp/response/`, puis annonce sa progression sur `sdcp/status/` sans qu'on la redemande.

## Se faire aider par un assistant, sans lui confier l'imprimante {#assistant}

`chitui_mcp.py` donne 19 outils à un assistant IA : lister les imprimantes et les fichiers, chercher un modèle, le préparer, le trancher, regarder une couche ou la caméra, envoyer le fichier. On peut demander « trouve-moi un petit manchot et dis-moi combien de temps il prend à imprimer » et suivre le travail dans la page Studio.

Deux outils sont différents. Lancer et arrêter une impression vous posent d'abord la question :

[chitui_mcp.py](https://github.com/antoinebou12/ChitUI/blob/c3c024f9c7be5cd08b6dd70e8924fc67e105f8ee/chitui_mcp.py#L243-L252)

```python
@mcp.tool(annotations=CAREFUL)
async def start_print(file: Annotated[str, Field(description="File name as list_files or send_to_printer gives it")],
                      ctx: Context, printer: PrinterName = "") -> Any:
    """Start printing a file that is in the printer's own memory. The user is asked to confirm first."""
    found = await find_printer(printer)
    question = await agreed(ctx, f"Print {file} on {found['name']}?", "The build plate is empty and there is enough resin")
    if question:
        return question
    await chitui("POST", "/api/studio/print", json={"printer_id": found["id"], "filename": file})
    return f"{found['name']} is printing {file}. Follow it with list_printers."
```

- Lignes 1 : Signale à l'application qui l'affiche que cet outil demande de la prudence.
- Lignes 6 : La question va à la personne, pas à l'assistant. La case à cocher est une promesse sur le monde réel : le plateau est vide et il y a assez de résine.
- Lignes 7-8 : Les applications récentes affichent la question, puis rappellent l'outil avec la réponse.
- Lignes 9 : L'ordre part seulement après un oui.

*Schéma : Une application qui ne peut pas afficher la question ne peut pas lancer une impression.*

L'assistant se connecte avec une clé que vous créez dans la page. Elle s'affiche une seule fois, seule son empreinte est gardée, et elle ouvre les fonctions des imprimantes et de Studio, mais pas la page d'administration.

Il y a une limite. La question se trouve dans ce petit programme, pas dans ChitUI. Un autre programme qui aurait la même clé pourrait lancer une impression sans demander : gardez la clé comme un mot de passe. La pause et la reprise ne demandent rien non plus.

## Une file, un fichier après l'autre

[app/printer_manager.py](https://github.com/antoinebou12/ChitUI/blob/c3c024f9c7be5cd08b6dd70e8924fc67e105f8ee/app/printer_manager.py#L760-L783)

```python
def queue_print(pid: str, filename: str):
    """Enqueue *filename*; start immediately if printer idle."""
    with printer_lock:
        if printers[pid]["machine_status"] not in ("PRINTING", "PAUSED"):
            # Idle → print immediately
            logger.info(f"Queue empty, starting {filename} on {pid}")
            _ws_send(pid, "START_PRINT", {"Filename": filename, "StartLayer": 0})
        else:
            # Add to queue
            job_queues[pid].append(filename)
            logger.info(f"Queued {filename} on {pid} (len={len(job_queues[pid])})")

    _broadcast_queue(pid)

def _start_next(pid: str):
    """Start the next print job in the queue."""
    with printer_lock:
        if job_queues[pid]:
            nxt = job_queues[pid].pop(0)
            logger.info(f"Auto‑starting next job {nxt} on {pid}")
            _ws_send(pid, "START_PRINT", {"Filename": nxt, "StartLayer": 0})

    _broadcast_queue(pid)
```

- Lignes 3 : Un verrou empêche deux requêtes de modifier la file en même temps.
- Lignes 4-7 : Imprimante ni en impression ni en pause : départ immédiat.
- Lignes 8-11 : Occupée : on retient le nom du fichier pour plus tard.
- Lignes 13 : Avertit toutes les pages ouvertes de ce qui attend.
- Lignes 16-22 : Appelé quand l'imprimante passe de l'impression au repos, il lance le plus ancien fichier en attente.

Le bouton d'impression de la page ne passe pas par cette file. Seule l'API web peut mettre un fichier en file, avec `"queue": true` dans la requête à `/api/printer/<id>/print`.

La file est en mémoire : redémarrer ChitUI la vide. Une imprimante résine a aussi besoin d'une personne entre deux travaux, pour retirer la pièce et vérifier le bac. Je ne mettrais rien en file sans rester près de la machine.

Le code juge qu'une impression est finie avec un seul test : le dernier état annoncé était « imprime » et celui-ci est « au repos ».

*Schéma : Seul le passage direct de l'impression au repos fait avancer la file.*

Ce test si court réserve deux surprises, d'après ma lecture. Si l'imprimante passe directement de l'impression au repos quand on l'arrête à la main, le fichier suivant part, ce qui n'est sans doute pas voulu. Et si elle annonce un autre état entre les deux, ou si on arrête pendant une pause, la file reste immobile jusqu'à ce qu'on intervienne.

Essayez. Le vase s'imprime et deux fichiers attendent derrière. Arrêtez le vase, recommencez, puis arrêtez-le pendant une pause.

La file ne sait jamais pourquoi une impression s'est terminée. Elle compare seulement les deux dernières annonces, et c'est ainsi qu'arrêter une pièce peut lancer la suivante.

## La faire tourner

Pour la branche `changes` :

```bash
git clone -b changes https://github.com/antoinebou12/ChitUI.git
cd ChitUI
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
python main.py
```

La page est au port 54780. Prenez Python 3.12 : le README dit 3.10 ou plus récent, mais avec la 3.13, une des bibliothèques à version fixe, gevent 24.2.1, a refusé de s'installer sur mon ordinateur Windows.

Il y a aussi un Dockerfile, que je n'ai pas essayé. La découverte fonctionne par diffusion sur le réseau local, le conteneur a donc besoin du réseau de l'hôte, ce qui veut dire qu'il partage le réseau de l'ordinateur sans séparation.

### Ce que j'ai vérifié {#checked}

Le projet a 61 essais automatiques. Ils ouvrent les vraies pages dans un navigateur et parlent à une imprimante factice. Sous Windows avec Python 3.12, 59 ont réussi du premier coup. Deux ont attendu la page trop longtemps sur un ordinateur occupé, et ont réussi quand je les ai relancés seuls. Je n'ai pas essayé cette version avec une vraie imprimante pour écrire cette page.

![La page des imprimantes sur un téléphone, avec la progression de l'impression en haut](https://antoineboucher.info/CV/blog/projects/notes/chitui/images/phone.webp "La même page sur un téléphone.")

## Accès et prudence

| Quoi | Détail |
| --- | --- |
| Réseau | Diffusion UDP au port 3000 pour trouver les imprimantes ; HTTP et WebSocket vers chacune au port 3030 ; la caméra |
| Internet | Seulement pour les bibliothèques de modèles et le premier téléchargement du modèle d'IA |
| Écoute | Toutes les interfaces, port 54780, HTTP simple |
| `master` | Aucune connexion. Quiconque atteint la page peut imprimer et effacer des fichiers |
| Compte par défaut de `changes` | `admin` / `admin` sauf si vous définissez `ADMIN_PASSWORD`. À changer en premier |
| Rôles de `changes` | La page d'administration est réservée aux admins. Les commandes d'imprimante sont ouvertes à tout utilisateur connecté |
| Clé de session | Aléatoire à chaque démarrage sans `SECRET_KEY` |
| Protection absente | Je n'ai rien trouvé contre les formulaires contrefaits envoyés depuis un autre site |

Qui contrôle cette page contrôle une machine qui chauffe, bouge et utilise une résine chimique. Gardez-la sur votre réseau domestique, ne l'exposez pas à Internet et passez par un VPN si vous en avez besoin ailleurs.

La branche annonce une licence dans son README sans inclure de fichier de licence, et le projet d'origine n'en a aucune que GitHub détecte.

L'article [D'une photo à une figurine en résine](https://antoineboucher.info/CV/blog/fr/posts/ai-figurines-3d-printing/) raconte ce qui se passe avant et après cette page : d'une photo à un objet peint.


