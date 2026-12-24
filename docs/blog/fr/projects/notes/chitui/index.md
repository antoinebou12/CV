# ChitUI : piloter des imprimantes résine depuis le navigateur

> Une page sur votre réseau qui trouve les imprimantes 3D résine SDCP, leur envoie des fichiers et lance les impressions, avec une branche à comptes.

- Page HTML: https://antoineboucher.info/CV/blog/fr/projects/notes/chitui/
- Langue: fr
- Traduction (en): https://antoineboucher.info/CV/blog/projects/notes/chitui/index.md
- Publié: 2026-10-23
- Mis à jour: 2026-12-24
- Auteur: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Dépôt: https://github.com/antoinebou12/ChitUI
- Créé: 2025-05-01. Dernière activité: 2025-05-04. Fork de jangrewe/ChitUI
- Commits : 9. Étoiles : 0. Licence : -
- Langages : JavaScript 49%, HTML 25%, Python 23%, CSS 4%



## Imprimer sans promener une clé USB

Une imprimante résine construit un objet une mince couche à la fois, en projetant de la lumière dans un bac de liquide. Les modèles récents sont sur le réseau et parlent un protocole appelé SDCP. ChitUI est un petit programme qu'on fait tourner sur un ordinateur à la maison : on ouvre sa page, on choisit l'imprimante, on envoie un fichier, on lance.

ChitUI est le projet de Jan Grewe, et ce dépôt en est un fork. On y trouve deux choses :

- La branche par défaut, `master`, est le code original, inchangé.
- La branche `changes` contient mon travail. En mai 2025, j'ai reconstruit l'application autour de comptes d'utilisateurs et de commandes d'impression plus nombreuses. Je l'ai proposée au projet d'origine dans la demande de fusion 5, encore ouverte au moment d'écrire cette page.

La suite précise toujours de laquelle il s'agit.

## L'application originale

## Ce qu'ajoute la branche changes

