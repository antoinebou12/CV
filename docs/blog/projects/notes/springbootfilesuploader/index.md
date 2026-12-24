# SpringBootFilesUploader: file uploads and a small server console

> A Kotlin Spring Boot API that stores uploaded files in S3 or MinIO, behind sign-in and roles, and can also drive Docker and run SSH commands.

- HTML page: https://antoineboucher.info/CV/blog/projects/notes/springbootfilesuploader/
- Language: en
- Translation (fr): https://antoineboucher.info/CV/blog/fr/projects/notes/springbootfilesuploader/index.md
- Published: 2026-10-23
- Updated: 2026-12-24
- Author: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Repository: https://github.com/antoinebou12/SpringBootFilesUploader
- Created: 2022-01-15. Last activity: 2023-12-15
- Commits: 12. Stars: 0. License: MIT
- Languages: Kotlin 100%



## A coat check for files

The first job is in the name: accept a file, keep it, give it back later. It works like a coat check. The coat goes on a rack (an S3-compatible store such as MinIO), and a ticket goes in a ledger (MongoDB) that says whose number is which coat. You sign in and give the number to get it back.

The code grew past the name. The same application also lists and controls Docker containers, pings a Caddy web server and runs commands on other machines over SSH, all behind JWT sign-in with three roles. That makes it a small server console as much as an uploader. The last commit dates from February 2022 and the README is one line, so this page comes from the source.

## The endpoints

`/auth/**` and the API documentation are public. Everything else needs a token.

| Controller | Endpoints | Who may call |
| --- | --- | --- |
| Auth (`/auth`) | `POST /signin`, `POST /signup`, `POST /signup/admin` | Public; the last one needs an admin |
| Files (`/files`) | `POST /documents`, `GET /{id}` | Upload: moderator or admin. Download: any role |
| User (`/user`) | `GET /{id}/page`, `/profile`, `/mod`, `/admin` | Varies per endpoint |
| Docker (`/containers`) | ping, list, create, start, stop, restart, rename | Ping: any signed-in user. The rest: admin, see the role bug below |
| Caddy (`/caddy`) | `GET /ping` | Any signed-in user |
| SSH (`/ssh`) | `POST /cli` | Admin |

springdoc serves the interactive API documentation at `/api-docs`.

## From upload to download

A **JWT** (JSON Web Token) is a signed pass: the server hands it out at sign-in and can later check the signature without keeping a session.

**Storing a file and getting it back**

```text
actors: Client | API | File store | MongoDB
Client -> API: Uploads a document with its token
API -> API: Checks role and file extension
API -> File store: Saves the bytes under a random folder
API -> MongoDB: Counts files to make the next id
API -> MongoDB: Saves name, type, size and path
API --> Client: File id and name
Client -> API: `GET /files/{id}`
API -> MongoDB: Looks the id up
API -> File store: Reads the object
API --> Client: The file as an attachment
```

## How it is put together

Controllers check who is calling, services do the work, and repositories talk to the outside. File storage sits behind a `FileRepository` interface, so another store could replace S3 without touching the service.

*Diagram: One application, several outside services. The file feature uses only the top two.*

## Two places for every file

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

- Lines 9: A random folder name, so two files both called `report.pdf` do not overwrite each other.
- Lines 10-11: The bytes go to the store first.
- Lines 13-22: Then the ticket: id, path, name, type and size.
- Lines 14: The id is "number of files so far, plus one". Two uploads at the same moment can get the same one.

If saving the ticket fails, the bytes stay in the store with nothing pointing to them. Writing to two systems has no shared undo, so real services plan a cleanup for this.

Line 14 hides a second trap. Suppose the ledger holds 11 tickets and two people upload at the same moment:

| Step | Upload A, `notes.pdf` | Upload B, `plan.pdf` |
| --- | --- | --- |
| Store the bytes | In its own random folder | In its own random folder |
| Count the tickets | 11, so the new number is 12 | 11, so the new number is 12 |
| Save the ticket | Number 12 | Number 12 |

Both files are safe on the rack, but a later request for number 12 only ever returns one of them. The cure is already in the code: line 9 makes a random identifier that no other upload will have, and it could be the ticket number.

## A sign-up that trusts the request

This part is a good lesson in why the server must decide roles, not the visitor.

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

- Lines 1-2: The list of roles comes straight from the request body.
- Lines 5-11: The server grants a role because the request names it. It should give every new account the ordinary role, and let an admin raise it later.
- Lines 12-17: Any other word gives the ordinary user role.
- Lines 19: The admin role is not reachable here; it has its own endpoint that requires an admin.

Below, you write the request. It starts by asking for `admin`. Then try `mod`, and finally switch on the fix.

The word that sounds dangerous does nothing, and the short one next to it opens the door. Both come from the visitor, and that is the real fault: the list should not be read at all. The empty list shows the opposite problem, an account that exists and can do almost nothing.

## Run it

You need Java 11, MongoDB and an S3-compatible store. The Compose file in the repository is empty, so start the two services yourself, then put the same name and password in the application's settings. I did not run these commands.

```bash
docker run -d -p 27017:27017 mongo
docker run -d -p 9000:9000 -e MINIO_ROOT_USER=choose-a-name \
  -e MINIO_ROOT_PASSWORD=choose-a-password minio/minio server /data
./gradlew bootRun
```

The default `local` profile also points to a Spring Cloud Config server on port 8888. Roles are read from MongoDB and nothing creates them, so insert `ROLE_USER`, `ROLE_MODERATOR` and `ROLE_ADMIN` before signing up.

The `Dockerfile` copies `project-0.0.2.jar` while the build now produces version 0.0.3, so fix that name before building an image.

## Access it needs

| Service | Default | Used by |
| --- | --- | --- |
| MongoDB | `localhost:27017` | Users, roles, file and server records |
| MinIO or S3 | `localhost:9000`, bucket `fus` | File bytes; the bucket is created at start |
| Docker Engine API | `127.0.0.1:2375`, no password | Container endpoints |
| Caddy admin API | `localhost:2019` | Ping and configuration mapping |
| SSH hosts | Given in each request, with username and password | The command endpoint |

Access to the Docker port is close to full control of the machine, and the SSH endpoint runs whatever an admin sends. Keep this on a private test network.

## Built with

Kotlin 1.6 on Spring Boot 2.6.3, with Spring Security and Spring Data MongoDB. The AWS SDK talks to S3 or MinIO, `docker-java` to Docker, Apache MINA SSHD to remote hosts, `jjwt` signs the tokens and springdoc writes the API documentation. These are the versions of early 2022.

## Limits

- **Roles read from the sign-up request**, as shown above.
- **Role names that never match.** The Docker controller checks for `MOD`, but the role is `MODERATOR`, so only admins get through.
- **No file ownership.** A ticket does not say whose file it is, so the service cannot check that before giving it back.
- **Huge uploads held in memory.** The limit is 500,000 MB, the size check is commented out and the whole file is loaded before it is sent on.
- **Only the extension is checked**, not what is inside the file.
- **Default secrets in the configuration files**, including the token signing key. Replace them all.
- **Almost no tests**: one checks that the application starts.


