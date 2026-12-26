# FlashGames : mes jeux faits à 12 ans, de nouveau jouables

> Trois petits jeux Flash que j'ai faits vers 12 ans, ramenés à la vie dans les navigateurs d'aujourd'hui avec l'émulateur Ruffle. Aucun plugiciel requis.

- Page HTML: https://antoineboucher.info/CV/blog/fr/projects/notes/flashgames/
- Langue: fr
- Traduction (en): https://antoineboucher.info/CV/blog/projects/notes/flashgames/index.md
- Publié: 2026-10-23
- Mis à jour: 2026-12-26
- Auteur: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Dépôt: https://github.com/antoinebou12/FlashGames
- Créé: 2023-10-14. Dernière activité: 2025-04-10
- Commits : 21. Étoiles : 2. Licence : MIT
- Langages : HTML 100%



## Une boîte de vieux dessins, sauf qu'ils bougent

Certaines personnes retrouvent leurs dessins d'enfance dans une boîte. Moi, j'ai retrouvé des jeux. Je les ai faits vers 12 ans, en 2010, pour une activité parascolaire, à l'époque où le web débordait de petits jeux Flash.

Puis Flash Player a été abandonné à la fin de 2020, et les navigateurs ont cessé de lire ces fichiers. Cette page les remet à l'écran. Le README la dédie à mon moi de 12 ans.

## À vous de jouer

