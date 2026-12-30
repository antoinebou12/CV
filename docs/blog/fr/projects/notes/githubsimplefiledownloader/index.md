# GithubSimpleFileDownloader : un seul fichier d'un dépôt

> Une extension de 2019 qui ajoutait un bouton de téléchargement dans GitHub, GitLab et Bitbucket, et la taille des fichiers dans les deux premiers.

- Page HTML: https://antoineboucher.info/CV/blog/fr/projects/notes/githubsimplefiledownloader/
- Langue: fr
- Traduction (en): https://antoineboucher.info/CV/blog/projects/notes/githubsimplefiledownloader/index.md
- Publié: 2026-10-23
- Mis à jour: 2026-12-30
- Auteur: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Dépôt: https://github.com/antoinebou12/GithubSimpleFileDownloader
- Créé: 2019-04-21. Dernière activité: 2022-09-29 (archivé)
- Commits : 7. Étoiles : 3. Licence : -
- Langages : JavaScript 98%, CSS 2%



## Le problème réglé

On veut un seul fichier d'un projet, et le site propose tout le dépôt en ZIP, ou quelques clics jusqu'à la vue brute. Cette extension Chrome plaçait une petite icône à côté de chaque nom dans la liste des fichiers. Sur un fichier, un clic le télécharge ; sur un dossier, il l'ouvre.

Elle ne fonctionne plus. Le README le dit, et le dépôt est archivé. Elle reste ici comme une courte leçon sur ce qu'une extension de navigateur peut faire, et pourquoi elle peut cesser de le faire.

