# Artemis-Switch : jouer à ses jeux PC sur une Nintendo Switch

> Un client de diffusion de jeux pour Switch : le PC exécute le jeu, la console l'affiche et renvoie vos commandes, avec mise à l'échelle et télémétrie.

- Page HTML: https://antoineboucher.info/CV/blog/fr/projects/notes/artemis-switch/
- Langue: fr
- Traduction (en): https://antoineboucher.info/CV/blog/projects/notes/artemis-switch/index.md
- Publié: 2026-10-23
- Mis à jour: 2026-12-24
- Auteur: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Dépôt: https://github.com/antoinebou12/Artemis-Switch
- Créé: 2026-08-08. Dernière activité: 2026-12-22. Fork de XITRIX/Moonlight-Switch
- Commits : 665. Étoiles : 46. Licence : GPL-3.0
- Langages : C++ 54%, C 31%, Java 5%, Python 3%, CMake 3%, Objective-C++ 2%



## Une fenêtre sur un ordinateur plus puissant

Un PC de jeu peut dessiner ce qu'une Switch ne peut pas. La diffusion de jeux en profite : le PC exécute le jeu, compresse chaque image en vidéo et l'envoie sur le réseau. La Switch lit la vidéo et renvoie vos boutons. C'est comme un appel vidéo où la manette parle et le jeu répond.

Artemis Switch est le programme du côté de la console. Il parle le protocole Moonlight et GameStream, donc il se connecte à des hôtes comme Sunshine, Apollo ou Vibepollo. Il vise une personne qui a déjà un hôte à la maison et veut une meilleure image et des chiffres clairs sur la console portable.

## Mon point de départ et ce que j'ai ajouté

