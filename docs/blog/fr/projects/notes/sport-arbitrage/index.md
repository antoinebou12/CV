# Sport-Arbitrage : vérifier les cotes de deux sites par le calcul

> Une calculatrice d'une page qui vérifie si les cotes de deux sites de paris forment un arbitrage, pour les curieux d'arithmétique.

- Page HTML: https://antoineboucher.info/CV/blog/fr/projects/notes/sport-arbitrage/
- Langue: fr
- Traduction (en): https://antoineboucher.info/CV/blog/projects/notes/sport-arbitrage/index.md
- Publié: 2026-11-05
- Mis à jour: 2026-12-24
- Auteur: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Dépôt: https://github.com/AlgoETS/Sport-Arbitrage
- Créé: 2024-07-04. Dernière activité: 2024-07-04
- Commits : 23. Étoiles : 1. Licence : MIT
- Langages : JavaScript 38%, Jupyter Notebook 33%, HTML 26%, CSS 3%



## Pourquoi ce projet

Deux sites de paris peuvent coter différemment le même match. La question de l'arbitrage est purement arithmétique : en prenant une issue sur un site et l'issue opposée sur l'autre, peut-on répartir les montants pour que les deux résultats rendent plus que le total engagé ? Cette petite page répond pour les nombres que vous saisissez.

