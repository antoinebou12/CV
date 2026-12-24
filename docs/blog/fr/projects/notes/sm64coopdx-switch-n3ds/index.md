# sm64coopdx sur Switch : la coopération en ligne sur console

> Un portage non officiel du projet multijoueur sm64coopdx vers la Nintendo Switch, avec un début de version New 3DS, pour qui fournit sa propre ROM.

- Page HTML: https://antoineboucher.info/CV/blog/fr/projects/notes/sm64coopdx-switch-n3ds/
- Langue: fr
- Traduction (en): https://antoineboucher.info/CV/blog/projects/notes/sm64coopdx-switch-n3ds/index.md
- Publié: 2026-10-23
- Mis à jour: 2026-12-24
- Auteur: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Dépôt: https://github.com/antoinebou12/sm64coopdx-switch-N3DS
- Créé: 2026-08-19. Dernière activité: 2026-10-18. Fork de coop-deluxe/sm64coopdx
- Commits : 5374. Étoiles : 4. Licence : -
- Langages : C 83%, C++ 11%, Lua 4%, Python 1%



## Déménager une maison sur une autre rue

[sm64coopdx](https://github.com/coop-deluxe/sm64coopdx), de la Coop Deluxe Team, permet à plusieurs personnes de jouer ensemble à la version PC de Super Mario 64, avec des mods en Lua. Il prolonge sm64ex-coop, créé par djoslin0. Un programme PC suppose un PC : une bibliothèque de fenêtres, un clavier, beaucoup de mémoire, un système de bureau. Une console n'offre rien de tout ça sous la même forme.

Un portage ressemble à un déménagement de maison. Les pièces restent les mêmes, mais la plomberie et le filage doivent rejoindre de nouveaux tuyaux. Ce fork fait ces raccords pour la Switch, et a commencé à les faire pour la New Nintendo 3DS.

Il n'est pas officiel et ne contient aucune donnée du jeu. Vous devez fournir votre propre ROM nord-américaine de Super Mario 64, obtenue légalement. Elle est vérifiée par son empreinte et ne fait jamais partie du dépôt ni des paquets publiés.

## Qui a fait quoi

Le jeu, la synchronisation multijoueur, l'API Lua et le système de mods sont le travail de l'équipe d'origine, bâti sur les communautés de la décompilation et du portage PC de Super Mario 64.

Mes changements sont les couches de console : commandes, son, fenêtre et cycle de vie sur Switch ; journaux de démarrage et de plantage ; correctifs CoopNet ; un transport sans fil local ; un panneau de saisie qui remplace le clavier système instable ; scripts de construction et intégration continue ; et les premières couches New 3DS. Les notes de portage nomment leurs sources : une ancienne demande de fusion Switch du projet d'origine, sm64coopNX de KakarottoCake (pour le sans-fil local) et la branche à écran divisé d'Isaac0-dev.

## Où en est chaque cible

| Cible | État |
| --- | --- |
| Switch | Versions publiées, avec salons en ligne, connexion directe et sans-fil local |
| New 3DS | Rendu, son et commandes natifs écrits. Les notes de portage disent de ne pas encore la qualifier de jouable |

Les mêmes notes dressent la liste de ce que seul le vrai matériel peut montrer : mise en veille et reprise, mémoire sur une longue séance, parties répétées à plusieurs. L'intégration continue ne teste rien de tout ça.

## Rejoindre des amis depuis le divan

**Entrer dans un salon public depuis une Switch**

```text
actors: Vous | Jeu Switch | CoopNet | Hôte
Vous -> Jeu Switch: Ouvre la liste des salons
Jeu Switch -> CoopNet: Envoie l'empreinte du programme
CoopNet --> Jeu Switch: Salons de la liste Android
Vous -> Jeu Switch: Choisit un salon
Jeu Switch -> CoopNet: Demande à entrer
CoopNet --> Jeu Switch: Chemins pour joindre l'hôte
Jeu Switch -> Hôte: Se connecte et demande les mods
Hôte --> Jeu Switch: Mods et état du monde
```

La liste de salons officielle des ordinateurs n'accepte que les programmes dont l'opérateur a approuvé l'empreinte. Une version non officielle serait refusée. Le portage envoie donc sa vraie empreinte et utilise la liste Android, le choix que les notes d'installation disent recommandé pour les portages non officiels. Envoyer l'empreinte d'un autre programme serait tricher, et les notes l'interdisent.

## Jeu commun, plomberie séparée

*Schéma : Le jeu est commun à tous. Chaque console reçoit ses propres couches de plateforme.*

Trois façons de jouer ensemble se cachent derrière une seule interface réseau : les salons CoopNet par Internet, la connexion directe par adresse et le sans-fil local. En sans-fil local, la console forme seulement le groupe ; les paquets du jeu circulent ensuite en UDP ordinaire à l'intérieur. La phrase de passe de la session est fixe dans le code source : considérez-la comme ouverte à toute personne à proximité.

## Changer un fichier sans se l'approprier

Le projet d'origine change souvent. Modifier directement ses gros fichiers ferait de chaque mise à jour une longue fusion. La construction Switch copie plutôt quelques fichiers et y applique de petites modifications exactes, sans toucher aux originaux.

[tools/switch/source_overlay.py](https://github.com/antoinebou12/sm64coopdx-switch-N3DS/blob/567fd71a962d44e006461f3085a3a7ca3a063eb4/tools/switch/source_overlay.py#L1-L26)

```python
#!/usr/bin/env python3
'''Generate narrow Switch-only source overlays from current upstream files.

Each transformation is intentionally exact. If upstream changes the expected
code, the Switch build fails here instead of silently compiling an outdated
fork of a large source file.
'''

from __future__ import annotations

import argparse
from pathlib import Path

def replace_once(text: str, old: str, new: str, label: str) -> str:
    count = text.count(old)
    if count != 1:
        raise RuntimeError(f"{label}: expected exactly one match, found {count}")
    return text.replace(old, new, 1)

def replace_exact_count(text: str, old: str, new: str, expected: int, label: str) -> str:
    count = text.count(old)
    if count != expected:
        raise RuntimeError(f"{label}: expected {expected} matches, found {count}")
    return text.replace(old, new)
```

- Lignes 2-7 : La règle de l'outil, écrite en tête : échouer bruyamment quand l'original change.
- Lignes 15-19 : Une modification. Le texte à remplacer doit apparaître exactement une fois ; zéro ou deux occurrences arrêtent la construction.
- Lignes 22-26 : La même vérification pour un texte attendu plusieurs fois.

C'est comme une épingle de couturier qui refuse d'entrer si le tissu a bougé.

Voici une des vraies modifications. Le code des manettes est écrit pour la version 3 de SDL, la bibliothèque qui lit claviers et manettes, alors que cette construction utilise la version 2. Entre les deux, une constante a changé de nom :

| Dans le fichier d'origine | Dans la copie Switch | À trouver |
| --- | --- | --- |
| `#include <SDL3/SDL.h>` | `#include <SDL2/SDL.h>` | une fois |
| `SDL_SCANCODE_COUNT` | `SDL_NUM_SCANCODES` | 6 fois |

Si l'équipe d'origine ajoute demain un septième usage de cette constante, la construction s'arrête et nomme la modification qui ne correspond plus. Sans ce compte, le septième passerait inaperçu et casserait quelque chose de moins évident.

## Laisser au jeu la place de se tenir

Un programme garde ses données de travail temporaires dans une pile, de taille fixe. Le jeu en demande plus que ce qu'offre le fil principal de la Switch, donc le portage le démarre sur un nouveau fil avec une pile de 8 Mio.

[src/pc/platform/switch/switch_platform.c](https://github.com/antoinebou12/sm64coopdx-switch-N3DS/blob/567fd71a962d44e006461f3085a3a7ca3a063eb4/src/pc/platform/switch/switch_platform.c#L72-L107)

```c
int switch_platform_run_main_on_game_thread(SwitchPlatformMainFn entry, int argc, char **argv) {
    if (entry == NULL) {
        return -1;
    }

    SwitchMainThreadContext context = {
        .entry = entry,
        .argc = argc,
        .argv = argv,
        .result = -1,
    };

    Thread thread;
    Result rc = threadCreate(
        &thread,
        switch_platform_main_thread_entry,
        &context,
        NULL,
        SWITCH_PLATFORM_GAME_STACK_SIZE,
        0x2C,
        -2
    );
    if (R_FAILED(rc)) {
        return -1;
    }

    rc = threadStart(&thread);
    if (R_FAILED(rc)) {
        threadClose(&thread);
        return -1;
    }

    threadWaitForExit(&thread);
    threadClose(&thread);
    return context.result;
}
```

- Lignes 1-4 : Rien à lancer, c'est une erreur.
- Lignes 6-11 : Un petit paquet apporte les arguments et rapporte le résultat.
- Lignes 14-22 : Un fil avec la grande pile définie dans l'en-tête, à la priorité 0x2C sur le cœur par défaut.
- Lignes 27-35 : On le démarre, on attend la fin du jeu, on nettoie et on rend son résultat.

## La leçon de la 3DS : la mémoire est un réglage

Le paquet New 3DS n'arrivait pas à démarrer les graphismes sur une vraie console alors que les émulateurs l'exécutaient bien. La cause : un fichier de description qui demandait les 64 Mo de l'ancienne console. Le code et les données du jeu en prenaient presque tout. Demander le mode 124 Mo de la New 3DS a réglé le problème, et un test protège maintenant ce réglage. Les émulateurs l'ignorent, d'où une panne visible seulement sur le matériel.

Le paquet ci-dessous échoue comme à l'époque. Trouvez qui vous aurait dit que tout allait bien, puis faites-le démarrer sur la vraie console.

Deux réglages devaient être justes, et aucun n'est dans le code du jeu : la mémoire que le paquet demande, et la part que la pile peut en utiliser.

## Installer et compiler

Sur une Switch qui exécute déjà du homebrew, le guide d'installation dit : extraire le ZIP de la version à la racine de la carte SD, ajouter votre ROM sous `switch/sm64coopdx/baserom.us.z64` et lancer le Homebrew Menu en mode application complète.

Pour compiler, il faut Docker et votre propre ROM à la racine du dépôt. Je n'ai pas lancé cette commande pour cette page.

```bash
git clone https://github.com/antoinebou12/sm64coopdx-switch-N3DS.git
cd sm64coopdx-switch-N3DS
docker run --rm -v "$PWD:/src" -w /src devkitpro/devkita64:latest bash -lc \
  'source /opt/devkitpro/switchvars.sh && make -f Makefile.switch-sdmc SWITCH_COOPNET=1 switch-nro -j1'
```

L'intégration continue compile aussi les couches de console sans aucune ROM, ce qui fait ressortir tôt un changement qui casse.

## S'il ne démarre pas

| Ce que vous voyez | Ce que le guide d'installation dit de vérifier |
| --- | --- |
| Un message de ROM absente ou invalide | Le nom du fichier, la région (Amérique du Nord) et l'empreinte |
| Un blocage, ou un manque de mémoire | Lancer le Homebrew Menu en mode application complète, pas depuis l'album |
| Le salon d'un ami absent de la liste | Il est peut-être dans la liste des ordinateurs. La Switch montre celle d'Android |
| Un plantage | Le dossier `switch/sm64coopdx/logs/`, en commençant par `startup.log` |

## Les accès demandés

| Il utilise | Pour | Attention à |
| --- | --- | --- |
| Internet | Salons et jeu à distance | Jouez avec des gens de confiance ; les mods viennent de l'hôte |
| Réseau local et sans-fil local | Jouer à proximité | Une partie hébergée est joignable par les gens autour |
| La carte SD | Votre ROM, sauvegardes, mods et journaux | Retirez mots de passe et données privées avant de partager un journal |


