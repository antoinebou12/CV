# TCH099 : une petite application web pour comprendre un projet d'équipe

> Matériel pour le cours TCH099 : une application PHP avec son routeur, une API de connexion, un client Android, Docker et un guide de déploiement Azure.

- Page HTML: https://antoineboucher.info/CV/blog/fr/projects/notes/tch099/
- Langue: fr
- Traduction (en): https://antoineboucher.info/CV/blog/projects/notes/tch099/index.md
- Publié: 2026-10-23
- Mis à jour: 2026-12-25
- Auteur: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Dépôt: https://github.com/antoinebou12/TCH099
- Créé: 2024-07-19. Dernière activité: 2025-04-10
- Commits : 150. Étoiles : 1. Licence : MIT
- Langages : HTML 30%, PHP 24%, Java 24%, Jupyter Notebook 9%, Shell 7%, Python 4%



## Un projet complet assez petit pour se lire

Un premier projet d'équipe a beaucoup de pièces mobiles : des pages web, un serveur, une base de données, une application mobile et un endroit où mettre le tout en ligne. Lire un gros cadriciel ne montre pas comment elles s'emboîtent. Cette démo est petite exprès. On peut suivre une connexion, du bouton jusqu'à la ligne dans la base, et retour.

Je l'ai écrite comme matériel pour le cours TCH099. L'application offre l'inscription, la connexion et la déconnexion, une page « hello world » qui salue la personne connectée, une page d'image au hasard et une liste des comptes pour l'administration. Une application Android parle à la même API. Un [site de documentation](https://antoinebou12.github.io/TCH099/), en français, guide une équipe étudiante : récits utilisateur, API, outils de développement du navigateur, Android Studio et étapes dans le portail Azure.

*Schéma : Deux clients, un routeur. Tout ce qui touche aux données passe par les mêmes quelques fichiers PHP.*

## Les pièces

| Dossier ou fichier | Rôle |
| --- | --- |
| `routes.php` | Une ligne par route, comme `post('/api/login', 'api/login.php')` |
| `router.php` | Associe la requête à une route |
| `frontend/pages/` | Pages HTML statiques qui appellent l'API avec `fetch` |
| `api/` | Un script par action ; aides communes dans `api/utils/utils.php` |
| `db/` | Fichiers SQL qui créent la table `Clients` et script Python qui les exécute |
| `MyMobileApp/` | Projet Android Studio, avec OkHttp qui garde le témoin de session |

## Une connexion, étape par étape

**Se connecter**

```text
actors: Navigateur | Routeur | login.php | Base
Navigateur -> Routeur: `POST /api/login` avec nom et mot de passe
Routeur -> login.php: La première route qui correspond l'inclut
login.php -> Base: Cherche la personne par son nom
Base --> login.php: Empreinte du mot de passe et rôle
login.php -> login.php: `password_verify()`
login.php -> login.php: Garde nom, courriel et rôle en session
login.php --> Navigateur: JSON avec état et redirection
Navigateur -> Routeur: `GET /admin`
Routeur --> Navigateur: Page admin, ou 403 sinon
```

Le serveur se souvient de vous grâce à une session : il garde une fiche de son côté et remet au navigateur un témoin (cookie) portant le numéro de la fiche. L'application Android doit aussi conserver ce témoin, sinon elle serait une inconnue à chaque appel.

## Un routeur en vingt lignes

Un cadriciel cache normalement ceci. Ici, on le voit : on coupe l'adresse à chaque `/` et on compare les morceaux.

