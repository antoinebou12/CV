# marketwatch : gérer un portefeuille virtuel en Python

> Une bibliothèque Python qui joue au jeu boursier de MarketWatch à votre place : lire un cours, passer un ordre virtuel et suivre son portefeuille.

- Page HTML: https://antoineboucher.info/CV/blog/fr/projects/notes/marketwatch/
- Langue: fr
- Traduction (en): https://antoineboucher.info/CV/blog/projects/notes/marketwatch/index.md
- Publié: 2026-10-23
- Mis à jour: 2026-12-24
- Auteur: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Dépôt: https://github.com/antoinebou12/marketwatch
- Créé: 2023-03-23. Dernière activité: 2026-03-03 (archivé)
- Commits : 239. Étoiles : 20. Licence : Apache-2.0
- Langages : Python 78%, Jupyter Notebook 13%, Jinja 8%, Dockerfile 1%



## Pourquoi ce projet

MarketWatch propose un jeu gratuit où l'on achète de vraies actions avec de l'argent fictif. Il n'a pas d'API publique : pour tester une idée, il faut cliquer dans le site à chaque ordre.

Cette bibliothèque clique à votre place. Vous écrivez `buy(partie, "AAPL", 100)` ; elle ouvre les bonnes pages, remplit l'ordre et l'envoie. Le jeu devient un endroit sans risque pour essayer une stratégie automatique sur de vrais cours.

## Ce qui marche aujourd'hui

Le site a depuis ajouté un captcha à sa page de connexion. La bibliothèque ne peut pas le passer, et ne doit pas le faire. J'ai donc archivé le projet en mars 2026.

| Fonction | Sans connexion | État |
| --- | --- | --- |
| Lire le cours d'une action | Oui | Fonctionne, selon le README |
| Parties, portefeuille, classement, réglages | Non | Bloqué par le captcha |
| Acheter, vendre, vendre à découvert, racheter, annuler | Non | Bloqué par le captcha |
| Listes de suivi | Non | Bloqué par le captcha |

Le code reste utile pour voir comment écrire un client pour un site sans API, et ce qui peut mal tourner.

## D'une ligne de Python à un ordre

Voici ce que fait `buy()` quand la session est valide. L'étape à retenir est la troisième : l'ordre a besoin de deux identifiants qui n'existent que dans le formulaire HTML de la page.

**Passer un ordre virtuel**

```text
actors: Votre script | marketwatch | Page du jeu | API d'ordres
Votre script -> marketwatch: `buy(partie, "AAPL", 100)`
marketwatch -> Page du jeu: Demande la page de l'action
Page du jeu --> marketwatch: HTML avec l'identifiant interne de l'action
marketwatch -> Page du jeu: Ouvre le formulaire d'ordre pour cette action
Page du jeu --> marketwatch: Un formulaire qui contient deux clés
marketwatch -> marketwatch: Lit les deux clés et prépare l'ordre
marketwatch -> API d'ordres: Envoie l'ordre en JSON
API d'ordres --> marketwatch: État de l'ordre
marketwatch --> Votre script: Cet état, ou une `MarketWatchException`
```

## Comment c'est construit

Une seule classe, `MarketWatch`, garde la session et fait tout le travail. Le reste la rend plus agréable : `MarketWatchGame` retient la partie en cours, les schémas nomment les types d'ordres, et une petite application web présente les mêmes appels en cartes HTML.

*Schéma : La bibliothèque au centre, ce qui l'appelle à gauche, et les pages de MarketWatch qu'elle lit à droite.*

## Lire un formulaire comme un navigateur

C'est le cœur de la bibliothèque. Elle demande une page faite pour des humains, y trouve le formulaire et réutilise ses valeurs cachées.

