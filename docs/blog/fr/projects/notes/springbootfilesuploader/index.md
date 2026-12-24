# SpringBootFilesUploader : envoi de fichiers et petite console serveur

> Une API Kotlin Spring Boot qui range les fichiers dans S3 ou MinIO, derrière une connexion à rôles, et qui peut piloter Docker et lancer des commandes SSH.

- Page HTML: https://antoineboucher.info/CV/blog/fr/projects/notes/springbootfilesuploader/
- Langue: fr
- Traduction (en): https://antoineboucher.info/CV/blog/projects/notes/springbootfilesuploader/index.md
- Publié: 2026-10-23
- Mis à jour: 2026-12-24
- Auteur: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Dépôt: https://github.com/antoinebou12/SpringBootFilesUploader
- Créé: 2022-01-15. Dernière activité: 2023-12-15
- Commits : 12. Étoiles : 0. Licence : MIT
- Langages : Kotlin 100%



## Un vestiaire pour les fichiers

La première tâche est dans le nom : recevoir un fichier, le garder, le redonner plus tard. Cela ressemble à un vestiaire. Le manteau va sur un cintre (un stockage compatible S3 comme MinIO), et une fiche va dans un registre (MongoDB) qui dit quel numéro correspond à quel manteau. Vous vous connectez et donnez le numéro pour le reprendre.

Le code a dépassé son nom. La même application liste et pilote aussi des conteneurs Docker, interroge un serveur Web Caddy et exécute des commandes sur d'autres machines par SSH, le tout derrière une connexion JWT avec trois rôles. C'est donc une petite console serveur autant qu'un service d'envoi. Le dernier commit date de février 2022 et le README tient en une ligne : cette page vient du code source.

## Les points d'accès

`/auth/**` et la documentation de l'API sont publics. Tout le reste exige un jeton.

| Contrôleur | Points d'accès | Qui peut appeler |
| --- | --- | --- |
| Auth (`/auth`) | `POST /signin`, `POST /signup`, `POST /signup/admin` | Public ; le dernier exige un administrateur |
| Files (`/files`) | `POST /documents`, `GET /{id}` | Envoi : modérateur ou administrateur. Téléchargement : tout rôle |
| User (`/user`) | `GET /{id}/page`, `/profile`, `/mod`, `/admin` | Varie selon le point d'accès |
| Docker (`/containers`) | ping, liste, création, démarrage, arrêt, redémarrage, renommage | Ping : tout utilisateur connecté. Le reste : administrateur, voir le bogue de rôle plus bas |
| Caddy (`/caddy`) | `GET /ping` | Tout utilisateur connecté |
| SSH (`/ssh`) | `POST /cli` | Administrateur |

springdoc sert la documentation interactive de l'API à `/api-docs`.

## De l'envoi au téléchargement

Un **JWT** (JSON Web Token) est un laissez-passer signé : le serveur le remet à la connexion et peut ensuite vérifier la signature sans garder de session.

**Ranger un fichier et le reprendre**

```text
actors: Client | API | Stockage | MongoDB
Client -> API: Envoie un document avec son jeton
API -> API: Vérifie le rôle et l'extension
API -> Stockage: Range les octets dans un dossier aléatoire
API -> MongoDB: Compte les fichiers pour créer l'identifiant
API -> MongoDB: Note nom, type, taille et chemin
API --> Client: Identifiant et nom
Client -> API: `GET /files/{id}`
API -> MongoDB: Cherche l'identifiant
API -> Stockage: Lit l'objet
API --> Client: Le fichier en pièce jointe
```

## Comment c'est construit

Les contrôleurs vérifient qui appelle, les services font le travail et les dépôts de données parlent à l'extérieur. Le stockage de fichiers se cache derrière une interface `FileRepository` : un autre stockage pourrait remplacer S3 sans toucher au service.

*Schéma : Une application, plusieurs services externes. La fonction de fichiers n'utilise que les deux du haut.*

## Deux endroits pour chaque fichier

