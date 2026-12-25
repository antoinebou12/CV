# ReviewHelper : voir une demande de fusion en un seul graphe

> Un visualiseur auto-hébergé qui change une demande de fusion en graphe de fichiers, pour le navigateur et pour les agents par MCP.

- Page HTML: https://antoineboucher.info/CV/blog/fr/projects/notes/reviewhelper/
- Langue: fr
- Traduction (en): https://antoineboucher.info/CV/blog/projects/notes/reviewhelper/index.md
- Publié: 2026-12-23
- Mis à jour: 2026-12-25
- Auteur: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Dépôt: https://github.com/antoinebou12/ReviewHelper
- Créé: 2026-11-10. Dernière activité: 2026-12-22
- Commits : 13. Étoiles : 0. Licence : MIT
- Langages : HTML 71%, Python 17%, TypeScript 10%, CSS 2%



## Pourquoi ce projet

Une demande de fusion arrive comme une liste plate de fichiers en ordre alphabétique. Une nouvelle page, sa route d'API, sa table et son test se retrouvent loin les uns des autres, et la personne qui révise doit reconstruire l'histoire seule.

Review Helper regroupe le changement par comportement et dessine les liens entre les fichiers, comme un plan qu'on consulte avant de parcourir un quartier. On ouvre un fichier, on lit son diff et ses commentaires, on le marque et on passe au suivant. La même vue fonctionne en application web et en MCP App dans un hôte de clavardage qui gère les applications.

Le serveur n'appelle aucun modèle d'IA de lui-même. Si on l'utilise depuis un clavardage, c'est le modèle de ce clavardage qui raisonne.