[marketwatch/__init__.py](https://github.com/antoinebou12/marketwatch/blob/9a8bd76c464501f249aff141f1e105e7345155c6/marketwatch/__init__.py#L1229-L1256)

```python
ticker_uid = self._get_ticker_uid(ticker)
response = self.session.post(
    f"https://www.marketwatch.com/games/{game_id}/tradeorder?chartingSymbol={ticker_uid}"
)
if response.status_code != 200:
    raise MarketWatchException("Error while getting search")
    # Parse form payload

soup = BeautifulSoup(response.text, "html.parser")
form = soup.findAll("form")[0]
# with form payload
payload = {
    "djid": form["data-djkey"],
    "ledgerId": form["data-pub"],
    "tradeType": orderType.value,
    "shares": shares,
    "expiresEndOfDay": term == Term.DAY,
    "orderType": priceType.value,
}

if priceType in [PriceType.LIMIT, PriceType.STOP]:
    payload["limitStopPrice"] = str(price)

return self._submit(
    game_id=game_id,
    payload=payload,
)
```

- Lignes 1 : Le jeu n'utilise pas « AAPL ». Il a son propre identifiant pour chaque action, caché dans le graphique de sa page.
- Lignes 2-6 : Ouvre la même fenêtre d'ordre que celle du joueur. Toute réponse anormale s'arrête ici avec une erreur claire.
- Lignes 9-10 : Prend le premier formulaire de la page. C'est la partie fragile : si le site déplace ses formulaires, la bibliothèque casse.
- Lignes 12-14 : Les deux clés que le site attend en retour. `ledgerId` indique à quel compte de joueur l'ordre appartient.
- Lignes 15-18 : L'ordre lui-même. Des énumérations comme `OrderType.BUY` évitent les fautes de frappe dans les valeurs.
- Lignes 21-22 : Seuls les ordres à cours limité et stop portent un prix. Un ordre au marché ne doit pas en envoyer.
- Lignes 24-27 : Envoie l'ordre terminé à l'adresse d'échange et renvoie l'état reçu.

### Limite ou stop ?

Ces deux mots se confondent facilement. Gardez le même prix, passez de l'un à l'autre et déplacez le cours.

Pour un achat, une limite attend que le cours descende à votre prix, et un stop attend qu'il y monte. Dans le message, un seul mot distingue les deux ordres. Si vous les confondez, vous achetez au mauvais moment.

## Ce qui revient

Une page faite pour des humains rend du texte fait pour des humains, et la bibliothèque le transmet presque tel quel. `get_price("AAPL")` renvoie la phrase `AAPL : $137.00`, et non le nombre 137. Les deux carnets de stratégie du dépôt ont besoin d'une expression régulière pour en ressortir le nombre.

Une ligne du portefeuille ressemble à ceci, avec l'exemple écrit dans le code :

| Clé | Valeur |
| --- | --- |
| `ticker`, `quantity` | `AAPL`, `200 Shares` |
| `price`, `price_gain` | `$160.25`, `1.32` |
| `value` | `$32,050.00` |

Le calcul se vérifie à la main : 200 × 160,25 = 32 050. Un script doit d'abord enlever le mot, le signe de dollar et la virgule. Un client destiné aux scripts leur rend un meilleur service en renvoyant un nombre.

Trois erreurs se rencontrent vite. La liste `portfolio_allocation` revient toujours vide, parce que le code efface la variable juste avant de la lire. Et les carnets appellent `short_sell` et `cover_short`, alors que la bibliothèque les nomme `short` et `cover`. La troisième est la pire, parce que rien n'échoue : avec `MarketWatchGame`, `game.buy("AAPL", 100, "limit", price=130)` envoie un ordre au marché. La classe passe le mot « limit » là où `buy()` attend la durée : le type d'ordre garde sa valeur par défaut, et le prix est ignoré.

## Installer et lancer

Il faut Python et `pip`. Lire un cours ne demande aucun compte.

```bash
pip install marketwatch
```

```python
from marketwatch import MarketWatch

market = MarketWatch(email="", password="", skip_login=True)
print(market.get_price("AAPL"))
```

Ces lignes viennent du README du projet ; je ne les ai pas relancées pour cette page. Si le site change sa mise en page, `get_price` répond par une `MarketWatchException`.

## Héberger le serveur de cartes

Le dossier `api` contient une petite application FastAPI qui affiche une partie, un portefeuille, un classement ou une liste de suivi sous forme de carte HTML, à placer dans une autre page. Un Dockerfile et un fichier Compose sont fournis.

Le navigateur demande un nom et un mot de passe : ce sont ceux de MarketWatch, et le serveur s'en sert pour se connecter à chaque demande. Placez-le donc derrière HTTPS, et attendez-vous à ce que le captcha l'arrête aussi.

## Les accès nécessaires

| Il utilise | Pour | À savoir |
| --- | --- | --- |
| Votre courriel et mot de passe MarketWatch | Tout ce qui touche aux parties | Envoyés à la connexion du site. Le projet les lit dans un fichier `.env`, donc hors du script |
| Le réseau | Chaque appel | Il lit des pages publiques de marketwatch.com. Un proxy est possible |
| Les mêmes courriel et mot de passe | Le serveur de cartes | Saisis dans le navigateur puis transmis. Jamais en HTTP simple |

Il ne manipule que de l'argent fictif. Aucun courtier, aucune banque.

## Ce que je ferais autrement

Lire les pages d'un site, c'est lui laisser les commandes. Une classe CSS renommée suffisait à casser une fonction, et un captcha a mis fin au projet. Aujourd'hui, je garderais quelques vraies pages comme données de test : le test échouerait le jour où le site change, au lieu du script d'un utilisateur.


