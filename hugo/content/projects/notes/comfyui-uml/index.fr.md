---
title: "ComfyUI-UML : dessiner des diagrammes dans ComfyUI"
date: 2026-10-23T12:00:00-04:00
lastmod: 2026-12-25
description: "Des nœuds ComfyUI qui changent du Mermaid, du PlantUML et d'autres textes en images dans un flux, avec un modèle de langage optionnel pour les écrire."
translationKey: repository-note-comfyui-uml
repository_note: "ComfyUI-UML"
docs: true
mermaid: true
aliases:
  - /projects/comfyui-uml/
---

## Pourquoi ce projet

ComfyUI construit des chaînes de traitement d'images en reliant des boîtes : l'une charge un modèle, une autre écrit une invite, une autre montre l'image. Aucune boîte ne dessinait un diagramme à partir de texte.

Ces cinq nœuds en ajoutent une. Vous tapez `graph LR; A --> B`, ou vous le demandez à un modèle de langage, et le diagramme sort comme une image ComfyUI ordinaire que les autres nœuds peuvent utiliser. Il enregistre aussi le fichier et donne un lien.

![Un graphe ComfyUI : un nœud UML Render qui contient du Mermaid, relié à un nœud Diagram Viewer qui montre le diagramme de séquence terminé](images/workflow.webp "La source à gauche, l'image qu'elle donne à droite. Changez le texte, relancez le graphe, et l'image suit.")

{{< usecases >}}

## Ce que font les nœuds

| Nœud | Ce qui entre | Ce qui sort |
| --- | --- | --- |
| UML Render | Source, type et format | Image, chemin du fichier, lien Kroki, lien de visionneuse |
| LLM Prompt Engine | Une description et un gabarit | Une invite |
| LLM Call | Une invite | Le texte d'Ollama, OpenAI, Anthropic ou Gemini |
| UML Code Assistant | Une description | Le code du diagramme, invite et appel en un nœud |
| Diagram Viewer URL | Un lien Kroki | Liens de visionneuse et d'iframe, avec un aperçu |

UML Render connaît 28 types de diagrammes Kroki, et pour chacun les formats possibles : PNG, SVG, JPEG, PDF, texte ou base64. Un champ `diagram_options` transmet au moteur des réglages comme le thème ou l'échelle.

Il faut savoir une chose : ComfyUI affiche des images faites de pixels. Une sortie PDF ou texte donne bien le fichier, mais la prise d'image reçoit une copie PNG quand le type en offre une. Un SVG n'est converti en image que si le paquet `cairosvg` est installé ; sinon la prise reçoit un minuscule carré noir.

## Un diagramme à partir d'une phrase

{{< sequence title="Avec un modèle Ollama local" >}}
actors: Vous | Assistant de code | Ollama | UML Render | Kroki
Vous -> Assistant de code: « Montre comment se passe une connexion »
Assistant de code -> Ollama: Le gabarit plus votre phrase
Ollama --> Assistant de code: Du code Mermaid, souvent entre balises
Assistant de code -> UML Render: `code_input`
UML Render -> UML Render: Ne garde que le code du diagramme
UML Render -> Kroki: Envoie la source
Kroki --> UML Render: PNG
UML Render --> Vous: Image, fichier enregistré et lien
{{< /sequence >}}

## Comment les pièces s'assemblent

{{< diagram "graph" "Deux chemins mènent à UML Render : deux petits nœuds de modèle, ou un seul qui fait les deux." >}}

Les nœuds sont dans `nodes/`, et `kroki_client.py` fait le dessin. Une seconde partie roule dans le navigateur : une page de visionneuse avec zoom, bouton d'enregistrement et copie du lien. ComfyUI reçoit aussi trois petites routes : enregistrer un diagramme, lister les modèles Ollama, et aller chercher une image sur kroki.io seulement, pour que le navigateur ne soit pas bloqué par les règles entre origines.

{{< diagram "backend" "Le moteur local est une préférence : ce qu'il ne sait pas dessiner part quand même chez Kroki." >}}

## Nettoyer ce que répond un modèle

Les modèles de langage aiment entourer le code de trois accents graves et ajouter une phrase avant. Kroki refuserait cela. Cette fonction garde le diagramme et laisse tomber le reste.

{{< walk lang="python" file="nodes/uml_diagram.py" url="https://github.com/antoinebou12/ComfyUI-UML/blob/1f1411580e0db67efd7a4ad669e42ba8677f546a/nodes/uml_diagram.py#L59-L77" >}}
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
===
1-7 | Si le type du nœud est connu, on cherche d'abord un bloc étiqueté de ce nom. Une balise de fin manquante est tolérée.
9-11 | Sinon, on prend le premier bloc étiqueté d'un des 28 types.
13-16 | Toujours rien : on prend le premier bloc balisé, quelle que soit son étiquette.
18 | Aucune balise : le texte est déjà la source.
{{< /walk >}}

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

{{< try "fences" >}}

La réponse coupée avant la fin est un cas courant : le modèle atteint sa limite de longueur et ne ferme jamais le bloc. La règle sauve ce qui est arrivé, mais elle ne peut pas inventer la ligne manquante.

## Installer et lancer

Depuis le registre Comfy :

```bash
comfy node install comfyui-uml
```

Ou copiez le dépôt dans `ComfyUI/custom_nodes/` et lancez `pip install -r requirements.txt`. Ces commandes viennent du README ; je ne les ai pas lancées pour cette page. Redémarrez ComfyUI, ajoutez **UML Render** de la catégorie UML et exécutez. Cinq flux d'exemple sont dans `workflows/`.

Pour dessiner du Mermaid sans internet, installez Node.js, lancez `npm ci` dans `web/js` et choisissez le moteur `local`. Graphviz fonctionne en local si le paquet Python `graphviz` est installé.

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