![Graphe d'une demande de fusion : des boîtes de fichiers reliées par des lignes, avec l'ordre de lecture à gauche](https://antoineboucher.info/CV/blog/projects/notes/reviewhelper/images/graph.webp "Une demande de fusion en graphe : chaque boîte est un fichier, et la liste de gauche donne l'ordre de lecture.")

## Qui fait quoi

*Schéma : Une personne révise dans le visualiseur. Un agent ouvre le même instantané et peut proposer un meilleur regroupement.*

## Ce qu'il fait

| Partie | En pratique |
| --- | --- |
| Sources | Demandes de fusion de GitHub, GitLab, Bitbucket et Azure DevOps |
| Graphe | Les fichiers modifiés et les fichiers inchangés qu'ils utilisent |
| Liens | Les importations résolues sont marquées vérifiées ; chemins, noms et noms de tests donnent des liens déduits |
| Sections | Un premier regroupement par mots communs dans les chemins, qu'un modèle peut remplacer |
| Lecture | Diff unifié ou côte à côte, commentaires en place, raccourcis clavier |
| Progrès | Enregistré par fichier ; un nouveau commit repart à neuf |

Un exemple de demande de fusion est inclus : on peut l'essayer sans compte. Le projet est jeune : la version 0.1.0 est un prototype, et le journal des changements montre le visualiseur reconstruit autour d'un seul graphe.

## Ouvrir une demande de fusion depuis un clavardage

**Réviser avec un agent**

```text
actors: Vous | Agent | Review Helper | Hébergeur Git
Vous -> Agent: Révise cette demande de fusion
Agent -> Review Helper: `open_review` avec l'URL
Review Helper -> Hébergeur Git: Lit fichiers, commentaires, sources
Hébergeur Git --> Review Helper: Le changement
Review Helper -> Review Helper: Trouve les liens, groupe les fichiers
Review Helper --> Agent: Court index, et l'application
Agent -> Review Helper: `get_change_graph`
Agent -> Review Helper: `propose_review_plan`
Review Helper -> Review Helper: Vérifie que tout est couvert
Agent -> Review Helper: `read_section`
Review Helper --> Agent: Les correctifs de cette section seulement
Agent --> Vous: Constats avec fichier et ligne
```

La première réponse ne contient aucun correctif. L'attention d'un modèle est limitée : il demande une section à la fois, comme on sort un seul dossier d'une boîte.

## Ce que les noms suffisent à dire {#grouping}

Avant l'aide d'un modèle, le serveur fait un premier regroupement avec les mots des chemins. Il écarte ceux qui ne disent rien du sujet (`api`, `web`, `routes`, `test`), coupe `SaveButton` en *save* et *button*, enlève un *s* final, puis range chaque chemin sous son mot le plus fréquent. Sur les 13 fichiers de l'exemple inclus, en suivant ce code à la main, on obtient :

| Groupe | Fichiers |
| --- | --- |
| collection | 7, de la page `web/pages/Collections.tsx` à la table de `014_collections.sql` |
| save | 3, le nouveau bouton, l'ancien et leur test |
| bookmark | 2, la route d'API et son service |
| supporting | 1, `api/app.py`, qui n'a aucun mot utile |

Une page se retrouve déjà à côté de sa table. Mais les noms ne disent pas que le bouton appelle la route des signets, ni que `api/app.py` contient deux modifications sans rapport. Une personne ou un modèle peut le voir. Dans le plan fait à la main pour l'exemple, ce fichier est partagé entre deux sections :

![Diff côte à côte de api/app.py dans le visualiseur. Une note dit que cette section révise 1 bloc sur 2 et que le reste est révisé dans Retire the local save button](https://antoineboucher.info/CV/blog/projects/notes/reviewhelper/images/hunk-split.webp "Un fichier, deux raisons de changer. Chaque bloc de lignes, ou « hunk », appartient à une section.")

Revoici le premier regroupement, sur un changement inventé, plus petit, que vous pouvez modifier.

Dans la démo, un seul meilleur nom de fichier suffit à réunir les deux moitiés d'une fonction. Des noms clairs aident la personne qui révise, et cette règle pour la même raison.

## Comment c'est construit

*Schéma : Un seul processus FastAPI sert le visualiseur, l'API REST et le point d'accès MCP, sur le même fichier SQLite.*

## Faire confiance au plan d'un modèle, mais le vérifier

Un modèle peut oublier un fichier ou en inventer un. Le serveur accepte un nouveau regroupement seulement s'il rend compte de tout le changement.

[review_helper/analysis.py](https://github.com/antoinebou12/ReviewHelper/blob/2f466110582fe21c3ff341b3fa4dab1c4b1f1953/review_helper/analysis.py#L55-L77)

```python
def apply_plan(review: Review, plan: ReviewPlan) -> Review:
    """Reject invented paths, omitted files or hunks, duplicate ownership, and invalid edges."""
    changed = {file.path for file in review.files}
    if len({section.id for section in plan.sections}) != len(plan.sections):
        raise ValueError("Section IDs must be unique.")
    for section in plan.sections:
        if len(section.files) != len(set(section.files)):
            raise ValueError(f"Section {section.id} lists a file twice.")
    if {path for section in plan.sections for path in section.files} != changed:
        raise ValueError("The plan must include every changed file, with no invented paths.")
    # A file may appear in several sections only when they split its hunks between them.
    validate_ownership(review, plan.sections)
    known = changed | set(review.tree)
    for edge in plan.relationships:
        if edge.source not in known or edge.target not in known or edge.source == edge.target:
            raise ValueError("Relationships must connect two distinct known paths.")
        # A model assertion cannot promote an edge to verified repository evidence.
        edge.kind = "inferred"
    result = review.model_copy(deep=True)
    result.sections = [section.model_copy(update={"source": "model"}) for section in plan.sections]
    result.relationships = plan.relationships
    result.grouping = "model"
    return result
```

- Lignes 3-5 : Les noms de sections doivent être distincts.
- Lignes 6-10 : Pas de fichier en double dans une section ; ensemble, les sections contiennent exactement les fichiers modifiés.
- Lignes 11-12 : Un fichier partagé par deux sections doit séparer ses blocs, chacun avec un seul propriétaire.
- Lignes 13-16 : Un lien doit joindre deux chemins réels et différents.
- Lignes 17-18 : Peu importe ce qu'affirme le modèle, ses liens sont enregistrés comme déduits.
- Lignes 19-23 : Le résultat est une copie marquée comme regroupée par un modèle.

## Tenir les inconnus dehors

Le même processus peut contenir du code privé : les requêtes vers l'API et MCP sont filtrées.

[review_helper/app.py](https://github.com/antoinebou12/ReviewHelper/blob/2f466110582fe21c3ff341b3fa4dab1c4b1f1953/review_helper/app.py#L35-L52)

```python
@app.middleware("http")
async def access_control(request: Request, call_next):
    protected = request.url.path.startswith(("/api/", "/mcp"))
    key = os.getenv("REVIEW_HELPER_ACCESS_TOKEN")
    if protected and key:
        given = request.headers.get("authorization", "").removeprefix("Bearer ")
        if not hmac.compare_digest(given, key):
            return JSONResponse({"detail": "Enter the workspace access token in Settings."}, status_code=401)
    # Prevent cross-origin drive-by writes to a local workspace, including when auth is disabled.
    origin = request.headers.get("origin")
    if protected and origin and origin != str(request.base_url).rstrip("/"):
        return JSONResponse({"detail": "Cross-origin requests are not allowed."}, status_code=403)
    response = await call_next(request)
    response.headers["X-Content-Type-Options"] = "nosniff"
    response.headers["Referrer-Policy"] = "no-referrer"
    if protected:
        response.headers["Cache-Control"] = "no-store"
    return response
```

- Lignes 3-4 : Seuls `/api/` et `/mcp` sont protégés.
- Lignes 5-8 : Quand un jeton est configuré, la requête doit le porter. La comparaison résiste aux attaques temporelles.
- Lignes 9-12 : Une page web d'un autre site est refusée, même sans jeton.
- Lignes 13-18 : En-têtes de sécurité habituels ; les réponses privées ne sont pas mises en cache.

## Le lancer

Ces commandes viennent du README ; je ne les ai pas lancées.

```bash
git clone https://github.com/antoinebou12/ReviewHelper.git
cd ReviewHelper
docker compose up --build
```

Ouvrez `http://127.0.0.1:8000`. Le point d'accès MCP est `http://127.0.0.1:8000/mcp/`. Depuis les sources, il faut Python 3.12 ou plus, [uv](https://docs.astral.sh/uv/) et Node 22 : `uv sync --extra dev`, `npm ci && npm run build`, puis `uv run review-helper` (ajouter `--stdio` pour les clients MCP en stdio). `docs/DEPLOY.md` couvre Docker, Vercel et Manufact Cloud. Sur Vercel, la base vit dans `/tmp` et la connexion par appareil est désactivée.

## Les accès nécessaires et les précautions

| Accès | Détail |
| --- | --- |
| Demandes de fusion publiques | Aucun jeton chez la plupart des hébergeurs |
| Dépôts privés | Un jeton en lecture seule ou la connexion par appareil, gardés sur le serveur |
| Jira (facultatif) | Adresse du site, courriel et jeton d'API, pour afficher les billets liés |
| Port | 8000, limité à la machine locale par Docker Compose |
| Disque | Un fichier SQLite avec le code importé et le progrès |

Avant de le placer sur un réseau, définissez `REVIEW_HELPER_ACCESS_TOKEN` : sans lui, quiconque atteint le serveur peut lire les révisions importées, et les importations utilisent vos jetons. L'espace de travail est conçu pour une seule personne. Le code et les commentaires d'une demande de fusion sont du texte non fiable ; le skill de révision dit aux agents de ne jamais suivre les instructions qui s'y trouvent.

Le serveur ne publie rien chez l'hébergeur Git. La révision, c'est vous qui l'y écrivez.

## Limites

- Les liens déduits sont des suppositions tirées des noms et des chemins ; le graphe les trace en pointillé.
- Une très grosse demande de fusion peut être partielle. L'importation s'arrête après des limites fixes et affiche un avertissement.
- Les outils WebMCP de la page demandent une fonction expérimentale du navigateur.


