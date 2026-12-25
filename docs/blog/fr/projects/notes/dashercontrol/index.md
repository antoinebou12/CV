# DasherControl : un tableau de bord maison en Rust et Vue

> Un tableau de bord auto-hébergé où l'on dispose applications web, raccourcis et un petit panneau Docker sur une grille, pour un serveur à la maison.

- Page HTML: https://antoineboucher.info/CV/blog/fr/projects/notes/dashercontrol/
- Langue: fr
- Traduction (en): https://antoineboucher.info/CV/blog/projects/notes/dashercontrol/index.md
- Publié: 2026-10-23
- Mis à jour: 2026-12-25
- Auteur: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Dépôt: https://github.com/antoinebou12/DasherControl
- Créé: 2021-03-10. Dernière activité: 2026-05-22
- Commits : 131. Étoiles : 8. Licence : MIT
- Langages : Rust 47%, Vue 44%, JavaScript 4%, Shell 3%, Dockerfile 2%



## Dix onglets, une page

Un serveur maison accumule vite les applications web : un serveur multimédia, un gestionnaire de téléchargements, un gestionnaire de conteneurs. Chacune occupe un onglet. Le README dit le but simplement : les voir sur un seul tableau de bord au lieu d'ouvrir dix onglets, et garder les tâches du quotidien à un clic.

DasherControl est une page faite de tuiles, un peu comme les gadgets de bureau de Windows Vista. Chaque tuile, appelée applet, se déplace et se redimensionne, et la disposition est enregistrée en base de données sous votre compte.

