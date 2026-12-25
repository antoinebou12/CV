# Notes de terrain : trois événements techno en 2023

> Un webinaire Run:ai, un déjeuner Snowflake et une soirée GitHub Copilot : ce qu’ils ont changé dans ma façon de voir les GPU, les données et l’IA.

- Page HTML: https://antoineboucher.info/CV/blog/fr/posts/runai-aws-inference-webinar/
- Langue: fr
- Traduction (en): https://antoineboucher.info/CV/blog/posts/runai-aws-inference-webinar/index.md
- Publié: 2023-09-28
- Mis à jour: 2026-12-24
- Tags: Conférences, Run:ai, Snowflake, GitHub Copilot, Kubernetes
- Auteur: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)



En 2023, j’ai suivi un webinaire sur les GPU, un déjeuner sur les entrepôts de données et une soirée sur Copilot. Sur papier, ils n’avaient pas grand-chose en commun. Chacun a pourtant pris ce que je voyais comme un problème d’outil et m’a montré la question de partage ou de responsabilité qui se trouvait derrière.

## Run:ai : un GPU, c’est trop pour un seul modèle

Le webinaire, donné par Run:ai, portait sur le déploiement de modèles sur AWS, avec un cluster de démonstration monté en mars. Je travaillais sur des projets de cours et des projets personnels qui touchaient aux GPU et aux conteneurs. Pour moi, l’inférence en production, c’était encore un modèle sur une machine à laquelle quelqu’un s’était connecté.

L’*inférence*, c’est l’usage quotidien d’un modèle : une demande arrive, le modèle déjà entraîné répond. Les demandes viennent souvent par petites vagues, et la carte passe une bonne partie de sa journée à attendre.

La présentation partait du gaspillage. Une entreprise se retrouve avec beaucoup de modèles, chacun déployé sur sa propre carte, et l’essentiel du calcul et de la mémoire reste inutilisé. La réponse proposée : découper le GPU en fractions et laisser Kubernetes répartir les conteneurs sur les tranches.

