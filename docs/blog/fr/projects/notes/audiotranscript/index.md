# AudioTranscript : découper un enregistrement et le mettre en texte

> Une petite commande Python qui découpe un fichier WAV aux silences et envoie chaque morceau à un service vocal, pour comprendre la transcription.

- Page HTML: https://antoineboucher.info/CV/blog/fr/projects/notes/audiotranscript/
- Langue: fr
- Traduction (en): https://antoineboucher.info/CV/blog/projects/notes/audiotranscript/index.md
- Publié: 2026-10-23
- Mis à jour: 2026-12-24
- Auteur: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Dépôt: https://github.com/antoinebou12/AudioTranscript
- Créé: 2023-04-07. Dernière activité: 2023-12-15
- Commits : 6. Étoiles : 1. Licence : MIT
- Langages : Python 100%



## L'idée

Les services de reconnaissance vocale travaillent en général mieux, et acceptent plus facilement les demandes, sur de courts morceaux que sur une heure d'audio. Couper toutes les 30 secondes est facile, mais tranche des mots en deux. Une bonne coupure tombe là où personne ne parle.

Ce programme en ligne de commande fait cela : il lit un fichier WAV, le coupe aux pauses, envoie chaque morceau à un service de reconnaissance et réunit les réponses. C'est une courte expérience en un fichier, avec un second script qui essaie un autre modèle.

## Trouver un silence : un petit exemple

Le niveau sonore se mesure ici en *dBFS*, des décibels par rapport à la plus forte valeur que le fichier peut contenir. 0 est le maximum, et les sons plus faibles sont négatifs. Chaque tranche de 20 dB en moins divise l'amplitude par 10.

Le programme n'utilise pas un niveau fixe pour le silence. Il prend la moyenne du fichier et y ajoute un décalage. Avec le décalage par défaut de la commande, −14 :

- un enregistrement de moyenne −20 dBFS considère comme silence tout ce qui est sous −34 dBFS ;
- un plus faible, de moyenne −32 dBFS, utilise −46 dBFS.

Un décalage de −14 dB correspond à environ un cinquième de l'amplitude moyenne (10 à la puissance −14/20 vaut 0,20). Un enregistrement faible et un fort sont donc coupés aux mêmes endroits. Un silence doit aussi durer au moins 500 ms, et jusqu'à 500 ms restent autour de chaque morceau pour ne pas rogner les mots.

Poussez le premier curseur vers −30 : la respiration à 12 secondes cesse d'être un silence, puis aucune pause n'est assez calme et l'enregistrement reste entier. Le troisième curseur baisse le volume de tout, et les coupures ne bougent pas.

Quand une coupure tombe mal, voici donc quoi régler :

| Ce que vous voyez | Ce qu'on peut essayer |
| --- | --- |
| Des morceaux trop longs | Un décalage plus haut, comme `-s -10`, ou un silence plus court, comme `-m 300` |
| Des phrases coupées au milieu | Un silence plus long, comme `-m 900` |
| Une pièce bruyante qui ne passe jamais pour silencieuse | Un décalage plus haut, plus près de 0 |

## Ce qui marche, et ce qui ne marche pas

| Élément | État, d'après la lecture du code |
| --- | --- |
| Lire un WAV et couper aux silences | Fait avec `pydub` |
| Enregistrer les morceaux dans `audio-chunks/` | Fait ; les fichiers restent là ensuite |
| Reconnaissance | Le code appelle Amazon, alors que le README et les docstrings disent Google |
| `--language` | Acceptée, mais jamais transmise à l'appel de reconnaissance |
| `--path` du README | Le fichier est un argument simple : `python main.py fichier.wav` |
| `ai.py` | Une démo Whisper séparée sur un son d'exemple, non reliée à la commande |

Il y a une lacune plus sérieuse. Dans le source actuel de la bibliothèque SpeechRecognition, `recognize_amazon` démarre une tâche puis lève `TranscriptionNotReady` pour dire « redemandez plus tard ». Le programme n'attrape que `UnknownValueError` : je m'attends à ce qu'il s'arrête au premier morceau. Je ne l'ai pas lancé, et la version de la bibliothèque n'est pas fixée.

## Ce qui devrait se passer

**Transcrire un fichier**

```text
actors: Vous | main.py | pydub | Amazon
Vous -> main.py: `python main.py talk.wav`
main.py -> pydub: Charge le fichier et coupe aux silences
pydub --> main.py: Une liste de morceaux
main.py -> main.py: Enregistre chaque morceau en WAV
main.py -> Amazon: Envoie un morceau avec vos clés AWS
Amazon --> main.py: Le texte de ce morceau
main.py -> main.py: L'ajoute au texte complet
main.py --> Vous: Affiche toute la transcription
```

## Comment c'est construit

*Schéma : La découpe se fait sur votre machine. Les mots sont reconnus du côté d'Amazon.*

