# donneesqc-mcp : interroger les données ouvertes du Québec

> Un serveur MCP qui laisse un agent IA chercher, interroger et cartographier les données ouvertes du Québec et de Montréal.

- Page HTML: https://antoineboucher.info/CV/blog/fr/projects/notes/donneesqc-mcp/
- Langue: fr
- Traduction (en): https://antoineboucher.info/CV/blog/projects/notes/donneesqc-mcp/index.md
- Publié: 2026-10-23
- Mis à jour: 2026-12-23
- Auteur: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Dépôt: https://github.com/antoinebou12/donneesqc-mcp
- Créé: 2026-07-16. Dernière activité: 2026-11-10. Fork de Stefen-Taime/donneesqc-mcp
- Commits : 14. Étoiles : 0. Licence : MIT
- Langages : Python 97%, HTML 3%



## Pourquoi ce projet

Le Québec et Montréal publient beaucoup de jeux de données. Pour s'en servir, il faut trouver le bon, ouvrir ses fichiers et apprendre le nom de ses colonnes. Ce serveur confie ce travail à un agent IA. Il offre des outils par le Model Context Protocol (MCP), une façon commune pour un assistant d'appeler des fonctions externes. Pensez à un bibliothécaire de référence qui connaît le catalogue et va chercher les pages.

