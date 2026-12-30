# ComfyUI-UML : dessiner des diagrammes dans ComfyUI

> Des nœuds ComfyUI qui changent du Mermaid, du PlantUML et d'autres textes en images dans un flux, avec un modèle de langage optionnel pour les écrire.

- Page HTML: https://antoineboucher.info/CV/blog/fr/projects/notes/comfyui-uml/
- Langue: fr
- Traduction (en): https://antoineboucher.info/CV/blog/projects/notes/comfyui-uml/index.md
- Publié: 2026-10-23
- Mis à jour: 2026-12-29
- Auteur: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Dépôt: https://github.com/antoinebou12/ComfyUI-UML
- Créé: 2026-02-23. Dernière activité: 2026-12-05
- Commits : 47. Étoiles : 4. Licence : -
- Langages : Python 51%, JavaScript 46%, HTML 3%



## Pourquoi ce projet

ComfyUI construit des chaînes de traitement d'images en reliant des boîtes : l'une charge un modèle, une autre écrit une invite, une autre montre l'image. Aucune boîte ne dessinait un diagramme à partir de texte.

Ces cinq nœuds en ajoutent une. Vous tapez `graph LR; A --> B`, ou vous le demandez à un modèle de langage, et le diagramme sort comme une image ComfyUI ordinaire que les autres nœuds peuvent utiliser. Il enregistre aussi le fichier et donne un lien.

