# Des jeux Flash à l'infonuagique et à la recherche en infographie

> Des jeux Flash et d'un makerspace aux plateformes infonuagiques, à l'enseignement du DevSecOps et à un mémoire en infographie.

- Page HTML: https://antoineboucher.info/CV/blog/fr/posts/software-engineering-journey/
- Langue: fr
- Traduction (en): https://antoineboucher.info/CV/blog/posts/software-engineering-journey/index.md
- Publié: 2023-12-30
- Mis à jour: 2026-12-25
- Tags: Software Engineering, Career, Enseignement, DevSecOps, Computer Graphics
- Auteur: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)



Les premiers programmes auxquels j'ai vraiment tenu étaient de petits jeux Flash, écrits au secondaire vers 2010. En août 2026, j'ai soutenu un mémoire de maîtrise sur l'usure de surface en infographie temps réel et, le même mois, j'ai commencé un stage à La Caisse, où je participe au passage d'applications vers des conteneurs sur AWS, deux ans après [une première certification AWS](https://antoineboucher.info/CV/blog/fr/posts/aws-certified-cloud-practitioner/). Voici la route entre les deux, y compris les arrêts qui ressemblaient à des détours : un makerspace, un hydroglisseur, un laboratoire d'imagerie et un club de trading.

Les étapes se chevauchent, alors les voici dans l'ordre avant les histoires.

| Quand | Où | Ce que j'y ai fait |
| --- | --- | --- |
| Vers 2010 | Au secondaire | Des jeux Flash |
| 2017 et 2018 | Un makerspace, puis Algolux | Des imprimantes 3D, puis des tests de caméra automatisés |
| 2017 à 2023 | ÉTS et stages | Un hydroglisseur, un baccalauréat, des systèmes à relier |
| 2023 à 2025 | AlgoÉTS | Président du club de trading |
| Dès août 2023 | ÉTS | Maîtrise en infographie, soutenue en août 2026 |
| Dès février 2024 | ÉTS, puis Polytechnique Montréal | Chargé de travaux pratiques |
| Mars 2025 à janvier 2026 | IMC2 | Pipelines et infrastructure infonuagique |
| Août 2026 à janvier 2027 | La Caisse | Passage d'applications vers des conteneurs AWS |

Les quatre dernières années sont les plus chargées. Deux fois, quatre de ces étapes ont roulé en même temps :

