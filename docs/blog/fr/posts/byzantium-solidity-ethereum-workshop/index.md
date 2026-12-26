# Déployer un jeton au premier atelier Ethereum de Byzantium

> Une soirée à l'ÉTS avec le club de blockchain : écrire un petit contrat ERC-20, le déployer sur un réseau de test et s'échanger des jetons.

- Page HTML: https://antoineboucher.info/CV/blog/fr/posts/byzantium-solidity-ethereum-workshop/
- Langue: fr
- Traduction (en): https://antoineboucher.info/CV/blog/posts/byzantium-solidity-ethereum-workshop/index.md
- Publié: 2024-03-04
- Mis à jour: 2026-12-24
- Tags: Byzantium, Solidity, Ethereum, Conférences, Education
- Auteur: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)



En mars 2024, Byzantium, le club de blockchain de l'ÉTS, a tenu son premier atelier sur Ethereum. J'ai suivi les étapes et j'en suis reparti avec [mon propre jeton](https://sepolia.etherscan.io/token/0xb9fa1c1e4ed54ffb3fc2a73a6a18657521df21e2) sur un réseau de test public. Le contrat lui-même était la partie facile.

## Commencer dans le navigateur

Khalil Anis Zabat a organisé et animé la soirée pour une salle mixte, des vrais débutants aux personnes plus avancées. Nous avons commencé dans [Remix](https://remix.ethereum.org/), un éditeur qui compile et déploie depuis un onglet : tout le monde avait quelque chose qui fonctionnait avant de devoir installer un outil. Le même contrat est ensuite passé dans un éditeur local, plus près de la façon dont un projet se construit vraiment.

![Présentateur à côté d'un éditeur de code projeté dans une salle de l'ÉTS, avec des participants qui suivent sur leur portable](https://antoineboucher.info/CV/blog/posts/byzantium-solidity-ethereum-workshop/images/live-demo.jpg "Le contrat au grand écran pendant la démonstration.")

## Dix lignes, presque toutes empruntées

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";

contract MyToken is ERC20 {
    constructor() ERC20("MyToken", "MTK") {
        _mint(msg.sender, 1000000 * 10 ** decimals());
    }
}
```

On choisit un nom, un symbole et le nombre de jetons à créer. Les transferts, les soldes et les autorisations viennent d'[OpenZeppelin](https://docs.openzeppelin.com/contracts), une bibliothèque de contrats partagée. Quand du code détient de la valeur et ne peut plus être modifié après sa publication, hériter d'une version que beaucoup d'autres ont déjà examinée est le choix raisonnable.

Deux choses dans ces lignes méritent qu'on s'y arrête. ERC-20 est une liste commune de fonctions, comme « quel est le solde de cette adresse ? » et « envoie ce montant ». Un portefeuille qui connaît la liste peut afficher n'importe quel jeton qui la respecte, même un jeton créé dix minutes plus tôt dans une salle de cours.

L'autre est `1000000 * 10 ** decimals()`. Le contrat ne manipule que des nombres entiers. Les montants y sont donc écrits en toutes petites unités, comme une banque pourrait compter en cents plutôt qu'en dollars. Un jeton ERC-20 a 18 décimales par défaut : un jeton s'écrit 1 suivi de 18 zéros. La ligne en crée un million et les donne tous à `msg.sender`, la personne qui déploie.

Un jeton est donc un tableau à l'intérieur du contrat. Aucune pièce ne voyage. Si j'en envoie 5 à la personne assise à côté, deux lignes changent :

| Adresse | Avant | Après |
| --- | --- | --- |
| La mienne | 1 000 000 | 999 995 |
| Celle de ma voisine | 0 | 5 |

## La partie compliquée, c'est tout le reste

Le reste, c'était de la plomberie : un portefeuille MetaMask, de la monnaie de test tirée d'un robinet, une connexion au réseau Sepolia, une confirmation de plus à approuver. Sepolia fonctionne comme Ethereum avec de l'argent qui ne vaut rien : une transaction ratée ne coûte que de la patience.

**Qui fait quoi, de l'éditeur au jeton**

```text
actors: Moi | Éditeur | MetaMask | Sepolia
Moi -> Éditeur: Déployer
Éditeur -> MetaMask: Voici une transaction à signer
MetaMask -> Moi: Montre les frais et demande
Moi --> MetaMask: Je confirme
MetaMask -> Sepolia: Transaction signée, avec le contrat
Sepolia --> Éditeur: L'adresse du nouveau contrat
== Envoyer des jetons à une voisine
Moi -> MetaMask: 5 jetons, à cette adresse
MetaMask -> Sepolia: Appel signé au contrat
Sepolia -> Sepolia: Le contrat met à jour ses deux lignes
```

L'éditeur ne détient jamais la clé du portefeuille. Il prépare une transaction, et seul MetaMask peut la signer. Voilà pourquoi il reste toujours un bouton à presser.

Nous avons ensuite copié des adresses de contrat et nous nous sommes envoyé des jetons. Jusque-là, Solidity n'était que de la syntaxe. Voir ma transaction dans un explorateur de blocs, avec un expéditeur, un destinataire, des frais et un numéro de bloc, a donné un sens au reste.

Vous pouvez refaire cet échange ici. Envoyez 5 jetons à votre voisine, puis demandez-lui d'en renvoyer un. Ensuite, essayez de casser quelque chose : trop de jetons, votre propre adresse, ou la case qui oublie les 18 zéros.

Deux gardiens différents sont au travail. Le contrat ne regarde que son tableau : le solde est-il suffisant, et y a-t-il quelqu'un à l'autre bout ? Le réseau, lui, veut ses frais, appelés « gaz », payés en ether, et il les prend [même quand la transaction échoue](https://ethereum.org/developers/docs/gas/). Voilà pourquoi une voisine qui a des jetons mais pas d'ether de test est bloquée, et pourquoi la soirée avait besoin d'un robinet.

Les questions qui ont suivi étaient bonnes. Pourquoi une boucle infinie échoue-t-elle ? Parce que chaque étape coûte du gaz et qu'il finit par manquer. Où ranger une image ? D'habitude ailleurs, avec seulement son adresse ou son empreinte sur la chaîne, parce que le stockage y coûte cher.

![Six personnes devant le tableau, à côté de la diapositive intitulée Workshop sur Solidity (Ethereum)](https://antoineboucher.info/CV/blog/posts/byzantium-solidity-ethereum-workshop/images/group.jpg "Une partie du groupe à la fin de la soirée.")

Le club disait vouloir continuer avec d'autres types de jetons et des techniques plus avancées. Je garderais la formule : d'abord un résultat qui marche dans le navigateur, ensuite l'installation professionnelle. Le bilan du club est sur [LinkedIn](https://www.linkedin.com/posts/antoineboucher12_retour-sur-notre-tout-premier-workshop-activity-7173128307155156992-tQy4).

## La suite : un grand prix

Plus tard en 2024, j'ai rejoint l'équipe Byzantium à [ZK Hack Montréal](https://zkhack.dev/), un hackathon sur les preuves à divulgation nulle de connaissance. L'idée : prouver qu'une chose est vraie sans montrer les données qui la rendent vraie.

Un exemple classique demande deux balles, une rouge et une verte. Une amie qui ne distingue pas ces couleurs les croit identiques, et vous voulez lui prouver le contraire. Elle les cache derrière son dos, les échange ou non, puis les montre de nouveau. Vous dites si elles ont été échangées.

Un menteur aurait raison une fois sur deux, alors un seul essai ne prouve pas grand-chose. Vingt bonnes réponses de suite n'arriveraient par chance qu'environ une fois sur un million. Votre amie est maintenant convaincue que les balles sont différentes, et elle ne sait toujours pas laquelle est rouge.

Nous avons créé zkAds, qui trouve le bon public pour une publicité sans dire à la plateforme qui sont ces personnes. NovaNet, un des commanditaires, lui a remis son grand prix.

![Diapositive des gagnants NovaNet, avec zkAds de Byzantium ETS sous Grand Prize](https://antoineboucher.info/CV/blog/posts/byzantium-solidity-ethereum-workshop/images/zk-hack-winners.webp "Les gagnants NovaNet au grand écran, avec zkAds sous le grand prix.")

