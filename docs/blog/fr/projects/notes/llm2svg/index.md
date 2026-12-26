# LLM2SVG : des outils pour étudier des dessins écrits par des modèles

> Des utilitaires Python qui chargent des descriptions et des dessins SVG, les vérifient selon des règles strictes et les analysent avant l'entraînement.

- Page HTML: https://antoineboucher.info/CV/blog/fr/projects/notes/llm2svg/
- Langue: fr
- Traduction (en): https://antoineboucher.info/CV/blog/projects/notes/llm2svg/index.md
- Publié: 2026-10-23
- Mis à jour: 2026-12-24
- Auteur: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Dépôt: https://github.com/antoinebou12/LLM2SVG
- Créé: 2025-03-07. Dernière activité: 2025-03-08. Fork de pranavAL/LLM2SVG
- Commits : 5. Étoiles : 0. Licence : -
- Langages : Python 100%



## Le problème

Le SVG est une image écrite en texte : `<circle cx="50" cy="50" r="40"/>` dessine un cercle. Un modèle de langage écrit du texte, il peut donc dessiner. Bien le faire est plus difficile : le fichier peut être invalide, trop gros, ou ne ressembler en rien à la demande.

La tâche ici est de transformer une courte description, comme « a starlit night over snow-covered peaks », en SVG. Elle vient avec des règles de concours : au plus 10 000 octets, seulement les éléments autorisés, aucune image intégrée ou externe, et une note selon la proximité entre l'image rendue et le texte.