| Domaine | `master` | `changes` |
| --- | --- | --- |
| Connexion | Aucune | Comptes admin et utilisateur, page d'administration |
| Commandes d'impression | Démarrer | Démarrer, pause, reprise, arrêt et file d'attente (par l'API web seulement) |
| Trouver les imprimantes | Diffusion au démarrage | Par interface réseau, balayage du réseau local, ajout par adresse |
| Caméra | Aucune | Relaie la vidéo des modèles équipés |
| En plus | | Travaux planifiés, sauvegardes de la base, description de l'API, visionneuse `.goo` |
| Stockage | En mémoire | SQLite par défaut |

Ce sont des fonctions présentes dans le code. Je n'ai exécuté aucune des deux branches ni essayé avec une imprimante, et la branche est le fruit d'une fin de semaine de travail rapide : attendez-vous à des aspérités.

## Envoyer un fichier et l'imprimer

**Du navigateur à l'imprimante, sur la branche changes**

```text
actors: Vous | Navigateur | ChitUI | Imprimante
ChitUI -> Imprimante: Diffuse « qui est là ? »
Imprimante --> ChitUI: Nom, modèle et adresse
Vous -> Navigateur: Se connecte, choisit un fichier
Navigateur -> ChitUI: Téléverse le fichier
ChitUI -> Imprimante: L'envoie en blocs, avec une empreinte
ChitUI --> Navigateur: Progression
Vous -> Navigateur: Lance l'impression
Navigateur -> ChitUI: `action_print`
ChitUI -> Imprimante: Commande de départ par WebSocket
Imprimante --> ChitUI: État et numéro de couche
```

*Schéma : ChitUI est entre les deux : le navigateur ne parle jamais directement à l'imprimante.*

La caméra suit la même règle. ChitUI va chercher la vidéo sur l'imprimante et la retransmet.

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

## Refuser les inconnus sur le canal en direct

Protéger les pages ne suffit pas quand les boutons envoient aussi des messages par Socket.IO, une connexion bidirectionnelle en direct. La branche y vérifie également la connexion.

[app/socket_handlers.py](https://github.com/antoinebou12/ChitUI/blob/6c9c7301b5794da23fc3d94b4f095a96d3fe32ba/app/socket_handlers.py#L21-L33)

```python
@socketio.on('connect')
def handle_connect():
    """Handle client connection event."""
    if not current_user.is_authenticated:
        return False  # Reject connection

    logger.info(f"Client connected: {current_user.username}")
    emit('printers', printers)

    # Send active uploads
    for task_id, task in upload_progress.items():
        if task['status'] not in ['complete', 'error'] or task['progress'] < 100:
            emit('upload_progress', task)
```

- Lignes 1-2 : S'exécute quand un navigateur ouvre la connexion en direct.
- Lignes 4-5 : Sans utilisateur connecté, pas de connexion. Toutes les commandes suivantes passent par elle.
- Lignes 8 : Le nouveau venu reçoit tout de suite les imprimantes connues.
- Lignes 10-13 : Les envois en cours sont rejoués : une page rechargée retrouve sa barre de progression.

## Une file, un fichier après l'autre

[app/printer_manager.py](https://github.com/antoinebou12/ChitUI/blob/6c9c7301b5794da23fc3d94b4f095a96d3fe32ba/app/printer_manager.py#L641-L664)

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

Le bouton d'impression de la page ne passe pas par cette file : il envoie l'ordre de départ tout de suite, même si l'imprimante est occupée. Seule l'API web peut mettre un fichier en file, avec `"queue": true` dans la requête à `/api/printer/<id>/print`.

La file est en mémoire : redémarrer ChitUI la vide. Une imprimante résine a aussi besoin d'une personne entre deux travaux, pour retirer la pièce et vérifier le bac. Je ne mettrais rien en file sans rester près de la machine.

Le code juge qu'une impression est finie avec un seul test : le dernier état annoncé était « imprime » et celui-ci est « au repos ».

*Schéma : Seul le passage direct de l'impression au repos fait avancer la file.*

Ce test si court réserve deux surprises, d'après ma lecture. Si l'imprimante passe directement de l'impression au repos quand on l'arrête à la main, le fichier suivant part, ce qui n'est sans doute pas voulu. Et si elle annonce un autre état entre les deux, ou si on arrête pendant une pause, la file reste immobile jusqu'à ce qu'on intervienne.

Essayez. Le vase s'imprime et deux fichiers attendent derrière. Arrêtez le vase, recommencez, puis arrêtez-le pendant une pause.

La file ne sait jamais pourquoi une impression s'est terminée. Elle compare seulement les deux dernières annonces, et c'est ainsi qu'arrêter une pièce peut lancer la suivante.

## La faire tourner

Pour la branche avec comptes, son README propose une installation Python (3.10 ou plus récent) :

```bash
git clone -b changes https://github.com/antoinebou12/ChitUI.git
cd ChitUI
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
python main.py run
```

Ces commandes viennent du dépôt ; je ne les ai pas exécutées. La page est au port 54780. Il y a aussi un Dockerfile et un fichier Compose. La découverte fonctionne par diffusion sur le réseau local, le conteneur a donc besoin du réseau de l'hôte, ce qui veut dire qu'il partage le réseau de l'ordinateur sans séparation.

## Accès et prudence

| Quoi | Détail |
| --- | --- |
| Réseau | Diffusion UDP au port 3000 pour trouver les imprimantes ; HTTP et WebSocket vers chacune au port 3030 ; caméra au port 8899 |
| Écoute | Toutes les interfaces, port 54780, HTTP simple |
| `master` | Aucune connexion. Quiconque atteint la page peut imprimer et effacer des fichiers |
| Compte par défaut de `changes` | `admin` / `admin` sauf si vous définissez `ADMIN_PASSWORD`. À changer en premier |
| Rôles de `changes` | L'ajout de comptes est réservé à l'admin, mais les commandes d'imprimante et le journal sont ouverts à tout utilisateur connecté |
| Clé de session | Aléatoire à chaque démarrage sans `SECRET_KEY` |
| Protection absente | Rien contre les formulaires contrefaits envoyés depuis un autre site |

Qui contrôle cette page contrôle une machine qui chauffe, bouge et utilise une résine chimique. Gardez-la sur votre réseau domestique, ne l'exposez pas à Internet et passez par un VPN si vous en avez besoin ailleurs.

La branche annonce une licence dans son README sans inclure de fichier de licence, et le projet d'origine n'en a aucune que GitHub détecte.


