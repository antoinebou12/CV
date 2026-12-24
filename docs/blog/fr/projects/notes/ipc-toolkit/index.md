# ipc-toolkit : contact et frottement pour les simulations physiques

> Une bibliothèque C++ et Python qui empêche les objets simulés de se traverser, avec mon travail fusionné sur le frottement.

- Page HTML: https://antoineboucher.info/CV/blog/fr/projects/notes/ipc-toolkit/
- Langue: fr
- Traduction (en): https://antoineboucher.info/CV/blog/projects/notes/ipc-toolkit/index.md
- Publié: 2026-10-23
- Mis à jour: 2026-12-24
- Auteur: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Dépôt: https://github.com/antoinebou12/ipc-toolkit
- Créé: 2024-09-24. Dernière activité: 2026-04-16. Fork de ipc-sim/ipc-toolkit
- Commits : 756. Étoiles : 0. Licence : MIT
- Langages : C++ 94%, CMake 3%, Python 2%



## Ce qu'un simulateur vient y chercher

Faites tomber un tissu sur une table dans un programme de physique. Rien dans les équations du mouvement n'oblige le tissu à s'arrêter à la table. Sans règle de contact, une surface passe à travers l'autre.

IPC Toolkit fournit cette règle. C'est la version bibliothèque de l'Incremental Potential Contact (IPC), une méthode publiée en 2020. Vous lui donnez des maillages de triangles et la position des sommets. Elle indique à votre solveur quelles parties sont proches, avec quelle force elles doivent se repousser, combien le frottement résiste au glissement et jusqu'où un pas peut aller avant que quelque chose se traverse.