La base est [Moonlight-Switch](https://github.com/XITRIX/Moonlight-Switch), de XITRIX. On y trouvait déjà l'interface (avec la bibliothèque Borealis), le transport de la diffusion, le décodage vidéo matériel, le rendu deko3d et la gestion des manettes. C'est le cœur difficile, et il n'est pas de moi.

Mon fork travaille sur la dernière partie du trajet, de l'image décodée à l'écran, et sur ce qu'on peut voir et régler :

- Ajuster, remplir, étirer, zoomer et pivoter dans un seul chemin d'affichage.
- Des filtres de mise à l'échelle (FSR, SGSR, NIS), de la netteté et du tramage.
- Des profils de diffusion nommés, assignables à chaque hôte.
- Une page de performance et un banc d'essai qui exporte en JSON ou en CSV.
- L'accès à distance par NetBird, et la découverte des pairs NetBird à l'ajout d'un hôte.

D'autres ont contribué depuis. La prise en charge de Tailscale, notée expérimentale, l'option du gyroscope de la console OLED et une correction pour fermer la session à la déconnexion sont venues de la communauté. Je réintègre aussi les changements du projet d'origine.

## Ce qui marche et ce qu'il reste à vérifier sur console

Le dépôt distingue ce qu'un test prouve de ce que seul le matériel peut prouver.

| Partie | État, selon le README |
| --- | --- |
| Diffusion depuis des hôtes de type Sunshine | Disponible |
| Modes d'affichage et profils | Intégrés, avec tests unitaires |
| Vidéo à plage complète | À valider sur un appareil |
| Cadence à faible latence | Optionnelle, désactivée par défaut, gain non mesuré |
| Plusieurs manettes à la fois | Testé dans le code, à confirmer avec chaque hôte |
| Gyroscope de la console en secours | Désactivé par défaut, essai sur matériel à faire |
| Version Switch 2 | Vient du projet d'origine, non testée avec les ajouts d'Artemis |

## Une image, du PC jusqu'à vos yeux

**Un bouton et l'image qui répond**

```text
actors: Vous | Artemis | PC hôte | Écran
== Avant de jouer
Artemis -> PC hôte: Jumelage avec un NIP
Artemis -> PC hôte: Demande un jeu, une taille, une cadence
== Pendant le jeu
Vous -> Artemis: Appui sur un bouton
Artemis -> PC hôte: Envoie la commande
PC hôte -> PC hôte: Exécute le jeu et encode une image
PC hôte --> Artemis: Vidéo et son compressés
Artemis -> Artemis: Décode sur la puce vidéo et met en file
Artemis -> Artemis: Choisit l'image due
Artemis -> Écran: Redimensionne, affûte et affiche
```

## Les morceaux

*Schéma : Les commandes montent vers l'hôte, les images descendent. La file décide de la fluidité.*

La console n'a pas de puissance à perdre, donc le travail est réparti entre les puces. Le décodeur vidéo transforme le H.264, le H.265 ou l'AV1 (quand l'hôte et la console le permettent) en images. La puce graphique les remet en forme et les filtre. Le processeur déplace surtout les données et fait tourner l'interface.

## Pourquoi une image doit attendre

Le PC envoie des images à un rythme régulier. Le Wi-Fi les livre de travers, parfois deux d'un coup, parfois aucune pendant un moment. L'écran, lui, en demande une toutes les 16,7 millisecondes, peu importe ce qui s'est passé en route. Si rien n'est prêt, vous revoyez l'ancienne image. Si deux sont prêtes, il y en a une de trop.

Le remède est de retenir chaque image un court moment prévu d'avance, pour qu'une retardataire arrive quand même avant son tour. Le prix : tout ce que vous voyez est plus vieux. Essayez : augmentez l'attente voulue jusqu'à ce que les marques orange disparaissent, et surveillez l'âge de l'image.

Par défaut, Artemis montre les images dans l'ordre et tente de garder une petite réserve, jusqu'à deux images. L'option à faible latence fait l'autre choix. Comme la diffusion est en direct, elle considère qu'une image en retard vaut moins qu'une image fraîche.

*Schéma : Avec la cadence à faible latence, l'écran garde l'image précédente tant que la plus vieille image en attente n'est pas due, puis saute à la plus récente.*

## Le bogue où les nouvelles images bloquaient l'écran

Imaginez un autobus qui attend cinq minutes de plus à chaque passager qui arrive. S'il y en a assez, il ne part jamais. Une version précédente de la cadence faisait ça : elle jetait d'abord les vieilles images, puis regardait l'heure prévue de la plus récente, que chaque arrivée repoussait. La correction consiste à vérifier l'heure de la plus vieille image avant de toucher à la file.

[app/src/streaming/LowLatencyFrameSelection.hpp](https://github.com/antoinebou12/Artemis-Switch/blob/75e15aeabc1496a5ffd24e4e434370a412e8a015/app/src/streaming/LowLatencyFrameSelection.hpp#L10-L36)

```cpp
// Preserve the oldest deadline until a frame can actually be released. Moving
// to the newest frame before checking the gate can continually move that
// deadline forward as new frames arrive, starving presentation.
template <class Frame, class DropFrame>
    requires std::invocable<DropFrame&, Frame&>
bool prepareLatestFrame(std::deque<Frame>& queue,
                        std::chrono::steady_clock::time_point now,
                        std::chrono::nanoseconds lead,
                        std::size_t targetBufferedFrames,
                        DropFrame&& dropFrame) {
    if (queue.empty()) {
        return false;
    }

    const bool backlogged = queue.size() - 1 > targetBufferedFrames;
    if (!backlogged && now < queue.front().timeEstimate - lead) {
        return false;
    }

    // Once eligible, favor freshness over the newest frame's own deadline.
    // A backlog bypasses the gate so a stalled renderer can catch up.
    while (queue.size() > 1) {
        dropFrame(queue.front());
        queue.pop_front();
    }
    return true;
}
```

- Lignes 1-3 : La raison de l'ordre des vérifications, écrite à côté du code.
- Lignes 11-13 : Rien à montrer. L'appelant garde la dernière image à l'écran.
- Lignes 15 : Un arriéré veut dire que plus d'images attendent que prévu, par exemple après un blocage du rendu.
- Lignes 16-18 : La barrière. L'heure de la plus vieille image décide, moins une petite avance pour le temps de dessin.
- Lignes 22-26 : Dès qu'une image est due, les plus vieilles sont jetées et la plus récente reste. L'appelant reçoit chaque image jetée pour recycler sa mémoire.

## Quand commencer à dessiner

L'avance de cette barrière n'est pas fixe. Elle vient du temps que le dessin a pris récemment sur la console, plus une marge qui grandit quand les images arrivent de façon irrégulière.

[app/src/streaming/PresentDeadline.hpp](https://github.com/antoinebou12/Artemis-Switch/blob/75e15aeabc1496a5ffd24e4e434370a412e8a015/app/src/streaming/PresentDeadline.hpp#L19-L41)

```cpp
inline double clampPresentLeadMs(double renderP95Ms, double gpuSubmitP95Ms,
                                 bool havePresentSamples,
                                 const PresentDeadlineParams& p = {}) {
    if (!havePresentSamples ||
        (!std::isfinite(renderP95Ms) && !std::isfinite(gpuSubmitP95Ms))) {
        return p.defaultLeadMs;
    }
    const double render = std::isfinite(renderP95Ms) ? std::max(0.0, renderP95Ms) : 0.0;
    const double gpu =
        std::isfinite(gpuSubmitP95Ms) ? std::max(0.0, gpuSubmitP95Ms) : 0.0;
    return std::clamp(render + gpu + p.safetyMs, p.minLeadMs, p.maxLeadMs);
}

inline double presentGateLeadMs(double renderP95Ms, double gpuSubmitP95Ms,
                                bool havePresentSamples, double jitterMs,
                                const PresentDeadlineParams& p = {}) {
    const double base =
        clampPresentLeadMs(renderP95Ms, gpuSubmitP95Ms, havePresentSamples, p);
    const double jitter =
        std::clamp(std::isfinite(jitterMs) ? std::max(0.0, jitterMs) : 0.0, 0.0,
                   p.maxJitterMs);
    return base + p.jitterMultiplier * jitter;
}
```

- Lignes 4-7 : Tant qu'aucune mesure n'existe, l'avance par défaut est de 3 ms.
- Lignes 8-11 : Les temps récents de rendu et de soumission graphique (95e centile) plus une milliseconde, gardés entre 1,5 et 8 ms.
- Lignes 19-21 : La gigue mesure l'irrégularité des arrivées. Les valeurs invalides ou négatives comptent pour zéro, avec un plafond de 8 ms.
- Lignes 22 : On ajoute une fois et demie la gigue : un réseau instable a droit à plus de marge.

Cette approche de file et de barrière s'appuie sur le travail du projet d'origine et sur un chemin de synchronisation de cadence porté de la branche Moonlight-Switch de nyanpasu64, comme l'indique le fichier source.

## L'installer sur une console

Il faut une Switch qui exécute déjà des applications maison (homebrew) et un PC avec un hôte de diffusion. Ces étapes viennent du README.

1. Télécharger la dernière version et copier `Artemis-Switch.nro` dans `sdmc:/switch/Artemis-Switch/`.
2. Ouvrir le Homebrew Menu avec toute la mémoire, pas depuis l'applet de l'album.
3. Lancer Artemis Switch, ajouter le PC et taper le NIP dans la page web de l'hôte.

## Le compiler

La compilation demande Git, CMake 3.20 ou plus récent et la chaîne d'outils devkitPro. Je n'ai pas lancé ces commandes pour cette page.

```bash
git clone --recursive https://github.com/antoinebou12/Artemis-Switch.git
cd Artemis-Switch
cmake -B build/switch -DCMAKE_BUILD_TYPE=Release -DPLATFORM_SWITCH=ON -DUSE_DEKO3D=ON
cmake --build build/switch --target Moonlight.nro --parallel
```

Une bonne partie de la logique (géométrie d'affichage, cadence, profils) ne dépend pas de la console. Elle est donc testée sur un ordinateur ordinaire, avec des détecteurs d'erreurs mémoire et de comportement indéfini dans l'intégration continue. Il n'y a aucun serveur de ma part à héberger : le logiciel hôte sur votre PC sert de serveur.

## Les accès demandés

| Il utilise | Pour | Attention à |
| --- | --- | --- |
| Le réseau local | Trouver les hôtes, jumeler, vidéo, son, commandes | Ne jumeler qu'avec un PC qui vous appartient |
| Des clés de jumelage sur la carte SD | Prouver plus tard qu'il s'agit de la même console | Qui les copie peut essayer de se faire passer pour votre console |
| Le réveil réseau (Wake-on-LAN) | Réveiller un PC en veille | Il faut l'adresse MAC du PC et un réseau qui laisse passer le paquet |
| Clé NetBird ou fichier WireGuard (optionnel) | Joindre le PC de l'extérieur | La clé ouvre votre réseau privé. Gardez le fichier pour vous |

Sur la Switch, ce genre de VPN ne peut servir que l'application elle-même. Le tunnel est donc intégré à Artemis et des relais locaux passent son trafic au code de diffusion.

## Pour lire le code

Commencez par `app/src/streaming/` pour la session, les profils et la file d'images, puis `app/src/streaming/switch/` pour le rendu de la console. Les réglages se trouvent dans `app/src/utils/`, et l'accès à distance dans `app/src/remote_access/`.