La description de la tâche vient de [pranavAL/LLM2SVG](https://github.com/pranavAL/LLM2SVG). Mon fork ajoute le dossier de données et les utilitaires Python. Il ne contient pas de modèle.

## Ce qu'il contient

| Partie | Rôle |
| --- | --- |
| `data/train` | 15 descriptions avec 52 dessins d'exemple faits avec plusieurs modèles |
| `svg_constraints.py` | Refuse un fichier qui enfreint les règles |
| `data_loader.py`, `svg_dataset.py` | Associent chaque description à ses dessins, prêts pour PyTorch |
| `svg_analyzer.py` | Compte les tailles et les éléments, et fait un rapport par modèle source |
| `text_parser.py` | Repère les couleurs, les formes et les matières d'une description |
| `svg_utils.py` | Construit des formes simples et rend le SVG en PNG avec cairosvg |

Plusieurs modèles ont dessiné la même phrase, ce qui permet de les comparer côte à côte :

![Neuf dessins d'une nuit étoilée sur des sommets enneigés, dans une grille qui porte le nom des modèles : certains ont des montagnes en couches et une lune, d'autres quelques triangles et des points](https://antoineboucher.info/CV/blog/projects/notes/llm2svg/images/one-sentence.webp "Une seule description, une nuit étoilée sur des sommets enneigés, dessinée par neuf des fichiers du dépôt. Les étiquettes sont les noms des fichiers.")

*Schéma : Les boîtes pleines existent dans le dépôt. Les pointillées, le modèle et la notation, restent à écrire.*

## Le gardien à l'entrée

On ne peut pas se fier à un fichier généré. Il pourrait contenir un script, appeler une adresse web ou cacher une image. Le validateur vérifie d'abord la taille, analyse le XML avec `defusedxml`, qui refuse les attaques XML connues, puis examine chaque élément selon une liste d'autorisations : tout ce qui n'est pas nommé est refusé.

[utils/svg_constraints.py](https://github.com/antoinebou12/LLM2SVG/blob/a8337761b49bbdcbac24f58c6adc5f17d1ac2a07/utils/svg_constraints.py#L193-L221)

```python
# Check elements and attributes
for element in tree.iter():
    # Check for disallowed elements
    tag_name = element.tag.split('}')[-1]
    if tag_name not in elements:
        raise ValueError(f'Disallowed element: {tag_name}')

    # Check attributes
    for attr, attr_value in element.attrib.items():
        # Check for disallowed attributes
        attr_name = attr.split('}')[-1]
        if (
            attr_name not in self.allowed_elements[tag_name]
            and attr_name not in self.allowed_elements['common']
        ):
            raise ValueError(f'Disallowed attribute: {attr_name}')

        # Check for embedded data
        if 'data:' in attr_value.lower():
            raise ValueError('Embedded data not allowed')
        if ';base64' in attr_value:
            raise ValueError('Base64 encoded content not allowed')

        # Check that href attributes are internal references
        if attr_name == 'href':
            if not attr_value.startswith('#'):
                raise ValueError(
                    f'Invalid href attribute in <{tag_name}>. Only internal references (starting with "#") are allowed. Found: "{attr_value}"'
                )
```

- Lignes 2 : On parcourt chaque élément du dessin.
- Lignes 4-6 : On enlève l'espace de noms XML, puis on refuse toute balise absente de la liste.
- Lignes 9-16 : Chaque attribut doit être permis pour cette balise ou pour toutes.
- Lignes 18-22 : Aucune donnée cachée dans une valeur.
- Lignes 24-29 : Un lien ne peut viser que l'intérieur du même fichier.

### Essayer le gardien {#try}

Modifiez le dessin et regardez à la fois l'image et le verdict. Choisissez ensuite le deuxième exemple : la même image, refusée pour un mot.

Ce deuxième cas est le plus courant dans le dépôt. J'ai réécrit les mêmes vérifications à part et les ai passées sur les 49 dessins d'exemple que le chargeur trouve : 36 passent et 13 sont refusés.

| Raison | Dessins |
| --- | --- |
| Un attribut `style` sur le `<stop>` d'un dégradé | 8 |
| Un élément absent de la liste (`feDropShadow`, `feDisplacementMap`, `style`) | 3 |
| Un attribut `version` sur `<svg>` | 1 |
| Plus de 10 000 octets | 1 |

La plupart sont de bons dessins écrits d'une manière un peu différente. Une petite étape de nettoyage qui réécrit `style="stop-color:..."` en `stop-color="..."` en récupérerait huit.

## Un rouge qui n'existe pas

`text_parser.py` cherche des mots connus dans une description : couleurs, formes, matières et paysages. Le premier exemple est « a starlit night over snow-covered peaks », une nuit étoilée sur des sommets enneigés. Il ne nomme aucune couleur, mais le programme en trouve une : rouge.

La cause tient en une ligne, `if color in description_lower`. Elle cherche des lettres, pas des mots, et « covered » finit par « red », rouge en anglais. J'ai lancé le programme sur les 30 descriptions du dépôt, et 7 d'entre elles reviennent avec quelque chose qu'elles ne mentionnent jamais :

| La description dit | Le programme trouve aussi |
| --- | --- |
| a **star**lit night over snow-cove**red** peaks | une étoile et du rouge |
| black and white checke**red** pants | du rouge |
| crimson rec**tan**gles | du beige (*tan*) |
| magenta trapezoids laye**red** on a sheet | du rouge |
| a wine-colo**red** shape | du rouge |
| ch**arc**oal cashmere overcoat | un arc |
| scarlet squares in a disorde**red** array | du rouge |

Chercher des mots entiers les élimine tous :

```python
import re

def has_word(term, text):
    return re.search(rf"\b{re.escape(term)}s?\b", text) is not None
```

Le `s?` garde les pluriels comme « prisms ». Une correspondance raisonnable se perd en chemin : « cloudy » ne compte plus comme « cloud ». Rien d'autre dans le dépôt n'utilise encore ce programme, donc l'erreur n'a aucun effet aujourd'hui. Elle compterait dès que ces mots guideraient un modèle.

## Charger un exemple

**Lire un élément d'entraînement**

```text
actors: Votre code | SVGDataset | Chargeur | Validateur
Votre code -> SVGDataset: Donne-moi l'élément 0
SVGDataset -> Chargeur: Description et chemin du dessin
Chargeur --> SVGDataset: Les deux
SVGDataset -> Validateur: Ce SVG respecte-t-il les règles ?
Validateur --> SVGDataset: Oui, ou une erreur
SVGDataset --> Votre code: Description et SVG
```

Quand un dessin échoue, le jeu de données affiche pourquoi et rend un `<svg></svg>` vide. Avec les chiffres ci-dessus, environ un exemple sur quatre serait une image vide associée à une vraie description, ce qui apprend à un modèle à ne rien dessiner. Écartez-les avant l'entraînement.

## Le faire tourner

Il n'y a pas de fichier de dépendances. Le code importe PyTorch, pandas, matplotlib, `defusedxml` et `cairosvg`. Le chemin de données par défaut des classes de chargement désigne mon propre ordinateur : passez le vôtre.

```python
from utils.svg_dataset import SVGDataset

dataset = SVGDataset(split="train", data_dir="data")
print(len(dataset), dataset[0]["description"])
```

J'ai écrit ceci à partir des signatures des classes, sans le lancer. Tout se passe sur des fichiers locaux, sans compte, clé ni réseau.

## Les limites

- Le chargeur cherche les dessins dans un dossier nommé `svg` sous chaque description. Les trois fichiers de `f9edd5` sont dans des dossiers aux autres noms : ils ne sont jamais chargés.
- Le README montre `from model import Model`, mais il n'y a pas de `model.py`.
- La note de similarité qu'il décrit, avec un modèle SigLIP, n'est pas programmée.
- Le test intégré d'un fichier trop gros utilise 6 000 caractères, sous la limite de 10 000 octets : cet exemple n'échoue pas comme annoncé.
- Le dépôt n'a pas de fichier de licence.