[router.php](https://github.com/antoinebou12/TCH099/blob/a7323c88b2ae6c12d89ef685c6a4cf4325218afc/router.php#L94-L115)

```php
    if (count($route_parts) != count($request_url_parts)) {
        return;
    }

    $parameters = [];
    for ($__i__ = 0; $__i__ < count($route_parts); $__i__++) {
        $route_part = $route_parts[$__i__];
        if (preg_match("/^[$]/", $route_part)) {
            $route_part = ltrim($route_part, '$');
            array_push($parameters, $request_url_parts[$__i__]);
            $$route_part = $request_url_parts[$__i__];
        } else if ($route_parts[$__i__] != $request_url_parts[$__i__]) {
            return;
        }
    }
    if (is_callable($callback)) {
        call_user_func_array($callback, $parameters);
        exit();
    }
    include_once __DIR__ . "/$path_to_include";
    exit();
}
```

- Lignes 1-3 : Nombre de morceaux différent : cette route ne peut pas correspondre, on essaie la suivante.
- Lignes 5-6 : On parcourt les morceaux un à un.
- Lignes 8-11 : Un morceau qui commence par `$` est un emplacement variable. `$$route_part` crée une variable PHP de ce nom : `$langue` reçoit `es`.
- Lignes 12-13 : Un morceau fixe différent met fin à l'essai.
- Lignes 16-19 : La route peut pointer vers une fonction, utilisée pour le contrôle admin.
- Lignes 20-21 : Sinon on inclut le fichier et on s'arrête. La première correspondance gagne.

Suivons une adresse. Le navigateur demande `/api/hello-world/es`, soit trois morceaux : `api`, `hello-world`, `es`. Les routes sont essayées de haut en bas :

| Route dans `routes.php` | Comparaison | Résultat |
| --- | --- | --- |
| `/home` | 1 morceau contre 3 | Route suivante |
| `/api/clients` | 2 morceaux contre 3 | Route suivante |
| `/api/hello-world/$langue` | `api` = `api`, `hello-world` = `hello-world`, `$langue` prend `es` | Exécute `api/hello-world.php` |

Il y a un petit piège à la fin, parfait pour une première séance de débogage. Quand la page demande avec `GET`, le script redéfinit `$langue` à partir de `?langue=` dans l'adresse, et se rabat sur `fr` s'il est absent. `/api/hello-world/es` répond donc « Bonjour le monde ». Le routeur a fait son travail, et le fichier suivant l'a défait.

Tapez une adresse et suivez-la. Commencez par le piège, puis ajoutez `?langue=es` à la fin.

Essayez aussi `/login` en `POST`. La page existe, mais seulement pour `GET` : le routeur finit donc sur la page 404. Un cadriciel plus complet répondrait 405, « méthode non permise », ce qui dit quoi changer.

## Vérifier un mot de passe sans le conserver

[api/utils/utils.php](https://github.com/antoinebou12/TCH099/blob/a7323c88b2ae6c12d89ef685c6a4cf4325218afc/api/utils/utils.php#L4-L23)

```php
function loginUser($username, $password) {
    $pdo = $GLOBALS['pdo'];
    $stmt = $pdo->prepare('SELECT * FROM Clients WHERE username = ?');
    $stmt->execute([$username]);
    $user = $stmt->fetch();

    if ($user && password_verify($password, $user['password'])) {
        if (session_status() == PHP_SESSION_NONE) {
            session_start();
        }
        $_SESSION['user_loggedin'] = $user['id'];
        $_SESSION['user_details'] = [
            'username' => $user['username'],
            'email' => $user['email'],
            'role' => $user['role']
        ];
        return true;
    }
    return false;
}
```

- Lignes 3-4 : Une requête préparée : le nom est envoyé à part du SQL, il ne peut donc pas modifier la requête.
- Lignes 7 : La base garde une empreinte à sens unique. `password_verify` compare le mot de passe saisi à celle-ci.
- Lignes 11-17 : Ce que le serveur retient pour les requêtes suivantes. Le rôle décide qui voit la page admin.

## Lancer avec Docker

Ces commandes viennent du README ; je ne les ai pas relancées pour cette page. Créez un `.env` avec les variables indiquées dans le README, puis :

```bash
docker compose up -d --build
cd db
python3 -m pip install mysql-connector-python python-dotenv
python3 db.py
```

Trois conteneurs démarrent : l'application au port 8001, MariaDB au 3306 et phpMyAdmin au 8060. Ouvrez `http://localhost:8001`.

## Mettre en ligne

*Schéma : Un envoi sur main publie deux choses : l'application sur Azure et le guide sur GitHub Pages.*

Sur Azure App Service, nginx sert les vrais fichiers et envoie toute autre adresse à `routes.php`. Dans Docker, Apache fait le même travail avec `.htaccess` et `router.php`. Le centre de déploiement du portail relie le dépôt à l'application web :

![Centre de déploiement Azure de l'application du cours, lié à la branche main du dépôt GitHub, avec GitHub Actions comme fournisseur de build et PHP 8.2](https://antoineboucher.info/CV/blog/projects/notes/tch099/images/azure-deployment-center.png "Tiré du guide du dépôt : source GitHub, branche main, build par GitHub Actions, PHP 8.2.")

## Accès et précautions

| Il utilise | Pour | À savoir |
| --- | --- | --- |
| Les ports 8001, 3306, 8060 | Les conteneurs locaux | Les mots de passe d'exemple servent seulement sur votre machine |
| Un compte Azure étudiant | L'hébergement | Le flux de travail se connecte avec des secrets gardés dans GitHub |
| Une base MariaDB ou MySQL | Les comptes | Une table `Clients` |
| Une API externe d'images de chats | La page d'image au hasard | Demande Internet |

N'exposez pas cette démo au public telle quelle.

## De bons exercices : ce qu'il faut corriger

La lecture du code révèle de vraies erreurs, utiles à discuter en classe :

- `config.php` affiche « Database connection successful. » à chaque requête, avant le JSON. Les pages appellent `response.json()`, qui ne peut pas lire cela.
- `config.php` a les réglages locaux de la base écrits en dur et ignore les variables d'environnement.
- C'est au serveur de décider des rôles, sans jamais les lire dans un formulaire.
- Une liste devrait sélectionner seulement les colonnes que sa page affiche, jamais des lignes entières.
- Les erreurs PHP vont dans un journal, pas dans la page, et une API devrait nommer les sites qui peuvent l'appeler.
- Les aides CSRF, qui bloquent les formulaires forgés, existent, mais il reste à les appeler.
- L'exemple « ajouter une route » du README utilise un format en tableau que le routeur ne possède pas.

J'ai repéré ces points à la lecture ; je ne les ai pas testés sur un serveur en marche.

## Sources {#sources}

- [Site de documentation](https://antoinebou12.github.io/TCH099/)
- [README](https://github.com/antoinebou12/TCH099/blob/main/README.md)
- [`router.php`](https://github.com/antoinebou12/TCH099/blob/main/router.php)
- [`api/utils/utils.php`](https://github.com/antoinebou12/TCH099/blob/main/api/utils/utils.php)
- [`docker-compose.yml`](https://github.com/antoinebou12/TCH099/blob/main/docker-compose.yml)


