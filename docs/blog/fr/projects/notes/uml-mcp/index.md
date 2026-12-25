# uml-mcp : des diagrammes pour les assistants IA

> Un serveur MCP qui permet à un assistant IA de transformer une source de diagramme en image dans la conversation, pour qui explique avec des dessins.

- Page HTML: https://antoineboucher.info/CV/blog/fr/projects/notes/uml-mcp/
- Langue: fr
- Traduction (en): https://antoineboucher.info/CV/blog/projects/notes/uml-mcp/index.md
- Publié: 2026-10-23
- Mis à jour: 2026-12-25
- Auteur: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Dépôt: https://github.com/antoinebou12/uml-mcp
- Créé: 2025-04-01. Dernière activité: 2026-12-23
- Commits : 589. Étoiles : 112. Licence : MIT
- Langages : Python 92%, TypeScript 5%, JavaScript 2%



## Pourquoi ce projet

Un assistant IA peut écrire du PlantUML ou du Mermaid toute la journée, mais une fenêtre de discussion l'affiche comme du texte. Il faut alors le copier dans un autre site pour voir le dessin, trouver l'erreur et revenir.

uml-mcp ferme cette boucle. C'est un serveur pour le Model Context Protocol (MCP), la prise sur laquelle les assistants branchent des outils externes. L'assistant écrit la source du diagramme, appelle un outil, et l'image revient dans la conversation avec un lien vers le fichier et un lien vers un éditeur. La source reste du texte lisible : vous pouvez la garder dans votre dépôt, à côté du code qu'elle décrit.

## Le voir à l'œuvre {#demo}

L'enregistrement vient du dépôt. Un seul appel `generate_uml_batch` renvoie quatre diagrammes en onglets dans la visionneuse ; l'utilisateur change d'onglet, puis refait le rendu d'un diagramme dans un autre format.

<figure class="article-figure">
<video controls muted playsinline preload="none" width="640" height="808" poster="../../../../projects/notes/uml-mcp/media/mcp-app-demo.png" style="width:100%;height:auto;border-radius:8px" aria-label="Enregistrement de la visionneuse uml-mcp dans une conversation : quatre onglets de diagrammes issus d'un appel par lot, changement d'onglet, puis nouveau rendu dans un autre format">
  <source src="../../../../projects/notes/uml-mcp/media/mcp-app-demo.mp4" type="video/mp4">
  <a href="https://github.com/antoinebou12/uml-mcp/blob/main/docs/assets/mcp-app-demo.mp4">Télécharger la vidéo de démonstration</a>
</video>
<figcaption>La visionneuse MCP App : quatre diagrammes issus d'un appel par lot, puis un nouveau rendu dans un autre format.</figcaption>
</figure>

Les clients sans MCP Apps reçoivent le même résultat sous forme d'image et de liens :

