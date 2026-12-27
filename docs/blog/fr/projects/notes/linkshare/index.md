# linkshare : un petit réseau social de liens

> Une application Ruby on Rails de 2015 où les membres partagent des liens et des fichiers, les prévisualisent, votent et commentent.

- Page HTML: https://antoineboucher.info/CV/blog/fr/projects/notes/linkshare/
- Langue: fr
- Traduction (en): https://antoineboucher.info/CV/blog/projects/notes/linkshare/index.md
- Publié: 2026-10-23
- Mis à jour: 2026-12-26
- Auteur: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Dépôt: https://github.com/antoinebou12/linkshare
- Créé: 2017-04-30. Dernière activité: 2022-09-29 (archivé)
- Commits : 20. Étoiles : 2. Licence : -
- Langages : Ruby 55%, HTML 20%, CSS 13%, JavaScript 12%



## À quoi elle sert

Un groupe veut un seul endroit pour déposer des pages intéressantes et voir ce que les autres en pensent. linkshare est ce babillard : on publie un lien avec un titre et une description, les autres voient une carte d'aperçu, votent pour ou contre et laissent un commentaire.

L'historique montre une construction en juillet 2015, étape par étape : comptes, commentaires, votes, recherche, liste des membres en ligne, puis envoi de fichiers. Le README dit qu'elle s'inspire d'un tutoriel en ligne, avec en plus un aperçu des liens, une page d'administration et davantage d'interaction.

