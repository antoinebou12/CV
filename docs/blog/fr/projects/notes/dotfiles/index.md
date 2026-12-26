# dotfiles : préparer une nouvelle machine Linux

> Des scripts shell qui installent Vim, Zsh, tmux et des outils de développement sur une machine neuve, pour ne plus le faire à la main.

- Page HTML: https://antoineboucher.info/CV/blog/fr/projects/notes/dotfiles/
- Langue: fr
- Traduction (en): https://antoineboucher.info/CV/blog/projects/notes/dotfiles/index.md
- Publié: 2026-10-23
- Mis à jour: 2026-12-26
- Auteur: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Dépôt: https://github.com/antoinebou12/.dotfiles
- Créé: 2021-02-27. Dernière activité: 2023-12-15
- Commits : 21. Étoiles : 2. Licence : MIT
- Langages : Shell 100%



## Le problème de la machine neuve

Un nouvel ordinateur ou une machine virtuelle arrive vide. On passe ensuite une soirée à installer l'éditeur, le thème du shell, le multiplexeur de terminal et les langages habituels. Les **dotfiles** sont les fichiers de réglages dont le nom commence par un point, comme `.vimrc` ; on les garde dans un dépôt pour que la soirée devienne une commande.

Celui-ci contient un installateur, un désinstallateur, un script de mise à jour et un petit script pour le message de connexion. Il couvre Vim (avec [amix/vimrc](https://github.com/amix/vimrc)), Oh My Zsh, tmux, puis Python, Java, Node, .NET, Go, Rust, Docker, kubectl, les outils en ligne de commande d'AWS et d'Azure, JupyterLab et des outils réseau.

## Lancer une étape

```bash
git clone https://github.com/antoinebou12/.dotfiles.git
cd .dotfiles
bash install.sh help              # list the options
bash install.sh install_vimrc     # run one
```

Je n'ai pas exécuté les scripts pour cette page. Lisez-les d'abord : ils utilisent `sudo`.

**Installer la configuration Vim**

```text
actors: Vous | install.sh | Gestionnaire | GitHub
Vous -> install.sh: `bash install.sh install_vimrc`
install.sh -> install.sh: Lit `/etc/os-release`
install.sh -> Gestionnaire: Installe `vim` et `git`
install.sh -> GitHub: Clone amix/vimrc dans `~/.vim_runtime`
install.sh -> install.sh: Lance l'installateur de ce projet
install.sh --> Vous: Ajoute `alias vi=vim` une seule fois
```

## Un script, plusieurs distributions

Les distributions Linux ne s'entendent pas sur la façon d'installer un logiciel : `apt-get`, `pacman`, `dnf`, `yum`. Une fonction cache la différence.

*Schéma : Le fichier /etc/os-release décide du gestionnaire de paquets.*

[install.sh](https://github.com/antoinebou12/.dotfiles/blob/52ff3c19bdebfbebf1d9e320fff199044bdf5e13/install.sh#L53-L87)

```bash
install_package(){
    echo "apt install $@"
    dist_check
    if [ "$DISTRO" == "ubuntu" ] || [ "$DISTRO" == "debian" ] || [ "$DISTRO" == "raspbian" ]; then
        for var in "$@"; do
            exec_root "apt-get -qq install -y $var" >/dev/null
        done
        return 0
    fi
    if [ "$DISTRO" == "arch" ]; then
        for var in "$@"; do
            exec_root "pacman -Syu --noconfirm $var" >/dev/null
        done
        return 0
    fi
    if [ "$DISTRO" = 'fedora' ]; then
        for var in "$@"; do
            exec_root "dnf install -y $var" >/dev/null
        done
        return 0
    fi
    if [ "$DISTRO" == "centos" ] || [ "$DISTRO" == "redhat" ]; then
        for var in "$@"; do
            exec_root "yum install -y $var" >/dev/null
        done
        return 0
    fi
    if [ "$OSTYPE" == "Darwin" ]; then
        for var in "$@"; do
            exec_root "brew install -q -y $var" > /dev/null
        done
        return 0
    fi
    return 1
}
```

- Lignes 3 : Remplit `DISTRO` à partir de `/etc/os-release`, le fichier où Linux dit qui il est.
- Lignes 4-9 : Debian, Ubuntu et Raspberry Pi OS partagent `apt-get`. La boucle installe un nom à la fois.
- Lignes 10-15 : Arch utilise `pacman`. `-Syu` met aussi à jour tout le système, plus que demandé.
- Lignes 28-33 : Prévu pour macOS, mais `dist_check` a déjà arrêté le script, puisque macOS n'a pas de `/etc/os-release`.
- Lignes 34 : Tout le reste : signaler l'échec.

La fonction `exec_root` qu'elle appelle n'ajoute `sudo` que si vous n'êtes pas déjà administrateur.

## Des pièges à connaître

Ils sont réels et faciles à comprendre :

- **Sourcer n'est pas exécuter.** Le README dit de `source` les scripts. Sourcer `install.sh` sans option affiche l'aide et ferme votre shell. Sourcer `uninstall.sh` lance toutes les suppressions d'un coup.
- **Le désinstallateur est radical.** Exécuter `uninstall.sh` retire Java, Go, Rust, les outils infonuagiques et Node, en plus des réglages de l'éditeur. Seuls les fichiers de Vim et de tmux sont sauvegardés. Il appelle aussi `uninstall_oh_my_zsh`, que le fichier ne définit nulle part : Oh My Zsh reste donc en place.
- **Des documents en ligne sans guillemets.** Le thème zsh et `.tmux.conf` sont écrits avec `<< EOF` : le shell remplace les `$variables` pendant l'écriture. `<< 'EOF'` les garderait en texte.
- **Les réglages tmux supposent leur cadre.** La plupart des lignes suivent le format d'Oh my tmux!, que le script n'installe pas.
- **`update.sh` ne fait que définir des fonctions** : l'exécuter ne fait rien ; il faut le sourcer et en appeler une.
- **Des versions figées en 2021**, comme Go 1.16.5 et .NET 3.1, tous deux hors support.

## Une couleur perdue en chemin {#colour}

Le document en ligne sans guillemets est le plus difficile à voir, alors le voici au ralenti. Un document en ligne est le bloc de texte entre `<< EOF` et `EOF` qu'un script écrit dans un fichier. L'installateur écrit ainsi les couleurs de l'invite de commande :

| Dans `install.sh` | Dans le fichier écrit |
| --- | --- |
| `%{$fg_bold[green]%}%n@%m` | `%{[green]%}%n@%m` |
| `RPS1="${return_code}"` | `RPS1=""` |

La version écrite est ce que bash affiche vraiment quand ces lignes sont exécutées seules. Les noms `$fg_bold` et `$return_code` auront un sens pour zsh plus tard, mais aucun pour bash pendant l'installation : il les remplace donc par du vide. Une invite qui utilise ce thème montre alors le mot `[green]` au lieu de devenir verte. Deux apostrophes, `<< 'EOF'`, disent à bash de copier le texte tel quel. L'erreur passe facilement inaperçue ici, parce que l'installateur écrit ce thème, mais en active un autre, `lukerandall`.

Ajoutez les apostrophes et regardez la couleur revenir. Revenez ensuite à `<< EOF` et trouvez une autre façon de la sauver.

Il y a au moins deux autres façons : une barre oblique inversée devant chaque `$`, ou `%F{green}`, un code de couleur de zsh sans aucun `$` à remplacer.

## Une installation qui échoue et dit que tout va bien {#quiet}

Une commande répond par un nombre quand elle se termine : 0 pour un succès, autre chose pour un échec. La suivante peut le lire et s'arrêter. Ici, `exec_root` lance la commande, puis répond toujours 0.

J'ai repris ses lignes et remplacé `sudo` par une doublure qui échoue comme `apt-get` devant un paquet qui n'existe pas :

| Qui répond | Avant | Réparé |
| --- | --- | --- |
| La commande d'installation | 100, un échec | 100, un échec |
| `exec_root` | 0, un succès | 100, un échec |
| `install_package` | 0, un succès | 1, un échec |

Le message « Unable to locate package » passe quand même à l'écran, mais le script continue comme si de rien n'était. C'est un ami qui dit « tout est beau » sans avoir vérifié.

La réparation tient en deux petits changements. `return $?` dans `exec_root` transmet la réponse de la dernière commande, et `|| return 1` après chaque appel dans `install_package` s'arrête au premier échec.

## Les accès nécessaires

| Il utilise | Pour | À savoir |
| --- | --- | --- |
| `sudo` | Installer et retirer des paquets | Lancez-le comme votre utilisateur et laissez-le demander |
| Des téléchargements | Oh My Zsh, nvm, rustup, Docker et d'autres | Plusieurs envoient un script téléchargé directement au shell : vous faites confiance à l'éditeur chaque fois |
| Votre dossier personnel | `.vimrc`, `.zshrc`, `.tmux.conf`, `.bashrc` | `.tmux.conf` est écrasé |
| `/etc/update-motd.d` | `motd/motd.sh`, qui affiche des informations système à la connexion | Exige les droits d'administrateur |

Essayez-le dans une machine virtuelle ou un conteneur jetable avant une machine qui compte.


