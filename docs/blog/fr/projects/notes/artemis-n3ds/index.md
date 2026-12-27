# Artemis-N3DS : diffuser ses jeux PC sur une Nintendo 3DS

> Un client de diffusion de jeux pour la famille 3DS : la vidéo en haut, les commandes tactiles, les réglages et les mesures sur l'écran du bas.

- Page HTML: https://antoineboucher.info/CV/blog/fr/projects/notes/artemis-n3ds/
- Langue: fr
- Traduction (en): https://antoineboucher.info/CV/blog/projects/notes/artemis-n3ds/index.md
- Publié: 2026-10-23
- Mis à jour: 2026-12-26
- Auteur: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Dépôt: https://github.com/antoinebou12/Artemis-N3DS
- Créé: 2026-08-27. Dernière activité: 2026-10-18. Fork de zoeyjodon/moonlight-N3DS
- Commits : 942. Étoiles : 0. Licence : GPL-3.0
- Langages : C++ 76%, C 16%, CMake 4%, Makefile 3%



## Une portable à deux écrans et peu de puissance

Votre PC exécute le jeu et encode chaque image en vidéo H.264. La 3DS la décode, l'affiche et renvoie vos commandes. Une petite portable peut ainsi jouer, à sa taille, à des jeux qu'elle ne pourrait jamais exécuter.

La 3DS ajoute deux particularités. Elle a un second écran, tactile, sous l'image. Et toute la machine est modeste : une New 3DS peut décoder la vidéo avec son matériel, alors que les anciens modèles le font avec le processeur, à beaucoup moins d'images par seconde.

## Trois couches de travail, et la mienne par-dessus

