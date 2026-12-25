---
title: "Trois ans pour qu’un assistant dessine un diagramme juste"
date: 2026-09-02T14:00:00-04:00
lastmod: 2026-12-24T12:00:00-05:00
description: "D’un gabarit de prompt à un plugin ChatGPT, puis un GPT à 25 000 conversations et uml-mcp, un serveur MCP libre pour les diagrammes."
translationKey: uml-mcp-post
post_kind: article
topic: ai-data
project_docs: uml-mcp
images: ["images/featured.png"]
image_alt: "Diagramme de séquence Mermaid client-serveur rendu dans un chat par uml-mcp, avec un lien vers l’image et un lien vers un éditeur en ligne"
aliases:
  - /posts/chatgpt-airprm-sequence-diagrams/
  - /posts/d2c-openai-diagram-plugin/
  - /posts/gpt-store-diagram-tool/
  - /posts/comfyui-uml-diagram-workflows/
tags:
  - MCP
  - UML
  - Mermaid
  - PlantUML
  - ChatGPT
---

À l’école, on partage une idée en UML, et j’en avais assez de déplacer des boîtes et des flèches dans Lucidchart. J’ai donc voulu confier ça à ChatGPT. Il a fallu un gabarit de prompt, un plugin, un GPT personnalisé et enfin un serveur MCP avant que je puisse demander un diagramme dans l’éditeur où je travaille. Chaque version a réglé un problème que la précédente avait laissé ouvert.

<!--more-->

## Un formulaire plutôt qu’une conversation

L’UML est un ensemble de conventions partagées pour dessiner un logiciel. Un diagramme de séquence, par exemple, montre qui parle à qui et dans quel ordre. Plusieurs langages permettent de l’écrire en texte simple :

```text
Navigateur -> Serveur: Je peux voir cette page ?
Serveur --> Navigateur: La voici
```

PlantUML transforme ces deux lignes en deux colonnes et deux flèches, et s’occupe seul de la mise en page. Mermaid et D2 suivent la même idée, chacun avec son orthographe.

