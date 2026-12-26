# WordsEnigma : un jeu de mots à la Wordle en français

> Un jeu où l'on devine un mot français, bâti avec RedwoodJS et Prisma : six essais, lettres colorées, comptes et pages d'administration.

- Page HTML: https://antoineboucher.info/CV/blog/fr/projects/notes/wordsenigma/
- Langue: fr
- Traduction (en): https://antoineboucher.info/CV/blog/projects/notes/wordsenigma/index.md
- Publié: 2026-10-23
- Mis à jour: 2026-12-24
- Auteur: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Dépôt: https://github.com/antoinebou12/WordsEnigma
- Créé: 2022-06-18. Dernière activité: 2024-04-05. Fork de UFOKEK/WordsEnigma
- Commits : 28. Étoiles : 0. Licence : Unlicense
- Langages : TypeScript 97%, CSS 2%



## Un mot de cinq lettres, six essais

WordsEnigma est un jeu dans le navigateur : on cherche un mot français caché en six essais, sur le modèle du célèbre Wordle. Le but écrit dans le README tient en une ligne : le même jeu en plusieurs langues. On tape un mot de cinq lettres. Vert : bonne lettre, bonne place. Jaune : la lettre est dans la réponse, ailleurs. Gris : elle n'y est pas.

Ce dépôt est un fork de `UFOKEK/WordsEnigma`. Les commits de cette copie, et ceux que j'ai consultés dans l'original, portent mon nom. Le dépôt de l'organisation est allé plus loin ensuite (réécriture React terminée, espagnol, remise à zéro et minuterie) ; ces ajouts ne sont pas décrits ici.

## Où il en est

| Partie | État |
| --- | --- |
| Grille et clavier jouables à `/phil` | Fonctionne dans le navigateur ; la réponse est toujours le même mot |
| Deuxième écran de jeu à `/motdujour` | Une version antérieure avec ses propres composants |
| Inscription, connexion, réinitialisation | Générées par l'authentification intégrée de Redwood |
| Pages d'administration des mots, parties, comptes | Échafaudages générés |
| Sauvegarde des parties et des séries | Les tables existent, le jeu n'y écrit jamais |
| Autres langues | Le modèle de données les permet ; seul le français est chargé |

## Un essai

Tout le jeu s'exécute dans le navigateur. Aucun serveur n'intervient pendant la partie.

**Jouer une ligne sur /phil**

```text
actors: Joueur | Page du jeu | Liste de mots
Joueur -> Page du jeu: Tape cinq lettres et valide
Page du jeu -> Liste de mots: Est-ce un vrai mot ?
Liste de mots --> Page du jeu: Oui ou non
Page du jeu -> Page du jeu: Marque d'abord les lettres exactes
Page du jeu -> Page du jeu: Puis les lettres présentes ailleurs
Page du jeu --> Joueur: Colore la ligne et le clavier
Page du jeu --> Joueur: Victoire, défaite ou ligne suivante
```

## Les deux moitiés de l'application

RedwoodJS sépare un projet en deux : un côté `web` en React et un côté `api` qui répond aux requêtes GraphQL et lit PostgreSQL à travers Prisma. Un script de données remplit la table des mots et va chercher des définitions sur des sites de dictionnaires français.

*Schéma : L'écran de jeu n'a besoin de rien à droite ; les comptes et l'administration, oui.*

## Colorer les lettres

Cela paraît facile jusqu'à ce qu'une lettre revienne deux fois. Voilà pourquoi le code fait deux passes.