La bibliothèque appartient à [ipc-sim](https://github.com/ipc-sim/ipc-toolkit) et à ses auteurs, avec Zachary Ferguson comme mainteneur. Elle n'est pas de moi. Ma copie est un fork qui m'a servi à préparer des changements, et cinq de mes demandes de fusion ont été acceptées dans l'original.

## Ma part

| Fusionné | Demande de fusion | Ce qu'elle a changé |
| --- | --- | --- |
| Septembre 2024 | [#123](https://github.com/ipc-sim/ipc-toolkit/pull/123) | La détection sur GPU ne compilait pas : deux valeurs n'étaient jamais déclarées |
| Novembre 2024 | [#136](https://github.com/ipc-sim/ipc-toolkit/pull/136) | Un conteneur de développement, des préréglages CMake et des vérifications de format |
| Décembre 2024 | [#144](https://github.com/ipc-sim/ipc-toolkit/pull/144) | Une première version de la documentation sur l'adhésion |
| Janvier 2026 | [#208](https://github.com/ipc-sim/ipc-toolkit/pull/208) | La voie GPU respecte la tolérance et le nombre d'itérations demandés |
| Avril 2026 | [#210](https://github.com/ipc-sim/ipc-toolkit/pull/210) | Un frottement qui dépend de la direction du glissement |

La dernière a eu une longue révision, et certains commits de cette branche sont du mainteneur. La barrière, la détection de collision et le reste de la bibliothèque sont des auteurs d'origine. L'histoire de ce travail est racontée dans l'article [D'une compilation GPU brisée à la friction anisotrope](https://antoineboucher.info/CV/blog/fr/posts/ipc-toolkit-contact-library/).

## Une barrière : un ressort qui ne se réveille que de tout près

Imaginez deux aimants qui se repoussent, mais seulement à moins d'un millimètre. IPC appelle cette distance `dhat`. Au-delà de `dhat`, la paire ne coûte rien. En deçà, le coût monte, et il tend vers l'infini quand l'écart tend vers zéro. Un solveur qui cherche le coût le plus bas ne peut donc jamais choisir de toucher.

Le coût par défaut est `b(d) = -(d - dhat)² ln(d / dhat)`. Prenons `dhat = 1` pour garder des nombres lisibles.

| Écart `d` | Coût `b(d)` |
| --- | --- |
| 1 ou plus | 0 |
| 0,5 | 0,17 |
| 0,1 | 1,87 |
| 0,01 | 4,51 |
| 0,001 | 6,89, et ça monte encore |

Le coût démarre très doucement, sans saut à `dhat`, ce qui garde la méthode de Newton calme. Par défaut, la bibliothèque donne à la fonction des distances au carré, puis multiplie la somme par une raideur que vous choisissez.

[src/ipc/barrier/barrier.cpp](https://github.com/ipc-sim/ipc-toolkit/blob/8641738931feb11bf4d73cb7483637802429bc56/src/ipc/barrier/barrier.cpp#L22-L45)

```cpp
template <typename T> IPC_TOOLKIT_HOST_DEVICE T barrier(const T d, const T dhat)
{
    using namespace ipc::numext; // log
    // b(d) = -(d-d̂)²ln(d / d̂)
    return select_lazy(
        d <= T(0), [&] { return infinity<T>(); }, //
        d < dhat, [&] { return -sqr(d - dhat) * log(d / dhat); },
        [&] { return T(0); });
}

template <typename T>
IPC_TOOLKIT_HOST_DEVICE T barrier_first_derivative(const T d, const T dhat)
{
    using namespace ipc::numext; // log
    // b(d) = -(d - d̂)²ln(d / d̂)
    // b'(d) = -2(d - d̂)ln(d / d̂) - (d-d̂)²(1 / d)
    //       = (d - d̂) * (-2ln(d/d̂) - (d - d̂) / d)
    //       = (d̂ - d) * (2ln(d/d̂) - d̂/d + 1)
    return select_lazy(
        d <= T(0), [&] { return T(0); }, //
        d < dhat,
        [&] { return (dhat - d) * (2 * log(d / dhat) - dhat / d + 1); },
        [&] { return T(0); });
}
```

- Lignes 1 : La même fonction se compile pour le processeur et pour un GPU NVIDIA.
- Lignes 6 : Un écart nul ou négatif coûte l'infini : cet état est interdit.
- Lignes 7 : Sous la distance d'activation, la formule du tableau ci-dessus.
- Lignes 8 : Loin, rien. La plupart des paires d'une scène finissent ici.
- Lignes 11-12 : La pente du coût. Le solveur la lit comme une force.
- Lignes 22 : Une pente négative : s'approcher augmente le coût, donc la force repousse.

## Le frottement, et le frottement avec un sens du grain

Le frottement est limité par la force avec laquelle deux objets sont pressés. Avec un coefficient `mu = 0,5` et une force de contact de 10 N, le glissement rencontre au plus 5 N de résistance.

Le bois ne résiste pas de la même façon dans le sens du grain et en travers. Le modèle que j'ai ajouté donne à chaque contact deux coefficients, un par direction sur la surface, et les combine à l'aide d'une ellipse : on sépare la direction du glissement en ses deux parts, on multiplie chaque part par son propre coefficient, puis on mesure la longueur du résultat. Prenons des coefficients statiques de 0,8 et 0,4, comme dans l'exemple de la bibliothèque, et une force de contact de 10 N.

| Direction du glissement | Coefficient effectif | Résistance maximale |
| --- | --- | --- |
| Selon le premier axe | 0,8 | 8 N |
| Selon le deuxième axe | 0,4 | 4 N |
| Entre les deux, à 45 degrés | √(0,57² + 0,28²) = 0,63 | 6,3 N |

Tournez la flèche pour essayer les autres directions, puis donnez le même coefficient aux deux axes.

Le point suit l'ellipse, mais le frottement n'a pas à pointer vers lui. La bibliothèque garde la longueur et la place exactement contre le mouvement. Voilà pourquoi le frottement tracé pour toutes les directions dessine une arachide et non une ellipse.

[src/ipc/friction/smooth_mu.cpp](https://github.com/ipc-sim/ipc-toolkit/blob/8641738931feb11bf4d73cb7483637802429bc56/src/ipc/friction/smooth_mu.cpp#L39-L69)

```cpp
std::pair<double, double> anisotropic_mu_eff_from_tau_aniso(
    Eigen::ConstRef<Eigen::Vector2d> tau_aniso,
    Eigen::ConstRef<Eigen::Vector2d> mu_s_aniso,
    Eigen::ConstRef<Eigen::Vector2d> mu_k_aniso,
    const double mu_s_isotropic,
    const double mu_k_isotropic,
    const bool no_mu)
{
    if (no_mu) {
        return std::make_pair(1.0, 1.0);
    }

    // Anisotropic when at least one of mu_s_aniso, mu_k_aniso is non-zero.
    // Compute mu_s_eff and mu_k_eff independently (ellipse or isotropic).
    const bool use_aniso_s = mu_s_aniso.squaredNorm() > 0;
    const bool use_aniso_k = mu_k_aniso.squaredNorm() > 0;

    if (!use_aniso_s && !use_aniso_k) {
        return std::make_pair(mu_s_isotropic, mu_k_isotropic);
    }

    const Eigen::Vector2d tau_dir = anisotropic_x_from_tau_aniso(tau_aniso);
    auto mu_eff = anisotropic_mu_eff_f(tau_dir, mu_s_aniso, mu_k_aniso);
    if (!use_aniso_s) {
        mu_eff.first = mu_s_isotropic;
    }
    if (!use_aniso_k) {
        mu_eff.second = mu_k_isotropic;
    }
    return mu_eff;
}
```

- Lignes 2-4 : La vitesse de glissement dans le plan du contact, et les deux ellipses : statique et cinétique.
- Lignes 9-11 : Un appelant qui a désactivé les coefficients reçoit une valeur neutre.
- Lignes 15-16 : Une ellipse laissée à zéro veut dire « non utilisée » : les anciens programmes ne changent pas.
- Lignes 18-20 : Aucune dépendance à la direction : on rend les nombres habituels.
- Lignes 22-23 : On transforme la vitesse en direction, puis on mesure l'ellipse le long de celle-ci.
- Lignes 24-29 : Le statique et le cinétique sont choisis indépendamment.

Une subtilité est sortie de la révision. La bibliothèque tire le frottement d'un potentiel, une fonction dont la pente donne la force. Si le coefficient change pendant que le solveur dérive, une telle fonction n'existe pas exactement. Le coefficient est donc calculé à partir de l'état précédent, gardé fixe, puis rafraîchi. C'est une approximation, et elle garde la force et ses dérivées cohérentes.

## Un pas de temps, vu de votre programme

La bibliothèque ne fait pas tourner la simulation. Votre programme s'occupe du temps, de la masse, de l'élasticité et du solveur, et pose des questions.

**Ajouter le contact à un pas implicite**

```text
actors: Votre simulateur | Maillage | Potentiels | CCD
Votre simulateur -> Maillage: Sommets, arêtes, faces
Votre simulateur -> Maillage: Quelles paires sont à moins de `dhat` ?
Maillage --> Votre simulateur: Une liste de collisions normales
Votre simulateur -> Potentiels: Barrière et frottement de ces paires
Potentiels --> Votre simulateur: Énergie, gradient, hessienne creuse
Votre simulateur -> Votre simulateur: Résout pour une direction de Newton
Votre simulateur -> CCD: Jusqu'où avancer sans traverser ?
CCD --> Votre simulateur: Un pas entre 0 et 1
== On recommence jusqu'à convergence
```

La dernière question relève de la détection de collision continue (CCD). Vérifier seulement la fin d'un pas laisserait passer un sommet rapide qui saute à travers une feuille mince. La CCD vérifie tout le trajet.

## Les morceaux

*Schéma : Votre solveur reste hors de la boîte. À l'intérieur, trouver les paires proches est séparé du calcul de leur coût.*

La recherche des candidats se fait en deux passes. Une phase large, comme une grille de hachage ou un arbre de boîtes englobantes, écarte les paires manifestement éloignées. Une phase étroite mesure ensuite les quelques paires restantes.

*Schéma : L'ordre des appels avec le frottement : les coefficients décalés sont rafraîchis avant la résolution, pas pendant.*

## L'essayer

Le paquet Python est le chemin court.

```bash
pip install ipctk
```

```python
import ipctk, numpy as np

# deux triangles, à 0,0005 l'un de l'autre
low = [[0.0, 0.0, 0.0], [1.0, 0.0, 0.0], [0.5, 1.0, 0.0]]
vertices = np.array(low + [[x, y, 0.0005] for x, y, _ in low])
edges = np.array([[0, 1], [1, 2], [2, 0], [3, 4], [4, 5], [5, 3]])
faces = np.array([[0, 1, 2], [3, 4, 5]])

mesh = ipctk.CollisionMesh(vertices, edges, faces)
collisions = ipctk.NormalCollisions()
collisions.build(mesh, vertices, dhat=1e-3)
B = ipctk.BarrierPotential(1e-3, stiffness=1e3)
print(B(collisions, mesh, vertices))
```

J'ai adapté ces lignes du README sans les lancer pour cette page. Le frottement qui dépend de la direction est dans les versions 1.6.0 et suivantes. Après avoir construit les collisions tangentielles, réglez `mu_s_aniso` et `mu_k_aniso` sur chacune, puis appelez `update_lagged_anisotropic_friction_coefficients` chaque fois que les positions ou les vitesses décalées changent.

En C++, ajoutez la bibliothèque à un projet CMake. CMake télécharge les dépendances : la première compilation demande le réseau. Deux options comptent ici : `IPC_TOOLKIT_BUILD_PYTHON` pour les liaisons Python et `IPC_TOOLKIT_WITH_CUDA` pour la vérification sur GPU, qui exige une carte NVIDIA et la trousse CUDA. Les deux sont désactivées par défaut.

Il n'y a rien à héberger. La bibliothèque tourne dans votre propre programme, sur votre machine, sans compte ni port ouvert.

## Les pièges à connaître

- Le résultat dépend de votre choix de `dhat`, de la raideur, des tolérances et du pas de temps. La bibliothèque ne choisit pas la physique d'une scène à votre place.
- Le frottement utilise des valeurs de l'itération précédente. Oublier de les rafraîchir donne une réponse plausible mais fausse.
- Réglez `mu_s_aniso`, même si seul le frottement pendant le glissement vous intéresse. Quand seul `mu_k_aniso` est fourni, le rafraîchissement saute ce contact, qui garde ses coefficients uniques habituels.
- La documentation d'origine marque les coefficients statique et cinétique distincts comme expérimentaux.
- Les sommets sont passés dans une matrice Eigen, une ligne par point.