*Schéma : Le seuil suit le volume de chaque fichier : un même réglage convient aux enregistrements faibles et forts.*

La découpe tient en un appel :

```python
chunks = split_on_silence(sound, min_silence_len=min_silence_len,
                          silence_thresh=sound.dBFS + silence_thresh, keep_silence=keep_silence)
```

## La boucle qui fait le travail

[main.py](https://github.com/antoinebou12/AudioTranscript/blob/91b458e4385f0be729d8af54d8b500dc9d00a274/main.py#L58-L83)

```python
with console.status("[bold green]Transcribing...") as status:
    whole_text = ""
    for i, audio_chunk in track(enumerate(chunks, start=1), total=len(chunks)):
        chunk_filename = os.path.join(folder_name, f"chunk{i}.wav")
        audio_chunk.export(chunk_filename, format="wav")

        console.print(f"Processing chunk {i} of {len(chunks)}")

        with sr.AudioFile(chunk_filename) as source:
            audio_listened = r.record(source)
            try:
                console.print("Recognizing...")
                if not os.getenv("AWS_ACCESS_KEY_ID") or not os.getenv("AWS_SECRET_ACCESS_KEY") or not os.getenv("AWS_BUCKET_NAME"):
                    raise Exception("AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY and AWS_BUCKET_NAME must be set in .env file")
                text = r.recognize_amazon(audio_listened,
                                          region="us-east-1",
                                          access_key_id=os.getenv("AWS_ACCESS_KEY_ID"),
                                          secret_access_key=os.getenv("AWS_SECRET_ACCESS_KEY"),
                                          bucket_name=os.getenv("AWS_BUCKET_NAME"),
                                          job_name="speech-recognition-cli2-job",
                                          file_key="speech-recognition-cli",
                                          )
            except sr.UnknownValueError:
                text = ""

            whole_text += f"{text} "
```

- Lignes 1-2 : Affiche une animation d'attente et commence un texte vide.
- Lignes 3 : Numérote les morceaux à partir de 1 et trace une barre de progression.
- Lignes 4-5 : Écrit chaque morceau dans son propre fichier WAV.
- Lignes 9-10 : Le relit dans la forme attendue par la bibliothèque de reconnaissance.
- Lignes 13-14 : S'arrête avec un message clair si les trois réglages AWS manquent.
- Lignes 15-22 : Appelle Amazon avec une région, un nom de tâche et une clé de fichier fixes. Deux exécutions simultanées partageraient ces noms.
- Lignes 23-24 : Seul « je n'ai pas compris » est attrapé.
- Lignes 26 : Réunit les morceaux avec une espace. Aucun horodatage n'est gardé.

## Le lancer

Ces étapes suivent le dépôt ; je ne les ai pas lancées.

```bash
git clone https://github.com/antoinebou12/AudioTranscript.git
cd AudioTranscript
pip install -r requirements.txt python-dotenv
python main.py talk.wav -m 700 -s -16
```

`main.py` importe `dotenv`, que `requirements.txt` ne liste pas. L'adresse de clonage du README est un exemple générique. Un fichier `.env` contient `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY` et `AWS_BUCKET_NAME`. `ai.py` demande `transformers`, `datasets` et `torch`, et télécharge le grand modèle Whisper.

## Les accès nécessaires, et les précautions

| Il utilise | Pour | À surveiller |
| --- | --- | --- |
| Des clés AWS dans `.env` | S3 et Transcribe | Prenez un utilisateur limité à ces deux services et à un compartiment. Ne versionnez jamais le fichier |
| Le réseau | Envoyer l'audio | Votre enregistrement quitte votre machine |
| Un compartiment S3 | Stockage temporaire de la tâche | Le code de la bibliothèque demande que le fichier envoyé soit lisible par tous. Les compartiments qui le bloquent refusent |
| Le disque local | `audio-chunks/` | Supprimez les morceaux quand vous avez fini |
| De l'argent | La facture AWS | La transcription et le stockage sont payants |

N'envoyez pas l'enregistrement d'autres personnes sans leur accord.

## Limites et leçons

La bibliothèque envoie aussi `en-US` comme langue : la valeur par défaut `es-co` de la commande n'a donc aucun effet. L'appel à une bibliothèque fait partie de votre programme : la lire montre l'envoi, la demande d'accès public et la réponse « pas prêt » que le petit script ne mentionne pas. Une reconnaissance sur votre propre machine, comme `ai.py` commence à l'essayer, garderait l'audio privé.

## Où regarder dans le code

- [`main.py`](https://github.com/antoinebou12/AudioTranscript/blob/main/main.py) : toute la commande.
- [`ai.py`](https://github.com/antoinebou12/AudioTranscript/blob/main/ai.py) : la démo Whisper.
- [`requirements.txt`](https://github.com/antoinebou12/AudioTranscript/blob/main/requirements.txt) : les paquets listés.