[src/main/kotlin/com/api/project/service/FilesService.kt](https://github.com/antoinebou12/SpringBootFilesUploader/blob/3be3bbc6d828edf840ab6edaffee661db671d7db/src/main/kotlin/com/api/project/service/FilesService.kt#L14-L37)

```kotlin
fun addDocument(
    document: ByteArray,
    fileName: String,
    extType: String,
    contentType: String,
    size: Long
): FileModel {

    val fileUUID = UUID.randomUUID().toString()
    val filePath = "files/${fileUUID}/${fileName}"
    fileRepository.putDocument(filePath, document)

    val filesModel = FileModel(
        fileId = filesMongo.getNewFileId(),
        filePath = filePath,
        fileName = fileName,
        extType = extType,
        fileUUID = fileUUID,
        contentType = contentType,
        fileSize = size
    )
    filesMongo.saveFile(filesModel)
    return filesModel
}
```

- Lignes 9 : Un nom de dossier aléatoire : deux fichiers nommés `rapport.pdf` ne s'écrasent pas.
- Lignes 10-11 : Les octets partent d'abord vers le stockage.
- Lignes 13-22 : Puis la fiche : identifiant, chemin, nom, type et taille.
- Lignes 14 : L'identifiant vaut « nombre de fichiers jusqu'ici, plus un ». Deux envois simultanés peuvent recevoir le même.

Si l'enregistrement de la fiche échoue, les octets restent dans le stockage sans que rien ne les désigne. Deux systèmes n'ont pas d'annulation commune : un vrai service prévoit un ménage.

La ligne 14 cache un deuxième piège. Supposons que le registre compte 11 fiches et que deux personnes envoient un fichier au même moment :

| Étape | Envoi A, `notes.pdf` | Envoi B, `plan.pdf` |
| --- | --- | --- |
| Ranger les octets | Dans son dossier aléatoire | Dans son dossier aléatoire |
| Compter les fiches | 11, donc le nouveau numéro est 12 | 11, donc le nouveau numéro est 12 |
| Enregistrer la fiche | Numéro 12 | Numéro 12 |

Les deux fichiers sont bien sur leur cintre, mais une demande pour le numéro 12 n'en rendra jamais qu'un seul. Le remède est déjà dans le code : la ligne 9 fabrique un identifiant aléatoire qu'aucun autre envoi n'aura, et il pourrait servir de numéro de fiche.

## Une inscription qui croit la demande

Ce passage montre bien pourquoi c'est au serveur de choisir les rôles, pas au visiteur.

[src/main/kotlin/com/api/project/controller/AuthController.kt](https://github.com/antoinebou12/SpringBootFilesUploader/blob/3be3bbc6d828edf840ab6edaffee661db671d7db/src/main/kotlin/com/api/project/controller/AuthController.kt#L84-L102)

```kotlin
val strRoles: Set<String> = signUpRequest.roles
val roles: MutableSet<RoleModel> = HashSet()
strRoles.forEach(Consumer { role: String? ->
    when (role) {
        "mod" -> {
            val modRole: RoleModel? = roleRepository.findByName(ERole.ROLE_MODERATOR)
            if (modRole != null) {
                roles.add(modRole)
            }
        }
        else -> {
            val userRole: RoleModel? = roleRepository.findByName(ERole.ROLE_USER)
            if (userRole != null) {
                roles.add(userRole)
            }
        }
    }
})
user.roles = roles
```

- Lignes 1-2 : La liste des rôles vient directement du corps de la demande.
- Lignes 5-11 : Le serveur accorde un rôle parce que la demande le nomme. Il devrait donner le rôle ordinaire à tout nouveau compte, puis laisser un administrateur le changer.
- Lignes 12-17 : Tout autre mot donne le rôle d'utilisateur ordinaire.
- Lignes 19 : Le rôle d'administrateur n'est pas accessible ici ; il a son propre point d'accès, réservé aux administrateurs.

Ci-dessous, c'est vous qui écrivez la demande. Elle commence par réclamer `admin`. Essayez ensuite `mod`, puis activez la correction.

Le mot qui semble dangereux ne fait rien, et le petit mot d'à côté ouvre la porte. Les deux viennent du visiteur, et c'est là la vraie faute : cette liste ne devrait pas être lue du tout. La liste vide montre le problème inverse, un compte qui existe et ne peut presque rien faire.

## Le lancer

Il faut Java 11, MongoDB et un stockage compatible S3. Le fichier Compose du dépôt est vide : démarrez les deux services vous-même, puis mettez le même nom et le même mot de passe dans les réglages de l'application. Je n'ai pas exécuté ces commandes.

```bash
docker run -d -p 27017:27017 mongo
docker run -d -p 9000:9000 -e MINIO_ROOT_USER=choose-a-name \
  -e MINIO_ROOT_PASSWORD=choose-a-password minio/minio server /data
./gradlew bootRun
```

Le profil `local`, actif par défaut, vise aussi un serveur Spring Cloud Config sur le port 8888. Les rôles sont lus dans MongoDB et rien ne les crée : insérez `ROLE_USER`, `ROLE_MODERATOR` et `ROLE_ADMIN` avant de vous inscrire.

Le `Dockerfile` copie `project-0.0.2.jar` alors que la compilation produit maintenant la version 0.0.3 : corrigez ce nom avant de construire une image.

## Les accès nécessaires

| Service | Valeur par défaut | Utilisé par |
| --- | --- | --- |
| MongoDB | `localhost:27017` | Utilisateurs, rôles, fiches des fichiers et des serveurs |
| MinIO ou S3 | `localhost:9000`, compartiment `fus` | Octets des fichiers ; le compartiment est créé au démarrage |
| API Docker Engine | `127.0.0.1:2375`, sans mot de passe | Points d'accès des conteneurs |
| API d'administration Caddy | `localhost:2019` | Ping et conversion de configuration |
| Hôtes SSH | Donnés à chaque demande, avec nom et mot de passe | Le point d'accès de commande |

L'accès au port Docker équivaut presque au contrôle complet de la machine, et le point d'accès SSH exécute ce qu'un administrateur envoie. Gardez cela sur un réseau d'essai privé.

## Les outils

Kotlin 1.6 sur Spring Boot 2.6.3, avec Spring Security et Spring Data MongoDB. Le SDK AWS parle à S3 ou MinIO, `docker-java` à Docker, Apache MINA SSHD aux hôtes distants, `jjwt` signe les jetons et springdoc rédige la documentation de l'API. Ce sont les versions du début de 2022.

## Les limites

- **Des rôles lus dans la demande d'inscription**, comme montré plus haut.
- **Des noms de rôles qui ne concordent jamais.** Le contrôleur Docker vérifie `MOD`, mais le rôle est `MODERATOR` : seuls les administrateurs passent.
- **Aucune notion de propriétaire.** Une fiche ne dit pas à qui est le fichier : le service ne peut donc pas le vérifier avant de le rendre.
- **De très gros envois gardés en mémoire.** La limite est de 500 000 Mo, la vérification de taille est en commentaire et le fichier est chargé au complet avant d'être transmis.
- **Seule l'extension est vérifiée**, pas le contenu du fichier.
- **Des secrets par défaut dans les fichiers de configuration**, dont la clé de signature des jetons. Remplacez-les tous.
- **Presque aucun test** : un seul vérifie que l'application démarre.


