# D2COpenAIPlugin : des liens de diagrammes pour ChatGPT

> Un petit service web qui transforme du PlantUML, du Mermaid, du D2 ou une source Kroki en liens de diagramme pour un GPT ou une application ChatGPT.

- Page HTML: https://antoineboucher.info/CV/blog/fr/projects/notes/d2copenaiplugin/
- Langue: fr
- Traduction (en): https://antoineboucher.info/CV/blog/projects/notes/d2copenaiplugin/index.md
- Publié: 2026-10-23
- Mis à jour: 2026-12-25
- Auteur: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Dépôt: https://github.com/antoinebou12/D2COpenAIPlugin
- Créé: 2023-04-25. Dernière activité: 2026-12-21
- Commits : 206. Étoiles : 9. Licence : MIT
- Langages : Python 100%



## Pourquoi ce projet

ChatGPT sait écrire du code de diagramme, mais ne peut pas à lui seul en faire une image. Ce service, nommé Diagram2Code, reçoit le code et rend trois choses : un lien vers l'image, la source, et un lien vers un éditeur pour continuer le travail.

Il est né en 2023 comme greffon de la boutique de greffons de ChatGPT. Ce mode d'installation a disparu ; il sert maintenant deux plus récents : les Actions d'un GPT personnalisé et les applications qui parlent le Model Context Protocol (MCP). Le vieux manifeste et ses adresses répondent toujours.

