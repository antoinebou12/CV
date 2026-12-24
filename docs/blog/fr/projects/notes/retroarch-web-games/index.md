# retroarch-web-games : une console dans le navigateur, hébergée chez soi

> Une configuration Docker archivée qui sert le lecteur web RetroArch depuis votre machine, pour jouer dans un onglet aux jeux rétro que vous possédez.

- Page HTML: https://antoineboucher.info/CV/blog/fr/projects/notes/retroarch-web-games/
- Langue: fr
- Traduction (en): https://antoineboucher.info/CV/blog/projects/notes/retroarch-web-games/index.md
- Publié: 2026-10-23
- Mis à jour: 2026-12-24
- Auteur: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Dépôt: https://github.com/antoinebou12/retroarch-web-games
- Créé: 2020-08-27. Dernière activité: 2026-03-05 (archivé)
- Commits : 151. Étoiles : 59. Licence : MIT
- Langages : HTML 47%, JavaScript 24%, Python 14%, Shell 12%, Dockerfile 4%



## Une console dans un onglet

RetroArch est une interface pour de nombreux émulateurs d'anciennes consoles, qu'il appelle des cœurs. Le projet libretro peut le compiler en WebAssembly : il tourne alors dans une page web, sans rien installer du côté du joueur.

Ce projet place cette version web dans un conteneur Docker avec le serveur web nginx. L'idée : démarrer un conteneur à la maison, ouvrir une page depuis n'importe quel ordinateur du réseau et jouer. J'ai archivé le dépôt ; considérez-le comme la trace de sa construction.

## Jouez ici

Le dépôt est archivé, mais l'émulateur qu'il empaquetait fonctionne toujours. Lancez le jeu pour charger RetroArch avec un petit casse-tête libre, Libbet and the Magic Floor. Roulez vers une tuile de la même teinte ou de la teinte plus claire suivante, puis du blanc au noir. Chaque changement de teinte laisse une trace. Laissez 90 % des traces possibles, puis rejoignez la sortie.

Select lance une démonstration qui explique les règles. Au clavier, gardez R enfoncé pour reculer dans le temps. Le projet d'origine servait RetroArch depuis un conteneur. Ici, la version web officielle a été convertie de WebAssembly en JavaScript simple pour fonctionner dans la page.

## Apportez vos propres jeux

Aucun émulateur ne donne de droits sur un jeu. Utilisez seulement des fichiers de jeux que vous possédez légalement.

Le dépôt contient aussi un script, lancé par défaut à la construction, qui télécharge des collections de jeux depuis des archives publiques. Une bonne partie de ce contenu est protégée par le droit d'auteur. Je ne recommande pas de le lancer, et les étapes plus bas l'écartent.

## Le contenu de la boîte

| Fichier | Rôle |
| --- | --- |
| `Dockerfile` | Construit l'image en deux temps : le lecteur web, puis le dossier web |
| `setup_retroarch.sh` | Télécharge le lecteur web de libretro et le décompresse |
| `entrypoint.sh` | Refait les listes de fichiers, puis démarre nginx |
| `sort_mkdir.sh` | Classe les éléments en dossiers selon la première lettre |
| `docker-compose.yml` | Construit et lance le service sur le port 8080 |
| `.github/workflows/` | Construit l'image pour plusieurs types de processeurs |

Les émulateurs eux-mêmes sont le travail de libretro et de ses contributeurs. Le README cite aussi les Dockerfiles d'Inglebard comme base. Ma part est l'emballage : les scripts, le conteneur et l'automatisation.

## De la construction à la partie

**Construire l'image, puis jouer**

```text
actors: Vous | Docker | libretro | Navigateur
== Construction
Vous -> Docker: Construit l'image
Docker -> libretro: Demande la version web d'hier
libretro --> Docker: Une archive compressée
Docker -> Docker: La décompresse dans le dossier web
== Exécution
Vous -> Docker: Démarre le conteneur
Docker -> Docker: Refait les listes de fichiers
Navigateur -> Docker: Ouvre la page sur le port 8080
Docker --> Navigateur: Lecteur, cœurs et listes
Vous -> Navigateur: Ajoute un jeu qui vous appartient
```

Une fois lancé, le serveur fait très peu de choses. Il distribue des fichiers statiques. L'émulation se passe sur l'ordinateur qui affiche la page.

*Schéma : Le conteneur ne fait que servir des fichiers. L'émulateur et vos sauvegardes sont dans le navigateur.*

## Télécharger la version d'hier

libretro publie une nouvelle version web chaque nuit. Le script demande celle datée d'hier, pour que l'image ne livre jamais un vieux lecteur. En contrepartie, deux constructions à une semaine d'écart peuvent donner des images différentes.

