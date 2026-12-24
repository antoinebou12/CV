# AuthLaravel : un laboratoire sur la connexion, les rôles et les sessions

> Un laboratoire Laravel et React pour un cours de sécurité : s'inscrire, se connecter avec un nombre d'essais limité et voir une page d'administration.

- Page HTML: https://antoineboucher.info/CV/blog/fr/projects/notes/authlaravel/
- Langue: fr
- Traduction (en): https://antoineboucher.info/CV/blog/projects/notes/authlaravel/index.md
- Publié: 2026-10-23
- Mis à jour: 2026-12-24
- Auteur: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Dépôt: https://github.com/antoinebou12/AuthLaravel
- Créé: 2023-04-08. Dernière activité: 2023-12-15
- Commits : 15. Étoiles : 1. Licence : -
- Langages : PHP 54%, TypeScript 35%, Blade 11%



## Un laboratoire de sécurité

C'est le laboratoire 5 du cours GTI619. L'énoncé, recopié dans le README, demande une application avec trois rôles (administrateur, préposé aux clients résidentiels, préposé aux clients d'affaires), des mots de passe sûrs, des sessions sûres et une protection contre les essais massifs.

Pensez à un immeuble. **L'authentification** est le contrôle du badge à l'entrée. **L'autorisation** décide des pièces que ce badge ouvre. **La session** est l'autocollant de visiteur qui évite de redemander le badge à chaque porte. Le projet sert à pratiquer les trois.

## Ce qui marche et ce qui ne marche pas

Le point de départ est Laravel Breeze, la trousse officielle de connexion, avec des pages React écrites en TypeScript et servies par Inertia. Le code y ajoute des rôles, une trace de chaque connexion et une limite d'essais.

| Fonction | État dans le code |
| --- | --- |
| Inscription, connexion, déconnexion, réinitialisation et changement de mot de passe | Présent |
| Vérification du courriel avant le tableau de bord | Présent |
| Page d'administration qui liste les comptes | Présent |
| Blocage après 5 échecs pour un courriel et une adresse | Présent |
| Listes des clients résidentiels et d'affaires | Non construites ; seuls les noms de rôles existent |
| Authentification à deux facteurs | Colonnes en base et un panneau, aucun code vérifié |
| Règles de mot de passe (majuscules, chiffres, symboles) | Écrites, mais pas appliquées |
| reCAPTCHA sur le formulaire d'inscription | Affiché dans la page, non vérifié par le serveur |

La ligne sur les mots de passe mérite un arrêt. Les réglages sont renvoyés comme une simple liste, alors que Laravel attend ici un objet de règle et ignore le reste. Seul son minimum par défaut de 8 caractères s'applique. Un réglage de sécurité peut avoir l'air correct et ne rien faire : il faut un test qui essaie un mot de passe faible.

## Se connecter

**Une demande de connexion**

```text
actors: Navigateur | Requête de connexion | Laravel Auth | Base
Navigateur -> Requête de connexion: Courriel et mot de passe
Requête de connexion -> Requête de connexion: Trop d'essais pour ce courriel et cette IP ?
Requête de connexion -> Base: Note essai, navigateur, système, IP
Requête de connexion -> Laravel Auth: Vérifie le mot de passe
Laravel Auth -> Base: Compare avec le hachage bcrypt
Laravel Auth --> Requête de connexion: Bon ou mauvais
Requête de connexion -> Base: Si bon : remet le compteur à zéro
Requête de connexion --> Navigateur: Nouvel ID de session, tableau de bord
```

Le nouvel identifiant de session compte. Sans lui, une personne qui aurait placé chez vous une session connue avant la connexion pourrait en profiter ensuite. Cette ruse s'appelle la fixation de session.

## Comment c'est construit

Laravel décide qui voit quoi, puis remet à React les données d'une page. Il n'y a pas d'API publique distincte entre les deux.

*Schéma : Chaque requête passe par les routes et les intergiciels avant d'atteindre un contrôleur ou une page.*

## Ralentir les essais répétés

On peut deviner un mot de passe en en essayant beaucoup. Cette méthode s'exécute avant chaque vérification.

[AuthLaravel/app/Http/Requests/Auth/LoginRequest.php](https://github.com/antoinebou12/AuthLaravel/blob/2ec4e5d4367341fa789c0027d17ecd43ba80cf01/AuthLaravel/app/Http/Requests/Auth/LoginRequest.php#L71-L101)

```php
public function ensureIsNotRateLimited(): void
{

    $user = User::where("email", $this->input('email'))->first();
    if (! RateLimiter::tooManyAttempts($this->throttleKey(), 5)) {
        // $user = User::where("email", $this->input('email'))->orWhere("username", $this->input('username'))->first();
        if ($user) {
            $user->login_attempts++;
            $user->browser = $this->getBrowser( $this->header('User-Agent') );
            $user->os = $this->getOS( $this->header('User-Agent') );
            $user->ip = $this->ip();
            $user->last_login = now();
            $user->save();
        }
        return;
    }
    if ($user) {
        $user->login_attempts++;
    }

    event(new Lockout($this));

    $seconds = RateLimiter::availableIn($this->throttleKey());

    throw ValidationException::withMessages([
        'email' => trans('auth.throttle', [
            'seconds' => $seconds,
            'minutes' => ceil($seconds / 60),
        ]),
    ]);
}
```

- Lignes 4 : Trouve le compte par courriel, pour y laisser une trace.
- Lignes 5 : Le limiteur compte les échecs par clé : le courriel saisi plus l'adresse du visiteur. Sous cinq, la demande continue.
- Lignes 7-13 : Chaque essai sur un compte connu note qui a frappé : navigateur, système, adresse et heure.
- Lignes 21 : Annonce un blocage, pour qu'un autre code puisse envoyer une alerte.
- Lignes 23-30 : Refuse en indiquant le nombre de secondes à attendre.

Essayez ci-dessous. Appuyez sur le premier bouton jusqu'à ce que la réponse change, puis sur celui du bon mot de passe. Ensuite, changez d'endroit, ou tapez le même courriel en majuscules.

Le compteur appartient à une paire : un courriel et une adresse. Un inconnu qui se fait bloquer dans un café ne bloque donc pas Noah à la maison. La même règle a un côté faible : une personne qui dispose de plusieurs adresses obtient cinq essais avec chacune.

Voici ce que voit une personne qui se trompe de mot de passe encore et encore, depuis un même ordinateur :

| Essai | Échecs déjà comptés | Réponse |
| --- | --- | --- |
| 1 à 5 | 0 à 4 | Mauvais mot de passe, et le compteur monte d'un cran |
| 6, même avec le bon mot de passe | 5 | Refusé avant de vérifier le mot de passe : « attendez 40 secondes » |
| 60 secondes après le premier échec | 0 | Le compteur est vide, cinq nouveaux essais |
| Une réussite | retour à 0 | Connexion ouverte |

Cinq essais par minute, c'est généreux pour une personne distraite. Pour un programme, c'est un mur : une liste de 10 000 mots de passe courants, qu'un ordinateur essaierait en quelques instants, demande maintenant environ 33 heures pour un seul compte. La limite ralentit les essais sans les arrêter. Voilà pourquoi elle va de pair avec de bonnes règles de mot de passe et un deuxième facteur.

Un détail : l'heure est enregistrée dans `last_login` même quand le mot de passe est mauvais. Cela note le dernier essai, ce qui n'est pas la même chose.

Un autre se joue avant le limiteur. Un courriel sans compte est refusé tout de suite, avec une réponse différente et sans toucher à un compteur. Un inconnu peut s'en servir pour savoir quels courriels sont inscrits : un vrai site donne donc la même réponse vague dans les deux cas. Le formulaire accepte aussi un nom d'utilisateur, mais je m'attends à ce que ce chemin échoue : le serveur exige toujours un courriel qui existe. Je l'ai lu dans le code, sans l'exécuter.

## Le lancer

L'application se trouve dans le sous-dossier `AuthLaravel/`. Il faut PHP 8.1 ou plus récent, Composer, Node et Docker. Les commandes suivent le README et les fichiers du projet ; je ne les ai pas exécutées pour cette page.

```bash
cd AuthLaravel
composer install
npm install
cp .env.example .env
./vendor/bin/sail up -d
./vendor/bin/sail artisan key:generate
./vendor/bin/sail artisan migrate --seed
npm run dev
```

Le script de données crée un compte de démonstration par rôle, tous avec le même mot de passe faible. Gardez cela sur votre machine.

## Les accès nécessaires

| Il utilise | Pour | À savoir |
| --- | --- | --- |
| Ports 80 et 5173 | Application et Vite | Définis par le fichier Compose de Sail |
| MariaDB et Redis | Comptes et services | Leurs ports sont aussi publiés, 3306 et 6379 |
| Mailpit, port 8025 | Lire les courriels envoyés par l'application | Une boîte de développement, rien ne sort de la machine |
| reCAPTCHA | Formulaire d'inscription | Un service de Google |

## Avant de le réutiliser

C'est un travail de cours, pas une base pour un vrai site. En plus des manques ci-dessus, il faudrait retirer le code de débogage, et la page d'administration ne devrait envoyer que les champs qu'elle montre.


