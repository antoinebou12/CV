# WordsEnigma : un jeu de mots à la Wordle en français

> Un jeu où l'on devine un mot français, bâti avec RedwoodJS et Prisma : six essais, lettres colorées, comptes et pages d'administration.

- Page HTML: https://antoineboucher.info/CV/blog/fr/projects/notes/wordsenigma/
- Langue: fr
- Traduction (en): https://antoineboucher.info/CV/blog/projects/notes/wordsenigma/index.md
- Publié: 2026-10-23
- Mis à jour: 2026-12-23
- Auteur: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Dépôt: https://github.com/antoinebou12/WordsEnigma
- Créé: 2022-06-18. Dernière activité: 2024-04-05. Fork de UFOKEK/WordsEnigma
- Commits : 28. Étoiles : 0. Licence : Unlicense
- Langages : TypeScript 97%, CSS 2%



## Un mot de cinq lettres, six essais

Le but écrit dans le README tient en une ligne : un Wordle en plusieurs langues. On tape un mot de cinq lettres. Vert : bonne lettre, bonne place. Jaune : la lettre est dans la réponse, ailleurs. Gris : elle n'y est pas.

Ce dépôt est un fork de `UFOKEK/WordsEnigma`. Les commits de cette copie, et ceux que j'ai consultés dans l'original, portent mon nom. Le dépôt de l'organisation est allé plus loin ensuite (réécriture React terminée, espagnol, remise à zéro et minuterie) ; ces ajouts ne sont pas décrits ici.

## Où il en est

| Partie | État |
| --- | --- |
| Grille et clavier jouables à `/phil` | Fonctionne dans le navigateur ; la réponse est toujours le même mot |
| Deuxième écran de jeu à `/motdujour` | Une version antérieure avec ses propres composants |
| Inscription, connexion, réinitialisation | Générées par l'authentification intégrée de Redwood |
| Pages d'administration des mots, parties, comptes | Échafaudages générés |
| Sauvegarde des parties et des séries | Les tables existent, le jeu n'y écrit jamais |
| Autres langues | Le modèle de données les permet ; seul le français est chargé |

## Un essai

Tout le jeu s'exécute dans le navigateur. Aucun serveur n'intervient pendant la partie.

**Jouer une ligne sur /phil**

```text
actors: Joueur | Page du jeu | Liste de mots
Joueur -> Page du jeu: Tape cinq lettres et valide
Page du jeu -> Liste de mots: Est-ce un vrai mot ?
Liste de mots --> Page du jeu: Oui ou non
Page du jeu -> Page du jeu: Marque d'abord les lettres exactes
Page du jeu -> Page du jeu: Puis les lettres présentes ailleurs
Page du jeu --> Joueur: Colore la ligne et le clavier
Page du jeu --> Joueur: Victoire, défaite ou ligne suivante
```

## Les deux moitiés de l'application

RedwoodJS sépare un projet en deux : un côté `web` en React et un côté `api` qui répond aux requêtes GraphQL et lit PostgreSQL à travers Prisma. Un script de données remplit la table des mots et va chercher des définitions sur des sites de dictionnaires français.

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

- Lignes 4-7 : Première passe : les lettres bien placées deviennent vertes, et cette place de la réponse est prise.
- Lignes 13-16 : Deuxième passe : comparer chacune des autres lettres de l'essai avec chaque place encore libre de la réponse.
- Lignes 22-24 : Trouvée ailleurs : jaune.
- Lignes 28-31 : Toujours sans couleur : gris.

Un cas passe encore entre les mailles. Une lettre jaune ne marque pas la lettre de la réponse comme prise. Avec deux A dans l'essai et un seul dans la réponse, à une autre place, les deux peuvent devenir jaunes. La correction tient en une ligne : poser la marque dans la branche jaune aussi.

## Le lancer

Il faut Node 14.19 à 16, Yarn et une base PostgreSQL. Ces commandes suivent le README et les fichiers du projet ; je ne les ai pas exécutées.

```bash
docker run --name=db -e POSTGRES_USER=admin -e POSTGRES_PASSWORD=admin -p 5432:5432 -d postgres
cd WordsEnigma
yarn install
yarn rw prisma migrate dev
yarn seed
yarn rw dev
```

Mettez d'abord votre propre `DATABASE_URL` et un long `SESSION_SECRET` aléatoire dans `.env`. Le jeu s'ouvre à `http://localhost:8910/phil`. Le fichier Compose est inachevé ; ne réutilisez pas les valeurs qui y sont écrites.

## Les accès nécessaires

| Il utilise | Pour | À savoir |
| --- | --- | --- |
| Ports 8910 et 8911 | Web et API | Valeurs par défaut de Redwood |
| PostgreSQL, port 5432 | Comptes et mots | Le mot de passe d'exemple ne convient qu'à un essai local |
| Internet, pendant le chargement | Définitions du Wiktionnaire et de le-dictionnaire.com | Beaucoup de requêtes : ménagez ces sites |

## Avant de le mettre en ligne

Les écrans d'administration sont réservés aux administrateurs, mais l'API GraphQL derrière eux aurait besoin de la même vérification avant une mise en ligne. La leçon est classique : cacher une page ne protège rien, le serveur doit vérifier le rôle lui aussi.