![Un graphe ComfyUI : un nœud UML Render qui contient du Mermaid, relié à un nœud Diagram Viewer qui montre le diagramme de séquence terminé](https://antoineboucher.info/CV/blog/projects/notes/comfyui-uml/images/workflow.webp "La source à gauche, l'image qu'elle donne à droite. Changez le texte, relancez le graphe, et l'image suit.")

## Ce que font les nœuds

| Nœud | Ce qui entre | Ce qui sort |
| --- | --- | --- |
| UML Render | Source, type et format | Image, chemin du fichier, lien Kroki, lien de visionneuse |
| LLM Prompt Engine | Une description et un gabarit | Une invite |
| LLM Call | Une invite | Le texte d'Ollama, OpenAI, Anthropic ou Gemini |
| UML Code Assistant | Une description | Le code du diagramme, invite et appel en un nœud |
| Diagram Viewer URL | Un lien Kroki | Liens de visionneuse et d'iframe, avec un aperçu |

UML Render connaît 28 types de diagrammes Kroki, et pour chacun les formats possibles : PNG, SVG, JPEG, PDF, texte ou base64. Un champ `diagram_options` transmet au moteur des réglages comme le thème ou l'échelle.

ComfyUI montre des images faites de pixels, donc le format choisi change ce que reçoit le nœud suivant. [Prenez le PNG](#formats), sauf si seul le fichier vous intéresse.

## Un diagramme à partir d'une phrase

**Avec un modèle Ollama local**

```text
actors: Vous | Assistant de code | Ollama | UML Render | Kroki
Vous -> Assistant de code: « Montre comment se passe une connexion »
Assistant de code -> Ollama: Le gabarit plus votre phrase
Ollama --> Assistant de code: Du code Mermaid, souvent entre balises
Assistant de code -> UML Render: `code_input`
UML Render -> UML Render: Ne garde que le code du diagramme
UML Render -> Kroki: Envoie la source
Kroki --> UML Render: PNG
UML Render --> Vous: Image, fichier enregistré et lien
```

## Comment les pièces s'assemblent

*Schéma : Deux chemins mènent à UML Render : deux petits nœuds de modèle, ou un seul qui fait les deux.*

Les nœuds sont dans `nodes/`, et `kroki_client.py` fait le dessin. Une seconde partie roule dans le navigateur : une page de visionneuse avec zoom, bouton d'enregistrement et copie du lien. ComfyUI reçoit aussi trois petites routes : enregistrer un diagramme, lister les modèles Ollama, et aller chercher une image sur kroki.io seulement, pour que le navigateur ne soit pas bloqué par les règles entre origines.

*Schéma : Le moteur local est une préférence : ce qu'il ne sait pas dessiner part quand même chez Kroki.*

## Quel format choisir {#formats}

J'ai exécuté le nœud UML Render avec chaque format, hors de ComfyUI mais avec la vraie bibliothèque PyTorch qu'il utilise. Le fichier sur le disque est bon chaque fois. L'image passée au nœud suivant ne l'est pas toujours :

*Schéma : Ce qui sort de la prise image, pour chaque format.*

Le cas du SVG réserve une surprise. Sans le paquet `cairosvg`, qui convertit le SVG en pixels, on obtient un point noir. Installer le paquet devrait régler cela, et c'est alors que le nœud s'arrête. La faute tient en un mot :

[nodes/uml_diagram.py](https://github.com/antoinebou12/ComfyUI-UML/blob/1f1411580e0db67efd7a4ad669e42ba8677f546a/nodes/uml_diagram.py#L237-L238)

```python
if output_format == "svg" and data.lstrip().startswith((b"<?xml", b"<svg")):
    return _svg_bytes_to_tensor(data) or _placeholder_tensor()
```

- Lignes 1 : La réponse de Kroki est bien un SVG.
- Lignes 2 : « L'image, ou sinon l'image de remplacement. » Pour évaluer `or`, Python demande si l'image est vraie ou fausse. Une image, ce sont des milliers de nombres, et PyTorch refuse de répondre : « Boolean value of Tensor with more than one value is ambiguous ».

Sans `cairosvg`, la fonction ne renvoie rien, `or` fonctionne et personne ne voit le problème. Il apparaît seulement quand la conversion réussit. Poser la question exacte suffit à réparer :

```python
picture = _svg_bytes_to_tensor(data)
return picture if picture is not None else _placeholder_tensor()
```

Le dépôt contient encore la première version au moment d'écrire ces lignes. Le PNG n'est pas touché.

## Quels exemples fonctionnent tels quels {#examples}

UML Render contient un exemple pour chaque type de diagramme. J'ai envoyé chacun à kroki.io dans chaque format offert par le nœud, 71 combinaisons en tout, en décembre 2026. 60 sont revenues sous forme de diagramme. Les 11 autres viennent de quatre types :

| Type | Ce qui échoue | Pourquoi |
| --- | --- | --- |
| Structurizr | Les 5 formats | Kroki n'arrive pas à lire l'exemple |
| TikZ | Les 4 formats | Il manque à l'exemple le `\begin{document}` qu'exige LaTeX |
| D2 | PNG | Kroki dessine le D2 en SVG seulement, mais le nœud propose le PNG |
| DBML | SVG | L'exemple renvoie à une colonne qui n'existe pas |

Les 24 autres types ont fonctionné dans tous les formats. Pour ces quatre-là, partez de votre propre texte plutôt que de l'exemple, et choisissez le SVG pour D2.

## Nettoyer ce que répond un modèle

Les modèles de langage aiment entourer le code de trois accents graves et ajouter une phrase avant. Kroki refuserait cela. Cette fonction garde le diagramme et laisse tomber le reste.

[nodes/uml_diagram.py](https://github.com/antoinebou12/ComfyUI-UML/blob/1f1411580e0db67efd7a4ad669e42ba8677f546a/nodes/uml_diagram.py#L59-L77)

```python
if diagram_type_hint:
    pattern = re.compile(
        rf"```\s*{re.escape(diagram_type_hint)}\b(.*?)(?:```|\Z)",
        re.DOTALL | re.IGNORECASE,
    )
    match = pattern.search(raw)
    if match:
        return match.group(1).strip()

match = DIAGRAM_FENCE_RE.search(raw)
if match:
    return match.group(2).strip() if match.group(2) else match.group(0).strip()

# Generic: first code block only
generic_match = re.search(r"```(?:\w*\s*\n)?(.*?)```", raw, re.DOTALL)
if generic_match:
    return generic_match.group(1).strip()

return raw
```

- Lignes 1-7 : Si le type du nœud est connu, on cherche d'abord un bloc étiqueté de ce nom. Une balise de fin manquante est tolérée.
- Lignes 9-11 : Sinon, on prend le premier bloc étiqueté d'un des 28 types.
- Lignes 13-16 : Toujours rien : on prend le premier bloc balisé, quelle que soit son étiquette.
- Lignes 18 : Aucune balise : le texte est déjà la source.

Prenons une réponse inventée avec deux blocs, envoyée à un nœud réglé sur `mermaid` :

````text
Sure! Here is the code, then the diagram.
```python
login(user)
```
```mermaid
sequenceDiagram
  User->>App: Signs in
```
Let me know if you want more detail.
````

La première règle trouve le bloc `mermaid` et ne renvoie que `sequenceDiagram` et la ligne qui le suit. Une règle plus simple, « prendre le premier bloc », aurait envoyé du Python au service de dessin. C'est pourquoi l'étiquette passe avant la position. Le flux d'exemple pour Ollama demande bien au modèle de répondre sans balises ni explication. La fonction est là pour les fois où il n'écoute pas.

Voici les règles à l'œuvre. Choisissez une réponse, changez le type du nœud, ou collez ce qu'un modèle vous a répondu.

La réponse coupée avant la fin est un cas courant : le modèle atteint sa limite de longueur et ne ferme jamais le bloc. La règle sauve ce qui est arrivé, mais elle ne peut pas inventer la ligne manquante.

## Installer et lancer

Depuis le registre Comfy :

```bash
comfy node install comfyui-uml
```

Ou copiez le dépôt dans `ComfyUI/custom_nodes/` et lancez `pip install -r requirements.txt`. Ces commandes viennent du README ; je ne les ai pas lancées pour cette page. Redémarrez ComfyUI, ajoutez **UML Render** de la catégorie UML et exécutez. Cinq flux d'exemple sont dans `workflows/`.

Pour dessiner du Mermaid sans internet, installez Node.js, lancez `npm ci` dans `web/js` et choisissez le moteur `local`. Graphviz fonctionne en local si le paquet Python `graphviz` est installé. Si l'outil local manque, le nœud ne dit rien et envoie votre texte à Kroki. Pour un diagramme privé, réglez aussi `kroki_url` sur votre propre serveur.

## Les accès nécessaires et les précautions

| Il utilise | Pour | À savoir |
| --- | --- | --- |
| Un accès réseau à kroki.io | La plupart des types | La source quitte votre machine. Pointez `kroki_url` vers votre propre Kroki si elle est privée |
| Ollama sur le port 11434 | Les modèles locaux | Aucune clé, rien ne quitte l'ordinateur pour le modèle |
| Une clé d'API | OpenAI, Anthropic ou Gemini | Utilisez les variables d'environnement. Une clé tapée dans un nœud est la valeur d'un champ, que ComfyUI enregistre avec le flux |
| Un droit d'écriture sur `output/uml` | Les diagrammes enregistrés | Les fichiers s'y accumulent |
| L'installation de paquets | Premier chargement | En chargeant les nœuds, ComfyUI les laisse tenter d'installer leurs dépendances |

La route qui liste les modèles Ollama va chercher l'adresse qu'on lui donne. C'est sans risque sur votre ordinateur ; réfléchissez avant d'ouvrir ComfyUI sur un réseau.

## Limites

- Un lien de visionneuse et un lien Kroki sont produits même avec le moteur local. Le lien Kroki contient toute la source : le partager, c'est partager le diagramme.
- Les tests couvrent les options de Kroki et les routes, et peuvent remplacer le modèle par une réponse fixe (`COMFY_UI_UML_MOCK_LLM=1`) : l'intégration continue n'a besoin d'aucune clé.
- Le README et `pyproject.toml` disent MIT, mais le dépôt n'a pas de fichier de licence.