![Le fil de linkshare, avec une carte d'aperçu ouverte sur un lien](https://antoineboucher.info/CV/blog/projects/notes/linkshare/images/feed.webp)

## Publier et lire un lien

**Partager un lien**

```text
actors: Membre | Application Rails | SQLite | Embedly
Membre -> Application Rails: Envoie titre, adresse et description
Application Rails -> Application Rails: Cette personne est-elle connectée ?
Application Rails -> SQLite: Enregistre le lien pour ce membre
Application Rails --> Membre: La page du nouveau lien
Membre -> Embedly: Le navigateur demande un aperçu
Embedly --> Membre: Une carte avec l'image et le texte de la page
Membre -> Application Rails: Un pouce en haut ou un commentaire
Application Rails -> SQLite: Note le vote ou le commentaire
```

## Ce qui est enregistré

Rails suit le modèle MVC : les modèles portent les données, les contrôleurs décident de ce qui se passe, les vues dessinent la page. Les modèles sont petits ici, et des bibliothèques font beaucoup du travail : Devise pour les comptes, `acts_as_votable` pour les votes, CarrierWave pour les fichiers, `impressionist` pour compter les vues.

*Schéma : Un lien appartient à un membre et accumule commentaires, votes et vues.*

## Qui peut modifier un lien

La règle intéressante : seul l'auteur peut modifier ou supprimer un lien. Cacher les boutons ne suffit pas, puisque n'importe qui peut taper l'adresse. La vérification doit se faire sur le serveur.

[app/controllers/links_controller.rb](https://github.com/antoinebou12/linkshare/blob/2e223f99a50c07f3e60377f6c3252051b815c468/app/controllers/links_controller.rb#L1-L22)

```ruby
class LinksController < ApplicationController
  before_action :set_link, only: [:show, :edit, :update, :destroy]
  before_action :authorized_user, only: [:edit, :update, :destroy]
  before_filter :authenticate_user!, :except => [:index, :show]
  impressionist actions: [:show], unique: [:session_hash]
  # GET /links
  # GET /links.json
  def index
    if params[:search]
    @links = Link.search(params[:search]).paginate(:page => params[:page], :per_page => 5)
    else
    @links = Link.paginate(:page => params[:page], :per_page => 5)
    end
  end

  # GET /links/1
  # GET /links/1.json
  def authorized_user
  @link = current_user.links.find_by(id: params[:id])
  redirect_to links_path, notice: "Not authorized to edit this link" if @link.nil?
  end

```

- Lignes 2 : Charge le lien pour les pages qui en ont besoin.
- Lignes 3 : Avant de modifier ou de supprimer, lance la vérification de propriété.
- Lignes 4 : Tout sauf la lecture exige un compte.
- Lignes 5 : Compte une vue une seule fois par session de visiteur.
- Lignes 18-20 : L'idée clé : chercher seulement parmi les liens du membre courant. Le lien d'une autre personne est introuvable, donc la demande est refusée.

Voici la différence avec quatre liens, deux membres et la même demande, « modifier le lien 3 » :

| Qui demande | Ses propres liens | Chercher le numéro 3 parmi eux | Réponse |
| --- | --- | --- | --- |
| Alice | 1 et 3 | Trouvé | Le formulaire de modification |
| Bob | 2 et 4 | Rien | Retour à la liste, avec un refus |

Le code ne compare jamais deux noms : il n'y a donc pas de comparaison à oublier. Sur son propre lien, la page montre les boutons pour modifier et supprimer :

![La page d'un lien vue par son auteur, avec une carte d'aperçu, les boutons modifier et supprimer, les votes et un champ de commentaire](https://antoineboucher.info/CV/blog/projects/notes/linkshare/images/link-page.webp "Un lien d'essai tiré des captures du dépôt. La carte d'aperçu au centre est dessinée par Embedly.")

L'ordre des lignes 3 et 4 compte. La vérification de propriété passe en premier : un visiteur non connecté qui ouvre une adresse de modification reçoit une page d'erreur au lieu du formulaire de connexion. Le contrôleur des commentaires, lui, ne vérifie aucune propriété : tout membre connecté peut supprimer n'importe quel commentaire.

Jouez chaque visiteur à tour de rôle. Changez le numéro dans l'adresse, comme le ferait une personne curieuse.

Cacher le bouton pour supprimer ne fermerait pas la faille : le numéro est dans l'adresse, et n'importe qui peut le taper. La solution est la ligne que les liens ont déjà : chercher le commentaire parmi ceux du membre connecté.

## Un nouveau lien va à la dernière page {#order}

Le fil montre cinq liens par page, et le code ne dit jamais dans quel ordre. La base les donne alors comme elle les trouve : les plus vieux d'abord. J'ai lancé la requête du fil sur une table aux mêmes colonnes, avec douze liens :

| Page | Les liens comme ils sortent | Après la réparation |
| --- | --- | --- |
| 1 | 1, 2, 3, 4, 5 | 12, 11, 10, 9, 8 |
| 2 | 6, 7, 8, 9, 10 | 7, 6, 5, 4, 3 |
| 3 | 11, 12 | 2, 1 |

On partage un lien, on revient au fil, et il n'y est pas. Plus le site sert, plus un nouveau lien atterrit loin.

Partagez-en un ci-dessous, avec l'adresse déjà tapée. Changez ensuite l'ordre.

La réparation consiste à demander un ordre, dans les deux branches de `index` :

```ruby
@links = Link.order(created_at: :desc).paginate(:page => params[:page], :per_page => 5)
```

La recherche réserve une surprise semblable. Elle ne regarde que les titres : un mot qui se trouve dans la description ne donne rien.

## Une adresse est gardée comme on la tape {#address}

Le modèle n'a aucune règle sur l'adresse, et le formulaire utilise un simple champ de texte. Ce qu'un membre tape devient directement un lien dans la page :

| Ce qu'on tape | Où mène un clic, depuis la page du lien 3 |
| --- | --- |
| `https://example.com/page` | La bonne page |
| `example.com` | `/links/example.com`, dans linkshare : une erreur |
| Rien, et aucun fichier | La même page encore une fois |
| Une adresse qui commence par `javascript:` | Elle s'exécute comme du code, avec le compte de la personne qui a cliqué |

**Un lien sans https://**

```text
actors: Alice | Application Rails | Bob
Alice -> Application Rails: Partage `example.com`
Application Rails -> Application Rails: L'enregistre, sans vérification
Bob -> Application Rails: Ouvre la page du lien
Application Rails --> Bob: Un lien vers `example.com`
Bob -> Application Rails: Le navigateur demande `/links/example.com`
Application Rails --> Bob: Aucun lien n'a ce numéro
```

Une seule règle dans le modèle répond aux quatre rangées. L'adresse peut rester vide, parce qu'un fichier partagé n'en a pas :

```ruby
validates :url, format: { with: /\Ahttps?:\/\/\S+\z/i }, allow_blank: true
```

Les requêtes ci-dessus ont tourné dans SQLite, et les adresses suivent les règles d'un navigateur. Je n'ai pas exécuté les deux lignes de Ruby : il faudrait l'installation de 2015 décrite ci-dessous.

## La lancer aujourd'hui

C'est une archive d'outils de 2015 : Ruby 2.2.1, Rails 4.1.5, SQLite et un serveur Redis pour l'indicateur de présence. Il faudra un vieux Ruby dans un conteneur ou un gestionnaire de versions. Je n'ai pas exécuté ces commandes.

```bash
redis-server &
bundle install
bundle exec rake db:migrate
bundle exec rails server -p 8080 -b 0.0.0.0
```

L'administration se trouve à `/admin` et s'ouvre aux membres dont le champ `admin` est activé dans la base. En production, l'application attend les variables d'environnement `SECRET_KEY_BASE` et `REDISTOGO_URL`, selon une forme d'hébergement répandue à l'époque.

## Les accès nécessaires

| Elle utilise | Pour | À savoir |
| --- | --- | --- |
| Port 8080 | L'application Web | Celui du README |
| Redis, port 6379 | Savoir qui est en ligne | Local en développement |
| Le disque, `public/uploads` | Avatars et fichiers partagés | Servis publiquement, aucun type de fichier refusé |
| Embedly | Aperçus des liens | Le navigateur du visiteur contacte un tiers |
| Le courriel des membres | La signature sous chaque commentaire | Montré à tous les visiteurs, même non connectés. Le champ `name` existe et suffirait |

Ne la mettez pas telle quelle sur Internet. Ces versions de bibliothèques ne reçoivent plus de correctifs de sécurité depuis longtemps.

## Ce qu'elle enseigne

C'est un exemple compact de la façon dont une fonction sociale s'assemble : une relation entre deux modèles donne la propriété, une bibliothèque ajoute les votes, un script d'une autre entreprise dessine les aperçus. Les tests sont surtout ceux, vides, que Rails génère.


