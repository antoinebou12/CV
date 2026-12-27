# bloc : le stockage infonuagique dans la barre latérale de Blender

> Une extension Blender pour lister, envoyer, télécharger et importer des fichiers d'Amazon S3 ou d'un serveur MinIO sans quitter la vue 3D.

- Page HTML: https://antoineboucher.info/CV/blog/fr/projects/notes/bloc/
- Langue: fr
- Traduction (en): https://antoineboucher.info/CV/blog/projects/notes/bloc/index.md
- Publié: 2026-10-23
- Mis à jour: 2026-12-26
- Auteur: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Dépôt: https://github.com/antoinebou12/bloc
- Créé: 2025-01-07. Dernière activité: 2025-01-09. Fork de MrKuros/Blender-Cloud-Storage
- Commits : 36. Étoiles : 1. Licence : GPL-3.0
- Langages : Python 100%



## Pourquoi ce projet

Les artistes qui partagent des modèles se passent souvent les fichiers à la main : télécharger d'une page web, retrouver le fichier, l'importer. Le *stockage d'objets* est une sorte de disque en ligne très simple. Les fichiers vivent dans un contenant nommé, le compartiment, et les programmes y accèdent avec une paire de clés. Amazon S3 est le service le plus connu ; MinIO est un serveur qui parle le même langage et tourne sur votre propre machine.

bloc place ce compartiment dans la barre latérale de Blender.

## Qui a écrit quoi

L'extension a commencé avec [Blender-Cloud-Storage](https://github.com/MrKuros/Blender-Cloud-Storage) de MrKuros, pour S3. Mon fork ajoute, en janvier 2025, MinIO à côté de S3, plusieurs connexions enregistrées, une arborescence de dossiers avec recherche, l'importation de maillages dans la scène et un manifeste Blender. Le code désigne toujours MrKuros comme auteur et responsable.

## Ce qu'on fait depuis le panneau

Le panneau est dans la barre latérale de la vue 3D, sous l'onglet **Cloud**.

| Action | Ce qui se passe |
| --- | --- |
| Refresh File List | Liste le compartiment et le dessine en dossiers qu'on peut ouvrir |
| Search | Garde les noms qui contiennent ce que vous tapez |
| Upload Current File | Envoie le fichier `.blend` enregistré, sous son propre nom |
| Download | Enregistre un fichier dans votre dossier temporaire |
| Load to Scene | Télécharge un fichier STL, OBJ, PLY ou USD et l'importe |
| Delete | Supprime l'objet du compartiment |

## Lister un compartiment

Un compartiment n'a pas de vrais dossiers. Un nom comme `props/chairs/oak.obj` est une seule longue clé, et l'extension la découpe aux `/` pour bâtir l'arbre que vous voyez.

Ouvrez `chairs/` ci-dessous, supprimez ses deux fichiers, puis remontez d'un dossier. Ou ajoutez une ligne comme `lampes/bureau/rouge.obj`.

Un dossier n'est que le début commun à plusieurs noms. Quand le dernier de ces noms s'en va, le dossier disparaît aussi.

**Rafraîchir puis importer**

```text
actors: Vous | Panneau | Client de stockage | Compartiment
Vous -> Panneau: Refresh File List
Panneau -> Client de stockage: Liste les objets (dans un fil)
Client de stockage -> Compartiment: Requête avec vos clés
Compartiment --> Client de stockage: Noms des objets
Client de stockage --> Panneau: Arbre de dossiers
Vous -> Panneau: Load to Scene sur un OBJ
Panneau -> Client de stockage: Télécharge-le
Client de stockage -> Compartiment: Demande l'objet
Compartiment --> Panneau: Fichier dans le dossier temporaire
Panneau -> Panneau: Importe le maillage
```

