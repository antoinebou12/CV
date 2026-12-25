# CV : un seul dépôt pour un CV bilingue et un blogue de projets

> Le code de ce site : un CV bilingue en pages Web, en PDF et en JSON, et un blogue Hugo qui documente mes dépôts publics.

- Page HTML: https://antoineboucher.info/CV/blog/fr/projects/notes/cv/
- Langue: fr
- Traduction (en): https://antoineboucher.info/CV/blog/projects/notes/cv/index.md
- Publié: 2026-10-23
- Mis à jour: 2026-12-25
- Auteur: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Dépôt: https://github.com/antoinebou12/CV
- Créé: 2026-01-06. Dernière activité: 2026-12-22
- Commits : 372. Étoiles : 1. Licence : MIT
- Langages : JavaScript 36%, HTML 20%, Mermaid 14%, Python 11%, CSS 11%, TypeScript 3%



## Pourquoi ce dépôt

Un CV existe sous plusieurs formes à la fois. Un recruteur veut un PDF. Un téléphone veut une page Web. Un programme veut du JSON. En deux langues, cela fait beaucoup de copies des mêmes faits, et des copies finissent par diverger.

Ce dépôt les garde ensemble, à côté d'un blogue qui contient des articles et une page pour chacun de mes projets publics. Vous lisez l'une de ces pages. L'objectif écrit pour les pages de projet : qu'une personne puisse dire ce que fait un logiciel, à qui il sert et comment le démarrer.

## Ce qu'il publie

| Ce que vous voyez | D'où cela vient |
| --- | --- |
| Pages Web du CV, en français et en anglais | `data/cv-page.yaml` et `data/cv-page-jobs.yaml`, transformés en `index-fr.html` et `index-en.html` |
| CV en PDF | Fichiers LaTeX de `cv-fr/` et `cv-en/`, écrits en grande partie par des scripts à partir des mêmes données, puis compilés avec XeLaTeX |
| `resume.json` et `resume.md` | `data/cv-page.yaml`, par `data/resume.fr.json` et `data/resume.en.json` |
| Blogue, recettes et pages de projet | `hugo/`, construit avec Hugo |
| Balados et petits films de projet | Des scripts que je lance à la main ; les fichiers finis sont rangés à côté de chaque page |
| `llms.txt`, copie Markdown de chaque page du blogue, plan du site | Générés pendant la construction |

La dernière ligne vise les programmes qui lisent des sites, comme les assistants IA : ils reçoivent du texte simple, sans la mise en page.

Un seul gabarit dessine les deux langues : les pages française et anglaise ne peuvent donc pas se retrouver avec des sections différentes. Sur GitHub, une vérification échoue quand un fichier généré ne correspond plus à sa source. L'orthographe et les liens ne donnent que des avertissements.

## Suivre une ligne

Voici une vraie ligne tirée de mon emploi à l'IMC2, un institut de recherche en cybersécurité. Elle est écrite une seule fois, avec les deux langues côte à côte :

```yaml
- { text: ["Split a monolith into one repository per service and ran 5 GitLab CI/CD
      pipelines on dedicated runners across two GKE clusters.",
    "Découpage d'un monolithe en un dépôt par service et exploitation de 5 pipelines
      GitLab CI/CD sur des runners dédiés, sur deux clusters GKE."] }
```

Ensuite, ce sont des scripts qui la transportent :

1. `build_resume.py` copie la moitié française dans `data/resume.fr.json` et la moitié anglaise dans `data/resume.en.json`.
2. Le même script écrit chaque moitié dans un fichier LaTeX, sous forme de `\item`. Il place une barre oblique inverse devant des caractères comme `%` et `&`, que LaTeX prendrait sinon pour des commandes.
3. `render_resume_md.py` transforme le JSON en `resume-fr.md` et `resume.md`.

Écrivez votre propre ligne et voyez ce que chaque format demande.

Du côté de LaTeX, la table n'a que huit entrées, celles dont mon texte a eu besoin jusqu'ici. Une accolade ou une barre oblique inverse passerait au travers, et je l'apprendrais quand le PDF ne se construirait plus.

