# Comment j’ai étudié pour AWS Cloud Practitioner, puis pour Claude

> Environ 60 heures pour AWS Cloud Practitioner en 2024, trois cours Claude Academy en 2026, et les habitudes d’étude que j’ai gardées.

- Page HTML: https://antoineboucher.info/CV/blog/fr/posts/aws-certified-cloud-practitioner/
- Langue: fr
- Traduction (en): https://antoineboucher.info/CV/blog/posts/aws-certified-cloud-practitioner/index.md
- Publié: 2024-05-14
- Mis à jour: 2026-12-29
- Tags: AWS, Certification, Cloud, Learning, Claude
- Auteur: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)



J’ai réussi l’examen AWS Certified Cloud Practitioner le 29 avril 2024, après environ 60 heures d’étude. Deux ans plus tard, je suis revenu à des cours structurés, cette fois sur l’API Claude et le Model Context Protocol. Les sujets sont éloignés, mais dans les deux cas, je retenais mieux la matière quand j’avais quelque chose à en faire.

## D’abord la vidéo, puis tout sauf la vidéo

L’examen CLF-C02 couvre beaucoup de services sans en approfondir aucun. Il vérifie donc surtout un vocabulaire, et le vocabulaire appris en vidéo s’oublie vite. J’ai partagé à peu près deux semaines de travail soutenu en deux moitiés, chacune avec son format.

Le [guide officiel](https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02.html) donne le poids de chaque partie, une bonne façon de répartir ses soirées :

| Partie de l’examen | Poids | En mots simples |
| --- | --- | --- |
| Technologies et services | 34 % | Quel service fait quoi |
| Sécurité et conformité | 30 % | Ce qu’AWS protège, et ce qui reste à votre charge |
| Concepts du cloud | 24 % | Pourquoi louer des ordinateurs plutôt que les acheter |
| Facturation, prix et soutien | 12 % | Comment la facture se calcule, et qui appeler |

Il y a 65 questions, dont 15 qui ne comptent pas : AWS les met à l’essai pour de futurs examens, sans dire lesquelles. Il faut 700 sur une échelle de 100 à 1 000. Une mauvaise réponse ne coûte rien de plus qu’une case vide, alors répondez à tout.

La partie sécurité repose sur une idée, le modèle de responsabilité partagée. AWS s’occupe de certaines couches, vous du reste, et la limite bouge selon le service. Trois cas suffisent pour la voir :

| Tâche | Serveur virtuel (EC2) | Base de données gérée (RDS) | Stockage de fichiers (S3) |
| --- | --- | --- | --- |
| Garder le bâtiment et les machines | AWS | AWS | AWS |
| Mettre à jour le système d’exploitation | Vous | AWS | AWS |
| Décider qui peut lire vos données | Vous | Vous | Vous |

Quand une question demande « qui est responsable », trouvez d’abord la rangée, puis le service. La dernière rangée ne change jamais.

La première moitié de mes deux semaines, c’était le cours Ultimate AWS Certified Cloud Practitioner sur Udemy, vidéos et labs ensemble. Il m’a donné les noms et la carte : quel service stocke, lequel calcule, lequel envoie la facture.

