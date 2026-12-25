# Maestro : d'une page de partition à un fichier MIDI

> Une application web d'équipe qui lit une partition numérisée avec Audiveris et rend un fichier MIDI, avec mon travail sur les conteneurs, la CI et le serveur.

- Page HTML: https://antoineboucher.info/CV/blog/fr/projects/notes/maestro/
- Langue: fr
- Traduction (en): https://antoineboucher.info/CV/blog/projects/notes/maestro/index.md
- Publié: 2026-10-23
- Mis à jour: 2026-12-25
- Auteur: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Dépôt: https://github.com/antoinebou12/Maestro
- Créé: 2024-08-14. Dernière activité: 2024-08-19. Fork de MaestroETS/PFE008
- Commits : 147. Étoiles : 0. Licence : AGPL-3.0
- Langages : Java 47%, TypeScript 32%, Python 16%, Dockerfile 3%, HTML 1%



## Entendre une partition qu'on ne sait pas jouer

L'image d'une partition est muette. Pour l'entendre, quelqu'un doit lire les notes et les entrer dans un logiciel de musique. Maestro essaie de faire cette lecture à votre place : envoyez un PDF, un PNG ou un JPG, indiquez la vitesse voulue et récupérez un fichier MIDI, soit une liste de notes et de durées que les logiciels de musique savent jouer.