- [Moonlight Embedded](https://github.com/moonlight-stream/moonlight-embedded) et moonlight-common-c fournissent le protocole de diffusion et le client.
- [moonlight-N3DS](https://github.com/zoeyjodon/moonlight-N3DS), de zoeyjodon, l'a amené sur la 3DS : décodage, rendu, commandes tactiles et les vues étirée, agrandie et miroir.
- Mon fork retravaille l'expérience autour de ça : un menu graphique pour les hôtes et les réglages, la recherche des hôtes sur le réseau, des profils de diffusion gardés par hôte, les modes Fit et Fill, un menu de raccourcis Windows et macOS à la place de la vue miroir, une page de performance avec export CSV, ainsi que des correctifs et des gains de vitesse au décodage et au dessin.

## D'un toucher à une image

**Se connecter et jouer**

```text
actors: Vous | App 3DS | PC Sunshine
Vous -> App 3DS: Choisir un hôte trouvé ou taper son adresse
App 3DS -> PC Sunshine: Demande le jumelage, montre un NIP
Vous -> PC Sunshine: Tape le NIP dans sa page web
Vous -> App 3DS: Choisit un jeu ou le bureau
App 3DS -> PC Sunshine: Demande une diffusion
PC Sunshine --> App 3DS: Vidéo et son
App 3DS -> App 3DS: Décode et dessine l'écran du haut
Vous -> App 3DS: Touche l'écran du bas
App 3DS -> PC Sunshine: Envoie souris, touches ou manette
```

## Trouver votre PC parmi 254 adresses {#scan}

Pour vous éviter de taper, l'application peut chercher le PC toute seule. Sur la plupart des réseaux domestiques, seul le dernier nombre d'une adresse change, de 1 à 254. L'application frappe à chacune, au port où Sunshine écoute, et note qui ouvre.

Une adresse où il n'y a personne ne répond jamais : attendre chacune à son tour serait long. L'application frappe donc à huit portes à la fois et laisse 0,3 seconde au groupe. Elle essaie aussi d'abord 13 fins d'adresse courantes, comme .1, .2 et .100.

| L'adresse de votre PC finit par | Son groupe | Trouvé en moins de |
| --- | --- | --- |
| .100 | 1 sur 32 | 0,3 s |
| .37 | 6 | 1,8 s |
| .128 | 17 | 5,1 s |
| .253 | 32 | 9,6 s |

J'ai calculé ces durées d'après les attentes écrites dans le code. Une vraie console y ajoute les siennes.

**Un groupe de huit portes**

```text
actors: App 3DS | Huit adresses | Votre PC
App 3DS -> Huit adresses: Frappe aux huit en même temps
App 3DS -> Votre PC: L'une d'elles est votre PC
Votre PC --> App 3DS: Ouvre la porte
App 3DS -> App 3DS: L'ajoute à la liste
App 3DS -> Huit adresses: Raccroche avec les autres
App 3DS -> App 3DS: Passe aux huit suivantes
```

Ces groupes ont un point faible. L'attente finit à la première réponse, et l'application raccroche alors avec les sept autres. Si une machine plus rapide est dans le même groupe, votre PC peut être manqué. Je l'ai lu dans le code, sans l'avoir vu sur une console.

Pour contourner ça, tapez l'adresse vous-même. L'application retient le dernier PC choisi, et la recherche suivante l'interroge en premier, seul, pendant une demi-seconde au plus.

Ne cherchez que sur un réseau qui est le vôtre.

## Comment c'est construit

*Schéma : L'hôte est à droite. Sur la console, la vidéo va à l'écran du haut et vos touchers repartent de celui du bas.*

## Cinq profils tout prêts {#profiles}

Un profil fixe la taille de l'image, le nombre d'images par seconde et la quantité de données permise. Voici ce que donne la liste de l'application :

| Profil | Image | Par seconde | Débit | Une image, en moyenne |
| --- | --- | --- | --- | --- |
| Low Latency | 400 sur 240 | 60 | 1 000 kbit/s | 2,1 ko |
| Balanced | 800 sur 480 | 30 | 1 500 kbit/s | 6,3 ko |
| Quality | 800 sur 480 | 60 | 3 000 kbit/s | 6,3 ko |
| Desktop | 800 sur 480 | 60 | 4 000 kbit/s | 8,3 ko |
| Stereo SBS | 800 sur 240 | 60 | 2 500 kbit/s | 5,2 ko |

La dernière colonne montre à quel point la vidéo est comprimée. Dessinée à l'écran, une image de 400 sur 240 occupe 192 ko, environ 90 fois plus que les 2,1 ko qui ont voyagé.

Elle montre aussi que Balanced n'est pas un Quality au rabais. Chaque image reçoit la même part de données, et il y en a deux fois moins.

Sur une 3DS d'origine, l'application recommande 400 sur 240 à 30 images par seconde, et aucun profil n'est réglé ainsi. Prenez Low Latency, puis baissez la cadence à 30. Le nom devient Custom, et c'est normal.

## Faire entrer une image large dans un petit écran

La diffusion et l'écran n'ont pas toujours la même forme. Imaginez une photo large dans un cadre plus étroit. Fit montre toute la photo avec des bandes vides. Fill couvre le cadre et coupe les côtés. Stretch la comprime. Magnify regarde par une fenêtre qu'on peut déplacer.

Le rendu fait ça avec des nombres entre 0 et 1 qui disent quelle partie de la vidéo montrer.

[src/presentation_state.cpp](https://github.com/antoinebou12/Artemis-N3DS/blob/c5eb0205ba4eb00f4fff96097d987b3267a7be08/src/presentation_state.cpp#L86-L110)

```cpp
case PresentationMode::Fill:
    if (source_aspect > destination_aspect) {
        const float visible = destination_aspect / source_aspect;
        geometry.source_u_min = (1.0f - visible) * 0.5f;
        geometry.source_u_max = 1.0f - geometry.source_u_min;
    } else if (source_aspect < destination_aspect) {
        const float visible = source_aspect / destination_aspect;
        geometry.source_v_min = (1.0f - visible) * 0.5f;
        geometry.source_v_max = 1.0f - geometry.source_v_min;
    }
    break;

case PresentationMode::Magnify: {
    const float visible_x = 1.0f / state.zoom;
    const float visible_y = 1.0f / state.zoom;
    const float max_offset_x = (1.0f - visible_x) * 0.5f;
    const float max_offset_y = (1.0f - visible_y) * 0.5f;
    const float center_x = 0.5f + state.pan_x * max_offset_x;
    const float center_y = 0.5f + state.pan_y * max_offset_y;
    geometry.source_u_min = center_x - visible_x * 0.5f;
    geometry.source_u_max = center_x + visible_x * 0.5f;
    geometry.source_v_min = center_y - visible_y * 0.5f;
    geometry.source_v_max = center_y + visible_y * 0.5f;
    break;
}
```

- Lignes 1-11 : Fill. Si l'image est plus large que l'écran, garder seulement la part centrale de sa largeur, ou de sa hauteur si elle est plus haute. On coupe autant des deux côtés.
- Lignes 13-15 : Magnify. À un zoom de 2, on voit la moitié de la largeur et la moitié de la hauteur.
- Lignes 16-19 : Le déplacement va de -1 à 1. La fenêtre ne peut bouger que dans les limites de la partie cachée.
- Lignes 20-23 : Les quatre bords de la fenêtre, prêts pour la puce graphique.

Avec des nombres, le choix devient concret. L'écran du haut fait 400 pixels sur 240, un format 5:3. Les profils 2D fournis demandent au PC cette même forme, et Fit, Fill et Stretch se ressemblent alors. Le choix compte quand vous tapez votre propre taille, comme 640 sur 360. C'est du 16:9, comme la plupart des moniteurs, un peu plus large que l'écran :

| Vue | Ce qu'on voit sur l'écran du haut |
| --- | --- |
| Fit | L'image entière, 400 sur 225, avec deux bandes de 7 ou 8 pixels |
| Fill | Aucune bande, mais environ 3 pour cent de l'image coupés de chaque côté |
| Stretch | Tout, sans bande, et les gens paraissent environ 7 pour cent plus grands |
| Magnify au zoom 2 | Un quart de l'image, assez gros pour lire du petit texte, et on glisse pour se déplacer |

Essayez chaque vue, puis changez la taille demandée au PC. Surveillez les coins et le soleil.

Aucune vue ne convient à tous les jeux. Fill va bien pour un film. Fit est plus sûr pour un jeu qui écrit dans les coins.

## Une image peut être plusieurs messages

La vidéo H.264 arrive en petites unités. Une seule demande de décodage peut contenir des réglages d'abord et l'image ensuite. Le décodeur matériel indique combien d'octets il n'a pas encore lus, et l'application doit continuer jusqu'à ce qu'une image soit prête. S'arrêter à la première unité, c'est ne rien montrer, ou montrer une vieille image.

[src/video/n3ds_video_mvd.cpp](https://github.com/antoinebou12/Artemis-N3DS/blob/c5eb0205ba4eb00f4fff96097d987b3267a7be08/src/video/n3ds_video_mvd.cpp#L137-L169)

```cpp
for (int iteration = 0; remaining > 0 && iteration < 64; ++iteration) {
    MVDSTD_ProcessNALUnitOut output{};

    // Flag 0 is the normal browser-style H.264 path. Flag 1 tells MVD to
    // short-circuit coded non-IDR slices with MVD_STATUS_NALUPROCFLAG,
    // which is inappropriate for normal game-stream frames.
    const int ret =
        mvdstdProcessVideoFrame(cursor, remaining, 0, &output);
    if (!MVD_CHECKNALUPROC_SUCCESS(ret)) {
        return DecodeReturnStatus::ERROR;
    }

    if (ret == MVD_STATUS_FRAMEREADY) {
        const int render_ret =
            mvdstdRenderVideoFrame(&mvdstd_config, true);
        return render_ret == MVD_STATUS_OK ? DecodeReturnStatus::SUCCESS
                                           : DecodeReturnStatus::ERROR;
    }

    // When MVD leaves bytes unconsumed, advance to exactly that remainder.
    // This handles SPS/PPS followed by the coded slice in the same decode
    // unit without presenting stale RGB data for the parameter NALs.
    if (output.remaining_size > 0 && output.remaining_size < remaining) {
        const size_t consumed = remaining - output.remaining_size;
        cursor += consumed;
        remaining = output.remaining_size;
        continue;
    }

    // PARAMSET/OK/NALUPROCFLAG without a remainder consumed this input but
    // did not produce a complete display frame.
    return DecodeReturnStatus::NO_FRAME_PRODUCED;
}
```

- Lignes 1 : Au plus 64 tours, pour que des données abîmées ne coincent pas l'application.
- Lignes 6-10 : Donner au décodeur ce qui reste et arrêter sur une vraie erreur.
- Lignes 12-16 : Une image complète est prête : la dessiner et signaler le succès.
- Lignes 21-27 : Il reste des octets : avancer exactement jusque-là et recommencer.
- Lignes 29-32 : Tout a été lu sans produire d'image, ce qui est normal pour des réglages.

## Installer et compiler

Sur une 3DS qui exécute déjà du homebrew, le dépôt fournit deux paquets dans `dist/` : un `.cia` pour le menu d'accueil, installé avec un installateur de titres, et un `.3dsx` pour le Homebrew Launcher. Il faut aussi un PC avec Sunshine sur le même réseau.

Le README compile avec Docker. Je n'ai pas lancé ces commandes.

```bash
docker build --network=host -t moonlight-n3ds .
docker run --rm -it -v .:/moonlight-N3DS -w /moonlight-N3DS moonlight-n3ds:latest
make
```

Le code de géométrie et de profils ne dépend pas de la console : un petit programme de test le vérifie sur ordinateur. Je l'ai compilé et lancé sous Windows, avec un remplaçant pour un fichier d'en-tête, et il passe.

## Les accès demandés

| Il utilise | Pour | Attention à |
| --- | --- | --- |
| Le Wi-Fi de votre réseau local | Découverte, jumelage, diffusion | À la maison, avec votre propre PC |
| La carte SD, `sd:/3ds/moonlight/` | Hôtes, profils, réglages, diagnostics | Le dossier `keys` identifie votre console auprès du PC. Ne le partagez pas |

Le dossier garde son ancien nom Moonlight pour que les jumelages existants survivent à une mise à jour.