Demandez à un modèle de « dessiner un diagramme de séquence » et la réponse change de forme à chaque fois : du PlantUML, puis du Mermaid, parfois des boîtes génériques. Le correctif le moins cher consistait à ne plus lui laisser ce choix. J’ai écrit un gabarit à quatre champs et je l’ai publié sur [AIPRM](https://www.aiprm.com/), une extension de navigateur qui conserve des prompts pour ChatGPT :

```text
[DIAGRAM TYPE] - Sequence
[ELEMENT TYPE] - Messages
[PURPOSE] - Communication Frontend React Server - Backend FastAPI - Cache Redis - Database MongoDB
[DIAGRAMMING TOOL] - PlantUML
```

Nommer l’outil et le type de diagramme faisait l’essentiel du travail. Le premier jet arrivait le plus souvent dans le bon langage, et je corrigeais des détails au lieu de négocier le format.

![Diagramme de séquence PlantUML d’une requête qui traverse React, FastAPI, Redis et MongoDB, avec la donnée en cache puis sans](images/frontend-backend-caching.jpeg "L’exemple du gabarit : la même requête, d’abord avec la donnée en cache, puis sans.")

Le gabarit ne me donnait toujours que du texte. Il fallait copier la source dans un moteur de rendu pour savoir si la syntaxe était valide, puis revenir au chat si elle ne l’était pas.

## Un plugin qui dessinait dans ChatGPT

Les plugins ChatGPT ont comblé ce manque. Le 25 avril 2023, j’ai créé [D2COpenAIPlugin](https://github.com/antoinebou12/D2COpenAIPlugin), un petit service FastAPI accompagné d’un manifeste lisible par ChatGPT. Le modèle écrivait la source, le plugin l’envoyait à un moteur de rendu, et l’image revenait dans la conversation. L’enregistrement ci-dessous date du lendemain, alors que le plugin tournait encore sur ma machine.

<figure class="article-figure">
<video controls muted loop playsinline preload="metadata" width="1114" height="1116" style="width:100%;height:auto" aria-label="Enregistrement de ChatGPT en avril 2023 qui appelle le plugin de diagrammes : la requête en JSON, le lien vers l’image, puis le diagramme de séquence et son explication">
  <source src="../../../posts/uml-mcp/images/d2c-plugin-demo.mp4" type="video/mp4">
</video>
<figcaption>Avril 2023 : une phrase en entrée, un diagramme de séquence PlantUML avec OAuth et un cache en sortie.</figcaption>
</figure>

Il a fini par prendre en charge PlantUML, Mermaid et D2. J’avais la boucle que je voulais : quelqu’un de l’équipe décrit un flux et, dix minutes plus tard, le diagramme est dans le dépôt, sous forme de texte qu’on peut relire dans un diff. Une photo de tableau blanc n’a jamais permis ça.

## Le GPT personnalisé a trouvé son public

OpenAI est ensuite passé des plugins aux GPT personnalisés. J’en ai placé un devant la même API, je l’ai appelé UML Diagram Expert et je l’ai publié sur le GPT Store. Il ne demandait rien de plus qu’une phrase.

En octobre 2025, sa page affichait plus de 25 000 conversations et une note de 4,0. Le dépôt où se trouve le code compte 9 étoiles GitHub en décembre 2026. La plupart des gens qui voulaient un diagramme n’allaient jamais lire un README.

Le GPT avait toutefois une limite qu’aucun code ne pouvait lever : il vivait dans ChatGPT, alors que ma documentation et mon code étaient dans un éditeur. J’étais revenu au copier-coller entre deux fenêtres.

## Avec MCP, l’outil est arrivé dans mon éditeur

Le Model Context Protocol permet à tout assistant compatible d’appeler le même serveur. J’ai donc commencé [uml-mcp](https://github.com/antoinebou12/uml-mcp) à la fin de mars 2025. Cursor, VS Code ou Codex s’y connectent avec une seule entrée de configuration, qui ressemble à ceci :

```json
"uml-mcp": {
  "transport": "http",
  "url": "https://uml-mcp.vercel.app/mcp"
}
```

MCP fonctionne comme une prise de courant standard. Le serveur annonce ce qu’il sait faire, l’assistant choisit un outil et lui envoie le texte d’un diagramme, et aucun des deux n’a besoin de savoir qui a fabriqué l’autre.

L’assistant dispose de cinq outils : produire un diagramme, le produire sous forme d’image dans le chat, valider la source, lister les types pris en charge et traiter un lot. La version 1.4.0 gérait 46 types de diagrammes, dont 37 avec [Kroki](https://kroki.io/), qui réunit de nombreux langages de diagrammes derrière une seule interface HTTP.

Le choix de conception auquel je tiens le plus, c’est ce que le serveur renvoie. Une image se corrige mal. La réponse contient donc l’image, un lien vers le fichier et un lien vers un éditeur en ligne où la source reste modifiable. `validate_uml` existe pour une raison semblable : le modèle reçoit une erreur exploitable avant qu’on dessine quoi que ce soit.

En voici une que j’ai provoquée en décembre 2026. La dernière flèche ne pointe vers personne, et le contrôle strict le dit :

```text
sequenceDiagram
Browser->>Server: Can I see this page?
Server-->>
```

```json
{
  "message": "Mermaid (strict): sequence message on line 3 has an arrow but no target actor.",
  "code": "MERMAID_DANGLING_ARROW",
  "line": 3
}
```

Un numéro de ligne et une raison suffisent à un modèle pour réparer son texte et recommencer. Sans l’option stricte, le même texte passe : l’assistant qui veut cette aide doit donc la demander.

Essayez les quatre exemples, puis cassez-en un vous-même.

{{< try "dangling" >}}

Deux des quatre erreurs passent. Un nom mal écrit reste un nom, et une flèche qui ne devrait pas exister reste une flèche.

Ouvrir le serveur à d’autres a amené de nouveaux problèmes. Le moteur Mermaid de Kroki peut se bloquer : le serveur lui accorde huit secondes puis, si le repli est activé, essaie un autre moteur. Les clients locaux communiquent avec le serveur par la sortie standard, où un affichage égaré coupe la connexion. Une personne qui contribue au projet a corrigé ce défaut avant la première version étiquetée, en avril 2026. En décembre 2026, le projet compte 112 étoiles et 29 forks. La [page du projet]({{< ref "/projects/notes/uml-mcp/index.fr.md" >}}) suit un appel étape par étape et montre en vidéo le visualiseur qui s’ouvre dans le chat.

| Version | Ce qu’on donne | Ce qu’on reçoit | Ce qui manquait encore |
| --- | --- | --- | --- |
| Gabarit de prompt | Quatre champs remplis | Le diagramme en texte | L’image |
| Plugin ChatGPT | Une phrase | L’image, dans le chat | Un avenir : ChatGPT a remplacé les plugins par les GPT |
| GPT personnalisé | Une phrase | La même chose, pour tout le monde sur le GPT Store | Une façon de sortir de ChatGPT |
| uml-mcp | Une demande dans son éditeur | L’image, un fichier et un lien modifiable | Quelqu’un pour vérifier que c’est vrai |

## La même idée sous forme de nœuds dans ComfyUI

En février 2026, j’ai transposé l’idée dans un endroit moins évident. ComfyUI est un éditeur de nœuds surtout connu pour la génération d’images, et un diagramme est lui aussi une image tirée d’un texte. [ComfyUI-UML]({{< ref "/projects/notes/comfyui-uml/index.fr.md" >}}) ajoute un nœud qui reçoit du Mermaid, du PlantUML ou un autre de ses 28 types Kroki, et qui produit une image, un fichier et un lien à partager.

![Graphe ComfyUI avec un nœud UML Render contenant du Mermaid, relié à un nœud Diagram Viewer qui affiche le diagramme de séquence obtenu](images/comfyui-uml-workflow.png "La source reste dans le graphe, à côté du diagramme qu’elle a produit.")

Le nœud accepte aussi la sortie d’un modèle de langage. Il extrait le bloc de diagramme du texte qui l’entoure, en privilégiant celui qui correspond au type choisi. Le texte est alors propre, et c’est encore le moteur de rendu qui décide si la syntaxe est valide.

## Ce qu’un moteur de rendu ne peut pas vérifier

La boucle s’est refermée en novembre 2026, quand j’ai modifié l’API de l’ancien plugin pour qu’elle confie par défaut son rendu à uml-mcp. C’est vrai du code. La copie publique du plugin tournait encore dans une version plus ancienne quand je l’ai vérifiée le 24 décembre. J’aimerais toujours que quelqu’un reprenne le GPT personnalisé, et je transmettrai volontiers ce que j’en ai appris.

{{< diagram "article-loop" "L’assistant peut faire la première boucle tout seul. La dernière question demande quelqu’un qui connaît le système." >}}

Les modèles se trompent encore parfois de syntaxe, mais l’erreur est maintenant détectée, signalée et facile à corriger. Un diagramme peut franchir tout ça et montrer quand même un appel que le système ne fait jamais. Je me sers d’uml-mcp pour des figures de ce blogue, et vérifier que les flèches disent vrai reste mon travail.
