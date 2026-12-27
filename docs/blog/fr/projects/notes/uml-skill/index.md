# uml-skill : apprendre à un agent à dessiner des diagrammes

> Un skill qui montre aux agents de code comment planifier, écrire et rendre des diagrammes en texte, avec un petit script quand aucun serveur n'est là.

- Page HTML: https://antoineboucher.info/CV/blog/fr/projects/notes/uml-skill/
- Langue: fr
- Traduction (en): https://antoineboucher.info/CV/blog/projects/notes/uml-skill/index.md
- Publié: 2026-10-23
- Mis à jour: 2026-12-26
- Auteur: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Dépôt: https://github.com/antoinebou12/uml-skill
- Créé: 2026-04-14. Dernière activité: 2026-04-22
- Commits : 9. Étoiles : 0. Licence : MIT
- Langages : Python 100%



## Pourquoi ce projet

Un agent sait écrire du code de diagramme, mais il peut deviner un type qui n'existe pas, entasser quarante boîtes dans une image ou s'arrêter au texte brut. Un skill est un dossier d'instructions que l'agent lit quand une tâche le demande. Celui-ci, nommé `diagramming-uml`, est la fiche de recette des diagrammes.

C'est le compagnon d'[uml-mcp](https://github.com/antoinebou12/uml-mcp) : le serveur dessine, le skill dit comment travailler.

## Ce qu'il contient

| Fichier | Rôle |
| --- | --- |
| `SKILL.md` | Quand démarrer, les étapes de planification, les appels d'outils, les règles de lisibilité |
| `references/DIAGRAM-TYPES.md` | Quel type de diagramme convient à quelle intention |
| `scripts/kroki_url.py` | Construit un lien vers l'image sans le serveur |
| `AGENTS.md`, `CLAUDE.md` | L'ordre de lecture pour les agents de code |

Les règles sont concrètes : rester autour de 25 nœuds en Mermaid et 30 en PlantUML, étiqueter chaque branche, mettre en évidence une seule chose au plus.

## D'une demande à une image

Avant d'écrire une ligne, l'agent doit remplir six cases. Pour « Dessine notre connexion », en suivant le formulaire de `SKILL.md`, cela pourrait donner :

| Case | Réponse |
| --- | --- |
| Type de diagramme | Séquence |
| Type d'éléments | Acteurs et messages |
| But | Documentation |
| Outil | PlantUML |
| Langue des étiquettes | Français |
| Sujet | Une personne se connecte avec un courriel et un mot de passe |

La demande tenait en trois mots. Les cases la transforment en choix que l'on peut voir et corriger avant le premier trait.

*Schéma : Ce que le skill demande à l'agent, selon ce qu'il a sous la main.*

**Avec le serveur connecté**

```text
actors: Vous | Agent | uml-mcp
Vous -> Agent: Dessine notre connexion
Agent -> Agent: Lit le skill, choisit un diagramme de séquence
Agent -> uml-mcp: `validate_uml` (facultatif)
Agent -> uml-mcp: `generate_uml`
uml-mcp --> Agent: Un lien, ou une erreur à corriger
Agent --> Vous: Le lien et la source
```

## Ce que l'agent écrit

Pour la demande de connexion ci-dessus, la source pourrait ressembler à ceci. C'est un exemple écrit pour cette page :

```plantuml
@startuml
title Se connecter
actor Personne
participant "Page de connexion" as Page
participant API
database Comptes

Personne -> Page: Courriel et mot de passe
Page -> API: POST /login
API -> Comptes: Cherche la personne
Comptes --> API: Empreinte du mot de passe
alt Le mot de passe correspond
  API --> Page: Jeton de session
  Page --> Personne: Page d'accueil
else Il ne correspond pas
  API --> Page: 401
  Page --> Personne: Réessayer
end
@enduml
```

Il suit les conseils de la compétence : chaque branche et chaque réponse a une étiquette, et il y a quatre participants au lieu de douze.

## Quel diagramme pour quelle question ?

`DIAGRAM-TYPES.md` part de ce qu'on veut montrer et donne un type pour le dessiner. En bref :

| Vous voulez montrer | Demandez | Attention à |
| --- | --- | --- |
| Qui parle à qui, et quand | Une séquence | Trop de participants côte à côte |
| L'état dans lequel se trouve une chose | Une machine à états | Une flèche vers « erreur » depuis chaque état |
| Des décisions | Un organigramme | Une branche sans étiquette |
| Qui fait quelle étape | Une activité avec couloirs, ou BPMN | |
| Des dates et des jalons | Un Gantt | Des espaces égaux entre des dates inégales |
| Les liens entre des données | Un diagramme d'entités ou de classes | |
| Les parties d'un système | C4, D2 ou des composants | |
| Une hiérarchie | Une carte mentale ou un découpage du travail | Un arbre trop large pour être lu |
| Des ensembles qui se recoupent | Un tableau, si le dessin devient difficile à lire | Kroki n'a pas de type « Venn » |

La dernière ligne est le genre de conseil utile. La compétence dit quand un diagramme est le mauvais outil.

## Un diagramme qui tient dans un lien {#link}

Quand uml-mcp n'est pas branché, le skill se rabat sur un petit script. [Kroki](https://kroki.io/) est un service web qui dessine des diagrammes écrits en texte, et ses liens portent toute la source, compressée. En construire un ne demande aucun appel au serveur.

[scripts/kroki_url.py](https://github.com/antoinebou12/uml-skill/blob/05b27cdbe68ea3a9543b8ce8f66586b62194892a/scripts/kroki_url.py#L22-L39)

```python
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
```

- Lignes 3-4 : Rien à dessiner donne une chaîne vide.
- Lignes 5-6 : Compresse avec zlib au niveau le plus fort.
- Lignes 7 : Base64 avec l'alphabet sûr pour les URL.
- Lignes 8 : Ce remplacement ne change rien : la ligne 7 utilise déjà `-` et `_`.
- Lignes 11-18 : Assemble le serveur, le type, le format et la source encodée.

Ci-dessous, les mêmes étapes s'exécutent dans votre navigateur. Choisissez d'abord le message seul, puis la connexion, et voyez à partir de quand la compression devient payante. Le dernier exemple est trop gros exprès.

La dernière étape coûte toujours un tiers de plus : base64 écrit trois octets avec quatre lettres. La compression doit regagner cette place, ce qu'un texte court ne permet pas. Votre navigateur compresse à son niveau habituel et le script au niveau le plus fort : leurs liens peuvent différer de quelques caractères. Kroki ouvre les deux.

## Quand le lien ne marche pas {#limits}

Le script donne toujours un lien et ne le vérifie jamais. Deux choses peuvent mal tourner.

**Le diagramme est trop gros.** Kroki refuse une adresse de plus de 4 096 caractères, sauf si son propriétaire relève la limite. J'ai construit des organigrammes Mermaid inventés, de plus en plus gros, et mesuré leurs liens :

| Boîtes | Source | Lien | Sur kroki.io |
| --- | --- | --- | --- |
| 25 | 1 376 caractères | Environ 690 | Dessiné |
| 100 | 5 647 | Environ 1 940 | Sous la limite |
| 225 | Non noté | 3 981 | Dessiné |
| 300 | 17 624 | Environ 5 150 | Refusé, erreur 414 |

Le skill demande environ 25 boîtes : un diagramme qui suit ce conseil utilise un sixième de la place. Les mots comptent autant que les boîtes : avec des étiquettes très courtes, 300 boîtes passent encore. S'il en faut vraiment un énorme, Kroki accepte la source dans le corps d'une requête, ou on peut enregistrer l'image et partager celle-ci.

**Les accents se brisent, sous Windows.** Le script lit un fichier en UTF-8, l'encodage habituel du texte. Quand le texte arrive par un tube (`|`), Python prend l'ancien encodage de Windows. J'ai envoyé le mot « Élève » des deux façons avec Python 3.13 :

| Comment le texte arrive | Ce que le lien contient |
| --- | --- |
| `kroki_url.py diagram.puml` | Élève |
| `cat diagram.puml \| python kroki_url.py`, Git Bash | Ã‰lÃ¨ve |
| Le même tube, Windows PowerShell 5.1 | ??l??ve |
| Le même tube, PowerShell 7 | Élève |

Donnez donc au script le nom d'un fichier. S'il vous faut le tube dans Git Bash, `PYTHONUTF8=1` devant `python` a aussi donné le bon mot.

**Comment partager un diagramme**

```text
actors: Vous | Script | Kroki
Vous -> Script: Le nom du fichier
Script --> Vous: Un lien, quelle que soit sa longueur
Vous -> Kroki: Ouvrez le lien une fois
Kroki --> Vous: L'image, ou l'erreur 414
```

## Installer et utiliser

Le README donne cette voie, parmi d'autres ; je ne l'ai pas lancée.

```bash
npx @smithery/cli@latest skill add antoinebou12/uml
```

Pour Cursor, on peut aussi copier le dossier dans `.cursor/skills/diagramming-uml/`. Le script ne demande que la bibliothèque standard de Python.

```bash
python scripts/kroki_url.py -t plantuml diagram.puml
```

## À surveiller

- Le skill lui-même ne demande ni compte ni clé. La commande ci-dessus demande Node.js.
- Un lien Kroki contient votre source. Quiconque a le lien peut la lire, et `kroki.io` la reçoit à l'ouverture de l'image. Utilisez `--base` pour votre propre serveur Kroki.
- Le script prend les noms de Kroki (`plantuml`, `mermaid`), pas ceux d'uml-mcp (`class`, `sequence`).
- Un skill est un conseil : l'agent peut ne pas suivre chaque étape.


