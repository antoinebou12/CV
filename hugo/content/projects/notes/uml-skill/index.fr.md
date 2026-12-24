---
title: "uml-skill : apprendre à un agent à dessiner des diagrammes"
date: 2026-10-23T12:00:00-04:00
lastmod: 2026-12-23
description: "Un skill qui montre aux agents de code comment planifier, écrire et rendre des diagrammes en texte, avec un petit script quand aucun serveur n'est là."
translationKey: repository-note-uml-skill
repository_note: "uml-skill"
docs: true
mermaid: true
aliases:
  - /projects/uml-skill/
---

## Pourquoi ce projet

Un agent sait écrire du code de diagramme, mais il peut deviner un type qui n'existe pas, entasser quarante boîtes dans une image ou s'arrêter au texte brut. Un skill est un dossier d'instructions que l'agent lit quand une tâche le demande. Celui-ci, nommé `diagramming-uml`, est la fiche de recette des diagrammes.

C'est le compagnon d'[uml-mcp](https://github.com/antoinebou12/uml-mcp) : le serveur dessine, le skill dit comment travailler.

{{< usecases >}}

## Ce qu'il contient

| Fichier | Rôle |
| --- | --- |
| `SKILL.md` | Quand démarrer, les étapes de planification, les appels d'outils, les règles de lisibilité |
| `references/DIAGRAM-TYPES.md` | Quel type de diagramme convient à quelle intention |
| `scripts/kroki_url.py` | Construit un lien vers l'image sans le serveur |
| `AGENTS.md`, `CLAUDE.md` | L'ordre de lecture pour les agents de code |

Les règles sont concrètes : rester autour de 25 nœuds en Mermaid et 30 en PlantUML, étiqueter chaque branche, mettre en évidence une seule chose au plus.

## D'une demande à une image

{{< diagram "route" "Ce que le skill demande à l'agent, selon ce qu'il a sous la main." >}}

{{< sequence title="Avec le serveur connecté" >}}
actors: Vous | Agent | uml-mcp
Vous -> Agent: Dessine notre connexion
Agent -> Agent: Lit le skill, choisit un diagramme de séquence
Agent -> uml-mcp: `validate_uml` (facultatif)
Agent -> uml-mcp: `generate_uml`
uml-mcp --> Agent: Un lien, ou une erreur à corriger
Agent --> Vous: Le lien et la source
{{< /sequence >}}

## Le script de secours

Kroki est un service web qui dessine des diagrammes écrits en texte. Ses liens portent toute la source, compressée : en construire un ne demande aucun appel au serveur.

{{< walk lang="python" file="scripts/kroki_url.py" url="https://github.com/antoinebou12/uml-skill/blob/05b27cdbe68ea3a9543b8ce8f66586b62194892a/scripts/kroki_url.py#L22-L39" >}}
def encode_for_kroki(text: str) -> str:
    """Compress and base64url-encode text for Kroki GET requests."""
    if not text:
        return ""
    compress_obj = zlib.compressobj(level=9, method=zlib.DEFLATED, wbits=15)
    compressed = compress_obj.compress(text.encode("utf-8")) + compress_obj.flush()
    encoded = base64.urlsafe_b64encode(compressed).decode("ascii")
    return encoded.replace("+", "-").replace("/", "_")


def kroki_url(
    code: str,
    diagram_type: str = "plantuml",
    fmt: str = "svg",
    base: str = "https://kroki.io",
) -> str:
    """Build a Kroki diagram URL from diagram source text."""
    return f"{base.rstrip('/')}/{diagram_type}/{fmt}/{encode_for_kroki(code)}"
===
3-4 | Rien à dessiner donne une chaîne vide.
5-6 | Compresse avec zlib au niveau le plus fort.
7 | Base64 avec l'alphabet sûr pour les URL.
8 | Ce remplacement ne change rien : la ligne 7 utilise déjà `-` et `_`.
11-18 | Assemble le serveur, le type, le format et la source encodée.
{{< /walk >}}

## Installer et utiliser

Le README donne cette voie, parmi d'autres ; je ne l'ai pas lancée.

```bash
npx @smithery/cli@latest skill add antoinebou12/uml
```

Pour Cursor, on peut aussi copier le dossier dans `.cursor/skills/diagramming-uml/`. Le script ne demande que la bibliothèque standard de Python.

```bash
cat diagram.puml | python scripts/kroki_url.py -t plantuml
```

## À surveiller

- Le skill lui-même ne demande ni compte ni clé. La commande ci-dessus demande Node.js.
- Un lien Kroki contient votre source. Quiconque a le lien peut la lire, et `kroki.io` la reçoit à l'ouverture de l'image. Utilisez `--base` pour votre propre serveur Kroki.
- Le script prend les noms de Kroki (`plantuml`, `mermaid`), pas ceux d'uml-mcp (`class`, `sequence`).
- Un skill est un conseil : l'agent peut ne pas suivre chaque étape.
