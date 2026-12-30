# jsonresume-theme-kendall : un fichier de données, une page de CV

> Un fork du thème Kendall pour JSON Resume, qui transforme un CV écrit sous forme de données en une page Web imprimable.

- Page HTML: https://antoineboucher.info/CV/blog/fr/projects/notes/jsonresume-theme-kendall/
- Langue: fr
- Traduction (en): https://antoineboucher.info/CV/blog/projects/notes/jsonresume-theme-kendall/index.md
- Publié: 2026-10-23
- Mis à jour: 2026-12-30
- Auteur: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Dépôt: https://github.com/antoinebou12/jsonresume-theme-kendall
- Créé: 2023-03-30. Dernière activité: 2024-04-05. Fork de LinuxBozo/jsonresume-theme-kendall
- Commits : 59. Étoiles : 0. Licence : MIT
- Langages : JavaScript 56%, CSS 44%



## Le contenu d'un côté, l'apparence de l'autre

[JSON Resume](https://jsonresume.org/) est un format commun : emplois, études et compétences vont dans un fichier nommé `resume.json`. Un **thème** est le programme qui en fait une page. C'est comme verser le même texte dans un autre formulaire imprimé : on change de thème, on garde le contenu.

## Qui a fait quoi

Le thème est l'œuvre de M. Adam Kendall ([LinuxBozo](https://github.com/LinuxBozo/jsonresume-theme-kendall)), avec l'aide de contributeurs comme JaredCubilla, dbkaplun, atomfrede, anthu et mchelen. Il utilise Bootstrap pour la mise en page et Font Awesome pour les icônes.

Ma copie change une ligne, en avril 2023 : dans la section des études, l'année de fin est écrite avant l'année de début. Tout le reste décrit ici vient d'eux.

## Ce qui se passe au rendu

**De resume.json à une page**

```text
actors: Vous | resume-cli | Thème | Gabarit
Vous -> resume-cli: `resume serve --theme .`
resume-cli -> Thème: Transmet les données de `resume.json`
Thème -> Thème: Découpe les dates, choisit icônes et photo
Thème -> Thème: Marque chaque section qui a du contenu
Thème -> Gabarit: Les données et les deux feuilles de style
Gabarit --> Thème: Le HTML terminé
Thème --> resume-cli: Une page HTML
resume-cli --> Vous: Aperçu sur le port 4000
```

*Schéma : Le code prépare les données ; le gabarit ne fait que les placer.*

## Un gabarit qui ne réfléchit pas

La page est écrite avec Mustache, un langage de gabarits volontairement simple. Il sait répéter un bloc, le montrer ou le cacher, mais pas tester une condition ni découper une date. Le JavaScript fait donc ce travail d'abord et laisse des valeurs toutes prêtes.

[index.js](https://github.com/antoinebou12/jsonresume-theme-kendall/blob/d1401cef84466c09cb84f8752c185fc96e3f5c6e/index.js#L106-L128)

```javascript
if (resumeObject.work && resumeObject.work.length) {
    resumeObject.workBool = true;
    _.each(resumeObject.work, function(w){
        if (w.startDate) {
            w.startDateYear = (w.startDate || "").substr(0,4);
            w.startDateMonth = getMonth(w.startDate || "");

        }
        if(w.endDate) {
            w.endDateYear = (w.endDate || "").substr(0,4);
            w.endDateMonth = getMonth(w.endDate || "");
        } else {
            w.endDateYear = 'Present'
        }
        if (w.highlights) {
            if (w.highlights[0]) {
                if (w.highlights[0] != "") {
                    w.boolHighlights = true;
                }
            }
        }
    });
}
```

- Lignes 1-2 : Un drapeau dit « il y a au moins un emploi » : le gabarit peut afficher le titre de la section une fois, ou pas du tout.
- Lignes 3 : Chaque emploi est préparé de la même façon.
- Lignes 4-8 : `2021-05-01` devient `May` et `2021`. Le mois est trouvé à partir des sixième et septième caractères.
- Lignes 9-14 : Sans date de fin, l'emploi est en cours : la page écrit Present.
- Lignes 15-21 : Les points de liste ne s'affichent que si le premier n'est pas vide.

## Un tout petit CV, suivi pas à pas {#example}

Prenons ce fichier inventé, avec un emploi et une école :

```json
{
  "work": [
    { "name": "Corner Bakery", "position": "Baker", "startDate": "2021-05-01" }
  ],
  "education": [
    { "institution": "Example College", "startDate": "2018-09", "endDate": "2021-04" }
  ]
}
```

J'ai ajouté un nom, que le thème exige, et je l'ai lancé :

| Dans le fichier | Ce que le code prépare pour le gabarit | Ce que la page affiche |
| --- | --- | --- |
| Un emploi dans `work` | `workBool` est vrai | Le titre « Work Experience » |
| `startDate` vaut `2021-05-01` | `May` et `2021` | May 2021 |
| Pas de `endDate` | `Present` | May 2021 – Present |
| Rien dans `awards` | Aucun drapeau | Pas de titre « Awards » |
| Une école de 2018 à 2021 | `2021` et `2018` | 2021 2018, dans l'ordre de ma copie |

Une date qui ne contient que l'année, comme `2021`, fonctionne aussi : aucun mois n'est trouvé, et la page affiche l'année seule.

À vous de le remplir. Videz le premier prix en gardant le deuxième, ou écrivez une date en mots.

La vérification n'est pas la même partout. Pour les emplois et le bénévolat, le code compte les entrées. Pour les prix, les études, les compétences et la plupart des autres listes, il regarde seulement la première : une ligne vide en haut cache toute la section. S'il manque une section à votre page, commencez par là.

La même idée revient pour le bénévolat, les études, les prix et les publications. Cela répète un peu de code, et garde le gabarit facile à lire pour qui veut seulement changer l'apparence.

## Mon propre CV, passé dans le thème {#own}

Ce site garde mon CV dans le même format. En décembre 2026, j'ai donc donné ce fichier au thème et ouvert le résultat.

![Une page de CV avec une photo ronde en haut, les boîtes du profil et des emplois à gauche, le contact et les études à droite](https://antoineboucher.info/CV/blog/projects/notes/jsonresume-theme-kendall/images/my-resume.webp "Mon CV dans le thème Kendall. Dans la boîte des études, l'année de fin vient en premier : c'est la seule ligne que change ma copie.")

| Dans mon fichier | Sur la page |
| --- | --- |
| 10 emplois, 2 diplômes, 5 groupes de compétences | Tout y est, chacun sous son titre |
| GitHub et LinkedIn | Chacun trouve son icône d'après son nom |
| 12 certifications | **Rien.** Le thème n'a pas de section pour elles, et ne le dit pas |
| 5 projets, chacun avec un lien | Le nom et la description, sans le lien |
| Du bénévolat sans dates | « – Present », même s'il est terminé depuis longtemps |

Rien ici n'est un plantage. Un thème affiche ce qu'il connaît et se tait sur le reste : la page a donc l'air complète. Avant d'envoyer un CV fait de cette façon, comptez : la page a-t-elle autant de sections que votre fichier a de listes ?

## Rendre leur place aux certifications {#certificates}

La section manquante tient en onze lignes dans `resume.template`, juste avant les compétences. Mustache sait demander sa longueur à une liste, alors le JavaScript n'a pas à changer :

```html
{{#certificates.length}}
<!-- CERTIFICATES -->
<div class="box">
  <h2><i class="fas fa-certificate ico"></i> Certificates</h2>
  <ul class="list-group">
    {{#certificates}}
    <li class="list-group-item"><b>{{name}}</b>, {{issuer}} {{date}}</li>
    {{/certificates}}
  </ul>
</div>
{{/certificates.length}}
```

J'ai repassé mon fichier dans le thème : les 12 certifications y sont, entre les études et les compétences. Avec une liste vide, ou sans liste du tout, aucun titre n'apparaît.

Je ne l'ai pas proposée au projet d'origine, et ma copie ne la contient pas. Elle montre où ajouter une section à vous.

## L'utiliser

Le chemin le plus court ne demande que Node.js. Copiez le projet, placez votre `resume.json` dans son dossier, et laissez le thème écrire une page. C'est ainsi que j'ai fait l'image plus haut :

```bash
git clone https://github.com/antoinebou12/jsonresume-theme-kendall.git
cd jsonresume-theme-kendall
npm install
```

```bash
node -e '
const fs = require("fs"), theme = require("./index.js");
const resume = JSON.parse(fs.readFileSync("resume.json", "utf8"));
fs.writeFileSync("resume.html", theme.render(resume));
'
```

Ces apostrophes conviennent à un terminal de type Unix. Dans PowerShell, mettez les trois lignes dans un fichier nommé `make.js` et lancez `node make.js`.

Le README utilise plutôt l'outil en ligne de commande de JSON Resume, qui montre aussi un aperçu pendant que vous écrivez. Je n'ai pas exécuté ces commandes :

```bash
npm install -g resume-cli
resume serve --theme .
```

Vous pouvez créer un premier fichier avec `resume init`. Attention : `--theme kendall` chargerait le thème publié, pas cette copie. Pour garder un PDF, imprimez la page depuis le navigateur : une deuxième feuille de style cache la photo et les adresses des liens. Mes dix emplois prennent quatre pages au format lettre : raccourcissez le fichier avant de l'imprimer pour un employeur.

## Les accès nécessaires

| Il utilise | Pour | À savoir |
| --- | --- | --- |
| Votre `resume.json` | Le contenu | La page montre tout ce que vous y mettez : retirez ce qui doit rester privé |
| Gravatar | Une photo quand aucune n'est donnée | La page interroge Gravatar avec une empreinte de votre courriel |
| Deux réseaux de diffusion publics | Bootstrap et Font Awesome | Il faut Internet pour un bel affichage |

## Les limites

- **Il faut un nom.** Sans `basics.name`, le code s'arrête sur une erreur, parce qu'il commence par mettre le nom en majuscules.
- **Les résumés et les puces sont placés tels quels**, HTML compris. C'est pratique pour un mot en gras, et une raison de ne pas afficher le fichier d'un inconnu.
- **Votre adresse et votre téléphone s'affichent** s'ils sont dans le fichier.
- **Une année de fin dans le futur** reçoit « (expected) » dans la section des études, et nulle part ailleurs.

Les noms de mois et des mots comme « Present » sont seulement en anglais. Le thème vise la version 1.0.0 du format de CV, et il n'y a aucun test.


