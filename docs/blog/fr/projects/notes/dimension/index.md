# Dimension : un espace de travail graphique et physique en Rust

> Montez une scène dans Dimension Studio ou ouvrez l'une des 200 démos. Tout tourne sur du code de maths, de collisions et de physique écrit en Rust.

- Page HTML: https://antoineboucher.info/CV/blog/fr/projects/notes/dimension/
- Langue: fr
- Traduction (en): https://antoineboucher.info/CV/blog/projects/notes/dimension/index.md
- Publié: 2026-10-23
- Mis à jour: 2026-12-30
- Auteur: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Dépôt: https://github.com/antoinebou12/Dimension
- Créé: 2026-02-02. Dernière activité: 2026-12-30
- Commits : 192. Étoiles : 0. Licence : MIT
- Langages : Rust 75%, JavaScript 17%, TypeScript 4%, HTML 2%



## Pourquoi ce projet

Un programme graphique s'appuie sur du code que peu de gens ouvrent : bibliothèques de matrices, moteurs de rendu, solveurs de physique. Dimension est un endroit pour écrire ces pièces et voir comment elles s'emboîtent. On part de la façon dont une matrice est rangée en mémoire et on arrive à un studio où des boîtes, de l'eau et des bras robotisés bougent dans une même scène.

Il convient à un étudiant ou à un développeur Rust qui veut lire tout le chemin des nombres aux pixels, et en changer n'importe quelle étape. C'est un espace d'apprentissage. Des bibliothèques établies font chacun de ces travaux avec plus d'utilisateurs derrière elles.

## Dimension Studio

Dimension a maintenant son propre éditeur, avec un espace 3D et un espace 2D. Vous placez des choses dans une scène, vous appuyez sur Play, et le code de physique du projet les fait bouger. Vous pouvez aussi les couper, les briser ou leur faire suivre un chemin. Il s'ouvre dans un onglet du navigateur, sans compte et sans rien installer.