La seconde moitié était consacrée à la pratique sur [AWS Skill Builder](https://skillbuilder.aws/). [Cloud Quest](https://aws.amazon.com/training/digital/immersive-learning/) transforme la matière de Cloud Practitioner en jeu de rôle, où chaque quête est un petit problème à régler avec de vrais services. C’est gratuit pour ce rôle, et bien plus facile à terminer un soir de fatigue qu’un autre chapitre de vidéo.

![Page d’AWS Cloud Quest décrivant un jeu de rôle dans une ville en 3D](https://antoineboucher.info/CV/blog/posts/aws-certified-cloud-practitioner/images/aws-cloud-quest.png "Cloud Quest : les mêmes services que dans le cours, abordés par petites tâches.")

L’Escape Room propose des questions de type examen contre la montre. Je l’ai utilisée avec le cours préparatoire officiel, pendant l’essai gratuit de l’offre payante. J’ai ajouté l’[examen blanc gratuit de W3Schools](https://www.w3schools.com/aws/aws_cloudessentials_awscert.php). Une surprise dans la forme des questions coûte plus cher qu’une lacune dans la matière : je ne sauterais pas cette étape.

Si vous faites les labs dans votre propre compte, configurez d’abord une alerte de budget. Apprenez ensuite ce qu’elle fait, parce que le mot « alerte » est à prendre au pied de la lettre. Voici un lab de deux heures sur un serveur loué, avec des prix inventés. Laissez le serveur allumé, arrêtez-le ou supprimez-le, et choisissez le jour où vous rouvrez votre compte.

La surprise est dans le choix du milieu. Un serveur arrêté n’est plus facturé, mais [son disque l’est toujours](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/how-ec2-instance-stop-start-works.html). Quant à l’alerte, AWS met ses budgets à jour [jusqu’à trois fois par jour](https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html) : le courriel peut arriver des heures après le dépassement. Il vous dit d’agir. À moins d’avoir configuré une action à côté, rien ne s’éteint à votre place.

## Le placard de la maison, redessiné dans le nuage {#map}

Les noms sont restés quand je les ai comparés avec [le serveur dans mon placard](https://antoineboucher.info/CV/blog/fr/posts/home-networking-evolution/#map). Presque chaque pièce a une cousine :

| Dans mon placard | Chez AWS | Ce que ça fait |
| --- | --- | --- |
| Le placard lui-même | Une zone de disponibilité | Un endroit, avec son courant et son réseau |
| Le lien du routeur vers Internet | Internet gateway | La porte entre le réseau privé et le monde |
| Le réseau de la maison | Un VPC, découpé en sous-réseaux | Un ensemble d’adresses privées |
| Les règles du pare-feu | Security groups | Qui peut parler à quoi |
| Caddy, à l’avant | Elastic Load Balancing | Reçoit les visites et les distribue |
| Une machine virtuelle sur Proxmox | EC2 | Un ordinateur qui n’existe qu’en logiciel |
| Un conteneur | ECS ou Fargate | Un programme avec ce qu’il lui faut |
| Le dossier partagé sur le disque | S3 pour les fichiers, EBS pour le disque d’une machine | Garde les données quand on remplace le programme |
| Le VPN | Client VPN | Me laisse entrer de l’extérieur |
| Mon nom collé sur le serveur | IAM | Qui a le droit de faire quoi |

La différence, c’est le placard. À la maison, il y en a un. Chez AWS, une **région** a plusieurs zones, assez éloignées pour tomber en panne séparément, et vous choisissez combien vous en payez. Brisez quelque chose ci-dessous, d’abord avec deux zones, puis avec une seule.

Avec une seule zone, AWS est un placard très bien rangé : confortable, et tout aussi facile à perdre d’un coup. La deuxième zone est ce que le placard ne pouvait pas offrir. Elle n’est pas automatique, et elle n’est pas gratuite, puisque la copie de la base de données coûte à peu près autant que la base. Deux détails de la documentation expliquent ce que vous voyez : passer à la copie [prend en général de 60 à 120 secondes](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.MultiAZ.Failover.html), et S3 [garde déjà les fichiers dans au moins trois zones](https://docs.aws.amazon.com/AmazonS3/latest/userguide/DataDurability.html), sauf si vous choisissez une classe à zone unique.

## Trente minutes de plus dans une seconde langue

L’anglais est ma seconde langue, et les mises en situation de l’examen sont longues. AWS accorde 30 minutes de plus aux personnes dont ce n’est pas la langue maternelle, grâce à un aménagement appelé ESL +30. Il faut le demander dans son compte AWS Certification *avant* de réserver l’examen, sous « Exam accommodations ». Le mien a été approuvé sans date d’expiration.

L’examen dure 90 minutes, donc environ 83 secondes par question. Avec la demi-heure de plus, on passe à 111 secondes. C’est assez pour lire deux fois une longue mise en situation.

![Compte AWS Certification où l’aménagement ESL +30 est approuvé, sans date d’expiration](https://antoineboucher.info/CV/blog/posts/aws-certified-cloud-practitioner/images/esl-30-approved.png "L’aménagement à demander avant de réserver.")

L’examen se passe avec Pearson VUE, en centre ou en ligne sous surveillance. Pour la version en ligne, installez et testez leur logiciel avant le jour J, dégagez la pièce et le deuxième écran, et connectez-vous au moins une demi-heure à l’avance, car l’enregistrement peut traîner. Le [badge](https://www.credly.com/badges/b57717b2-640e-459b-be04-6de7062b1564) arrive de Credly quelques jours plus tard.

## Retour en classe pour l’API Claude

En octobre 2026, j’ai terminé trois cours de la Claude Academy d’Anthropic : Claude Platform 101, Introduction to Model Context Protocol et Building with the Claude API.

Cette fois, j’arrivais avec un projet déjà en marche. [uml-mcp](https://antoineboucher.info/CV/blog/fr/posts/uml-mcp/), mon serveur qui dessine des diagrammes pour les assistants d’IA, repose sur le Model Context Protocol. Le cours sur l’API couvre la forme d’une requête, l’appel d’outils par un modèle et la diffusion des réponses en continu. C’est l’autre bout de la conversation que mon serveur tient depuis 2025.

Le protocole, MCP en abrégé, est une façon convenue pour une application d’IA de se servir d’outils externes. Le modèle lui-même ne peut pas ouvrir un fichier ni dessiner. Il peut seulement écrire qu’il veut qu’on utilise un outil, et l’application qui l’entoure fait le travail :

**Une question qui demande un outil**

```text
actors: Application | Claude | uml-mcp
Application -> Claude: La question, et la liste des outils
Claude --> Application: Lance l’outil de dessin avec ce texte
Application -> uml-mcp: Lance l’outil
uml-mcp --> Application: Le diagramme
Application -> Claude: Voici le résultat
Claude --> Application: La réponse, quelques mots à la fois
```

J’avais déjà écrit la partie uml-mcp. Le cours portait sur les deux autres.

L’ordre était inversé par rapport à AWS. Pour AWS, les mots sont venus en premier. Avec Claude, j’avais le code d’abord et le cours ensuite.

## Ce que j’ai gardé

Varier les formats m’a plus aidé qu’ajouter des heures. Un cours donne une structure, un lab ou un jeu montre ce que je n’ai pas compris, et les questions d’entraînement montrent comment on va m’interroger. Dernière habitude : réserver l’examen pendant que la matière est fraîche.

Je garde aussi au certificat sa juste place. Cloud Practitioner dit que je peux suivre une conversation sur AWS et trouver le bon service. Quelqu’un qui y exploite déjà des systèmes en production gagnerait plus à viser un examen lié à son rôle. Pour qui découvre le vocabulaire du cloud, c’est une bonne première étape.

Une version antérieure de la partie AWS a paru sur [Medium](https://medium.com/@antoine.boucher012/a-journey-to-aws-certified-cloud-practitioner-9b17dffe4533), en anglais.