[addon.py](https://github.com/antoinebou12/bloc/blob/6c83c217d541b632fdb0b8acc998c37e6f910075/addon.py#L304-L326)

```python
def execute(self, context):
    global is_refreshing
    is_refreshing = True

    def background_update():
        global cached_file_list, cached_tree
        files = list_files_in_bucket()
        cached_file_list = files

        tree = {}
        for file in files:
            parts = file.split("/")
            current_level = tree
            for part in parts:
                if part not in current_level:
                    current_level[part] = {}
                current_level = current_level[part]
        cached_tree = tree

        schedule_update_scene_collection(files)

    threading.Thread(target=background_update, daemon=True).start()
    return {"FINISHED"}
```

- Lignes 2-3 : On affiche « Refreshing... » tout de suite.
- Lignes 5-8 : L'appel réseau peut être lent : il tourne à part de l'interface.
- Lignes 10-18 : Chaque nom est découpé aux `/` et les morceaux sont imbriqués, ce qui donne un arbre de dossiers.
- Lignes 20 : Un fil ne doit pas modifier les données de Blender : le résultat passe par une minuterie du fil principal.
- Lignes 22-23 : On démarre le fil et on revient aussitôt : Blender reste utilisable.

## Un Delete qui ne supprime rien {#slash}

Sous Windows, cet arbre cache un piège. L'extension coupe `chairs/model.obj` au `/` pour dessiner les dossiers, puis recolle les morceaux avec `os.path.join`, un outil fait pour les fichiers d'un disque. Les disques Windows utilisent `\`, et le bouton demande donc `chairs\model.obj`. Le compartiment n'a rien sous ce nom.

Download signale un échec. Delete, non, car S3 répond aussi « c'est fait » pour un nom qu'il n'a pas.

**Delete sous Windows, pour un fichier rangé dans un dossier**

```text
actors: Vous | Panneau | Compartiment
Vous -> Panneau: Delete sur `model.obj` dans `chairs/`
Panneau -> Panneau: Recolle le nom avec `\`
Panneau -> Compartiment: Supprime `chairs\model.obj`
Compartiment --> Panneau: Fait, mais rien ne portait ce nom
Panneau --> Vous: « Deleted chairs\model.obj »
Vous -> Panneau: Regarde la liste de nouveau
Panneau --> Vous: `model.obj` est toujours là
```

Une ligne répare les trois boutons :

```python
# dans draw_file_tree, à la place de os.path.join(path, key)
current_path = f"{path}/{key}" if path else key
```

J'ai fait tourner le code de l'extension sous Windows avec un faux compartiment, avant et après. Avant, Delete affichait « Deleted » et le fichier restait. Après, il était parti. Sous macOS et Linux, la ligne d'origine donne déjà le bon nom.

## Deux fichiers, un seul nom {#names}

L'arbre se trompe d'un caractère. Les copies, elles, perdent tout le dossier, car elles ne gardent que la fin du nom.

| Vous faites | Il vous reste |
| --- | --- |
| Télécharger `chairs/model.obj`, puis `lamps/model.obj` | Un seul `model.obj` dans le dossier temporaire : la lampe |
| Envoyer `one/scene.blend`, puis `two/scene.blend` | Un seul `scene.blend` en haut du compartiment : le second |

Rien ne vous demande votre avis avant de remplacer. Sortez un téléchargement du dossier temporaire avant le suivant, et donnez à chaque scène son propre nom. S3 peut aussi garder les anciennes versions d'un fichier, si vous activez les versions sur le compartiment.

## Un panneau, deux bibliothèques

S3 et MinIO ont des bibliothèques Python différentes. L'extension lit la connexion active et construit le bon client ; le reste du code vérifie le même type.

[addon.py](https://github.com/antoinebou12/bloc/blob/6c83c217d541b632fdb0b8acc998c37e6f910075/addon.py#L118-L140)

```python
def initialize_cloud_client():
    global s3_client, minio_client
    conn = get_active_connection()
    if not conn:
        logger.error("No active cloud connection.")
        return

    if conn.cloud_type == "minio":
        from minio import Minio
        minio_client = Minio(
            conn.endpoint_url.replace("http://", "").replace("https://", ""),
            access_key=conn.access_key,
            secret_key=conn.secret_key,
            secure=conn.endpoint_url.startswith("https://")
        )
    elif conn.cloud_type == "s3":
        import boto3
        s3_client = boto3.client(
            "s3",
            aws_access_key_id=conn.access_key,
            aws_secret_access_key=conn.secret_key,
            region_name=conn.region_name
        )
```

- Lignes 2-6 : Sans connexion enregistrée, il n'y a rien à faire.
- Lignes 8-15 : MinIO veut un nom d'hôte sans `http://` ; le préfixe décide seulement si le lien est chiffré.
- Lignes 16-23 : S3 veut les clés et une région, et trouve l'adresse tout seul.

*Schéma : Le panneau passe par l'un ou l'autre client, selon la connexion active.*

## Installer

Il faut Blender 4.3 ou plus récent. Téléchargez `addon.py` depuis [mon fork](https://github.com/antoinebou12/bloc) (la commande de clonage du README pointe encore vers l'original), puis **Edit > Preferences > Add-ons > Install**. Dans les préférences de l'extension, ajoutez une connexion : type, adresse, clés, région et nom du compartiment. Il faut aussi un compartiment S3 ou un serveur MinIO en marche. Je n'ai pas exécuté ces étapes pour cette page.

## Les accès et les risques

| Il utilise | Pour | Attention |
| --- | --- | --- |
| Clé d'accès et clé secrète | Chaque requête | Elles sont gardées dans les préférences de Blender ; le champ mot de passe ne fait que les masquer à l'écran |
| Le réseau | Votre stockage et `pip` | Au démarrage, il installe `boto3`, `minio` et `rapidfuzz` s'ils manquent |
| Le droit de suppression | Le bouton Delete | Un clic supprime l'objet, sans confirmation dans le code |
| Le dossier temporaire | Les téléchargements | Un fichier du même nom est écrasé |

Donnez à la clé l'accès à un seul compartiment, et sans droit de suppression si vous ne faites que lire. Prenez une adresse `https` dès que vous sortez de votre ordinateur.

## Si quelque chose ne marche pas

Ces cas viennent d'une lecture du code, pas d'un essai. Aucun ne demande de modifier l'extension.

| Ce que vous voyez | Pourquoi | Quoi faire |
| --- | --- | --- |
| L'envoi ou la suppression échoue juste après l'ouverture de Blender | Les deux utilisent un client que seuls la liste, le téléchargement et le chargement créent | Cliquez d'abord sur Refresh File List |
| Vous avez changé de connexion et voyez encore l'ancien serveur | La liste garde le client qu'elle a déjà | Téléchargez un fichier une fois, ou redémarrez Blender |
| Sous Windows, Download échoue et Delete ne fait rien pour un fichier rangé dans un dossier | [L'arbre recolle le nom](#slash) avec `\`, alors que le compartiment le connaît avec `/` | Tapez une partie du nom dans Search : ces boutons utilisent le nom d'origine |
| Un gros compartiment S3 s'arrête à 1 000 noms | S3 répond une page à la fois, et le code ne demande pas la suivante | Gardez un plus petit compartiment pour Blender. Les connexions MinIO listent tout |

## Les limites

- Le README annonce encore l'envoi d'un fichier avec ses textures. Le `addon.py` actuel n'envoie que le fichier `.blend`.
- Les fichiers `.blend` se téléchargent mais ne se chargent pas dans la scène.
- Une classe de recherche approximative existe dans le fichier, mais le panneau compare simplement le texte.
- Le fichier de licence est GPL-3.0, alors que `pyproject.toml` dit MIT.