Il s'adresse à un musicien ou à un étudiant qui a une page imprimée ou numérisée et pas envie de la retaper. Le plus difficile est la reconnaissance optique de la musique, la lecture des symboles dans une image. Le projet ne l'invente pas. Il appelle [Audiveris](https://github.com/Audiveris/audiveris), un moteur libre existant, et construit une application web autour.

![Page web de Maestro : une zone où déposer une partition, et des options de tempo et de mesure](https://antoineboucher.info/CV/blog/projects/notes/maestro/images/app.webp "L'application : on dépose une partition, on choisit le tempo, on reçoit un fichier MIDI.")

## Qui a fait quoi

Maestro est né comme projet de fin d'études à l'ÉTS, dans le [dépôt de l'équipe](https://github.com/MaestroETS/PFE008), par JereDacosta, Alfech, CharliePoncsak, PrimePhil et XJeanson. Cette page décrit leur application.

Mon fork ajoute des commits d'août 2024 : des images de conteneur séparées pour l'interface et le serveur, un fichier Compose et un flux d'intégration continue (CI). Il apporte aussi des changements au contrôleur de téléversement, à ses tests, au script MIDI, au client web et au guide du serveur.

## De l'image aux notes

**Une conversion**

```text
actors: Musicien | Page web | Serveur | Audiveris | music21
Musicien -> Page web: Dépose une partition et des tempos
Page web -> Serveur: Envoie le fichier et les tempos
Serveur -> Serveur: Vérifie la taille et le vrai type
Serveur -> Audiveris: Fait lire l'image
Audiveris --> Serveur: MusicXML, la partition en données
Serveur -> music21: Convertit en MIDI, ajoute les tempos
music21 --> Serveur: Fichier MIDI
Serveur --> Page web: Fichier à télécharger
```

*Schéma : La page web ne parle qu'au serveur. Le serveur lance deux autres programmes et leur passe des fichiers.*

| Partie | Faite avec |
| --- | --- |
| Page web | React et TypeScript, en français et en anglais |
| Serveur | Java 22 et Spring Boot, assemblé avec Gradle |
| Lecture de la partition | Audiveris, lancé comme une commande |
| Écriture du MIDI | Python 3.12 et [music21](https://www.music21.org/) |

## Ne pas se fier au nom du fichier

[backend/src/main/java/PFE008/backend/ConvertController.java](https://github.com/antoinebou12/Maestro/blob/6dca488e6e0e6bc444d3e57d6d3d62bad4ca4783/backend/src/main/java/PFE008/backend/ConvertController.java#L57-L71)

```java
// Check file size (under 10MB)
if (multipartFile.getSize() > 10485760) { // 10MB
    return ResponseEntity.status(HttpStatus.BAD_REQUEST)
            .body("File is too large. The maximum allowed file size is 10MB.");
}

// Check the file signature
if (!FileUtil.isValidFile(multipartFile)) {
    return ResponseEntity.status(HttpStatus.BAD_REQUEST)
            .body("Invalid file type. Accepted file types are: PDF, JPG, JPEG, PNG.");
}

// Save input file
String fileExtension = "." + StringUtils.getFilenameExtension(multipartFile.getOriginalFilename());
Path filePath = FileUtil.saveFile(fileExtension, multipartFile, "In");
```

- Lignes 1-5 : Les fichiers de plus de 10 Mo sont refusés avant tout travail lourd.
- Lignes 7-11 : Le type est lu dans les premiers octets du fichier : renommer un fichier ne trompe pas la vérification.
- Lignes 13-15 : Le fichier est sauvegardé sous un nom aléatoire de huit caractères, pour éviter les collisions.

Essayez de faire passer un fichier. Changez son contenu, puis son nom.

Le contenu décide qui entre, mais la ligne 14 fait encore confiance au nom pour l'extension. Un PNG nommé `sonata.pdf` est enregistré comme un PDF, et un fichier sans extension finit en `.null`. Reprendre le type trouvé à la ligne 8 réglerait les deux cas. Je l'ai vu en lisant le code, sans envoyer de fichiers à l'application.

## Le tempo sans écraser le compositeur

Une partition indique souvent sa propre vitesse. Le script ajoute la vôtre seulement là où une mesure n'en a pas.

[backend/src/main/MxlToMidi.py](https://github.com/antoinebou12/Maestro/blob/6dca488e6e0e6bc444d3e57d6d3d62bad4ca4783/backend/src/main/MxlToMidi.py#L20-L40)

```python
def apply_tempo_to_part(part, measure_number, metronome_mark):
    measure = part.measure(measure_number)
    if measure and not measure.getElementsByClass(tempo.MetronomeMark):
        measure.insert(0, metronome_mark)
        print(f"Inserted custom tempo {metronome_mark.number} at measure {measure_number} in part {part.id}")

def apply_custom_tempos(score, custom_tempos):
    try:
        tempo_marks = json.loads(custom_tempos)
    except json.JSONDecodeError as e:
        print(f"Error parsing custom tempos JSON: {e}")
        sys.exit(1)

    with ThreadPoolExecutor() as executor:
        for mark in tempo_marks:
            measure_number = mark.get('measure')
            tempo_value = mark.get('tempo')
            if measure_number is not None and tempo_value is not None:
                metronome_mark = tempo.MetronomeMark(number=tempo_value)
                for part in score.parts:
                    executor.submit(apply_tempo_to_part, part, measure_number, metronome_mark)
```

- Lignes 1-5 : Insère un tempo dans une mesure d'un instrument, sauf s'il y en a déjà un.
- Lignes 7-12 : La page envoie une liste JSON ; une liste brisée arrête le script.
- Lignes 14-21 : Chaque entrée est une mesure et une vitesse en battements par minute, appliquée à toutes les parties.

## Ce que le lecteur comprend d'une vraie ligne

L'équipe a dessiné dix petites partitions pour mettre le lecteur à l'épreuve. Voici la première ligne de la cinquième, qui porte sur la vitesse.

![Quatre mesures de musique sur deux portées, marquées dans l'ordre : croche pointée égale 200, croche pointée égale noire, Swing, Allegretto](https://antoineboucher.info/CV/blog/projects/notes/maestro/images/test-score.webp "La première ligne de la partition d'essai 05 de l'équipe.")

Le dépôt garde aussi ce qu'Audiveris y a lu. Le script cherche ensuite une vitesse dans ce texte : un nombre après un signe égal, ou un mot italien qu'il connaît.

| Imprimé | Ce qu'Audiveris a noté | Vitesse retenue par le script |
| --- | --- | --- |
| Croche pointée = 200 | `= 200` | 200 |
| Croche pointée = noire | `= J` | Aucune, `J` n'est pas un nombre |
| Swing | `Swing` | Aucune, ce n'est pas une vitesse |
| Allegretto | `Allegretto` | 120, tiré de sa table |

La première rangée cache une erreur facile à manquer. La petite note devant le signe égal est perdue. Le script compte donc 200 noires par minute, alors que la partition demande 200 croches pointées, soit 150 noires. Cette mesure jouerait un tiers trop vite, et aucun message d'erreur ne le dirait. Ce tableau vient de la lecture du fichier et du script, pas d'une exécution.

## Où en est le fork {#limits}

J'ai vérifié en lisant le code ; je ne l'ai ni assemblé ni lancé.

- Dans son état actuel, mon fork ne compile pas : le contrôleur appelle `getFileAsResource` comme une méthode statique, ce qu'elle n'est pas.
- Le script MIDI appelle une fonction, `mxl_to_midi`, retirée pendant mon nettoyage : la conversion s'arrêterait là.
- Le fichier Compose monte le dossier local `backend` par-dessus celui assemblé dans l'image, ce qui masque le résultat.
- Le dépôt original de l'équipe n'a pas les deux premiers changements. Commencez par là.

D'autres limites touchent les deux :

- Le serveur construit des commandes du système avec des valeurs envoyées par le navigateur et accepte les requêtes de n'importe quelle page web. Gardez-le sur votre ordinateur et ne l'exposez jamais à l'Internet.
- Les fichiers temporaires sont supprimés avec des chemins à la Windows : ils restent sur Linux.
- La page attend les erreurs en JSON, mais le serveur répond en texte brut.
- L'option de forcer les tempos du formulaire n'est pas utilisée par le script.
- La reconnaissance dépend de la numérisation. Une page croche ou manuscrite peut donner de fausses notes : écoutez avant de faire confiance.

## Essayer l'original

Le Dockerfile de l'équipe donne ce chemin. Je ne l'ai pas lancé, et ses téléchargements ont pu changer depuis 2024.

```bash
git clone https://github.com/MaestroETS/PFE008.git
cd PFE008
docker build -t maestro .
docker run -p 127.0.0.1:3000:3000 -p 127.0.0.1:8080:8080 maestro
```

Ouvrez ensuite `http://localhost:3000`. Les adresses ci-dessus gardent les deux ports sur votre machine.

| Nécessaire | Pourquoi |
| --- | --- |
| Docker et plusieurs gigaoctets de disque | Java, Node, Python et Audiveris vont dans l'image |
| Internet pendant l'assemblage | Télécharger ces outils |
| Ports 3000 et 8080 | Page web et serveur |

Aucun compte ni aucune clé n'est nécessaire. La licence est l'AGPL : si vous modifiez le programme et l'offrez à d'autres par un réseau, vous devez partager votre code source.

## Sources {#sources}

- [Mon fork](https://github.com/antoinebou12/Maestro)
- [Dépôt de l'équipe](https://github.com/MaestroETS/PFE008)
- [Mes changements comparés à ceux de l'équipe](https://github.com/antoinebou12/Maestro/compare/MaestroETS:main...antoinebou12:main)
- [Guide du serveur](https://github.com/antoinebou12/Maestro/blob/main/backend/README.md)