![Le même emploi montré deux fois : une liste de cinq longs points sur la page Web, et quatre points courts dans le PDF](https://antoineboucher.info/CV/blog/projects/notes/cv/images/one-job.fr.webp "Le même emploi sur la page Web, en haut, et dans le PDF, en bas.")

La page Web en dit plus que le PDF, parce qu'elle a la place. Son texte plus long pour chaque emploi se trouve dans `data/cv-page-jobs.yaml`. J'écris donc encore chaque emploi deux fois, en version courte et en version longue, et aucun script ne peut me dire si les deux se contredisent. La liste des compétences a la même faiblesse : le PDF lit la sienne, dans `data/cv.yaml`.

## Comment les morceaux s'emboîtent

Des scripts transforment quelques fichiers sources dans les formats ci-dessus. Hugo construit le blogue. Une dernière étape rassemble le tout dans `docs/`, le dossier que GitHub Pages sert.

*Schéma : Les sources à gauche, les générateurs au centre et un seul dossier publié à droite.*

## Publier une modification

Il n'y a pas de serveur de déploiement. Je publie depuis mon ordinateur avec une seule commande, et le script s'arrête à la première erreur.

**D'une modification au site en ligne**

```text
actors: Auteur | Publication | Construction | GitHub
Auteur -> Publication: `publish_site.py --publish`
Publication -> GitHub: Récupère `main`, vérifie qu'on est à jour
Publication -> Construction: Construit tout le site
Construction -> Construction: Copie, lance Hugo dans un dossier temporaire
Construction -> Construction: Vérifie le résultat et le plan du site
Construction --> Publication: `docs/` mis à jour
Publication -> GitHub: Chaque dépôt cité est-il public ?
GitHub --> Publication: Oui, vérifié sans connexion
Publication -> GitHub: Valide `docs/` et pousse
GitHub --> Auteur: Pages sert la nouvelle version
```

La vérification des dépôts est un détail utile. Un lien vers un dépôt privé fonctionne sur ma machine parce que j'y suis connecté. Le script interroge GitHub sans identifiants, donc il voit ce qu'un visiteur voit.

## Retirer ce qui n'existe plus

Une construction qui ne fait que copier les nouveaux fichiers laisse les anciens en ligne pour toujours : une page renommée, une image supprimée. Cette fonction fait le ménage sans toucher aux dossiers écrits à la main.

[scripts/deploy/build_docs.py](https://github.com/antoinebou12/CV/blob/ea392c6cac5747ed445dc228f13d99e464297bd4/scripts/deploy/build_docs.py#L90-L106)

```python
def prune_generated(site):
    """Delete files under the generated directories (blog/, css/, .well-known/, ...) that this
    build no longer produces, so superseded bundles, renamed pages and deleted images stop
    being served. Directories the build does not create, such as docs/development/, are untouched."""
    removed = 0
    for directory in (path for path in site.iterdir() if path.is_dir()):
        published = DEST / directory.name
        if not published.is_dir():
            continue
        for old in sorted(published.rglob("*"), reverse=True):
            relative = old.relative_to(DEST)
            if old.is_file() and not (site / relative).exists():
                old.unlink()
                removed += 1
            elif old.is_dir() and not any(old.iterdir()):
                old.rmdir()
    return removed
```

- Lignes 6 : Ne regarde que les dossiers produits par la nouvelle construction. `docs/development/` n'en fait pas partie, il n'est donc jamais visité.
- Lignes 7-9 : Un dossier jamais publié n'a rien à nettoyer.
- Lignes 10 : L'ordre inversé présente le contenu d'un dossier avant le dossier lui-même, qui peut ainsi être vidé d'abord.
- Lignes 11-14 : Un fichier publié sans équivalent dans la construction neuve est périmé. Il est supprimé et compté.
- Lignes 15-16 : Les dossiers vides partent aussi.

## L'exécuter chez soi

Il faut Python, Node, Hugo extended et Git, plus Docker pour les PDF. Ces commandes viennent du README.

```bash
git clone --recurse-submodules https://github.com/antoinebou12/CV.git
cd CV
pip install -r requirements-ci.txt
cd hugo && hugo server -D          # preview the blog
cd .. && python build_cv.py build --all   # build both PDFs
```

Le sous-module est le thème Paper de nanxiaobei, sur lequel le blogue est bâti. Pour héberger votre propre copie, servez le dossier `docs/` comme des fichiers statiques ; ici, GitHub Pages le sert depuis la branche `main`.

## Les accès nécessaires

| Il utilise | Pour | À savoir |
| --- | --- | --- |
| Le droit de pousser dans le dépôt | Publier | Seule l'option `--publish` écrit sur GitHub |
| Docker | Compiler le LaTeX | Aucune installation TeX locale requise |
| Le réseau | Polices, mise à jour des données, vérification des liens | Le site publié n'est fait que de fichiers statiques |
| Une connexion GitHub avec `gh` | La page des étoiles | Facultatif |
| Une clé d'API Anthropic | Rédiger de nouveaux scripts de balado | Facultatif ; les voix viennent d'edge-tts |

Le flux GitHub Actions qui compile les PDF a le droit d'écriture pour les enregistrer dans le dépôt. Les contrôles de qualité ne font que lire.