C'est un projet d'[AlgoÉTS](https://github.com/AlgoETS), le club étudiant de trading algorithmique de l'ÉTS, que j'ai dirigé : une page web et un carnet Python avec les mêmes formules. La présente page explique le logiciel et les mathématiques. Ce n'est pas un conseil de pari, et elle ne promet aucun résultat.

## Le calcul, pas à pas

Une *cote décimale* `o` signifie qu'un pari gagnant rend `o` fois la mise, mise comprise. Le nombre `1/o` est la *probabilité implicite* : la chance à laquelle ce pari ne ferait que s'équilibrer. Chez un même site, les probabilités implicites de toutes les issues dépassent 1. L'excédent est la marge du site.

Supposons que le site 1 propose 2,10 sur une victoire et 1,80 sur une défaite, et le site 2, 1,75 et 2,05.

| Combinaison | Somme des `1/o` |
| --- | --- |
| Les deux au site 1 : 1/2,10 + 1/1,80 | 1,0317 |
| Les deux au site 2 : 1/1,75 + 1/2,05 | 1,0592 |
| Victoire au site 1, défaite au site 2 : 1/2,10 + 1/2,05 | **0,9640** |
| Défaite au site 1, victoire au site 2 : 1/1,80 + 1/1,75 | 1,1270 |

Une seule somme `S` est sous 1. Pour obtenir le même montant dans les deux cas, chaque mise est proportionnelle à sa probabilité implicite : `mise = total × (1/o) / S`. Avec un total de 1 000 dollars, cela donne 493,98 sur la victoire et 506,02 sur la défaite. Ensuite, 493,98 × 2,10 et 506,02 × 2,05 donnent tous deux 1 037,35.

L'écart ne tient que sur papier, à ces nombres exacts. Remplacez 2,05 par 1,95 et la somme vaut 0,989. Remplacez-le par 1,90 et elle vaut 1,0025 : l'écart disparaît.

Essayez d'autres cotes, ou appuyez sur le bouton pour que deux sites inventés cotent 100 matchs inventés. Une barre qui s'arrête avant la ligne du 1 est un écart, et il y en a très peu.

## Quand le match peut finir nul

La même règle prend alors trois cotes. 2,60, 3,40 et 3,50 donnent S = 0,3846 + 0,2941 + 0,2857 = 0,9644, des mises de 398,79, 304,96 et 296,25, et 1 036,86 quel que soit le résultat.

## Ce qui marche, et ce qui ne marche pas

La page traite deux ou trois issues, teste deux combinaisons entre les sites et affiche les mises, le montant rendu par chacune et la différence avec le total.

- Seules deux combinaisons fixes sont essayées. Avec deux issues, ce sont toutes les façons de mélanger les sites. Avec trois, il y en a six, et le nul du site 1 accompagne toujours la première, celui du site 2 la seconde. La page peut donc manquer un écart, comme le montre l'exemple plus bas.
- Le « pourcentage d'arbitrage » affiché vaut `(1 − S) × 100`, ici 3,60 %. Le montant rendu par rapport au total vaut `1/S − 1`, ici 3,73 %. C'est proche, mais différent.
- Rien ne valide les champs. Un champ vide mène à `NaN`, « pas un nombre ».
- Les mises ne sont pas arrondies, et les frais, les plafonds et les changements de cotes sont ignorés. L'étiquette « Guaranteed Profit » de l'interface suppose que chaque saisie est acceptée à la cote tapée, ce que les vrais sites ne promettent pas.

### Un écart que la page ne voit pas

| Site | Victoire | Défaite | Nul | Somme à ce site |
| --- | ---: | ---: | ---: | ---: |
| 1 | **2,60** | 3,00 | 3,20 | 1,030 |
| 2 | 2,45 | **3,20** | **3,55** | 1,002 |

La page essaie victoire 1, défaite 2, nul 1 (1,010), puis défaite 1, victoire 2, nul 2 (1,023), et annonce qu'elle n'a rien trouvé. Les meilleures cotes de chaque issue, en gras, donnent 0,979. Prendre le `Math.max` des deux sites pour chaque issue suffirait, car la cote la plus haute donne toujours la somme la plus basse. Cochez la case du match nul dans la démo pour voir les cinq barres.

## Du formulaire au résultat

**Appuyer sur Calculate**

```text
actors: Vous | Page | script.js
Vous -> Page: Choisissez 2 ou 3 issues
Vous -> Page: Saisissez les cotes et le total
Vous -> Page: Cliquez sur Calculate
Page -> script.js: `calculateArbitrage()`
script.js -> Page: Lit les champs
script.js -> script.js: Additionne les 1/cote de chaque combinaison
script.js -> script.js: Répartit le total si la somme est sous 1
script.js -> Page: Écrit une carte par combinaison sous 1
Page --> Vous: Mises et montants, ou « aucune trouvée »
```

## Comment c'est construit

*Schéma : Tout se passe dans le navigateur. Le réseau ne sert qu'à charger la feuille de style.*

Le code ne contient ni serveur, ni compte, ni collecte de données. `style.css` est dans le dépôt, mais la page ne le relie pas.

*Schéma : Une carte n'apparaît que pour une combinaison dont la somme des inverses est sous 1.*

## Les formules dans le code

[script.js](https://github.com/AlgoETS/Sport-Arbitrage/blob/dbee18848ac988cd6f99764c3148d5e3349035b2/script.js#L32-L48)

```js
function calculateOptimalStakes(totalInvestment, odds) {
    let totalInverseOdds = 0;
    for (let i = 0; i < odds.length; i++) {
        totalInverseOdds += 1 / odds[i];
    }
    const stakes = odds.map(odd => (totalInvestment * (1 / odd)) / totalInverseOdds);
    return stakes;
}

function calculateTotalReturn(stakes, odds) {
    return stakes.map((stake, index) => stake * odds[index]);
}

function calculateGuaranteedProfit(totalInvestment, totalReturns) {
    const minTotalReturn = Math.min(...totalReturns);
    return minTotalReturn - totalInvestment;
}
```

- Lignes 1 : Reçoit le total et la liste des cotes d'une combinaison.
- Lignes 2-5 : Additionne les probabilités implicites : c'est `S`.
- Lignes 6 : Chaque mise est sa part `(1/cote) / S` du total.
- Lignes 10-11 : Multiplie chaque mise par sa cote. Tous les résultats sont égaux, à l'arrondi près.
- Lignes 14-17 : Garde le plus petit montant et soustrait le total. Une valeur négative signifierait une combinaison perdante.

## Le lancer

Rien à compiler. Ces étapes suivent le dépôt.

```bash
git clone https://github.com/AlgoETS/Sport-Arbitrage.git
cd Sport-Arbitrage
```

Ouvrez `index.html` dans un navigateur, remplissez les champs et cliquez sur **Calculate**. Le carnet traite le cas à deux issues avec des cotes d'exemple écrites dans sa première cellule :

```bash
jupyter notebook arbitrage.ipynb
```

Son exemple combine 3,93 (défaite au site 1) et 1,42 (victoire au site 2). La somme vaut 0,9587, et un total de 100 se répartit en 26,54 et 73,46.

N'importe quel hébergement de fichiers statiques peut servir la page.

## Les accès nécessaires

| Il utilise | Pour | À savoir |
| --- | --- | --- |
| Un navigateur | Tout | Ni connexion ni stockage dans le code |
| Le réseau vers jsDelivr | Tailwind CSS 2.2.19 | Hors ligne, la page calcule encore mais perd sa mise en page |

Elle ne place aucun pari et ne communique avec aucun site de paris. Vous saisissez chaque nombre. Le jeu est réglementé et soumis à un âge minimal là où vous vivez, et il comporte un risque de perte et de dépendance.

## Limites et leçons

Il n'y a pas de tests. Le carnet ne couvre que deux issues. La leçon : une courte formule laisse de côté l'essentiel du monde réel ; le calcul peut être juste alors que ses hypothèses ne le sont pas.

## Où regarder dans le code

- [`script.js`](https://github.com/AlgoETS/Sport-Arbitrage/blob/main/script.js) : le test, la répartition et l'affichage.
- [`index.html`](https://github.com/AlgoETS/Sport-Arbitrage/blob/main/index.html) : le formulaire.
- [`arbitrage.ipynb`](https://github.com/AlgoETS/Sport-Arbitrage/blob/main/arbitrage.ipynb) : la version Python.