![Réponse de ChatGPT avec le greffon : un diagramme de séquence, puis ses étapes en liste numérotée](https://antoineboucher.info/CV/blog/projects/notes/d2copenaiplugin/images/chat.webp "Le greffon à l'œuvre dans ChatGPT, pendant les tests en local.")

## Ce qu'on peut en faire

- Donner à un GPT personnalisé un moyen de dessiner, en important un fichier de schéma. Le GPT du dépôt est l'[expert en diagrammes UML](https://chatgpt.com/g/g-B1Bfoq5qh-uml-diagram-creation-expert).
- Brancher un client MCP sur `/mcp/` et appeler le seul outil, `generate_diagram`.
- Appeler l'API HTTP depuis son propre script.

Les champs sont les mêmes dans les trois cas :

| Champ | Sens |
| --- | --- |
| `lang` | `plantuml`, `mermaid`, `d2`, `graphviz` ou un autre langage Kroki. `mermaidjs`, `d2lang` et `terrastruct` sont aussi acceptés |
| `type` | Le genre de diagramme, par exemple `class` ou `sequence` |
| `code` | La source, jusqu'à 100 000 caractères |
| `theme` | Facultatif |

## D'une conversation à un lien

**Un GPT personnalisé demande un diagramme**

```text
actors: Vous | ChatGPT | Diagram2Code | uml-mcp
Vous -> ChatGPT: « Dessine la connexion »
ChatGPT -> ChatGPT: Écrit du PlantUML
ChatGPT -> Diagram2Code: `POST /generate_diagram`
Diagram2Code -> Diagram2Code: Valide les champs
Diagram2Code -> uml-mcp: `generate_uml` par MCP, en SVG
uml-mcp --> Diagram2Code: Liens de l'image et de l'éditeur
Diagram2Code --> ChatGPT: `url`, `content`, `playground`
ChatGPT --> Vous: L'image et un lien pour la modifier
```

### Une vraie demande {#example}

J'ai envoyé ceci à la copie publique le 24 décembre 2026 :

```json
{
  "lang": "mermaidjs",
  "type": "flowchart",
  "code": "flowchart LR\n  Shop --> Payment --> Delivery"
}
```

Elle a répondu avec trois champs. Les deux liens sont raccourcis ici :

```json
{
  "url": "https://mermaid.ink/svg/pako:eNpFjLEOwjAMRH_F8kx…",
  "content": "flowchart LR\n  Shop --> Payment --> Delivery",
  "playground": "https://mermaid.live/edit#pako:eNpFjLEOwjAMRH_F8kx…"
}
```

Une image pour la conversation, le texte à garder et un éditeur pour continuer : c'est tout le contrat. Quand j'ai oublié `code`, la réponse était un 422 qui nomme le champ manquant : le modèle sait quoi envoyer la fois suivante.

Le premier lien mène à mermaid.ink, et c'est un indice. La copie publique est encore à la version 1.1.2, d'avant le branchement sur uml-mcp. Le reste de cette page décrit la version 2.0, celle du code du dépôt.

## Une fonction derrière deux portes

*Schéma : Les deux entrées finissent dans la même fonction : elles ne peuvent pas diverger.*

Pensez à un commerce avec une porte d'entrée et une porte de côté qui mènent au même comptoir. La route HTTP et l'outil MCP appellent tous deux `render_diagram`. Depuis la version 2.0, cette fonction confie le travail à [uml-mcp](https://github.com/antoinebou12/uml-mcp), mon serveur de diagrammes, sauf si on règle `UML_MCP_URL` sur une chaîne vide. Elle utilise alors les anciens adaptateurs : le serveur PlantUML public, mermaid.ink ou Kroki.

*Schéma : Une mauvaise demande reçoit un 422, un moteur en échec un 502.*

## Parler MCP comme client

Le service est un serveur MCP pour ChatGPT et, en même temps, un client MCP de uml-mcp. Cette fonction est tout le pont entre les deux contrats.

[uml_backend.py](https://github.com/antoinebou12/D2COpenAIPlugin/blob/1cc81d3c75af3a841439ed6ad0b79181fa25e757/uml_backend.py#L18-L43)

```python
async def generate_with_uml_mcp(lang: str, diagram_type: str, code: str, theme: str) -> dict:
    # UML-MCP uses PlantUML type keys and language keys for other renderers.
    kind = diagram_type if lang == "plantuml" else lang
    arguments = {"diagram_type": kind, "code": code, "output_format": "svg"}
    if theme:
        arguments["theme"] = theme
    with anyio.fail_after(30):
        async with streamable_http_client(backend_url()) as (read, write):
            async with ClientSession(read, write) as session:
                await session.initialize()
                result = await session.call_tool("generate_uml", arguments)
    if result.is_error:
        raise ValueError("UML-MCP rejected diagram generation")
    payload = result.structured_content
    if not payload:
        for block in result.content:
            if block.type == "text":
                try:
                    payload = json.loads(block.text)
                except (ValueError, TypeError):
                    continue
                if isinstance(payload, dict):
                    break
    if not isinstance(payload, dict) or payload.get("error") or not payload.get("url"):
        raise ValueError("UML-MCP returned no diagram URL")
    return {"url": payload["url"], "content": code, "playground": payload.get("playground") or ""}
```

- Lignes 2-3 : Les deux projets nomment les diagrammes différemment. Pour PlantUML, la clé utile est le `type` ; pour le reste, c'est le langage.
- Lignes 4-6 : La demande que uml-mcp comprend, toujours en SVG.
- Lignes 7-11 : Ouvre une session MCP neuve par demande et appelle un outil. L'échange entier a 30 secondes.
- Lignes 12-13 : Un refus devient une erreur, que l'appelant change en 502.
- Lignes 14-23 : Préfère la réponse structurée ; de vieux serveurs n'envoient parfois que du JSON en texte.
- Lignes 24-26 : Vérifie qu'il y a un lien, puis renvoie les trois mêmes champs qu'avant, avec votre source comme `content`.

Remplissez les trois champs comme le ferait ChatGPT, et voyez ce qu'il en reste à l'arrivée chez uml-mcp.

Un refus clair fait partie de la conception. Une personne hausserait les épaules devant une erreur 422, mais un modèle lit quel champ est fautif et réessaie.

## Le lancer et l'héberger

Il faut Python 3.12 ou plus récent. Ces commandes sont celles du README ; je ne les ai pas lancées pour cette page.

```bash
uv venv --python 3.14
uv pip install -r requirements-dev.txt
uvicorn app:app --host 127.0.0.1 --port 5003
```

La documentation de l'API s'affiche à la racine, et `/health` indique le moteur utilisé. Une copie publique tourne sur Vercel à [openai-uml-plugin.vercel.app](https://openai-uml-plugin.vercel.app). Le 24 décembre 2026, elle était encore à la version 1.1.2 : `/generate_diagram` marchait, mais `/health` et `/mcp/` répondaient 404. Pour la porte MCP, lancez le code vous-même. `vercel.json` envoie tous les chemins à `app.py`. Sur un autre domaine, réglez `PUBLIC_BASE_URL` sur votre adresse HTTPS : elle remplit l'adresse du serveur dans le schéma et la liste des noms d'hôte acceptés par le point MCP.

Pour un GPT personnalisé, importez `/openapi.json` dans les réglages des Actions et choisissez aucune authentification. Le schéma est produit par le code en marche : il correspond au modèle de la demande.

## Les accès nécessaires et les précautions

| Il utilise | Pour | À savoir |
| --- | --- | --- |
| HTTPS sortant | Les moteurs | Votre source va à uml-mcp, ou à PlantUML, mermaid.ink ou Kroki en mode direct |
| Aucune clé, aucun compte | Les appelants | L'API est ouverte à quiconque connaît l'adresse |
| Origines permises | Les navigateurs | ChatGPT et localhost seulement ; c'est une règle de navigateur, pas un mot de passe |
| Le port 5003 | En local | Lié à `127.0.0.1` par défaut |

N'envoyez ni secrets ni architecture privée à un service de diagrammes public. Le texte de confidentialité du dépôt date de mars 2024 et ne nomme pas uml-mcp.

## Limites

- Un lien renvoyé ne prouve pas que l'image se dessinera ; un moteur peut ne la tracer qu'à l'ouverture du lien.
- En mode direct, le thème n'agit que sur Mermaid.
- Le dossier `D2/`, avec un binaire de 15 Mo, est une ancienne façon d'encoder le D2. Le service ne l'importe plus : le D2 passe par les deux autres routes.
- Les tests remplacent les moteurs dans la plupart des cas : un résultat vert dit que le contrat tient, pas que les services publics sont en ligne.