![Dimension Studio : une colonne de marbre et une vitre qui se brisent sur un sol carrelé, avec la liste des objets et les réglages de physique à droite et une ligne du temps en dessous](https://antoineboucher.info/CV/blog/projects/notes/dimension/images/dimension-studio.webp "Une boule d'acier vient de traverser une vitre et une colonne de marbre. Les marques rouges sur la ligne du temps montrent quand chacune s'est brisée.")

**[Ouvrir Dimension Studio](https://antoinebou12.github.io/Dimension/editor/)** (l'interface est en anglais)

Voici comment on monte une scène :

1. **Ajouter des choses.** Des boîtes, des balles, de l'eau, du tissu, des cordes, des joints ou des lumières. On peut aussi déposer un fichier 3D (glTF, OBJ, STL, USD) ou un robot (URDF).
2. **Régler leur comportement.** Chaque objet a un poids, un frottement et un rebond, et peut se briser sous un choc assez fort. L'onglet World change la gravité et la méthode qui calcule le mouvement.
3. **Appuyer sur Play.** Step avance d'un instant et Reset ramène tout au départ. La ligne du temps enregistre le mouvement : on peut revenir à n'importe quel moment et repartir de là.
4. **La garder.** Enregistrez la scène dans un fichier, copiez un lien qui la contient au complet, ou exportez-la avec son mouvement en glTF ou en USD.

*Schéma : Une scène est une seule description. La physique la lit, et le même texte devient le fichier ou le lien.*

## Essayez une rampe, puis ouvrez-la dans le Studio

Voici la plus petite expérience utile : un bloc sur une pente. Inclinez-la, changez l'adhérence, et essayez de deviner quand le bloc va lâcher.

Plus la pente est raide, plus elle tire, et le frottement a une limite. Le bloc lâche quand la tangente de l'inclinaison dépasse l'adhérence. Son poids ne change rien : un bloc plus lourd est tiré plus fort, mais aussi retenu plus fort, dans la même proportion.

La démo ci-dessus utilise la formule vue à l'école. Le Studio calcule la même pente pas à pas, avec les collisions. Sur 121 combinaisons d'inclinaison et d'adhérence, les deux s'accordent chaque fois sur le fait que le bloc glisse ou non, et après une seconde, l'écart ne dépasse jamais 12 cm.

## Six scènes à ouvrir

Chaque image ouvre le vrai Studio avec cette scène prête à jouer. Appuyez sur Play et regardez. Changez ce que vous voulez : vous travaillez sur une copie, rien ne peut se briser.

Le Studio vient avec 33 scènes comme celles-ci, 22 en 3D et 11 en 2D. Pour envoyer la vôtre à quelqu'un, utilisez Copy link. Toute la scène est dans le lien, rien n'est gardé sur un serveur.

Un assistant IA peut aussi se servir du Studio. Le dépôt contient un petit programme local, `dimension-studio-mcp`, avec 16 outils pour monter une scène, la lancer, mesurer le résultat et renvoyer une image.

## Quatre jouets dans cette page {#essayez-le-ici}

C'est mon code Rust qui tourne dans la page, converti en JavaScript pour ne rien installer. Choisissez une petite démo : bras robotisés, gelées, blocs à casser ou chemin à travers des montagnes.

Les mouvements, les collisions et le trajet viennent de ma bibliothèque. Le dessin, et un léger amortissement qui calme les gelées, ont été ajoutés pour cette page.

## Une page par algorithme

Le Studio réunit tout. Le [site de démos](https://antoinebou12.github.io/Dimension/) fait l'inverse : plus de 200 pages, une idée chacune, avec quelque chose à déplacer ou à suivre étape par étape. Voici de bons points de départ, en anglais.

Terrain de jeu | https://antoinebou12.github.io/Dimension/demos/playground/ | De l'eau, de la gelée et des caisses dans un même monde
Solveurs rigides | https://antoinebou12.github.io/Dimension/demos/solvers/ | Trois méthodes tiennent la même tour avec une boîte lourde au sommet
Bras robotisés | https://antoinebou12.github.io/Dimension/demos/ik/ | Plusieurs façons d'atteindre une cible, comparées sur un même bras
Boîtes en arbre | https://antoinebou12.github.io/Dimension/demos/bvh/ | Comment éviter la plupart des tests de collision
Couper et joindre | https://antoinebou12.github.io/Dimension/demos/csg/ | Additionner deux formes, ou retirer l'une de l'autre

## Ce que contient le dépôt

Le dépôt est un seul espace de travail Cargo. Chaque dossier est un « crate », le mot de Rust pour un paquet.

| Crate | Rôle |
| --- | --- |
| `editor` | Dimension Studio, dans le navigateur |
| `exchange` | Des scènes entières écrites et lues en glTF, USD, OBJ ou STL |
| `mathlib` | Matrices denses et creuses, décompositions, solveurs, graphes, bruit, transformations 3D |
| `algorithms` | De courts classiques sans bibliothèque : tissus, fluides, compression, JPEG, un petit modèle de langue |
| `collision` | Boîtes, sphères, capsules, rayons, et des arbres qui accélèrent la recherche |
| `physics` | Corps rigides, corps mous et eau, avec trois solveurs pour les rigides et trois pour les mous |
| `geometry` | Maillages : voxels, tétraèdres, opérations booléennes, remaillage, lissage |
| `kinematics` | Des bras articulés et six façons d'amener leur bout sur une cible |
| `render` | Des scènes 3D dessinées avec wgpu, dans une fenêtre ou un canevas web |
| `parse` | Lecteurs OBJ, glTF, PLY, BVH, JSON et autres formats |
| `network`, `neural` | Messages serveur (gRPC, HTTP, WebSocket) et plongements de texte ou d'images |
| `python` | Les mêmes algorithmes, appelés depuis Python |

L'espace de travail compte environ 3 100 tests. Je ne les ai pas lancés pour cette page : je n'affirme rien sur leur réussite ni sur la vitesse.

*Schéma : Les principaux crates. Les flèches pointent vers ce sur quoi un crate est bâti, et mathlib est sous presque tout.*

## Une matrice est une liste avec une règle

La mémoire est une longue ligne : un tableau de nombres doit être déroulé. Prenez la matrice dont les lignes sont `1 2 3` et `4 5 6`. Ligne par ligne, elle est rangée `1 2 3 4 5 6`. Colonne par colonne, le choix par défaut de `mathlib`, elle devient `1 4 2 5 3 6`. Parcourir des voisins en mémoire est rapide et sauter partout est lent : ce choix décide quelles boucles vont bien.

## Un bras qui atteint sa cible

Passer des angles des articulations à la position de la main est facile : on multiplie une transformation après l'autre. La question inverse, quels angles mettent la main *là*, a plusieurs réponses ou aucune.

FABRIK est une façon de chercher. Imaginez une chaîne de tiges. Saisissez le bout et tirez-le jusqu'à la cible ; chaque tige suit en gardant sa longueur. La base a bougé, alors ramenez-la à sa place et laissez les tiges suivre de nouveau. On recommence jusqu'à ce que le bout soit assez près.

Toute la méthode tient sur une petite fonction. Avec l'ancre en `(3, 0)`, un voisin en `(0, 0)` et une tige de longueur 1, elle déplace le voisin en `(2, 0)` : même direction, bonne distance.

Suivons un tour complet avec deux tiges de longueur 1. L'épaule est en `(0, 0)`, le bras est à plat et la cible est `(0 ; 1,5)`.

| Étape | Épaule | Coude | Main |
| --- | --- | --- | --- |
| Départ | (0 ; 0) | (1 ; 0) | (2 ; 0) |
| Tirer par la main | (-0,08 ; -0,10) | (0,55 ; 0,67) | (0 ; 1,5) |
| Tirer par l'épaule | (0 ; 0) | (0,64 ; 0,77) | (-0,02 ; 1,52) |

Après la première traction, la main est parfaite et l'épaule a dérivé. Après la deuxième, l'épaule est rentrée chez elle et la main rate la cible de 0,03. Un tour de plus ramène l'écart à 0,001. Aucun angle n'a été calculé.

[kinematics/src/ik/fabrik.rs](https://github.com/antoinebou12/Dimension/blob/5281d0932aa99ea0d2c43e64c388b9256c75b126/kinematics/src/ik/fabrik.rs#L540-L563)

```rust
/// Place `toward` at distance `length` from `anchor` along the segment anchor→toward.
/// When the segment is degenerate (d ≈ 0), uses `fallback_dir` if provided and non-zero
/// to avoid collapsing segments; otherwise returns `anchor`.
fn place_at_length(
    anchor: &Vector3f,
    toward: &Vector3f,
    length: f32,
    fallback_dir: Option<&Vector3f>,
) -> Vector3f {
    let diff = toward - anchor;
    let d = diff.norm();
    if d > EPS {
        let scale = length / d;
        return anchor + &(scale * &diff);
    }
    if let Some(fb) = fallback_dir {
        let dn = fb.norm();
        if dn > EPS {
            let scale = length / dn;
            return anchor + &(scale * fb);
        }
    }
    anchor.clone()
}
```

- Lignes 1-3 : La promesse : garder la direction, corriger la distance et ne jamais écraser une tige.
- Lignes 10-11 : La flèche de l'ancre vers le point, et sa longueur.
- Lignes 12-15 : Le cas normal : on étire ou raccourcit la flèche à la longueur de la tige.
- Lignes 16-22 : Si les deux points sont superposés, il n'y a pas de direction : on reprend celle du tour précédent.
- Lignes 23 : Sans aucun indice, on reste sur l'ancre.

## L'épaule bouge, la main suit

Le moteur de rendu range les objets dans un arbre. Chacun garde sa position par rapport à son parent : déplacer l'épaule déplace tout ce qui est en dessous sans toucher à ces nombres.

[render/src/scene/world.rs](https://github.com/antoinebou12/Dimension/blob/5281d0932aa99ea0d2c43e64c388b9256c75b126/render/src/scene/world.rs#L165-L189)

```rust
/// Returns `None` if the entity does not exist or is inactive.
#[must_use]
pub fn entity_world_matrix(&self, id: EntityId) -> Option<Matrix4f> {
    let node = self.tree.nodes.get(id.0)?;
    if !node.data.active {
        return None;
    }
    let mut path = Vec::new();
    let mut cur = id;
    loop {
        path.push(cur);
        match self.parent(cur) {
            Some(p) => cur = p,
            None => break,
        }
    }
    path.reverse();
    let mut parent = matrix4f_identity();
    for &node_id in &path {
        let node = &self.tree.nodes[node_id.0];
        let local = node.data.transform.to_model_matrix();
        parent = &parent * &local;
    }
    Some(parent)
}
```

- Lignes 4-7 : Un objet qui n'existe pas, ou désactivé, n'a pas de position.
- Lignes 8-16 : On remonte de l'objet jusqu'à la racine en notant chaque marche.
- Lignes 17 : On retourne la liste pour que la racine vienne en premier.
- Lignes 18-23 : On multiplie les transformations locales dans cet ordre. Le résultat place l'objet dans le monde.

## Du Rust à un bouton qu'on presse

**Une image de la démo des bras**

```text
actors: Vous | Script de page | Code Rust | Carte graphique
Vous -> Script de page: Déplacez la balle
Script de page -> Code Rust: Nouvelle position de la cible
Code Rust -> Code Rust: Résout chaque bras (FABRIK ou autre)
Code Rust --> Script de page: Positions des articulations
Script de page -> Carte graphique: Dessine tiges et balle en WebGL 2
Carte graphique --> Vous: La nouvelle image
== Image suivante
```

Le Studio et le [site de démos](https://antoinebou12.github.io/Dimension/) sont construits à partir des mêmes crates en WebAssembly, et publiés avec GitHub Pages à chaque envoi sur `main`.

*Schéma : Deux sorties pour le même code Rust : le site de démos du dépôt et la démo de cette page.*

## Le lancer chez vous

Il faut un Rust récent (les crates demandent 1.93). La version web demande aussi `just`, `wasm-pack` et `wasm-bindgen-cli`. Ces commandes viennent des documents du dépôt.

```bash
git clone https://github.com/antoinebou12/Dimension
cd Dimension
cargo test -p mathlib
just website-build
just website-serve
```

Le site de démos est alors un dossier de fichiers statiques, servi en général sur le port 3000. N'importe quel hébergeur statique convient. Il y a aussi un chemin par Docker (`just website-docker-build`, puis `just website-docker-run` sur le port 8080) et un conteneur de développement.

## Ce qu'il lui faut

- Un navigateur avec WebAssembly pour le Studio et les démos. Le Studio dessine avec WebGPU, ou avec WebGL 2 s'il manque. Quelques démos demandent WebGPU.
- Une carte graphique pour la fenêtre native de `render`.
- Le réseau pour télécharger les crates, et les modèles si vous utilisez le téléchargeur du crate `neural`.
- Aucun compte ni jeton. Le crate `network` n'ouvre des ports que si vous lancez son serveur.