[WordsEnigma/web/src/pages/MotDuJourPhilPage/App.tsx](https://github.com/antoinebou12/WordsEnigma/blob/a6564499a87c1442c51ea57e5b01f954654e2180/WordsEnigma/web/src/pages/MotDuJourPhilPage/App.tsx#L119-L151)

```tsx
//First pass to make sure a later correct letter doesnt rign a close to second of the same letters
for (let i = 0; i < attempt.length; i++) {
    let tempoGrid = colorGrid
    if (attempt[i] === solution[i]) {
        alreadyFound[i] = true
        alreadyUsed[i] = true
        tempoGrid[activeMove.attempt][i] = "correct"
        if (!correctLetters.includes(attempt[i])) { setCorrectLetters(state => [...state, attempt[i]]) }
        setColorGrid(tempoGrid)
    }
}
//Compare Attempt to solution letter per letter and gives the good color to keys and letterbox
for (let i = 0; i < attempt.length; i++) {
    let tempoGrid = colorGrid
    for (let j = 0; j < solution.length; j++) {
        if (attempt[i] === solution[j] && !alreadyFound[j] && !alreadyUsed[i]) {
            if (i === j) {
                tempoGrid[activeMove.attempt][i] = "correct"
                if (!correctLetters.includes(attempt[i])) { setCorrectLetters(state => [...state, attempt[i]]) }

            }
            if (i !== j) {
                tempoGrid[activeMove.attempt][i] = "close"
                if (!closeLetters.includes(attempt[i])) { setCloseLetters(state => [...state, attempt[i]]) }
            }
        }
    }
    if (tempoGrid[activeMove.attempt][i] === "") {
        tempoGrid[activeMove.attempt][i] = "incorrect"
        if (!incorrectLetters.includes(attempt[i])) { setIncorrectLetters(state => [...state, attempt[i]]) }
    }
    setColorGrid(tempoGrid)
}
```

- Lignes 4-7 : Première passe : les lettres bien placées deviennent vertes, et cette place de la réponse est prise.
- Lignes 13-16 : Deuxième passe : comparer chacune des autres lettres de l'essai avec chaque place encore libre de la réponse.
- Lignes 22-24 : Trouvée ailleurs : jaune.
- Lignes 28-31 : Toujours sans couleur : gris.

Un cas passe encore entre les mailles. Disons que la réponse est LIVRE et que vous tapez LEVER :

| Votre lettre | L | E | V | E | R |
| --- | --- | --- | --- | --- | --- |
| Après la première passe | vert | | vert | | |
| Après la deuxième passe | vert | jaune | vert | **jaune** | jaune |
| Ce qu'il faudrait | vert | jaune | vert | gris | jaune |

La réponse n'a qu'un seul E, et pourtant les deux deviennent jaunes, car une lettre jaune ne marque jamais la lettre de la réponse comme prise. La correction demande deux marques dans la branche jaune : cette lettre de la réponse est prise, et cette lettre de l'essai a servi. Avec la première marque seule, une lettre de l'essai pourrait occuper deux places de la réponse et n'en laisser aucune à sa jumelle.

Ci-dessous, un premier essai est déjà joué, coloré selon les mêmes règles. Cochez la case pour appliquer la correction, puis trouvez le mot.

## La liste de mots français

La page apporte son propre dictionnaire, un fichier de 4 629 entrées de cinq lettres sans accents. Sans les accents, des mots comme « abîme » et « abîmé » se confondent : le fichier compte donc 3 668 graphies différentes. Pour le joueur, cela change deux choses : on ne tape jamais d'accent, et un mot absent du fichier est refusé sans coûter d'essai.

### Ce que la liste dit du premier essai

J'ai compté les lettres de ces graphies. Les cinq qui apparaissent dans le plus de mots sont :

| Lettre | E | A | R | I | S |
| --- | --- | --- | --- | --- | --- |
| Part des mots | 67 % | 42 % | 37 % | 36 % | 35 % |

Quelques entrées utilisent exactement ces cinq lettres, comme RAIES et SERAI. L'une ou l'autre fait une bonne ouverture, parce que chaque lettre a de bonnes chances de se trouver quelque part dans la réponse.

La liste montre aussi à quelle fréquence le bogue des lettres doubles peut frapper. Plus du tiers des graphies, 38 %, répètent une lettre. Quand un essai le fait, environ 19 % des réponses possibles donnent au moins un jaune de trop. Ce chiffre vient de la comparaison de chacun de ces essais avec une réponse sur sept, selon les deux règles.

## Le lancer

Il faut Node 14.19 à 16, Yarn et une base PostgreSQL. Ces commandes suivent le README et les fichiers du projet, avec un mot de passe à choisir. Je ne les ai pas exécutées.

```bash
docker run --name=db -e POSTGRES_USER=admin -e POSTGRES_PASSWORD=choose-one -p 5432:5432 -d postgres
cd WordsEnigma
yarn install
yarn rw prisma migrate dev
yarn seed
yarn rw dev
```

Mettez d'abord votre propre `DATABASE_URL` et un long `SESSION_SECRET` aléatoire dans `.env`. Le jeu s'ouvre à `http://localhost:8910/phil`. Le fichier Compose est inachevé ; ne réutilisez pas les valeurs qui y sont écrites.

## Les accès nécessaires

| Il utilise | Pour | À savoir |
| --- | --- | --- |
| Ports 8910 et 8911 | Web et API | Valeurs par défaut de Redwood |
| PostgreSQL, port 5432 | Comptes et mots | Choisissez votre propre mot de passe, même pour un essai local |
| Internet, pendant le chargement | Définitions du Wiktionnaire et de le-dictionnaire.com | Beaucoup de requêtes : ménagez ces sites |

## Avant de le mettre en ligne

Les écrans d'administration sont réservés aux administrateurs, mais l'API GraphQL derrière eux aurait besoin de la même vérification avant une mise en ligne. La leçon est classique : cacher une page ne protège rien, le serveur doit vérifier le rôle lui aussi.