![Diapositive de Run:ai montrant quatre conteneurs, chacun associé à une tranche d’un même GPU](https://antoineboucher.info/CV/blog/posts/runai-aws-inference-webinar/images/runai-fractional-gpus.jpeg "GPU fractionné : plusieurs conteneurs se partagent une carte, chacun avec sa tranche.")

La démonstration a rendu l’idée concrète. Sur un cluster EKS, chaque serveur d’inférence demandait 0,4 GPU. Avec un seul en marche, le tableau de bord affichait un nœud et 0,4 GPU alloué. Plus tard, il affichait 1,2 GPU alloué, soit trois tranches, sur deux nœuds : une troisième tranche n’entre plus sur une seule carte, et le cluster s’était donc agrandi.

*Schéma : Deux tranches de 0,4 laissent 0,2 de libre sur la première carte. Le serveur suivant demande 0,4 et reçoit donc une deuxième machine.*

![Tableau de bord Run:ai avec deux nœuds GPU, 1,2 GPU alloué, deux charges d’inférence en cours et 46,5 % d’utilisation du calcul GPU](https://antoineboucher.info/CV/blog/posts/runai-aws-inference-webinar/images/runai-dashboard-two-gpus.jpeg "Deux GPU dans le cluster, 1,2 alloué, 46,5 % du calcul utilisé.")

Cet écran contient trois nombres différents. Il y a 2 cartes dans le cluster. De ces cartes, 1,2 est réservé, soit 60 %. Et la jauge de calcul indique 46,5 %. Le premier nombre est ce qu’on paie, le deuxième ce qu’on a promis à quelqu’un, et le troisième ce qui travaille à ce moment-là.

La taille des tranches décide de la part de la facture qui se perd dans les trous. Avec des tranches de 0,4, il en entre deux par carte :

| Serveurs en marche | Cartes nécessaires | Réservé | Part des cartes réservée |
| --- | --- | --- | --- |
| 1 | 1 | 0,4 | 40 % |
| 2 | 1 | 0,8 | 80 % |
| 3 | 2 | 1,2 | 60 % |
| 4 | 2 | 1,6 | 80 % |

On ne dépasse jamais 80 %, parce que le dernier 0,2 de chaque carte est trop petit pour qui que ce soit. Avec des tranches de 0,5, deux serveurs rempliraient une carte au complet.

Deux précisions aident ici. Chez Run:ai, 0,4 GPU [veut dire 40 % de sa mémoire](https://run-ai-docs.nvidia.com/saas/platform-management/runai-scheduler/resource-optimization/fractions), et par défaut les conteneurs utilisent le calcul à tour de rôle. Kubernetes seul [ne distribue que des cartes entières](https://kubernetes.io/docs/concepts/extend-kubernetes/compute-storage-net/device-plugins/), et c’est là que le gaspillage commence.

Les vrais serveurs ne demandent pas tous la même tranche, et un deuxième genre de trou apparaît alors. Commencez avec une carte entière chacun, passez aux fractions, puis étalez-les sur les deux cartes.

Un espace libre en deux morceaux vaut moins que le même espace d’un seul tenant. Par défaut, Run:ai [remplit les machines déjà utilisées](https://run-ai-docs.nvidia.com/saas/platform-management/aiinitiatives/resources/node-pools) avant de se tourner vers une machine vide.

Je n’ai jamais déployé Run:ai, mais j’ai retenu cet écart entre ce qui est alloué et ce qui sert. Si je ne peux pas dire qui occupe un GPU et à quel point il travaille, j’ai un serveur partagé, pas une plateforme. Je m’entendrais aussi sur une cible de latence avant de choisir ce qui déclenche la mise à l’échelle.

La latence est le temps qui passe entre une demande et sa réponse. L’ordre compte, parce qu’une carte peut être très occupée et répondre vite, ou sembler calme pendant que des gens attendent. Si la cible est une réponse dans un délai fixé, c’est cette attente qui indique quand ajouter une machine.

## Snowflake : partager sans copier

Le 29 mars, Snowflake tenait son Data for Breakfast au Four Seasons de Montréal. Je connaissais assez de SQL pour être dangereux et je venais entendre des histoires de production. La présentation d’ouverture mettait de l’avant la gouvernance, la sécurité et la confidentialité, et les clients ont ensuite montré pourquoi.

Sharethrough a montré son architecture réelle : des événements qui arrivent par AWS, Airflow et Fivetran qui alimentent Snowflake, puis des tables qui repartent vers Looker et vers des exports sur trois nuages.

![Diapositive de l’architecture de données de Sharethrough, d’AWS et Airflow à Snowflake, puis vers des exports, Looker et SignalFx](https://antoineboucher.info/CV/blog/posts/runai-aws-inference-webinar/images/snowflake-sharethrough.jpeg "La diapositive d’architecture de Sharethrough, avec l’entrepôt au centre.")

Infostrux, un partenaire de services-conseils, a enchaîné avec les problèmes observés chez ses clients : des données copiées d’un endroit à l’autre par des scripts, une logique dispersée dans plusieurs systèmes et des pipelines limités par le plus faible d’entre eux. Quelques histoires me sont restées. Un client du secteur de la santé partageait des données avec des partenaires sur trois continents. Une équipe du domaine fiscal chargeait de très gros volumes avant de savoir quelles questions elle poserait. Dans une *clean room*, deux entreprises comparent des données qui se recoupent sans que l’une ou l’autre remette ses tables brutes.

Une *clean room* s’imagine mieux comme une conversation. Disons que deux entreprises veulent savoir combien de clients elles ont en commun :

**Compter les clients communs dans une clean room**

```text
actors: Entreprise A | Clean room | Entreprise B
Entreprise A -> Clean room: Branche sa table de clients
Entreprise B -> Clean room: Branche sa table de clients
Entreprise A -> Clean room: Combien de clients avons-nous en commun ?
Clean room -> Clean room: Vérifie que cette question est permise
Clean room --> Entreprise A: Un seul total, sans aucun nom
```

Pour moi, partager des données, c’était envoyer un fichier. Ce matin-là, c’est devenu donner accès à une seule copie gouvernée, avec des règles sur qui voit quelles lignes. Un entrepôt vaut son prix quand plusieurs équipes ou partenaires ont besoin des mêmes données, et il faut encore quelqu’un pour surveiller le calcul resté allumé.

| | Envoyer un fichier | Donner accès |
| --- | --- | --- |
| Nombre de copies | Une de plus à chaque envoi | Toujours une seule |
| Quand une ligne est corrigée | L’ancien fichier reste faux | Tout le monde voit la correction |
| Quand un partenaire s’en va | Le fichier est encore sur son disque | L’accès est retiré |

## Copilot : un brouillon dont quelqu’un doit répondre

Le dernier se passait plus près de chez moi. Le 28 septembre, Cédille, un club étudiant de l’ÉTS, recevait GitHub et Arctiq pour présenter les nouveautés de Copilot. Nous étions une douzaine dans une salle de cours, avec une partie de la présentation en visioconférence.

![Salle de cours de l’ÉTS pendant la soirée Copilot, des étudiants avec leur portable devant un éditeur de code projeté et un appel vidéo](https://antoineboucher.info/CV/blog/posts/runai-aws-inference-webinar/images/copilot-cedille-room.jpeg "Le 28 septembre 2023, au local A-1302 de l’ÉTS.")

Copilot Chat était le sujet principal : expliquer et remanier du code dans l’éditeur, au-delà de la complétion de la ligne en cours. La démonstration qui a fait réagir, c’est `/createNotebook`, qui rédige un premier notebook Jupyter à partir du code déjà présent dans le dépôt. Les questions étaient pratiques. On voulait savoir ce qui quitte la machine, qui répond de la licence du code généré, et si l’outil était permis dans les travaux ou en stage.

Merci à Thierry Madkaud et à Eldrick Wega pour la présentation. J’en suis sorti en voyant Copilot comme un premier jet rapide. Il est bon pour expliquer du code inconnu et pour préparer des tests, et la personne qui fait le commit doit comprendre chaque ligne. Ce printemps-là, j’avais déjà commencé à [faire dessiner des diagrammes à ChatGPT](https://antoineboucher.info/CV/blog/fr/posts/uml-mcp/), où la même règle vaut pour chaque flèche.

