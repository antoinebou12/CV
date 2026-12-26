# Pourquoi j’ai refait ce site si souvent, et ce qui a fini par aider

> Ce site est passé de quatre chaînes d’outils à un seul dépôt et un seul design. Restait l’autre problème : il y avait trop de pages.

- Page HTML: https://antoineboucher.info/CV/blog/fr/posts/portfolio-hugo-website-refonte/
- Langue: fr
- Traduction (en): https://antoineboucher.info/CV/blog/posts/portfolio-hugo-website-refonte/index.md
- Publié: 2026-10-24
- Mis à jour: 2026-12-24
- Tags: Hugo, Portfolio, JSON Resume, Static Site
- Auteur: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)



J’ai refait ce site plusieurs fois, et la plupart du temps, c’était une histoire d’outils. Ils ont aidé. Mais en décembre 2026, alors que tout fonctionnait enfin à partir d’un seul endroit, le site restait difficile à tenir à jour, parce qu’il comptait 59 articles et que plusieurs racontaient la même histoire. Voici comment il en est arrivé là, et ce que j’ai retiré.

| Quand | Ce qui a changé | Ce qui restait à régler |
| --- | --- | --- |
| 2022 | Le CV web devient un seul fichier JSON Resume | Le PDF s’écrit encore à part |
| Fin 2023 | Quatre façons de construire dans un même dépôt | Seul le CV web est publié automatiquement |
| Janvier 2024 | Nouveau départ avec Hugo et un thème tout fait | Le thème décide de ce qu’une page peut être |
| Janvier 2026 | Un dépôt et un design pour l’ensemble | Ajouter une page est si facile qu’il y en a trop |
| Décembre 2026 | 59 articles deviennent 37 | Rester à ce nombre |

## Un fichier de CV, puis un deuxième