![Trois écrans-titres côte à côte : La Tags avec des monstres ronds sur fond bleu, Ricochet Kill avec une grille de quinze niveaux, et Detruit Les Ballons avec des ballons rouges et un tableau des meilleurs scores](https://antoineboucher.info/CV/blog/projects/notes/flashgames/images/titles.webp "Les écrans-titres de Tag, de Ricochet Kill et de Ballon, ouverts avec Ruffle en décembre 2026. L'accent qui manque dans le troisième est d'origine.")

La [collection](https://antoinebou12.github.io/FlashGames/) compte trois jeux :

| Jeu | Ce qu'on fait | Commandes |
| --- | --- | --- |
| [Tag](https://antoinebou12.github.io/FlashGames/#tag) | À deux sur un clavier : attraper l'autre | Flèches pour le vert, W A S D pour le gris |
| [Ricochet Kill](https://antoinebou12.github.io/FlashGames/#ricochet_kill) | Faire rebondir les tirs sur les murs jusqu'à chaque zombie | Souris |
| [Ballon](https://antoinebou12.github.io/FlashGames/#ballon) | Crever les ballons avant qu'ils s'échappent | Souris |

![Quatre écrans : une aiguille face à des ballons rouges, deux monstres ronds sur fond rouge avec chacun son score, un bonhomme souriant qui tire sur des zombies perchés, et un niveau presque vide avec une poutre et un zombie à placer](https://antoineboucher.info/CV/blog/projects/notes/flashgames/images/playing.webp "Ballon, Tag, Ricochet Kill et son éditeur de niveaux, joués avec Ruffle en décembre 2026.")

- **Dans Tag**, un anneau jaune marque celui qui poursuit. Touchez l'autre et vous marquez un point, puis l'anneau change de camp. L'horloge tourne environ 45 secondes.
- **Dans Ballon**, la souris tient une aiguille au bord gauche. Un ballon vaut 100 points et chaque ballon échappé coûte une vie. Vous en avez cinq.
- **Dans Ricochet Kill**, les tirs rebondissent sur les murs et les poutres, et le compteur dans le coin montre combien vous en avez tiré.

Le tableau des meilleurs scores de Ballon était déjà rempli : « moi » avec 6 000 points, « toi » avec 4 000, et « t'est poche » avec 2 000. Pour battre le moi de 12 ans, il faut plus de 60 ballons.

Le README indique les flèches pour Ballon. Le code du jeu n'écoute que la souris : fiez-vous au tableau ci-dessus.

## L'éditeur de niveaux caché dans le menu

Ricochet Kill a quinze niveaux et un bouton « Create new Level!! ». Il ouvre une pièce vide, avec une poutre et un zombie dans le coin en haut à gauche. On en glisse des copies où l'on veut.

| Touche | Ce que l'écran annonce |
| --- | --- |
| P | Jouer son niveau |
| S | L'enregistrer |
| L | En charger un |
| Q | Revenir au menu |

Dans le fichier, le code donne à un niveau enregistré l'extension `.txt` : un niveau est un petit texte qu'on peut envoyer à un ami. L'enregistrement passe par la fenêtre de fichiers de Flash, et il n'a pas été essayé sous Ruffle.

Pour un premier gros projet, c'était une bonne idée. Une fois que les murs et les zombies sont des données et non du code, n'importe qui peut faire un niveau, y compris la personne qui a écrit le jeu.

## Ce qu'il y a dans les paquets

Deux des fichiers portent encore leur acte de naissance : ils disent avoir été faits avec Adobe Flash Professional CS5 en novembre 2010. Une fois ouverts, les paquets en disent un peu plus :

| | Tag | Ricochet Kill | Ballon |
| --- | --- | --- | --- |
| Créé | 16 novembre 2010 | Non inscrit | 9 novembre 2010 |
| Dernier enregistrement | 12 février 2011 | Non inscrit | 13 décembre 2010 |
| Taille du fichier | 238 Ko | 4,6 Mo | 44 Ko |
| Sons | 2 | 6 | Aucun |
| Ce qui prend le plus de place | Le son, 86 % | Le son, 96 % | Les lettres, 76 % |
| Code | 7 Ko | 13 Ko | 5 Ko |
| Version de Flash demandée | 10 | 21 | 10 |
| Scène | 550 sur 400 pixels, 24 images par seconde | Pareil | Pareil |

Ces tailles racontent une petite histoire. Ricochet Kill pèse cent fois plus que Ballon, et les dessins n'y sont pour rien : une fois le paquet ouvert, environ 96 pour cent du contenu est du son. Flash garde les formes sous forme de lignes et de courbes, qui ne prennent presque pas de place. Le son enregistré, lui, en prend. Ballon n'a aucun son, et l'essentiel de son poids est la forme des lettres de ses trois polices. Dans les trois jeux, le code est une toute petite part : 13 Ko font tourner tout Ricochet Kill, éditeur compris. Les numéros de version parlent aussi : Flash 21 date de 2016, donc cette copie de Ricochet Kill a été exportée des années après les deux autres.

## Comment un vieux fichier fonctionne aujourd'hui

Un fichier `.swf` est un paquet fermé : dessins, sons et code ActionScript. [Ruffle](https://ruffle.rs/) est un émulateur Flash Player écrit par d'autres en Rust et compilé pour le navigateur. Il ouvre le paquet et le joue : je n'ai donc eu aucun jeu à réécrire.

**Ouvrir un jeu à partir d'un lien**

```text
actors: Vous | Page | Ruffle | Fichier du jeu
Vous -> Page: Ouvre un lien qui finit par `#tag`
Page -> Ruffle: Crée un lecteur
Page -> Ruffle: Lui donne l'adresse du jeu
Ruffle -> Fichier du jeu: Télécharge le `.swf`
Fichier du jeu --> Ruffle: Dessins, sons, code
Ruffle --> Vous: Le jeu d'origine
```

*Schéma : Une page web, un lecteur emprunté et trois vieux fichiers.*

## Les quelques lignes qui le font

Tout le site tient dans un seul fichier HTML. Voici la partie qui démarre un jeu.

[index.html](https://github.com/antoinebou12/FlashGames/blob/7ee14ee2c3029c3b797d22f7594d04c4c900441c/index.html#L154-L183)

```javascript
const container = document.getElementById("swfContainer");
container.innerHTML = ''; // Clear the container

// Create a new Ruffle player
const ruffle = window.RufflePlayer.newest();
const player = ruffle.createPlayer();

// Set player attributes - larger game size
player.style.width = "100%";
player.style.height = "800px";

container.appendChild(player);

// Add event listeners for player
player.addEventListener("loadeddata", () => {
    hideLoading();
});

player.addEventListener("error", (e) => {
    hideLoading();
    alert("Error loading game: " + e.detail.error);
});

// Load the SWF file
player.load({
    url: gameData.url,
    allowScriptAccess: true,
    quality: "high",
    wmode: "direct"
});
```

- Lignes 1-2 : Vider le cadre, pour arrêter le jeu précédent.
- Lignes 4-6 : Demander à Ruffle son lecteur le plus récent.
- Lignes 8-12 : Lui faire prendre toute la largeur et le placer dans la page.
- Lignes 14-22 : Cacher le cercle de chargement quand c'est prêt, ou montrer l'erreur.
- Lignes 24-30 : Donner l'adresse du fichier et le laisser jouer.

Le `#tag` à la fin de l'adresse permet à la page de retenir le jeu voulu : on peut envoyer un ami directement dessus.

## Le lancer chez vous

```bash
git clone https://github.com/antoinebou12/FlashGames.git
cd FlashGames
```

Ouvrez `index.html`. Il faut quand même Internet : la page charge Ruffle depuis un serveur de paquets public et les jeux depuis le site publié.

Aucun compte ni aucune donnée ne sont demandés. Une chose à savoir si vous réutilisez le code : il laisse les fichiers de jeu parler à la page (`allowScriptAccess`) et prend la version de Ruffle la plus récente. C'est correct pour mes trois jeux, pas pour les fichiers d'inconnus.