![Une réponse de uml-mcp dans une conversation : un diagramme de séquence Mermaid entre un client et un serveur, avec des liens vers le fichier rendu et vers l'éditeur Mermaid](https://antoineboucher.info/CV/blog/projects/notes/uml-mcp/images/client-server-chat.png "Dans n'importe quel client : l'image en ligne, puis des liens vers le fichier rendu et un éditeur modifiable.")

![Petit diagramme de flux : vous décrivez, Cursor, uml-mcp MCP, diagramme UML](https://antoineboucher.info/CV/blog/projects/notes/uml-mcp/images/uml-mcp-card-flow-fr.svg "La version courte : vous décrivez le diagramme, l'assistant de l'éditeur appelle uml-mcp, et le diagramme revient dans la conversation.")

## Ce qu'il sait dessiner

| Outil | Rôle |
| --- | --- |
| `generate_uml` | Rend un diagramme et renvoie une `url`, un lien `playground` et un `display_markdown` pour la conversation |
| `generate_uml_image` | La même chose, en image intégrée (PNG par défaut) |
| `validate_uml` | Vérifie la source avant le rendu et dit comment la corriger |
| `list_diagram_types` | La liste à jour des types et des formats de sortie |
| `generate_uml_batch` | Plusieurs diagrammes en un appel, 20 au maximum par défaut |

Le README compte 106 types de diagrammes en décembre 2026, venus de trois sources :

- 37 passent par [Kroki](https://kroki.io/), un service web qui dessine plusieurs notations textuelles : PlantUML, Mermaid, D2, Graphviz, C4, BPMN et d'autres.
- 15 sont des types interactifs fournis par des extensions incluses : schémas infonuagiques avec de vrais logos, schémas de bases de données, graphes de dépendances, machines à états, chronologies, cartes des couches d'un modèle de langage.
- 54 sont des types `design_*` tirés de [diagram-design](https://github.com/cathrynlavery/diagram-design) de Cathryn Lavery (MIT). L'assistant dessine lui-même le SVG, et uml-mcp le vérifie (aucun script, aucun fichier distant) avant de l'afficher.

![Neuf diagrammes sur trois rangées : un diagramme de séquence, un graphique à barres et un arbre de décision, puis un schéma de base de données, la chronologie des appels d'outils d'un assistant et les couches d'un modèle de langage en 3D, puis des couches empilées, un diagramme de Sankey et un processus en couloirs](https://antoineboucher.info/CV/blog/projects/notes/uml-mcp/images/nine-types.webp "Neuf résultats tirés du dépôt, une rangée par source : Kroki, les extensions incluses, puis les types design.")

Le serveur offre aussi des ressources, des invites et des fichiers de compétences qui enseignent chaque notation à l'assistant.

## Un appel d'outil, étape par étape {#pipeline}

**Dessiner un diagramme que Kroki sait rendre**

```text
actors: Assistant | uml-mcp | Cache | Kroki
Assistant -> uml-mcp: `generate_uml(type, code, format)`
uml-mcp -> uml-mcp: Vérifie le type et la taille de la source
uml-mcp -> Cache: Cherche l'empreinte de la demande
Cache --> uml-mcp: Rien pour l'instant
uml-mcp -> uml-mcp: Compresse la source dans une URL
uml-mcp -> Kroki: `GET /{type}/{format}/{source}`
Kroki --> uml-mcp: SVG ou PNG
uml-mcp -> Cache: Garde le résultat
uml-mcp --> Assistant: Image, lien, lien d'édition
== Même demande dans les cinq minutes
uml-mcp --> Assistant: La réponse gardée
```

Le 24 décembre 2026, j'ai envoyé au serveur hébergé un diagramme de deux boîtes : `graph TD`, puis `Phone --> Server`. Voici une partie de sa réponse :

```json
{
  "url": "https://kroki.io/mermaid/svg/eNpLL0osyFAIceFSUAjIyM9LVdDVtVMITi0qSy0CAHNDCF4=",
  "playground": "https://mermaid.live/edit#pako:eNpFjUEKwkAMRa8S…",
  "source": "kroki",
  "render_ms": 1117.42,
  "cache_hit": false,
  "fallback_used": false
}
```

L'assistant affiche le premier lien comme une image et propose le second pour modifier le dessin. Les autres champs lui disent qui a dessiné, en combien de temps (environ une seconde ici) et si la roue de secours a servi. La [page de uml-skill](https://antoineboucher.info/CV/blog/fr/projects/notes/uml-skill/#link) permet de voir un tel lien se fabriquer.

Quelques détails comptent. Un type inconnu n'est pas un cul-de-sac : le serveur propose les noms les plus proches, et dans les clients capables d'afficher un formulaire, il vous demande d'en choisir un. Si vous demandez du PNG pour un type qui ne dessine que du SVG, le serveur convertit le SVG ensuite. La clé du cache est un SHA-256 du type, de la source, du format, du thème, de l'échelle et des réglages du moteur : changer l'un d'eux relance le dessin. Le cache vit en mémoire, 300 secondes et 128 entrées par défaut, et les appels qui écrivent un fichier le contournent.

Sur le serveur hébergé, une demande en SVG reçoit le lien sans télécharger l'image d'abord. Une demande en PNG la télécharge pour que la conversation puisse l'afficher.

Avant de dessiner, le serveur peut aussi chercher des erreurs dans le texte. Essayez le contrôle strict sur un diagramme de séquence, et cherchez une erreur qu'il laisse passer.

Un nom mal écrit reste un nom valide : le contrôle l'accepte, et le dessin gagne un inconnu. C'est une bonne raison de regarder l'image avant de la partager.

## Comment c'est construit

*Schéma : Suivez une ligne de gauche à droite. Seule la chaîne de rendu parle au monde extérieur.*

Chaque boîte correspond à un dossier ou à un fichier du code. `server.py` et `app.py` sont les deux portes : l'entrée et la sortie standard pour un client local, HTTP pour un serveur hébergé. `mcp_core/tools` contient les outils, `mcp_core/core` les vérifications, le cache et le rendu, `mcp_core/plugins` le chargeur d'extensions. Une extension est un paquet Python qui ajoute des outils ou des types de diagrammes ; elle s'exécute dans le serveur avec ses permissions, donc seules les extensions incluses se chargent à moins d'en autoriser d'autres.

## Essayer Kroki, garder une roue de secours {#fallback}

Cette fonction est le cœur du serveur. Les types d'extensions sont dessinés localement quelques lignes plus haut. Tout le reste passe d'abord par Kroki, puis par un second service seulement si Kroki échoue.

[mcp_core/core/diagram_rendering.py](https://github.com/antoinebou12/uml-mcp/blob/f466775cd948f2f119ca96c157600e897019cff3/mcp_core/core/diagram_rendering.py#L835-L857)

```python
success, err = try_kroki_render(ctx, kroki_client=kroki_client)
if success is not None:
    out = dict(success)
    _attach_render_metadata(
        out,
        attempts=[{"backend": "kroki", "ok": True}],
        fallback_used=False,
        render_ms=elapsed_ms(),
        cache_hit=False,
        output_format=ctx.output_format,
    )
    return out

assert err is not None
kroki_attempt: dict[str, Any] = {
    "backend": "kroki",
    "ok": False,
    "error_summary": _handle_diagram_error(err, ctx.prepared_code),
}
if not MCP_SETTINGS.diagram_fallback_enabled:
    result = _kroki_failure_when_fallback_disabled(ctx, err)
else:
    result = run_fallback_if_needed(ctx, err)
```

- Lignes 1 : Une tentative chez Kroki. Elle renvoie un résultat ou une erreur au lieu de lever une exception : la suite se lit de haut en bas.
- Lignes 2-12 : Le cas normal. La réponse note quel moteur a réussi et en combien de temps.
- Lignes 15-19 : L'échec est noté avant toute chose, pour que la réponse finale puisse dire ce qui s'est passé.
- Lignes 20-23 : Si le repli est désactivé, on renvoie l'erreur de Kroki. S'il est activé, les sources PlantUML vont au serveur PlantUML et les sources Mermaid à mermaid.ink.

La seconde astuce explique comment un diagramme entier tient dans un lien. Kroki lit la source dans l'URL elle-même :

[tools/kroki/kroki.py](https://github.com/antoinebou12/uml-mcp/blob/f466775cd948f2f119ca96c157600e897019cff3/tools/kroki/kroki.py#L362-L373)

```python
compress_obj = zlib.compressobj(
    level=9,
    method=zlib.DEFLATED,
    wbits=15,
    memLevel=8,
    strategy=zlib.Z_DEFAULT_STRATEGY,
)
compressed_data = compress_obj.compress(text.encode("utf-8"))
compressed_data += compress_obj.flush()

encoded = base64.urlsafe_b64encode(compressed_data).decode("ascii")
return encoded.replace("+", "-").replace("/", "_")
```

- Lignes 1-7 : Prépare zlib au niveau le plus fort. Une source de diagramme se répète beaucoup, elle rétrécit donc bien.
- Lignes 8-9 : Compresse le texte et vide ce qui reste dans le tampon.
- Lignes 11 : Transforme les octets en caractères permis dans une URL.
- Lignes 12 : `urlsafe_b64encode` utilise déjà `-` et `_` : ce dernier remplacement ne change rien.

## Quand un service se fige

Le moteur Mermaid du kroki.io public cesse parfois de répondre. Sans protection, chaque demande Mermaid attendrait la fin du délai avant d'essayer la roue de secours. uml-mcp utilise un disjoncteur, comme celui d'un panneau électrique : après deux échecs de suite, il arrête d'appeler pendant un moment.

*Schéma : Une erreur de syntaxe compte ici comme un succès : elle prouve que le moteur a répondu.*

Le disjoncteur n'agit que s'il existe une autre route, et il ne retient que la santé de ce seul moteur.

## Démarrer {#installation}

Le plus rapide est le serveur hébergé. Ajoutez-le à votre client MCP :

```json
"uml-mcp": {
  "transport": "http",
  "url": "https://uml-mcp.vercel.app/mcp"
}
```

Ou installez-le sur votre ordinateur et laissez la commande d'installation écrire la configuration du client :

```bash
uv tool install uml-mcp && uml-mcp setup
```

Ces commandes viennent du README ; je ne les ai pas relancées pour cette page. Demandez ensuite, par exemple, « Dessine un diagramme de séquence d'un utilisateur qui se connecte par une passerelle d'API. » Le dépôt fournit des configurations prêtes pour Cursor, VS Code, Codex, Claude Desktop et Open WebUI. Une installation locale demande Python 3.12 à 3.15.

## Où il tourne {#operations}

*Schéma : Trois façons de faire tourner le même serveur. Avec Docker Compose, les diagrammes restent sur votre propre Kroki.*

Docker Compose démarre le serveur avec ses propres conteneurs Kroki ; le profil `kroki-extra` ajoute BPMN et Excalidraw. Un chart Helm vise Kubernetes. Pour une équipe, la connexion par Microsoft Entra ID ou OAuth 2.1 est offerte en option avec Docker et Helm ; le serveur refuse de démarrer avec elle sur Vercel.

`uml-mcp admin` ouvre une console sur `http://127.0.0.1:8765/admin` : installation, réglages, activité, journaux, métriques, limites de débit et extensions. En local, les modifications exigent un jeton d'installation à usage unique.

![Vue d'ensemble de la console d'administration uml-mcp : appels, taux d'erreur, latence p95, appels refusés, temps de fonctionnement, graphique du trafic et liste de démarrage](https://antoineboucher.info/CV/blog/projects/notes/uml-mcp/images/desktop-overview.png "La console d'administration locale : santé, trafic et liste de démarrage.")

## Les accès nécessaires et les précautions

| Il utilise | Pour | À savoir |
| --- | --- | --- |
| Un accès réseau à Kroki | 37 des types | La source du diagramme quitte votre machine, sauf si vous hébergez Kroki |
| Serveur PlantUML, mermaid.ink | La route de secours | Des tiers. Réglez `MCP_DIAGRAM_FALLBACK=false` si la source est privée. Le serveur hébergé l'active |
| Un dossier en écriture | Enregistrer des fichiers | Seulement si vous passez `output_dir` |
| Aucun compte ni clé | Le point d'accès hébergé | Il est ouvert par choix. N'envoyez pas de secrets dans un diagramme |
| Le port 8000 | Docker | Activez la connexion avant de l'exposer |

## Limites {#limits}

- Les très gros diagrammes donnent des liens très longs, parce que la source voyage dans l'URL. Le serveur accepte 500 000 caractères par défaut, et un mandataire ou un navigateur peut refuser le lien bien avant.
- Le cache n'est pas partagé entre les instances du serveur.
- La prise en charge des MCP Apps varie selon le client ; les autres reçoivent l'image et les liens.
- La liste de travail du projet mentionne un état partagé avec Redis pour plusieurs copies, des suites pour OAuth et de nouvelles fonctions de MCP. La conformité complète à la suite de tests MCP 2026-07-28 y est notée comme bloquée.

## Pour aller plus loin {#sources}

- [Documentation](https://antoinebou12.github.io/uml-mcp/)
- [`mcp_core/tools/diagram_tools.py`](https://github.com/antoinebou12/uml-mcp/blob/main/mcp_core/tools/diagram_tools.py), où les cinq outils sont déclarés
- [`mcp_core/core/diagram_service.py`](https://github.com/antoinebou12/uml-mcp/blob/main/mcp_core/core/diagram_service.py), pour les vérifications et le cache
- [Article associé](https://antoineboucher.info/CV/blog/fr/posts/uml-mcp/)