![Deux listes de fichiers avec une petite icône à côté de chaque nom et une taille à côté de chaque fichier : GitLab derrière, GitHub devant](https://antoineboucher.info/CV/blog/projects/notes/githubsimplefiledownloader/images/both-sites.webp "L'extension en 2019, sur GitLab et sur GitHub. Les dossiers ont l'icône, mais pas de taille.")

## Ce qui se passe sur une page

Un **script de contenu** est du JavaScript que le navigateur exécute dans une page Web que vous visitez. Il peut lire et changer ce que vous voyez, un peu comme des notes dans la marge du livre de quelqu'un d'autre.

**Ajouter les icônes de téléchargement**

```text
actors: Vous | Extension | Page GitHub | Hôte brut
Vous -> Page GitHub: Ouvrez un dépôt
Extension -> Page GitHub: Attend que la page soit prête
Extension -> Page GitHub: Ajoute une icône et une case de taille
Extension -> Hôte brut: Va chercher chaque fichier de la liste
Hôte brut --> Extension: Le texte du fichier
Extension -> Page GitHub: Change l'icône en lien de téléchargement
Extension -> Page GitHub: Lit la taille sur la page du fichier
Vous -> Page GitHub: Cliquez sur l'icône
```

*Schéma : Un script par site, parce que chaque site dessine sa liste autrement.*

## Trois sites, trois séries de règles

L'idée est la même partout, mais chaque site dessine sa liste à sa façon. Voici ce que chaque script devait savoir :

| | GitHub | GitLab | Bitbucket |
| --- | --- | --- | --- |
| Une rangée est | `td.content` | `td.tree-item-file-name` | `tr.iterable-item` |
| C'est un dossier quand | Le lien n'a pas d'extension | Le lien n'a pas d'extension | Le site le dit, avec `dirname` |
| Adresse brute | Un autre hôte, sans `blob/` | `blob/` devient `raw/` | Le premier `src` devient `raw` |
| Montre la taille | Oui | Oui | Non |

Bitbucket était le seul à donner une vraie réponse sur les dossiers : un fichier `LICENSE` fonctionnait donc là, et nulle part ailleurs. Il avait aussi son piège. Le script remplace le premier `src` rencontré dans le lien, et ce n'est pas toujours le bon :

```text
/team/src-tools/src/master/run.txt    le lien dans la page
/team/raw-tools/src/master/run.txt    ce que le script demande
```

C'est le nom du projet qui a changé, donc la page n'existe pas. Le code pour lire une taille se trouve aussi dans le script de Bitbucket, mais rien ne l'appelle.

## Faire d'un lien un téléchargement

[src/inject/inject_github.js](https://github.com/antoinebou12/GithubSimpleFileDownloader/blob/dfdd7966db41841e272eddfeefe80332feab161d/src/inject/inject_github.js#L65-L92)

```javascript
  async function fetchDownloadLink(id){
	return await fetch(getRawLink(id)[0])
		.then(function(response) {
			response.text().then(function(text) {
				// get link element
				tdContainer_linkId = document.querySelectorAll('td.content')[id]
				newLinkElement = tdContainer_linkId.childNodes[3]

				if(getRawLink(id)[1] == false){
					let dataFile = new Blob([text], {type: 'text/plain'});
					newDownloadUrl = window.URL.createObjectURL(dataFile);

					newLinkElement.setAttribute("href", newDownloadUrl)
					newLinkElement.setAttribute("download", /[^/]*$/.exec(getRawLink(id)[0])[0])
					getFileURLDocument(id).then(function(result) {
						changeFileSize(id, result);
					});
				}else{

					newLinkElement.setAttribute("href", getRawLink(id)[0])
				}

			})
		.catch(function(error){
			console.error(id, error)
		})
	}) 
  }
```

- Lignes 1-2 : Demande la version brute du fichier de la rangée `id` : la même adresse sur l'hôte brut, sans `blob/`.
- Lignes 3-6 : Lit la réponse comme du texte et trouve le lien de l'icône dans la rangée.
- Lignes 9-12 : Un **Blob** est un fichier gardé dans la mémoire du navigateur. `createObjectURL` lui donne une adresse temporaire, et l'attribut `download` fait qu'un clic l'enregistre sous son nom.
- Lignes 13-15 : Puis va chercher la page normale du fichier pour lire sa taille.
- Lignes 16-19 : Un dossier garde un lien ordinaire.

Prenons la rangée `manifest.json`, 1.03 KB sur l'image. Son lien dans la page est `/antoinebou12/GithubSimpleFileDownloader/blob/master/manifest.json`. Le script enlève `blob/` et place l'hôte brut devant :

```text
https://raw.githubusercontent.com/antoinebou12/GithubSimpleFileDownloader/master/manifest.json
```

Cette adresse renvoie le fichier lui-même, sans la page de GitHub autour. On peut encore le faire à la main, et cela marche pour tout fichier public.

Deux choix sont à remarquer. Chaque fichier de la liste est téléchargé dès le chargement de la page, même sans aucun clic, ce qui gaspille sur un gros dossier. Et le fichier est lu comme du texte, ce qui abîme tout ce qui n'en est pas.

Je l'ai essayé sur l'icône de l'extension, une image de 8 190 octets. Lue comme du texte puis enregistrée, elle pèse 14 539 octets, et 3 226 caractères sont devenus la même marque « je n'ai pas pu lire ceci ». Voyez ce qui survit :

La réparation tient en un mot. `response.blob()` copie les octets sans les lire, et les lignes suivantes du script changeraient à peine, puisqu'elles fabriquent un Blob de toute façon.

## Pourquoi elle a cessé

Les scripts trouvent les rangées grâce aux noms de classes internes de la page, comme `td.content`. Les sites refont leur apparence, ces noms changent, et le script ne trouve plus rien. La leçon probable : plus on dépend de la mise en page des autres, plus vite on casse. Chrome a aussi depuis abandonné la version 2 du format d'extension, celle que ce fichier déclare.

Un dossier est reconnu à son absence d'extension : des fichiers comme `LICENSE` étaient donc traités comme des dossiers.

Donnez quelques liens au script et voyez où il se trompe. Essayez le dépôt qui a un point dans son nom.

La page donnait déjà un meilleur indice. GitHub écrit `blob` dans le lien d'un fichier et `tree` dans celui d'un dossier : regarder ce mot aurait suffi.

## Refaite pour aujourd'hui, en deux fichiers {#rebuilt}

En décembre 2026, j'ai réécrit l'idée, pour GitHub seulement, avec les leçons qui précèdent. Elle tient dans deux petits fichiers.

![La liste de fichiers de GitHub aujourd'hui, avec un petit bouton en forme de flèche après .gitignore, README.md et manifest.json, et aucun après les deux dossiers](https://antoineboucher.info/CV/blog/projects/notes/githubsimplefiledownloader/images/rebuilt.webp "La nouvelle version, sur la page de l'ancien projet. Les dossiers n'ont pas de bouton.")

`manifest.json` dit où le script a le droit de s'exécuter :

```json
{
  "manifest_version": 3,
  "name": "One file from GitHub",
  "version": "2.0",
  "content_scripts": [
    { "matches": ["https://github.com/*"], "js": ["add.js"] }
  ]
}
```

`add.js` fait le travail :

```javascript
const LIST = 'table[aria-labelledby="folders-and-files"]';
const IS_FILE = /^\/[^/]+\/[^/]+\/blob\//;

async function save(path) {
  const answer = await fetch("https://raw.githubusercontent.com" + path.replace("/blob/", "/"));
  if (!answer.ok) return alert("GitHub answered " + answer.status);
  const link = document.createElement("a");
  const bytes = await answer.arrayBuffer();
  link.href = URL.createObjectURL(new Blob([bytes], { type: "application/octet-stream" }));
  link.download = decodeURIComponent(path.split("/").pop());
  link.click();
  URL.revokeObjectURL(link.href);
}

function addButtons() {
  for (const link of document.querySelectorAll(LIST + " a[href]:not([data-seen])")) {
    link.dataset.seen = "yes";
    const path = link.getAttribute("href").split(/[?#]/)[0];
    if (!IS_FILE.test(path)) continue;
    const button = document.createElement("button");
    button.textContent = "↓";
    button.title = "Download " + link.textContent;
    button.onclick = () => save(path);
    link.after(button);
  }
}

addButtons();
new MutationObserver(addButtons).observe(document.body, { childList: true, subtree: true });
```

Trois décisions la séparent de la version de 2019 :

| En 2019 | Maintenant | Pourquoi |
| --- | --- | --- |
| Cherche `td.content`, un nom de classe | Cherche `/blob/` dans le lien | Les adresses se partagent et se gardent en favori, alors GitHub les change bien moins souvent que ses noms de style |
| Télécharge tous les fichiers à l'ouverture | Télécharge un fichier, sur un clic | Un dossier de 200 fichiers ne veut plus dire 200 requêtes |
| Lit le fichier comme du texte | Copie les octets | Une image reste une image |

**Un clic, un fichier**

```text
actors: Vous | Extension | Page GitHub | Fichiers bruts
Extension -> Page GitHub: Trouve les liens qui contiennent blob
Extension -> Page GitHub: Ajoute une flèche après chacun
Vous -> Page GitHub: Cliquez sur une flèche
Extension -> Fichiers bruts: Demande ce fichier seulement
Fichiers bruts --> Extension: Ses octets
Extension --> Vous: Les enregistre sous le même nom
```

La dernière ligne du script surveille la page. GitHub change la liste sans tout recharger quand on ouvre un dossier : il faut donc remettre les flèches chaque fois.

### Ce que j'ai vérifié

Je l'ai chargée dans un Chromium tout neuf, et un script a fait les clics :

- L'ancien script ne trouverait rien : la page d'aujourd'hui n'a aucun `td.content`.
- `manifest.json` et une image de 8 190 octets sont arrivés identiques aux originaux. Git nomme chaque fichier d'après une empreinte de son contenu, et les empreintes concordaient.
- Les flèches reviennent quand on ouvre un dossier.
- Mon premier essai enregistrait `LICENSE` sous le nom `LICENSE.txt`. Le navigateur voyait du texte et ajoutait une terminaison. Annoncer les octets comme `octet-stream`, c'est-à-dire « juste des octets », a réglé la question.

Elle a ses limites. Elle ne montre pas les tailles, elle laisse de côté GitLab et Bitbucket, et elle est faite pour les projets publics. Elle cassera aussi un jour, si GitHub renomme sa liste. Il n'y aura qu'une ligne à réparer.

### L'essayer

1. Placez les deux fichiers ci-dessus dans un dossier vide.
2. Ouvrez `chrome://extensions` et activez le mode développeur.
3. Choisissez « Charger l'extension non empaquetée », puis le dossier.
4. Ouvrez n'importe quel projet public sur GitHub.

L'ancien code se lit encore. Un Chrome actuel refuse de le charger, parce que son `manifest.json` déclare la version 2 du format.

```bash
git clone https://github.com/antoinebou12/GithubSimpleFileDownloader.git
```

## Les accès que l'ancienne demandait

| Elle demande | Pour | À savoir |
| --- | --- | --- |
| Les pages de github.com, gitlab.com et bitbucket.org | Ajouter les icônes | Elle s'exécute sur toutes les pages de ces sites |
| La permission `contentSettings` | Déclarée dans le manifeste | Je n'ai trouvé aucun code qui l'utilise |
| Le réseau | Aller chercher les fichiers et leurs pages | Avec votre session ouverte sur le même site |

La nouvelle ne demande qu'une chose, les pages de github.com.