[setup_retroarch.sh](https://github.com/antoinebou12/retroarch-web-games/blob/71b41f91e252873023336b14d4582aa1ac5e2b44/setup_retroarch.sh#L14-L35)

```bash
# Download RetroArch archive for yesterday's date
ARCHIVE_NAME="$(date -d "yesterday" '+%Y-%m-%d')_RetroArch.7z"
wget "https://buildbot.libretro.com/nightly/emscripten/${ARCHIVE_NAME}" || { echo "Failed to download archive"; exit 1; }

# Extract the RetroArch archive
if 7z x -y "${ARCHIVE_NAME}"; then
    if [ -d "retroarch" ]; then
        cp -r retroarch/. .
        rm -rf retroarch
    else
        echo "Extraction did not create the expected 'retroarch' directory."
    fi
else
    echo "Failed to extract ${ARCHIVE_NAME}"
    exit 1
fi
# Remove a specific script tag from index.html if present
if [ -f "./index.html" ]; then
    sed -i '/<script src="analytics.js"><\/script>/d' ./index.html
else
    echo "index.html not found, skipping script tag removal."
fi
```

- Lignes 2 : Forme le nom du fichier avec la date d'hier, par exemple `2026-01-31_RetroArch.7z`.
- Lignes 3 : Le télécharge. S'il n'y a pas de version ce jour-là, on arrête avec un message.
- Lignes 6-16 : Décompresse l'archive. Les fichiers arrivent dans un dossier `retroarch` ; son contenu est remonté à la racine web.
- Lignes 18-22 : Retire la balise du script de statistiques de la page, si elle existe.

## Un site web qui se fait passer pour un disque

Un émulateur écrit pour un ordinateur s'attend à des dossiers et à des fichiers. Un navigateur n'a pas de disque à offrir, donc le lecteur en fabrique un faux avec la bibliothèque BrowserFS. L'extrait vient de la copie du script du lecteur web conservée dans le dépôt, qui provient du lecteur web de RetroArch.

[libretro.js](https://github.com/antoinebou12/retroarch-web-games/blob/71b41f91e252873023336b14d4582aa1ac5e2b44/libretro.js#L101-L119)

```javascript
/* create an XmlHttpRequest filesystem for the bundled data */
var xfs1 = new BrowserFS.FileSystem.XmlHttpRequest(
   ".index-xhr",
   "assets/frontend/bundle/"
);
/* create an XmlHttpRequest filesystem for core assets */
var xfs2 = new BrowserFS.FileSystem.XmlHttpRequest(
   ".index-xhr",
   "assets/cores/"
);

console.log("WEBPLAYER: initializing filesystem: " + backend);
mfs.mount("/home/web_user/retroarch/userdata", afs);

mfs.mount("/home/web_user/retroarch/bundle", xfs1);
mfs.mount("/home/web_user/retroarch/userdata/content/downloads", xfs2);
BrowserFS.initialize(mfs);
var BFS = new BrowserFS.EmscriptenFS();
FS.mount(BFS, { root: "/home" }, "/home");
```

- Lignes 1-5 : Un dossier en lecture seule appuyé sur le serveur. `.index-xhr` est sa table des matières ; les fichiers sont chargés quand l'émulateur les ouvre.
- Lignes 6-10 : Un second dossier du même genre, pour les fichiers sous `assets/cores/` sur le serveur.
- Lignes 13 : Vos propres données vont dans `userdata`, gardé dans le stockage IndexedDB du navigateur quand il existe.
- Lignes 15-16 : Les deux dossiers du serveur sont montés dans le répertoire de l'émulateur.
- Lignes 17-19 : Le faux disque est remis à l'émulateur compilé.

Un navigateur ne peut pas lister un dossier web. C'est pourquoi `entrypoint.sh` lance un petit indexeur à chaque démarrage : il écrit la table des matières que le lecteur consulte.

Cette table est un seul fichier JSON. Un dossier est une paire d'accolades, un fichier est le mot `null`. Pour un dossier inventé qui contiendrait un jeu à vous, on lirait :

```json
{ "cores": { "mon-propre-jeu.gb": null } }
```

Voilà qui explique la panne la plus déroutante. Un fichier ajouté à un conteneur en marche est bien là, et nginx le servirait, mais le lecteur ne le montre pas, parce qu'il n'est pas dans la table. Redémarrer le conteneur relance l'indexeur. Une construction qui s'arrête sur « Failed to download archive », c'est autre chose : libretro n'a pas de fichier à la date d'hier.

## Le lancer

Il faut Docker. D'abord, modifiez le `Dockerfile` : retirez la ligne qui lance `InternetArchive.py` et les lignes qui lancent `sort_mkdir.sh` sur les dossiers qu'il aurait créés. Ensuite :

```bash
git clone https://github.com/antoinebou12/retroarch-web-games.git
cd retroarch-web-games
docker compose up -d --build
```

Ouvrez `http://localhost:8080`. Je n'ai pas exécuté ces commandes pour cette page. La construction dépend d'un serveur externe et d'outils qui ont pu changer depuis 2020, et le projet est archivé : attendez-vous à corriger quelque chose.

## Accès et prudence

- **Réseau :** la construction télécharge du logiciel sur Internet sans vérifier de somme de contrôle. Un conteneur lancé écoute sur le port 8080.
- **Pas de connexion :** quiconque atteint ce port peut utiliser la page. Gardez-la sur le réseau de la maison.
- **HTTP simple :** placez devant un relais avec HTTPS et un mot de passe si vous l'exposez.
- **Votre navigateur :** les sauvegardes et les fichiers ajoutés y sont conservés. Effacer les données du site les supprime.

## Ce que ça enseigne

Emballer le logiciel des autres demande surtout de la précision. Demander « la version d'hier » était pratique et fragile ; une version fixe avec une somme de contrôle se construirait toujours de la même façon. Séparer le lecteur des fichiers de jeux, pour que l'image n'en contienne aucun, l'aurait gardée petite et propre.


