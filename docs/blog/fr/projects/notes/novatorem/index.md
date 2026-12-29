# novatorem : la chanson que j'écoute, en image

> Un petit service Web qui dessine votre morceau Spotify ou Last.fm du moment en carte animée à placer dans un profil GitHub.

- Page HTML: https://antoineboucher.info/CV/blog/fr/projects/notes/novatorem/
- Langue: fr
- Traduction (en): https://antoineboucher.info/CV/blog/projects/notes/novatorem/index.md
- Publié: 2026-10-23
- Mis à jour: 2026-12-29
- Auteur: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Dépôt: https://github.com/antoinebou12/novatorem
- Créé: 2020-09-07. Dernière activité: 2026-09-03. Fork de novatorem/novatorem
- Commits : 141. Étoiles : 1. Licence : Unlicense
- Langages : Python 82%, Jinja 16%, HTML 2%



## Une image vivante sur une page fixe

Un profil GitHub est un fichier Markdown. Il ne peut pas exécuter de code. Il peut afficher une image, et rien n'oblige cette image à être toujours la même. novatorem est un petit serveur qui répond à une demande d'image par une carte fraîchement dessinée : pochette, titre, artiste et barres d'égaliseur en mouvement. Mon profil s'en sert, à [cette adresse](https://novatorem-antoinebou13.vercel.app/api/spotify).

## Qui a fait quoi

C'est un fork de [novatorem/novatorem](https://github.com/novatorem/novatorem), écrit surtout par Andrew Novac avec des contributions d'autres personnes, dont AlexandrosAlexiou, Ethan Shoham et Lloyd Owen. La carte, les gabarits, les clients Spotify et Last.fm et la redirection viennent d'eux.

Mes changements gardent ma copie en marche :

- un message clair quand le jeton de renouvellement Spotify est expiré, au lieu d'une image brisée ;
- un repli sur Last.fm en attendant ;
- des scripts pour renouveler le jeton et l'envoyer à Vercel sans l'afficher ;
- la version de Node exigée par Vercel, le README et les règles qui écartent les fichiers secrets.

## De la demande à la carte

**Dessiner la carte**

```text
actors: Page de profil | Application Flask | Spotify | Last.fm
Page de profil -> Application Flask: Demande l'image
Application Flask -> Spotify: Échange le jeton contre un accès
Application Flask -> Spotify: Qu'est-ce qui joue ?
Spotify --> Application Flask: Le morceau, ou un récent
Application Flask -> Last.fm: Seulement si Spotify refuse la connexion
Application Flask -> Application Flask: Tire les couleurs de la pochette
Application Flask --> Page de profil: Une carte SVG, en cache une seconde
```

Le **SVG** est une image écrite en texte : formes, lettres et CSS. Voilà pourquoi un serveur peut en fabriquer une avec un gabarit, et pourquoi les barres bougent sans vidéo. Chaque barre est un rectangle dont l'animation commence à un moment légèrement différent : la rangée semble vivante. Les couleurs viennent de la pochette.

## Dans une vraie réponse {#inside}

J'ai demandé une carte à ma propre copie le 24 décembre 2026 et j'ai lu ce qu'elle a renvoyé.

![Une large carte sombre : une pochette carrée à gauche, un titre et un artiste à droite, et une rangée de barres colorées dessous](https://antoineboucher.info/CV/blog/projects/notes/novatorem/images/card.webp "La carte envoyée par mon serveur, avec un titre, un artiste et une pochette inventés à la place des vrais.")

Les barres sont 80 petites formes, et chacune a sa propre ligne de CSS. Voici les trois premières :

```css
.bar:nth-child(1) { animation-duration: 559ms, 45000ms; animation-delay: -3ms, -0ms; }
.bar:nth-child(2) { animation-duration: 548ms, 45000ms; animation-delay: -6ms, -562ms; }
.bar:nth-child(3) { animation-duration: 558ms, 45000ms; animation-delay: -9ms, -1125ms; }
```

La première paire de nombres règle le rebond. Le serveur en fait varier la durée au hasard, de 10 % au plus, et les voisines finissent par se décaler. La deuxième paire est une lente promenade dans les quatre couleurs de la pochette, longue de 45 secondes, que chaque barre commence un peu plus loin. Un délai négatif veut dire « comme si c'était déjà commencé » : rien n'attend quand l'image apparaît.

Le code suivrait le tempo de la chanson si Spotify le lui donnait. Dans cette réponse, le battement était de 500 millisecondes et l'énergie de 0,6, exactement les valeurs que le code prend quand il n'en a pas.

Voici ce que feraient les barres avec un vrai tempo. Réglez votre chanson, puis arrêtez ou relancez le mouvement avec le bouton.

L'énergie change la vitesse, pas la hauteur. Une chanson intense rebondit une fois par battement, et une chanson calme prend jusqu'à un battement et demi pour en faire autant.

La réponse complète fait 155 273 caractères, dont 76 % pour la pochette, écrite deux fois dans l'image : une fois nette, une fois pour un arrière-plan flou que cette version de la carte cache. La pochette doit voyager à l'intérieur, parce qu'un navigateur ne laisse pas un SVG utilisé comme image aller chercher d'autres fichiers.

Un **jeton de renouvellement** est une clé durable qui permet au serveur d'obtenir un accès court sans que vous vous reconnectiez. Selon les notes du dépôt, Spotify y met maintenant fin après six mois.

## Comment c'est construit

*Schéma : Une seule route dessine la carte ; les deux services de musique sont interchangeables derrière elle.*

## Rester debout quand une clé expire

Cette fonction est la partie que j'ai ajoutée au trajet de la demande.

[api/orchestrator.py](https://github.com/antoinebou12/novatorem/blob/5496fe08e19da0da1042236b2600e77b6df39f5d/api/orchestrator.py#L562-L584)

```python
def get_now_playing() -> dict[str, Any]:
    """
    Fetch now-playing data from the preferred service.

    Prefers Spotify when configured. If Spotify authentication fails and
    Last.fm is also configured, falls back to Last.fm so the widget stays up
    while a refresh token is renewed.
    """
    from . import lastfm, spotify
    from .exceptions import AuthenticationError

    if spotify.is_configured():
        try:
            return spotify.get_now_playing()
        except AuthenticationError:
            if lastfm.is_configured():
                return lastfm.get_now_playing()
            raise

    if lastfm.is_configured():
        return lastfm.get_now_playing()

    raise ServiceNotConfiguredError()
```

- Lignes 9-10 : Importés dans la fonction : chaque service n'est chargé qu'au besoin.
- Lignes 12-14 : Spotify passe en premier dès qu'il est configuré.
- Lignes 15-18 : Si la connexion échoue et que Last.fm est prêt, on l'utilise. Sinon l'erreur remonte, pour que la carte dise ce qui ne va pas.
- Lignes 20-23 : Sans Spotify, on prend Last.fm. Sans aucun des deux, on le dit.

Seules les erreurs de connexion au compte déclenchent le repli. Une panne ailleurs donne toujours une carte d'erreur.

## Ce que montre la carte, cas par cas {#cases}

J'ai lancé le serveur sur mon ordinateur, avec des réponses inventées à la place de Spotify et de Last.fm, et je lui ai demandé une carte dans chaque situation :

| Ce qui arrive | Avec Spotify seulement | Avec Last.fm en plus |
| --- | --- | --- |
| Une chanson joue | La chanson | La chanson |
| Rien ne joue | Une des dix dernières, au hasard | Pareil |
| Rien ne joue, et l'historique est vide | **Aucune image** | Pareil |
| Le jeton de renouvellement est expiré | Un message qui dit comment le renouveler | La chanson de Last.fm |
| Spotify est injoignable à la connexion | Un message | La chanson de Last.fm |
| Spotify répond « erreur 500 » | Un message | Le même message |

Deux de ces cas m'ont surpris. Quand rien ne joue, la carte ne montre pas la dernière chanson, mais n'importe laquelle des dix dernières : 40 demandes m'ont donné 10 chansons différentes. Ajoutez `show_status=true` à l'adresse et la carte dit « Recently played », ce qui la rend honnête.

L'historique vide est un vrai trou. Le serveur prépare un message, « No tracks available », puis l'envoie avec le code 204. Ce code veut dire « il n'y a pas de contenu » : le message se perd en route et le navigateur montre une image brisée. Le code 200 le laisserait passer. Le jeton expiré part avec le code 401, et celui-là, un navigateur l'affiche quand même.

## Le lancer ou l'héberger

Copiez `.env.example` vers `.env`, remplissez l'un des deux services, puis :

```bash
python start.py
```

Le script crée un environnement virtuel, installe les dépendances et ouvre un aperçu à `http://127.0.0.1:5000/preview`. Pour l'héberger, ce fork se déploie sur Vercel, où `/api/spotify` mène à l'application. Il y a aussi un `Procfile` et un Dockerfile. La version du Dockerfile ne démarre pas : j'ai chargé l'application comme il le fait, et Python s'est arrêté avec `attempted relative import with no known parent package`. Il copie le contenu de `api/` au lieu du dossier. Le `Procfile` nomme l'application `api.orchestrator:app`, et de cette façon elle se charge.

Les couleurs et la mise en page se règlent dans l'adresse : `background_color`, `border_color`, `background_type`, `show_status` et `compact`.

## Les accès nécessaires

| Il utilise | Pour | À savoir |
| --- | --- | --- |
| Identifiant, secret et jeton Spotify | Lire votre écoute | Permissions : morceau en cours et écoutes récentes |
| Clé d'API et nom d'utilisateur Last.fm | L'autre source | Lecture seulement |
| Ports 5000 et 8000 | Serveur local et retour de connexion | Spotify exige `127.0.0.1`, pas `localhost` |
| Un projet Vercel | Hébergement | Les clés vont dans des variables d'environnement, jamais dans le code |

## Les limites

La carte est publique : quiconque a l'adresse voit ce que vous écoutez. Les caches d'images, comme celui de GitHub, peuvent aussi mettre la carte en retard sur votre musique.

Deux réglages méritent un changement avant d'héberger une copie :

- **La vérification du certificat est coupée.** Chaque appel à Spotify se fait avec `verify=False`, y compris celui qui porte votre secret et votre jeton de renouvellement. Le trafic reste chiffré, mais rien ne prouve que Spotify est au bout. Il suffit de retirer cette option.
- **L'aperçu local est ouvert à votre réseau.** Il écoute sur toutes les adresses de votre ordinateur, avec le mode de débogage de Flask. Servez-vous-en sur un réseau de confiance.


