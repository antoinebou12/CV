# Infrastructure du site, décrite dans des fichiers

> Des fichiers Terraform, Ansible et Caddy qui créent, configurent et testent le serveur devant mes sites, avec une seule commande.

- Page HTML: https://antoineboucher.info/CV/blog/fr/projects/notes/infrastructure/
- Langue: fr
- Traduction (en): https://antoineboucher.info/CV/blog/projects/notes/infrastructure/index.md
- Publié: 2026-12-24
- Mis à jour: 2026-12-30
- Auteur: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)



## Pourquoi ce projet

Mon premier serveur était configuré à la main. Il marchait, et je n’aurais pas su dire exactement pourquoi. S’il était mort, j’aurais passé une fin de semaine à le refaire de mémoire.

Ce projet remplace ma mémoire par des fichiers. Ils disent quelle machine louer, quels noms y mènent, quoi installer et quel site répond à quel nom. Une commande les lit et rend le vrai serveur conforme.

Le sujet est nouveau pour vous ? L’article [Comment fonctionne l’infrastructure de mon site](https://antoineboucher.info/CV/blog/fr/posts/infrastructure-as-code-guide/) part de zéro et finit par une version à lancer chez vous. Cette page sert de référence : ce qu’il y a dedans, ce que le projet sait faire et ce qu’il ne sait pas faire.

## À quoi il me sert

| Je veux | Ce que je fais |
| --- | --- |
| Mettre un nouveau site en ligne | Ajouter un bloc à la liste des sites, puis déployer |
| Repartir sur un serveur propre | Lancer l’installation complète, qui supprime l’ancien et en crée un autre |
| Voir ce qui changerait avant de payer | Demander son plan à Terraform |
| Savoir ce qui s’est passé sur mes sites | Télécharger les journaux et en faire un rapport PDF |
| Arrêter de payer | Tout détruire, après une confirmation |

## Ce qui tourne sur le serveur

Une petite machine, et des conteneurs qu’on peut jeter. Tout ce qui mérite d’être gardé se trouve dans les fichiers.

*Schéma : L’intérieur du serveur. Les visiteurs passent par Cloudflare, et Caddy décide où va chacun.*

- **Caddy** reçoit chaque visite, obtient les certificats HTTPS et transmet chaque demande au bon endroit. C’est une version sur mesure, avec trois ajouts : Cloudflare pour les certificats, CrowdSec et un filtre par pays.
- **CrowdSec** lit les journaux d’accès, cherche les attaques et partage une liste de blocage avec d’autres serveurs. Caddy l’interroge pour chaque visiteur.
- **Umami** compte les visites, avec sa propre base de données. Il est facultatif.
- **Un tunnel privé** (WireGuard) peut relier le serveur à un autre réseau. Il est facultatif aussi.
- **La base** : Ubuntu, Docker, un pare-feu, un programme qui bannit après plusieurs connexions ratées, et une horloge tenue à l’heure.

## Une commande, deux chemins

Le script commence par demander si le serveur répond. Le reste en découle.

*Schéma : La même commande crée un serveur ou le met à jour, selon la réponse.*

Essayez, avec une faute dans le fichier ou sans :

Voici un premier déploiement, de la commande à la première page.

**Tout créer à partir de rien**

```text
actors: Moi | Script | Terraform | Ansible | Serveur
Moi -> Script: Déploie
Script -> Script: Charge les clés et les teste
Script -> Serveur: Est-ce que tu réponds ?
Script -> Moi: Aucun serveur. En créer un ?
Moi --> Script: Oui
Script -> Terraform: Crée ce qui manque
Terraform -> Serveur: Le loue, puis dirige les noms vers lui
Terraform --> Script: Voici son adresse
Script -> Ansible: Configure cette adresse
Ansible -> Serveur: Docker, pare-feu, CrowdSec, Caddy
Ansible -> Serveur: Caddy tourne-t-il et répond-il ?
Ansible --> Moi: Un résumé, ligne par ligne
```

## Les commandes

Elles sont écrites dans un `justfile`, un menu de noms courts pour de longues commandes.

| Commande | Ce qu’elle fait |
| --- | --- |
| `just infra` | Tout à partir de zéro : serveur, noms, programmes, sites |
| `just deploy` | Met le serveur à jour, ou propose de le créer |
| `just caddy` | Saute Terraform et les questions, pour un serveur déjà en marche |
| `just terraform-plan` | Montre ce qui changerait, sans rien changer |
| `just validate` | Vérifie les fichiers sur mon ordinateur |
| `just check-env` | Dit quelle clé ou quel outil manque |
| `just download-logs`, puis `just analyze-logs` | Rapporte les journaux et produit le rapport PDF |
| `just terraform-destroy` | Supprime le serveur et ses noms, après avoir demandé |

`just infra` mérite le respect : il supprime d’abord l’ancien serveur. `just deploy` est la commande de tous les jours.

## Qui possède quoi

Terraform et Ansible peuvent tous deux modifier les noms du site. Pour éviter qu’ils se les disputent, Terraform laisse un petit drapeau qui dit « je gère les noms principaux ». Ansible le lit, vérifie que ces noms existent et n’y touche pas.

La même idée vaut ailleurs. L’adresse du serveur n’est écrite nulle part à la main : Terraform l’apprend, et Ansible la lit à cet endroit.

## Les questions que Caddy pose d’abord {#checks}

Avant de servir une page, Caddy pose jusqu’à trois questions, toujours dans le même ordre. Chaque site choisit celles qu’il veut.

*Schéma : Un seul oui suffit pour arrêter une demande. Une page que seuls les robots demandent, c’est par exemple la page de connexion d’un outil que je n’utilise pas.*

## Le gardien qui tenait sa liste à l’envers {#guard}

C’est un filtre qui répond à la deuxième question, par oui ou par non. Son mode d’emploi donne toujours le même genre d’exemple : servir la page quand le filtre dit oui. Son oui veut donc dire « cette personne peut entrer ».

J’avais écrit ma règle comme une interdiction : quand le filtre dit oui, refuser. Ça se lit bien. Ça refuse aussi toutes les visites ordinaires, et ça laisse entrer les rares personnes qu’il fallait arrêter. Aucun outil ne s’est plaint, parce que le fichier ne contient aucune faute d’orthographe. Caddy a démarré, il a répondu, et mes vérifications ne regardaient rien d’autre.

Il y a un deuxième piège, commun à tous les sites placés derrière un relais comme Cloudflare. Caddy voit l’adresse du relais, pas celle de la personne. Le relais écrit la vraie sur une note jointe à la demande, et n’importe qui peut écrire une telle note. Il faut dire à Caddy de ne la croire que si elle vient du relais.

Réglez le gardien vous-même. Une seule combinaison sur six traite bien tout le monde.

Le premier piège se répare avec un mot, `not` :

```text
@outside {
    not {
        maxmind_geolocation {
            db_path /etc/caddy/GeoLite2-Country.mmdb
            deny_countries XX
        }
    }
}
respond @outside "Access denied" 403
```

Ce que j’en retiens : après avoir touché à une règle qui peut refuser des gens, il faut ouvrir le site comme le ferait n’importe qui. Un déploiement qui finit en vert dit seulement que la machine tourne.

## Ce que le rapport des journaux attrape {#suspects}

Le rapport produit par `just analyze-logs` classe les demandes étranges en huit familles, en cherchant des motifs connus dans chaque adresse. Essayez un exemple, puis écrivez la vôtre.

Pour savoir s’il se trompe souvent, je lui ai donné les 547 adresses du plan de ce site. Il n’en a signalé aucune. Les fausses alertes viennent d’ailleurs : le mot « backup », une apostrophe dans une recherche, deux tirets de suite.

Je lis donc le rapport comme une liste de choses à regarder, pas comme un verdict. Et il regarde le passé. Quand une demande y apparaît, Caddy a déjà répondu.

## Les permissions nécessaires

| Clé | Ce qu’elle permet | Bonne habitude |
| --- | --- | --- |
| DigitalOcean | Créer et supprimer des serveurs | Une clé pour ce projet seulement |
| Cloudflare | Modifier les noms d’un domaine | La limiter à ce domaine, et aux noms |
| Clé SSH | Se connecter au serveur | Une clé par serveur, créée par le script si elle manque |

Les clés vivent dans un fichier que Git ignore, ou dans les secrets de GitHub. Elles n’ont jamais leur place dans les fichiers qui décrivent le serveur.

## Ses limites

- **GitHub ne le déploie pas encore.** Trois flux de travail sont écrits : vérifier, déployer, et créer ou supprimer. GitHub n’en montre aucune exécution à ce jour. Le carnet où Terraform note ce qui existe est sur mon ordinateur, et il doit d’abord déménager à un endroit partagé.
- **Les vérifications arrivent trop tard.** Le fichier des sites est validé après que Caddy a démarré avec lui. [Une révision précédente](https://antoineboucher.info/CV/blog/fr/posts/reverse-proxy-infrastructure/) explique le problème et l’ordre que je veux.
- **Chaque déploiement redémarre Caddy.** La version sur mesure est refaite et le conteneur remplacé, d’où une courte interruption même quand rien n’a changé.
- **Il n’y a qu’un serveur.** S’il s’arrête, les sites derrière lui sont inaccessibles jusqu’à son retour ou sa recréation. Pour des sites personnels, je l’accepte.

## En bref

| | |
| --- | --- |
| Début | Janvier 2026, par moi seul |
| État | En service, avec sept commits jusqu’ici |
| Langages | Shell, Python pour le rapport des journaux, gabarits, Terraform, Ansible |
| Tourne sur | DigitalOcean, avec Cloudflare devant |
| Commande de tous les jours | `just deploy` |