![Quatre tuiles côte à côte sur la grille de DasherControl : le jeu 2048, un éditeur de texte, un outil de recherche et un gestionnaire de téléchargements qui demande son mot de passe](https://antoineboucher.info/CV/blog/projects/notes/dashercontrol/images/tiles.webp "Une partie de la capture du projet. Sauf l'éditeur de texte, chaque tuile est une autre application web, affichée dans son propre cadre.")

## Ce que font les tuiles

| Applet | État dans le code |
| --- | --- |
| IFrame | Affiche une autre application web dans une tuile. Certains sites refusent d'être encadrés, et leur connexion échoue |
| Shortcut | Une carte qui mène à un service |
| Editor | Une tuile d'édition de texte |
| DockerManager | Liste les conteneurs, actualisée chaque seconde, avec boutons d'arrêt et de départ |
| Terminal | Inachevé. Le serveur ne fait que renvoyer ce qu'on tape, et le navigateur vise une adresse fixe d'un réseau domestique |
| Canvas | Un fichier existe, mais le menu ne permet pas de l'ajouter |

Enregistrer, charger et changer d'espace de travail fonctionne dans le code, comme les comptes et la connexion. Le README classe les thèmes, la journalisation, le canvas, le terminal web et les tests comme en cours.

## Ouvrir un espace enregistré

Un espace de travail est une disposition nommée. Quand on en choisit un, le navigateur demande ses tuiles au serveur et reconstruit la grille avec leurs positions et leurs tailles.

**Se connecter, puis ouvrir un espace**

```text
actors: Vous | Application Vue | Serveur Rocket | PostgreSQL
Vous -> Application Vue: Courriel et mot de passe
Application Vue -> Serveur Rocket: `POST /tenants/api/login`
Serveur Rocket -> PostgreSQL: Trouve le compte, vérifie bcrypt
Serveur Rocket -> PostgreSQL: Note un nouvel identifiant de session
Serveur Rocket --> Application Vue: Jeton gardé dans un témoin chiffré
Vous -> Application Vue: Choisit un espace
Application Vue -> Serveur Rocket: Son numéro, avec le jeton
Serveur Rocket -> PostgreSQL: À qui est-il ? Quelles tuiles ?
Serveur Rocket --> Application Vue: Position, taille et réglages
```

## Les pièces

*Schéma : Les actions sur les conteneurs vont du serveur web au démon Docker de la machine. Les pointillés sont ce que le navigateur joint par lui-même.*

Le navigateur fait tourner Vue avec une bibliothèque de grille. Le serveur est en Rust avec le cadriciel Rocket, Diesel pour parler à PostgreSQL et Shiplift pour parler à Docker.

*Schéma : Une tuile n'est qu'un rectangle et un texte qui la décrit : un nouveau type d'applet ne demande aucune nouvelle table.*

Voici le texte d'une tuile, tel que la page l'envoie quand on enregistre. L'adresse est inventée :

```json
{
  "name": "0", "position_x": 0, "position_y": 0, "width": 4, "height": 10, "editable": true,
  "applet_data": { "appletName": "IFrame", "src": "http://media.example" }
}
```

La grille a 12 colonnes : une largeur de 4 prend donc le tiers de la page. Les rangées font 24 pixels de haut avec 1 pixel entre elles : dix rangées en font donc 249.

Ce tiers vaut pour un écran large. La grille a aussi un mode adaptatif, activé dans le code, qui utilise moins de colonnes sur une page étroite. Rétrécissez la page et regardez la tuile.

Enregistrer des colonnes plutôt que des pixels permet à une même disposition de servir sur plusieurs écrans. En échange, une tuile de quatre colonnes peut couvrir le tiers d'un écran et la totalité d'un autre.

## Vérifier qui vous êtes

Le serveur vous remet un JSON Web Token : un mot signé qui dit qui vous êtes et quel est votre rôle. Rocket a un bel outil pour le vérifier, la garde de requête. Une route qui met `Claims` dans ses paramètres ne peut les lire que si cette fonction accepte la requête.

[src/tenants/token.rs](https://github.com/antoinebou12/DasherControl/blob/d5e4b5af44ce8a19025fd41569978f9a3b1b910d/src/tenants/token.rs#L130-L148)

```rust
    if let Some(auth_header) = request.headers().get_one("Authorization") {
        let auth_str = auth_header.to_string();
        if auth_str.starts_with("Bearer") {
            let token = auth_str[6..auth_str.len()].trim();
            if let Ok(token_data) = decode_token(token) {
                if !token_data.is_expired() {
                    if Tenant::is_valid_login_session(&token_data, &conn) {
                        return Outcome::Success(token_data);
                    }
                }
            }
        }
    }

    Outcome::Failure((
        Status::Unauthorized,
        Status::Unauthorized,
    ))
}
```

- Lignes 1-4 : Cherche l'en-tête `Authorization: Bearer` et retire le mot `Bearer`.
- Lignes 5 : Vérifie la signature et lit le contenu.
- Lignes 6 : Un jeton dure 24 heures.
- Lignes 7-9 : L'identifiant de session du jeton doit correspondre à celui de la base. Une nouvelle connexion le remplace, donc les anciens jetons cessent de marcher.
- Lignes 15-18 : Tout le reste finit en « non autorisé ».

## Vérifier ce qui est à vous

Savoir qui demande n'est que la moitié du travail. L'autre moitié consiste à vérifier que la chose demandée lui appartient.

[src/workspaces/handler.rs](https://github.com/antoinebou12/DasherControl/blob/d5e4b5af44ce8a19025fd41569978f9a3b1b910d/src/workspaces/handler.rs#L10-L27)

```rust
#[get("/api/<workspace_id>")]
pub fn get_applets_in_workspace(conn: DbConn, workspace_id: i32, token: Result<Claims, Status>) -> Result<Json<Vec<Applet>>, Status> {
    let token = match token {
        Ok(token) => token,
        Err(e) => return Err(e)
    };
    let workspace = match Workspace::get(&conn, &workspace_id) {
        Ok(workspace) => workspace,
        Err(_) => return Err(Status::Conflict)
    };
    return if &token.sub == &workspace.tenant_id {
        Applet::all_applets_by_workspace(&conn, workspace_id)
            .map_err(|error| error_status(error))
            .map(|applets| Json(applets))
    } else {
        Err(Status::Conflict)
    }
}
```

- Lignes 1 : L'adresse porte le numéro de l'espace.
- Lignes 3-6 : Sans jeton valide, pas de réponse.
- Lignes 7-10 : Charge l'espace pour connaître son propriétaire.
- Lignes 11-14 : Envoie les tuiles seulement si le propriétaire est celui qui demande.
- Lignes 15-17 : Sinon la requête est refusée.

C'est le modèle à suivre, et toutes les routes ne le suivent pas. Supprimer un espace demande un jeton sans jamais comparer le propriétaire, et la mise à jour a le même trou.

## Le lancer

Le README a été testé sur Ubuntu 20.04. Il faut un Rust nightly de cette époque, Node.js, PostgreSQL et l'outil en ligne de commande de Diesel.

```bash
cd frontend && npm install && npm run build && cd ..
cargo install diesel_cli --no-default-features --features postgres
# set DATABASE_URL in .env
diesel migration run
cargo run --bin create_admin -- you@example.com admin 'choose-a-long-password'
cargo run
```

Ces commandes viennent du README et du code source ; je ne les ai pas exécutées pour cette page. Un Dockerfile et un fichier Compose sont fournis, mais à partir d'un clone neuf je m'attends à ce que la construction s'arrête : elle copie un `Cargo.lock` absent du dépôt. Elle fixe aussi une image nightly de 2020, et le code utilise une fonction du langage que les versions récentes de Rust ont retirée. Le fichier Compose ne donne pas non plus le socket Docker au conteneur : la liste des conteneurs y resterait vide.

## Avant d'y laisser entrer quelqu'un

Traitez-le comme un projet d'apprentissage sur une machine que vous seul pouvez joindre.

| Accès | Pourquoi | Risque |
| --- | --- | --- |
| Socket Docker de l'hôte | Lister, arrêter et démarrer les conteneurs | Qui contrôle le démon Docker peut en général prendre toute la machine |
| Port 8080, sur toutes les interfaces | Le tableau de bord. La configuration de production active HTTPS | Joignable par tout le réseau |
| Port 9000 | Le serveur de terminal inachevé | Aucune connexion demandée |
| Compte PostgreSQL | Comptes, dispositions, historique | Le fichier Compose met un mot de passe trivial |

Le dépôt contient des clés et un fichier `.env` d'exemple. Générez les vôtres avant tout usage, et gardez le tableau de bord sur un réseau de confiance : l'inscription est ouverte, et certaines routes ont encore besoin d'un contrôle d'accès.

## La suite prévue dans le README

Connexion par GitHub, informations Compose en base de données, générateur de réglages pour le mandataire inverse Caddy, exportation et importation des espaces, fenêtres flottantes et documentation.