La première bonne décision a été d’arrêter d’écrire mon CV comme une page. En 2022, je l’ai fait passer à [JSON Resume](https://jsonresume.org/), un format ouvert où le CV au complet tient dans un fichier structuré. Les emplois, les dates et les compétences sont des données, et un thème en fait une page web ou un PDF. Changer l’apparence ne demandait plus de toucher au texte.

![Grille de huit thèmes JSON Resume montrant le même CV d’exemple avec des mises en page différentes](https://antoineboucher.info/CV/blog/posts/portfolio-hugo-website-refonte/images/json-resume-themes.png "Un fichier, plusieurs mises en page : des thèmes du projet JSON Resume.")

Ça fonctionnait pour la version web. Le PDF, lui, était un document LaTeX séparé qui ne savait rien de ce fichier. Il y avait donc deux CV, et chaque nouvel emploi devait être écrit deux fois.

## Quatre chaînes d’outils, dont une seule automatisée

À la fin de 2023, l’ancien dépôt contenait quatre façons de construire les choses. Le CV web utilisait npm, le PDF utilisait LaTeX, une petite page de liens utilisait Hugo, et des fichiers Docker servaient à en exécuter une partie. Seul le CV web était publié automatiquement. Pour le reste, je devais me rappeler comment ça marchait.

Hugo est un programme qui lit des fichiers de texte simple et en tire un site web complet. Un thème est l’ensemble de gabarits qui décide de l’apparence de ce site.

La page de liens était mon premier site Hugo, et je l’avais faite en copiant un thème dans mon projet pour le modifier. Les fichiers de démonstration du thème étaient donc devenus les miens, avec des réglages qui pointaient vers des dossiers que je n’avais pas, et chaque correctif de l’auteur devait être fusionné à la main. Quant au blogue, c’était un lien vers le thème de quelqu’un d’autre, et ses articles n’étaient plus dans le dépôt.

Tout à la fin de l’année, j’ai supprimé l’ancien dossier du site, et en janvier 2024 je suis reparti avec Hugo et un thème tout fait.

![Première version Hugo du site : un thème sombre avec un module de cours sur les environnements Python, un menu latéral et une table des matières](https://antoineboucher.info/CV/blog/posts/portfolio-hugo-website-refonte/images/first-hugo-site.png "La version de janvier 2024. Le thème décidait à peu près de tout.")

J’avais la recherche, les menus et les commentaires dès le premier jour. Plus tard, j’ai voulu des notes de conférence, des recettes et des pages de projets, et je passais mon temps à négocier avec l’idée que le thème se faisait d’une page.

## Un seul dépôt, un seul design

La version que vous lisez vient d’un nouveau dépôt, créé en janvier 2026. Le CV, les articles et les pages de projets y cohabitent sous forme de fichiers simples, en français et en anglais, et sont publiés ensemble.

J’ai choisi un thème beaucoup plus simple pour le blogue et écrit par-dessus les pages dont j’avais besoin. Les couleurs, les espacements et les règles d’animation sont consignés dans [un seul document de design](https://github.com/antoinebou12/CV/blob/main/DESIGN.md) ; le CV et le blogue ont donc un air de famille sans être identiques. Quand je corrige l’en-tête d’un article, il est corrigé partout.

![Page de projet du site actuel en couleurs claires : la liste des sections à gauche, puis le titre, une courte description, un bouton vers le code et quelques chiffres sur le dépôt](https://antoineboucher.info/CV/blog/posts/portfolio-hugo-website-refonte/images/site-december-2026.fr.webp "Une page de projet en décembre 2026 : ce que c’est, où est le code, puis l’histoire.")

Il a fallu attendre décembre 2026 pour que les deux CV partagent leurs faits. Les emplois, les projets et la formation se trouvent maintenant dans des fichiers de données où le français et l’anglais sont côte à côte. Des scripts en tirent les pages web, les versions en texte simple et les parties correspondantes du PDF.

Il reste deux détails. La liste de compétences du PDF a encore son propre fichier, et chaque emploi a un texte court pour le PDF et un plus long pour le web. Je peux vivre avec ça, parce qu’une vérification automatique m’avertit quand une page générée ne correspond plus à sa source. La page sur [le code de ce site](https://antoineboucher.info/CV/blog/fr/projects/notes/cv/) suit une vraie ligne de mon CV, du fichier de données jusqu’au PDF.

*Schéma : Deux endroits où écrire, un seul site à l’arrivée. Entre les deux, tout est fait par des scripts.*

## De 59 articles à 37 histoires

Une fois la publication réglée, ajouter une page est devenu facile, et j’en ai ajouté beaucoup. Mon homelab était raconté dans trois articles. Ce site aussi. Le proxy inverse en avait deux, et le second prenait un paragraphe pour expliquer son lien avec le premier. Quand un fait changeait, il fallait le corriger partout où il était mentionné.

En décembre 2026, je suis allé dans l’autre sens. Le blogue est passé de 59 articles à 37. Les textes sur un même sujet sont devenus une seule histoire, racontée dans l’ordre, et les anciennes adresses redirigent vers la nouvelle pour que les liens existants continuent de fonctionner. Cet article est lui-même la réunion de trois anciens.

Les pages de projets avaient leur propre version du problème. Chacune avait accumulé des sections parce qu’une section était possible : statistiques de langages, tableaux de dépendances, schémas de compilation. Un visiteur veut savoir ce que fait le projet, le voir et trouver le code. Les pages commencent maintenant par là, et s’arrêtent à peu près là.

## Montrer la chose elle-même

La partie que je préfère a remplacé beaucoup de texte. Quand un projet peut tourner dans un navigateur, sa page l’exécute, une fois que vous appuyez sur démarrer. [FlashGames](https://antoineboucher.info/CV/blog/fr/projects/notes/flashgames/), par exemple, réunit trois jeux Flash que j’ai faits vers l’âge de 12 ans, et un paragraphe à leur sujet les remplacerait mal :

FlashGames | https://antoinebou12.github.io/FlashGames/ | De vieux jeux Flash qui tournent encore dans un navigateur

L’article sur [Dimension](https://antoineboucher.info/CV/blog/fr/posts/dimension-rust-math-rendering/), mon code d’infographie en Rust, contient des démos du même genre. Rien ne se charge avant que vous le demandiez, ce qui garde la page légère pour ceux qui sont venus lire.

Quand le vrai programme ne peut pas tourner dans une page, je construis parfois un petit modèle de son idée principale. Sur la [page d’uml-skill](https://antoineboucher.info/CV/blog/fr/projects/notes/uml-skill/#link), on écrit un diagramme et on le voit rétrécir jusqu’à tenir dans une adresse web. L’essayer prend moins de temps que de lire un paragraphe sur la compression. Deux collections plus anciennes ont eu droit au même traitement : [six démos CodePen](https://antoineboucher.info/CV/blog/fr/posts/codepen-demos-antoinebou13/) et [six shaders](https://antoineboucher.info/CV/blog/fr/posts/shadertoy-six-shaders/).

Chaque refonte a réglé un vrai problème. Mais ce qui a rendu le site plus facile à entretenir, c’est d’avoir moins d’endroits où le même fait est écrit. Avant d’ajouter une page, je chercherais maintenant celle qui raconte déjà cette histoire.

