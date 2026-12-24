# FlashGames : mes jeux faits à 12 ans, de nouveau jouables

> Trois petits jeux Flash que j'ai faits vers 12 ans, ramenés à la vie dans les navigateurs d'aujourd'hui avec l'émulateur Ruffle. Aucun plugiciel requis.

- Page HTML: https://antoineboucher.info/CV/blog/fr/projects/notes/flashgames/
- Langue: fr
- Traduction (en): https://antoineboucher.info/CV/blog/projects/notes/flashgames/index.md
- Publié: 2026-10-23
- Mis à jour: 2026-12-24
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
| [Tag](https://antoinebou12.github.io/FlashGames/#tag) | Poursuivre sans se faire toucher | Flèches et barre d'espace |
| [Ricochet Kill](https://antoinebou12.github.io/FlashGames/#ricochet_kill) | Faire rebondir les tirs sur les murs jusqu'aux cibles | Souris |
| [Ballon](https://antoinebou12.github.io/FlashGames/#ballon) | Réagir à temps avec les ballons | Flèches |

Deux des fichiers portent encore leur acte de naissance : ils disent avoir été faits avec Adobe Flash Professional CS5 en novembre 2010. Une fois ouverts, les paquets en disent un peu plus :

| | Tag | Ricochet Kill | Ballon |
| --- | --- | --- | --- |
| Créé | 16 novembre 2010 | Non inscrit | 9 novembre 2010 |
| Dernier enregistrement | 12 février 2011 | Non inscrit | 13 décembre 2010 |
| Taille du fichier | 238 Ko | 4,6 Mo | 44 Ko |
| Sons | 2 | 6 | Aucun |
| Version de Flash demandée | 10 | 21 | 10 |
| Scène | 550 sur 400 pixels, 24 images par seconde | Pareil | Pareil |

Ces tailles racontent une petite histoire. Ricochet Kill pèse cent fois plus que Ballon, et les dessins n'y sont pour rien : une fois le paquet ouvert, environ 96 pour cent du contenu est du son. Flash garde les formes sous forme de lignes et de courbes, qui ne prennent presque pas de place. Le son enregistré, lui, en prend. Les numéros de version parlent aussi : Flash 21 date de 2016, donc cette copie de Ricochet Kill a été exportée des années après les deux autres.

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