![Ligne du temps de janvier 2023 à janvier 2027 avec sept barres : AlgoÉTS, IONODES, la maîtrise, l'enseignement à l'ÉTS, l'enseignement à Polytechnique, l'IMC2 et La Caisse](https://antoineboucher.info/CV/blog/posts/software-engineering-journey/images/overlap-fr.svg "Les périodes ombrées sont celles où quatre engagements se superposaient : de septembre 2024 à janvier 2025, et de mars 2025 à janvier 2026.")

## Les jeux d'abord, puis un makerspace

Flash était un bel endroit pour commencer. Une boucle tournait, un score montait, et un ami pouvait cliquer sur le résultat. J'ai appris le HTML et le JavaScript en chemin, puis je suis passé vers 2015 à des moteurs plus lourds. J'y ai refait de vieux favoris avec Unity, CryEngine et Unreal, où un seul élément de décor pouvait demander une semaine avant d'avoir l'air correct.

Je n'ai jamais tout à fait quitté cette période. Ma [page FlashGames](https://antoinebou12.github.io/FlashGames/) fait de nouveau tourner Flash dans le navigateur, et [retroarch-web-games](https://antoineboucher.info/CV/blog/fr/projects/notes/retroarch-web-games/), une image Docker qui sert des consoles classiques depuis une page web, comptait 15 588 téléchargements sur Docker Hub en décembre 2026.

Vers 2017, je gérais le makerspace du Collégial International Sainte-Anne : des imprimantes 3D, des casques de réalité virtuelle et des étudiants coincés dans leur câblage un vendredi en fin de journée. J'y ai aussi construit une voiture téléguidée par Wi-Fi. Quand elle ne tournait qu'à gauche, la cause pouvait être le micrologiciel ou une pièce qui avait du jeu, et il fallait vérifier les deux. C'est l'année où je me suis mis sérieusement au développement web, et celle où j'ai commencé à créer des [lentilles Snapchat](https://antoineboucher.info/CV/blog/fr/posts/snapchat-lens-creator/).

## Deux étés dans un laboratoire d'imagerie

Algolux, une entreprise montréalaise de photographie computationnelle, m'a pris comme stagiaire en ingénierie pendant deux étés, de mai à août 2017, puis de nouveau en 2018. Une caméra fait beaucoup de travail entre le capteur et l'image qu'on voit, et quelqu'un doit vérifier ce travail. J'ai automatisé une partie de la vérification : des scripts Ansible pour préparer les machines, de petits services Flask pour déclencher une capture ou afficher une image de test à distance, et des outils Python pour examiner les couleurs brutes.

J'ai aussi participé à la création d'un jeu de données d'environ 12 000 images prises à l'extérieur. Un jeu est réussi quand il donne la bonne impression. Ici, le logiciel devait s'accorder avec une mesure, et j'en ai gardé l'habitude.

![Affiche de recherche en français sur l'optimisation de la qualité d'image par l'intelligence artificielle, avec les logos d'Algolux et du Collégial International Sainte-Anne](https://antoineboucher.info/CV/blog/posts/software-engineering-journey/images/algolux-research-poster.png "L'affiche que j'ai préparée au Collégial International Sainte-Anne sur le travail fait chez Algolux.")

## Un hydroglisseur avant les microservices

Je suis arrivé à l'École de technologie supérieure (ÉTS) par le cheminement technologique, en 2017–2018, et ce que j'en retiens est un hydroglisseur. Il avait un plateau de bois, une jupe de plastique bleu, un ventilateur de sustentation jaune, de la mousse autour de l'hélice et beaucoup de ruban adhésif rouge. C'était une leçon d'intégration : la sustentation, la poussée et l'électronique devaient fonctionner en même temps dans le même petit espace.

![Petit prototype d'hydroglisseur sur un plancher de gymnase, avec une jupe bleue, un ventilateur jaune et un anneau de mousse bleue autour de l'hélice arrière](https://antoineboucher.info/CV/blog/posts/software-engineering-journey/images/ets-hydroglisseur-prototype.png "L'hydroglisseur de l'ÉTS : la sustentation au centre, l'électronique dans la boîte, du ruban partout ailleurs.")

J'ai retrouvé le même problème en logiciel depuis. Pendant le baccalauréat (2018 à 2023, avec [tous les cours énumérés ici](https://antoineboucher.info/CV/blog/fr/posts/ets-courses-timeline/)), mes stages consistaient surtout à relier des systèmes qui n'avaient pas été conçus ensemble.

Chez Wandrian, c'étaient les paiements et une nouvelle interface de réservation pour des billets de train italiens, avec les tests Selenium qui en repéraient les régressions. Chez Power Go, un analyseur pour des catalogues de fournisseurs reçus en XML, JSON, CSV ou Excel. Chez Intact, en 2022, un parcours d'inscription en six étapes et des services de connexion en Kotlin, sur des microservices comptant plus de 10 000 utilisateurs actifs.

Les catalogues de fournisseurs montrent bien ce que relier veut dire. Un fournisseur envoie son prix dans une colonne Excel, un autre dans une balise XML, un troisième dans un champ JSON. L'analyseur lit chaque format à sa façon et remet au reste du programme une seule sorte de produit. Ensuite, plus personne n'a besoin de savoir d'où il venait.

Avec une pompe à vélo inventée, la même information peut arriver sous trois formes et repartir sous une seule :

```text
Fournisseur A, CSV    PUMP-7;Pompe à pied;24,95
Fournisseur B, XML    <item sku="PUMP-7"><price>24.95</price></item>
Fournisseur C, JSON   {"code": "PUMP-7", "priceCents": 2495}

Après l'analyseur     code PUMP-7, prix 24.95
```

Une virgule pour les décimales, un autre nom pour le code, un prix en cents : chaque différence est banale, et chacune donne un mauvais prix si personne ne la remarque.

Voici les trois lignes avec un programme qui les lit trop vite. Cochez la case pour lui apprendre les habitudes de chaque fournisseur, ou changez les lignes.

Un prix qui a l'air valide est le plus dangereux, parce qu'aucune erreur ne le signale. La règle propre à chaque fournisseur a sa place à un seul endroit, à l'entrée, et elle mérite un test.

À l'été 2023, j'ai rejoint IONODES comme développeur infonuagique sur une plateforme de vidéo et d'objets connectés. J'y ai conçu un modèle d'abonnement à trois niveaux avec Auth0 et relié les journaux C# à Sentry, une combinaison sur laquelle je travaille encore sous forme de [paquet .NET à code source ouvert](https://antoineboucher.info/CV/blog/fr/posts/serilog-sentrysdk-structured-errors/).

Pendant ce temps, je m'occupais d'un club étudiant. J'ai présidé AlgoÉTS, le club de trading algorithmique, de janvier 2023 à janvier 2025. Nous donnions des ateliers Python, nous exploitions notre propre infrastructure et nous avons tenu une [compétition de trading simulé](https://antoineboucher.info/CV/blog/fr/posts/algoets-markets-first-competition/) qui a réuni plus de 170 participants et 4 154 ordres.

![Écran d'une salle de classe affichant le logo d'AlgoÉTS et le titre Python 101, Science des données](https://antoineboucher.info/CV/blog/posts/software-engineering-journey/images/algoets-python-101.png "Avant Python 101, un des ateliers du club.")

## Vingt équipes sur un même GitLab

J'ai commencé à enseigner en février 2024, comme chargé de travaux pratiques à l'ÉTS, en développement mobile, en projet intégrateur et en bases de données. En septembre, j'ai pris un deuxième poste à Polytechnique Montréal, dans le cours de DevSecOps (LOG 8100).

À Polytechnique, le travail tenait autant de la salle de classe que de l'exploitation. Une vingtaine d'équipes travaillaient en même temps dans un espace GitLab que j'avais monté et que je maintenais : les dépôts, les gabarits CI/CD et les exécuteurs qui les font tourner. Une erreur dans un gabarit se retrouve dans vingt projets d'un coup. Les exécuteurs doivent tenir pendant la semaine de remise, et un laboratoire qui ne marche que sur mon portable n'est pas un laboratoire.

En classe, j'aidais à déboguer Docker et Kubernetes, et nous travaillions des scénarios de sécurité fondés sur les risques courants décrits par l'OWASP.

CI/CD veut dire qu'une machine construit, vérifie et livre le code chaque fois que quelqu'un le modifie. La liste des étapes est écrite dans un fichier, et un exécuteur est le programme qui les accomplit. La plupart de ces étapes sont les mêmes pour toutes les équipes. Elles vivent donc dans un seul gabarit, que chaque projet emprunte.

*Schéma : Un seul fichier alimente tous les projets. Une correction les atteint tous d'un coup, une erreur aussi.*

![Des étudiants et une personne invitée devant un écran où on lit Les assistants AI et la sécurité, pendant une séance avec Arctiq à Polytechnique Montréal](https://antoineboucher.info/CV/blog/posts/software-engineering-journey/images/arctiq-guest-session.png "Une séance avec Arctiq sur les assistants d'IA et la sécurité, dans le cours de DevSecOps.")

De mars 2025 à janvier 2026, j'ai fait le même genre de travail pour l'IMC2, un institut de recherche en cybersécurité. J'ai scindé un monolithe en un dépôt par service, fait tourner cinq pipelines GitLab sur deux grappes Kubernetes dans Google Cloud, et décrit le réseau et la surveillance en Terraform pour qu'une mise en production puisse être répétée. Pendant presque toute cette année-là, j'expliquais des pipelines à des étudiants tout en dépendant des miens.

Un monolithe est un seul gros programme où tout est livré ensemble. Une fois découpé en services, chaque partie peut changer et sortir sans attendre les autres. En échange, il y a maintenant un réseau entre elles, et quelqu'un doit écrire comment il est monté. Terraform, c'est cette description écrite : on indique les machines et les règles voulues, et il crée ce qui manque.

## Retour à l'infographie, avec un mémoire

La maîtrise à l'ÉTS, commencée en août 2023, m'a ramené à ce qui me plaisait dans les jeux : quelque chose à l'écran qui réagit. Mon mémoire porte sur l'usure de surface en temps réel dans des simulations physiques interactives. Quand deux objets frottent dans une simulation, le solveur calcule avec quelle force et dans quelle direction, puis s'en débarrasse en général. Je garde cette information et je m'en sers pour modifier la texture et le frottement là où le contact a eu lieu. L'[article sur le mémoire](https://antoineboucher.info/CV/blog/fr/posts/thesis-wear-texture-space/) montre le résultat.

Une partie du travail est retournée dans du code partagé. Ma contribution, qui ajoute un frottement dépendant de la direction, a été fusionnée en avril 2026 dans [IPC Toolkit](https://antoineboucher.info/CV/blog/fr/posts/ipc-toolkit-contact-library/), une bibliothèque C++ de simulation de contact.

## À La Caisse

D'août 2026 à janvier 2027, je suis stagiaire en développement logiciel à La Caisse, aux Solutions numériques et analytiques. J'y modernise le déploiement d'applications sur AWS, avec une infrastructure écrite en AWS CDK et des services livrés en conteneurs. J'ai aussi construit un système de documentation assisté par IA qui cartographie les technologies et les données de l'entreprise, et je travaille à l'automatisation de processus en TypeScript et en C#. Les bureaux montrent beaucoup d'art québécois, ce qui donne au lieu une identité à part.

Pour la suite, je cherche un travail qui garde les deux moitiés ensemble : des plateformes sur lesquelles d'autres peuvent construire, et du code graphique où l'on voit tout de suite si on a visé juste.