Le projet est un fork de [Stefen-Taime/donneesqc-mcp](https://github.com/Stefen-Taime/donneesqc-mcp). Le serveur d'origine vient de là. Les commits du fork ajoutent le tableau de bord de Montréal et plusieurs sources montréalaises, classent les outils en familles Québec, Montréal et communes, remplacent une adresse de démonstration d'allure privée par celle de l'hôtel de ville, et ajoutent des analyses de secrets et de sécurité.

C'est un projet communautaire, pas un service du gouvernement.

## Ce qu'il offre

| Famille | Exemples de ce qu'un agent peut faire |
| --- | --- |
| Catalogues (CKAN) | Chercher des jeux, prévisualiser un fichier, filtrer des lignes, lancer du SQL en lecture |
| Cartes | Lire les couches IGO, passer d'une adresse à des coordonnées et l'inverse |
| Montréal | Météo, BIXI, arrêts STM et REM, stationnement, travaux, parcs, événements |
| Autres sources publiques | Pannes d'Hydro-Québec, terminologie de l'OQLF, généalogie NosOrigines |

CKAN est le logiciel derrière plusieurs portails de données ouvertes. Le code enregistre environ 80 outils ; les comptes plus petits du README sont plus anciens. Les réponses réussies portent un bloc `_meta` avec la source, l'heure et un rappel de vérifier la licence.

## D'une question à un chiffre

**Combien d'entrées par arrondissement ?**

```text
actors: Vous | Agent | Serveur MCP | Portail de données
Vous -> Agent: Question en mots simples
Agent -> Serveur MCP: `mtl_search_datasets`
Serveur MCP -> Portail de données: Chercher dans le catalogue
Portail de données --> Serveur MCP: Jeux et ressources
Serveur MCP --> Agent: Identifiants des ressources
Agent -> Serveur MCP: `mtl_query_sql` avec un `SELECT`
Serveur MCP -> Serveur MCP: Vérifie que le SQL ne fait que lire
Serveur MCP -> Portail de données: `datastore_search_sql`
Portail de données --> Agent: Lignes, avec leur source
Agent --> Vous: Un tableau et le lien
```

L'agent écrit le SQL. Le serveur le vérifie, et le portail l'exécute.

## Comment c'est construit

*Schéma : Un seul processus Python. Les agents passent par /mcp, et un navigateur peut ouvrir la page de Montréal servie par le même processus.*

`main.py` le lance en local ; `asgi.py` offre la même application à Vercel. Chaque outil est un petit fichier sous `tools/`. Le travail commun est dans `helpers/` : nouvelles tentatives, limite de débit par hôte, courte cache en mémoire et plafond sur les téléchargements.

## Laisser un agent écrire du SQL sans danger

Un modèle de langage peut produire n'importe quelle chaîne, même destructrice. Le serveur analyse la requête avant de l'envoyer, comme un commis relit un formulaire avant de le classer.

[helpers/common/ckan_api.py](https://github.com/antoinebou12/donneesqc-mcp/blob/bb408b44cc1e7962665e37ad223819e3dffd4857/helpers/common/ckan_api.py#L128-L157)

```python
try:
    statements = sqlglot.parse(cleaned, read="postgres")
except sqlglot.errors.ParseError as e:
    msg = f"Requête SQL invalide ou non analysable: {e}"
    raise ValueError(msg) from e

# Filtrer les statements vides (None) que sqlglot peut produire
statements = [s for s in statements if s is not None]
if len(statements) == 0:
    msg = "Seules les requêtes SELECT sont autorisées."
    raise ValueError(msg)
if len(statements) > 1:
    msg = "Une seule instruction SQL est autorisée."
    raise ValueError(msg)

root = statements[0]

def _is_readonly(node: exp.Expr) -> bool:
    """SELECT, UNION/INTERSECT/EXCEPT, ou WITH envelopant une lecture seule."""
    if isinstance(node, exp.Select):
        return True
    if isinstance(node, exp.Union | exp.Intersect | exp.Except):
        return True
    if isinstance(node, exp.With):
        return node.this is not None and _is_readonly(node.this)
    return False

if not _is_readonly(root):
    msg = "Seules les requêtes SELECT (ou WITH … SELECT) sont autorisées."
    raise ValueError(msg)
```

- Lignes 1-5 : `sqlglot` analyse le texte comme du PostgreSQL. Ce qu'il ne comprend pas est refusé.
- Lignes 7-14 : Exactement une instruction : pas de deuxième commande cachée après un point-virgule.
- Lignes 18-26 : Un `SELECT`, une `UNION` et semblables, ou un `WITH` autour d'eux, comptent comme de la lecture.
- Lignes 28-30 : Tout le reste est refusé.

Ensuite, le code refuse aussi `SELECT INTO` et des mots comme `DROP`. Ce dernier filtre est grossier : une recherche du texte « create » est refusée aussi. Les permissions en lecture seule du portail restent la vraie barrière.

## Le tableau de bord de Montréal

`mtl_show_dashboard` dessine des cartes d'information et un plan dans les clients qui gèrent MCP Apps, et la même page est à `/montreal` dans un navigateur.

*Schéma : Une source en échec affiche une erreur dans sa propre carte. Les autres apparaissent quand même.*

[helpers/mtl/dashboard.py](https://github.com/antoinebou12/donneesqc-mcp/blob/bb408b44cc1e7962665e37ad223819e3dffd4857/helpers/mtl/dashboard.py#L121-L141)

```python
async def section(
    fn, nearby: bool, extra: dict | None = None, *, expand_empty: bool = False, latlng: bool = False
) -> dict:
    try:
        async with asyncio.timeout(25):
            args = {
                **({"lat": lat, "lng": lon} if latlng else point),
                **({"radius_m": radius_m, "limit": 6} if nearby else {}),
                **(extra or {}),
            }
            raw = await fn(**args)
            data = json.loads(raw)
            if expand_empty and not data.get("error") and not data.get("lots"):
                raw = await fn(**{**args, "radius_m": 5000})
                data = json.loads(raw)
                data["expanded_from_radius_m"] = radius_m
                data["search_radius_m"] = 5000
    except (TimeoutError, ValueError, OSError):
        return {"error": "Source indisponible. Réessayez dans quelques instants."}
    else:
        return _compact_section(data)
```

- Lignes 4-5 : Chaque source a ses 25 secondes à elle.
- Lignes 6-10 : Les arguments sont construits selon ce que l'outil accepte.
- Lignes 11-12 : La même fonction qu'un agent appellerait, qui renvoie du texte JSON.
- Lignes 13-17 : Pour les stationnements de déneigement, un résultat vide élargit la recherche à cinq kilomètres et le dit.
- Lignes 18-19 : Un échec devient un court message dans cette carte seulement.

## Le lancer

Il faut Python 3.11 ou plus et [uv](https://docs.astral.sh/uv/). Ces commandes suivent le README, dirigées vers le fork ; je ne les ai pas lancées.

```bash
git clone https://github.com/antoinebou12/donneesqc-mcp.git
cd donneesqc-mcp
uv sync --extra dev
uv run python main.py
```

L'agent se connecte à `http://localhost:8000/mcp`, et `/health` répond quand le serveur est prêt. `docker compose up -d` est la voie par conteneur. `DEPLOY.md` couvre Vercel ; le bouton en un clic du README déploie le dépôt d'origine, pas ce fork.

## Les accès nécessaires et les précautions

| Accès | Détail |
| --- | --- |
| Comptes | Aucun pour la plupart des sources ; les données STM en direct demandent une clé gratuite `STM_API_KEY` |
| Réseau | HTTPS sortant vers les portails, les services de cartes et des sites publics |
| Port | 8000 |
| Connexion | Aucune : quiconque atteint le port peut utiliser tous les outils |
| Position | Certains outils peuvent deviner la position de l'appelant en envoyant son adresse IP publique à ipapi.co |

L'adresse d'écoute par défaut est `0.0.0.0`, qui accepte les autres machines. Mettez `MCP_HOST=127.0.0.1` pour un usage local. Le programme ne lit pas `.env` de lui-même, et le fichier Docker Compose ne transmet pas `STM_API_KEY` au conteneur.

## Limites

- Les données ouvertes peuvent être anciennes. La carte 311 du tableau de bord peut montrer le dernier mois publié plutôt que celui-ci, et affiche les dates.
- Certaines sources sont des pages web lues par le serveur, qui peuvent casser quand un site change.
- Les réponses sur le stationnement ne remplacent pas les panneaux dans la rue.
- La cache et la limite de débit vivent dans un seul processus.


