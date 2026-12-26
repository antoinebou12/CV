# Ce que dit un guide salarial canadien quand on lit bien ses tableaux

> Mon script prenait la taille d'une entreprise pour de l'ancienneté. Ce que disent les 14 305 lignes propres du guide salarial 2023.

- Page HTML: https://antoineboucher.info/CV/blog/fr/posts/salary-guide-2023-results/
- Langue: fr
- Traduction (en): https://antoineboucher.info/CV/blog/posts/salary-guide-2023-results/index.md
- Publié: 2026-11-05
- Mis à jour: 2026-12-25
- Tags: Python, AlgoETS, Data Analysis, Salaries
- Auteur: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)



Selon les premiers graphiques de notre [projet Salary](https://antoineboucher.info/CV/blog/fr/projects/notes/salary/), le salaire le plus élevé au Canada revenait à une réceptionniste bilingue du comté de Simcoe, à 713 000 $ par an. Le projet extrait d'un PDF le guide 2023 d'une firme de recrutement pour comparer les emplois d'une région à l'autre. Je suis retourné au texte extrait pour comprendre d'où venait ce chiffre, et j'ai trouvé une erreur plus grosse en dessous.

## La réceptionniste et la direction financière

Le cas de la réceptionniste s'est réglé vite. Sa fourchette de niveau senior se lit « 63.1 - 713.0 », en milliers, et l'original disait probablement 71,3. Un point décimal avait bougé.

La ligne suspecte suivante était un poste de chef de la direction financière à 594 100 $, étiqueté « senior ». Ce chiffre était bon. L'étiquette ne l'était pas. Dans la plus grande partie du guide, un emploi a trois colonnes : débutant, intermédiaire et senior. Dans la section finance, les trois colonnes sont des tailles d'entreprise, soit 10 millions, 100 millions et 1 000 millions de dollars de revenus. Mon script supposait que trois colonnes voulaient toujours dire trois niveaux d'expérience : diriger les finances d'une plus grande entreprise était devenu avoir plus d'ancienneté.

Voici cette ligne, en milliers de dollars, lue des deux façons :

| | Première colonne | Deuxième colonne | Troisième colonne |
| --- | --- | --- | --- |
| Fourchette imprimée | 172,6 à 296,8 | 250,7 à 430,1 | 346,3 à 594,1 |
| Ce que mon script comprenait | Débutant | Intermédiaire | Senior |
| Ce que dit l'en-tête | 10 millions $ de revenus | 100 millions $ | 1 000 millions $ |

Sur 19 387 lignes, 677 étaient chiffrées selon les revenus de l'entreprise, et 760 autres, en finance et en ressources humaines, avaient quatre colonnes pour 1, 3, 5 et 10 ans d'expérience. Mon seul et unique type de tableau était donc une mauvaise supposition pour plus de 1 400 lignes.

## Il reste quatorze mille lignes

Deux autres problèmes sont sortis pendant le nettoyage. Les emplois de soutien industriel, comme préparateur de commandes, manœuvre ou chauffeur, sont exprimés à l'heure : un salaire annuel de 75 (milliers) se trouvait dans la même colonne qu'un taux de 22 (dollars). Et 3 607 lignes répétaient un emploi déjà inscrit pour la même région.

Je suis reparti des 19 387 lignes, chacune avec son en-tête de colonne, et j'ai retiré ce qui ne se comparait pas :

| Ce que j'ai retiré | Lignes | Il en reste |
| --- | --- | --- |
| Tableaux selon les revenus de l'entreprise | 677 | 18 710 |
| Tableaux selon les années d'expérience | 760 | 17 950 |
| Lignes qui n'entrent dans aucun tableau connu | 35 | 17 915 |
| Emplois répétés pour la même région | 3 607 | 14 308 |
| Fourchettes cassées | 3 | 14 305 |

Des 14 305 lignes restantes, 1 242 sont à l'heure et restent à part des salaires annuels, qui couvrent 57 régions. Chaque chiffre ci-dessous est une médiane de milieux de fourchette : une fourchette de 75 à 90 compte pour 82,5.

Une médiane est la valeur du milieu une fois que tout est trié. Prenons cinq salaires de 60, 70, 80, 90 et 713. Leur moyenne est de 203, un chiffre que personne ne gagne dans le groupe. Leur médiane est de 80. Avec une médiane, un point décimal mal placé ne peut plus tirer toute une province vers le haut.

Ramenez le salaire erroné vers les autres et regardez les deux chiffres.

La médiane ne répare pas l'erreur. Elle empêche une mauvaise ligne de contaminer tous les chiffres, et il faut quand même trouver cette ligne : c'est le sujet de la dernière section.

## La techno paie le mieux, et les échelons sont réguliers

![Diagramme en barres horizontales du salaire intermédiaire médian par famille d'emplois, la technologie en tête à 97,2 k$](https://antoineboucher.info/CV/blog/posts/salary-guide-2023-results/images/pay-by-job-family-fr.svg "Salaire intermédiaire médian par famille d'emplois, guide 2023.")

La technologie arrive première avec 97 200 $ pour un poste intermédiaire, environ 15 000 $ de plus que l'ingénierie et le marketing. L'expérience client et le soutien administratif ferment la liste à 54 800 $.

La régularité m'a plus surpris que le classement. Pour l'emploi médian, le salaire senior vaut 1,30 fois le salaire débutant, et 80 % des emplois tombent entre 1,22 et 1,36. Le guide semble appliquer à peu près la même échelle à tout le monde. Mieux vaut le savoir avant d'interpréter la progression d'un emploi en particulier.

## Pour comparer les villes, il faut fixer l'emploi

![Diagramme en barres horizontales du salaire intermédiaire médian par province, de l'Alberta à 85,2 k$ à l'Île-du-Prince-Édouard à 70,3 k$](https://antoineboucher.info/CV/blog/posts/salary-guide-2023-results/images/pay-by-province-fr.svg "Salaire intermédiaire médian par province, guide 2023.")

Par province, l'Alberta mène à 85 200 $ et le Québec se retrouve près du bas à 71 400 $. Je me fie peu à ce graphique. Chaque région inscrit ses propres emplois, et le Québec compte 16 régions, la plupart loin de Montréal. Le graphique compare surtout des listes d'emplois.

À emploi constant, l'image est plus juste.

![Diagramme en barres groupées du salaire intermédiaire de sept emplois technos dans quatre métropoles](https://antoineboucher.info/CV/blog/posts/salary-guide-2023-results/images/tech-pay-by-city-fr.svg "Milieux intermédiaires de sept emplois technos dans quatre métropoles, guide 2023.")

Pour les développeurs et les architectes, Montréal, Toronto, Vancouver et Calgary se tiennent à environ 10 %. Un développeur full stack intermédiaire est annoncé à 112 400 $ à Montréal et à 120 200 $ dans le Grand Toronto. Le poste DevOps est même le mieux payé à Montréal, à 110 000 $. L'écart se creuse dans le soutien : un analyste de centre d'assistance est à 61 600 $ à Montréal contre 78 700 $ dans le Grand Toronto, soit 22 % de moins.

Ce sont les fourchettes qu'annonce une firme de recrutement, et les paies réelles peuvent s'en écarter.

## Garder l'en-tête avec le chiffre

La réparation ne coûte presque rien : enregistrer l'en-tête de colonne avec chaque valeur, et ne la traduire en « senior » que si l'en-tête le dit. On ajoute une unité par famille d'emplois et un avertissement quand le haut d'une fourchette dépasse trois fois le bas, et la réceptionniste comme la direction financière se font attraper dès la première exécution.

*Schéma : La direction financière se fait attraper à la première question. La réceptionniste, à la dernière : le haut de sa fourchette vaut plus de onze fois le bas.*

Pourquoi trois fois ? J'ai compté. Le fichier 2023 enregistré contient 18 592 rangées, donc 55 776 fourchettes. Dans celle du milieu, le haut vaut 1,32 fois le bas. Les plus larges ressemblent à ceci :

| Fourchette | Imprimée, en milliers | Haut divisé par bas |
| --- | --- | --- |
| Réceptionniste bilingue, comté de Simcoe, senior | 63,1 à 713,0 | 11,3 |
| Surintendant, Montréal, senior | 80,0 à 180,0 | 2,25 |
| Direction financière, Estrie, première colonne | 140,0 à 263,8 | 1,88 |

Une limite de trois laisse beaucoup de place au-dessus des fourchettes honnêtes et signale une seule fourchette sur 55 776. Deux autres tests, aussi courts que celui-là, trouvent deux autres anomalies : une fourchette qui commence à 0,0 et une autre à l'envers, de 37,5 à 37,2.

J'ai laissé le guide 2024 de côté pour l'instant. Ses fourchettes de niveau débutant ne sont pas fiables dans les données enregistrées, et il est en français alors que l'édition 2023 est en anglais. Il faudra donc apparier les titres d'emploi avant de pouvoir dire comment la paie a bougé en un an.

Trois tests courts suffisent à trouver les lignes qui auraient pu me tromper. La même prudence s'impose avec [l'historique de prix d'un ensemble LEGO](https://antoineboucher.info/CV/blog/fr/posts/economics-lego-data-science/), où deux sortes de lignes étaient mêlées dans un même fichier.

