# novatorem : la chanson que j'écoute, en image

> Un petit service Web qui dessine votre morceau Spotify ou Last.fm du moment en carte animée à placer dans un profil GitHub.

- Page HTML: https://antoineboucher.info/CV/blog/fr/projects/notes/novatorem/
- Langue: fr
- Traduction (en): https://antoineboucher.info/CV/blog/projects/notes/novatorem/index.md
- Publié: 2026-10-23
- Mis à jour: 2026-12-23
- Auteur: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Dépôt: https://github.com/antoinebou12/novatorem
- Créé: 2020-09-07. Dernière activité: 2026-09-03. Fork de novatorem/novatorem
- Commits : 141. Étoiles : 1. Licence : Unlicense
- Langages : Python 82%, Jinja 16%, HTML 2%



## Une image vivante sur une page fixe

Un profil GitHub est un fichier Markdown. Il ne peut pas exécuter de code. Il peut afficher une image, et rien n'oblige cette image à être toujours la même. novatorem est un petit serveur qui répond à une demande d'image par une carte fraîchement dessinée : pochette, titre, artiste et barres d'égaliseur en mouvement. Mon profil s'en sert, à [cette adresse](https://novatorem-antoinebou13.vercel.app/api/spotify).

## Qui a fait quoi

C'est un fork de [novatorem/novatorem](https://github.com/novatorem/novatorem), écrit surtout par Andrew Novac avec des contributions d'autres personnes, dont AlexandrosAlexiou, Ethan Shoham et Lloyd Owen. La carte, les gabarits, les clients Spotify et Last.fm et la redirection viennent d'eux.

Mes changements gardent ma copie en marche :

- un message clair quand le jeton de renouvellement Spotify est expiré, au lieu d'une image brisée ;
- un repli sur Last.fm en attendant ;
- des scripts pour renouveler le jeton et l'envoyer à Vercel sans l'afficher ;
- la version de Node exigée par Vercel, le README et les règles qui écartent les fichiers secrets.

## De la demande à la carte

**Dessiner la carte**

```text
actors: Page de profil | Application Flask | Spotify | Last.fm
Page de profil -> Application Flask: Demande l'image
Application Flask -> Spotify: Échange le jeton contre un accès
Application Flask -> Spotify: Qu'est-ce qui joue ?
Spotify --> Application Flask: Le morceau, ou le dernier écouté
Application Flask -> Last.fm: Seulement si Spotify refuse la connexion
Application Flask -> Application Flask: Tire les couleurs de la pochette
Application Flask --> Page de profil: Une carte SVG, en cache une seconde
```

Le **SVG** est une image écrite en texte : formes, lettres et CSS. Voilà pourquoi un serveur peut en fabriquer une avec un gabarit, et pourquoi les barres bougent sans vidéo. Chaque barre est un rectangle dont l'animation commence à un moment légèrement différent : la rangée semble vivante. Les couleurs viennent de la pochette.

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

- Lignes 9-10 : Importés dans la fonction : chaque service n'est chargé qu'au besoin.
- Lignes 12-14 : Spotify passe en premier dès qu'il est configuré.
- Lignes 15-18 : Si la connexion échoue et que Last.fm est prêt, on l'utilise. Sinon l'erreur remonte, pour que la carte dise ce qui ne va pas.
- Lignes 20-23 : Sans Spotify, on prend Last.fm. Sans aucun des deux, on le dit.

Seules les erreurs de connexion déclenchent le repli. Une panne réseau ailleurs donne toujours une carte d'erreur.

## Le lancer ou l'héberger

Copiez `.env.example` vers `.env`, remplissez l'un des deux services, puis :

```bash
python start.py
```

Le script crée un environnement virtuel, installe les dépendances et ouvre un aperçu à `http://127.0.0.1:5000/preview`. Pour l'héberger, ce fork se déploie sur Vercel, où `/api/spotify` mène à l'application. Il y a aussi un `Procfile` et un Dockerfile ; à la lecture du code, la commande de démarrage du Dockerfile ne convient pas aux importations relatives du paquet, attendez-vous à la corriger. Ces étapes viennent du dépôt ; je ne les ai pas exécutées.

Les couleurs et la mise en page se règlent dans l'adresse : `background_color`, `border_color`, `background_type`, `show_status` et `compact`.

## Les accès nécessaires

| Il utilise | Pour | À savoir |
| --- | --- | --- |
| Identifiant, secret et jeton Spotify | Lire votre écoute | Permissions : morceau en cours et écoutes récentes |
| Clé d'API et nom d'utilisateur Last.fm | L'autre source | Lecture seulement |
| Ports 5000 et 8000 | Serveur local et retour de connexion | Spotify exige `127.0.0.1`, pas `localhost` |
| Un projet Vercel | Hébergement | Les clés vont dans des variables d'environnement, jamais dans le code |

## Les limites

La carte est publique : quiconque a l'adresse voit ce que vous écoutez. Les caches d'images, comme celui de GitHub, peuvent aussi mettre la carte en retard sur votre musique.


