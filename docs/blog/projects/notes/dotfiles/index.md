# dotfiles: setting up a new Linux machine

> Shell scripts that set up Vim, Zsh, tmux and development tools on a fresh machine, for someone tired of doing it by hand.

- HTML page: https://antoineboucher.info/CV/blog/projects/notes/dotfiles/
- Language: en
- Translation (fr): https://antoineboucher.info/CV/blog/fr/projects/notes/dotfiles/index.md
- Published: 2026-10-23
- Updated: 2026-12-26
- Author: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Repository: https://github.com/antoinebou12/.dotfiles
- Created: 2021-02-27. Last activity: 2023-12-15
- Commits: 21. Stars: 2. License: MIT
- Languages: Shell 100%



## The new machine problem

A new computer or virtual machine starts bare. You then spend an evening installing the editor, the shell theme, the terminal multiplexer and the programming languages you always use. **Dotfiles** are the settings files whose names begin with a dot, such as `.vimrc`; people keep them in a repository so the evening becomes a command.

This one holds an installer, an uninstaller, an updater and a small script for the login message. It covers Vim (through [amix/vimrc](https://github.com/amix/vimrc)), Oh My Zsh, tmux, then Python, Java, Node, .NET, Go, Rust, Docker, kubectl, the AWS and Azure command lines, JupyterLab and network tools.

## Running one step

```bash
git clone https://github.com/antoinebou12/.dotfiles.git
cd .dotfiles
bash install.sh help              # list the options
bash install.sh install_vimrc     # run one
```

I did not run the scripts for this page. Read them first: they use `sudo`.

**Installing the Vim setup**

```text
actors: You | install.sh | Package manager | GitHub
You -> install.sh: `bash install.sh install_vimrc`
install.sh -> install.sh: Reads `/etc/os-release`
install.sh -> Package manager: Installs `vim` and `git`
install.sh -> GitHub: Clones amix/vimrc into `~/.vim_runtime`
install.sh -> install.sh: Runs the project's own installer
install.sh --> You: Adds `alias vi=vim` once
```

## One script, several distributions

Linux distributions disagree on how to install software: `apt-get`, `pacman`, `dnf`, `yum`. One function hides the difference.

*Diagram: The file /etc/os-release decides which package manager is used.*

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

- Lines 3: Fills `DISTRO` from `/etc/os-release`, the file where Linux says who it is.
- Lines 4-9: Debian, Ubuntu and Raspberry Pi OS share `apt-get`. The loop installs one name at a time.
- Lines 10-15: Arch uses `pacman`. `-Syu` also upgrades the whole system, more than you asked for.
- Lines 28-33: Meant for macOS, but `dist_check` has already stopped the script there, since macOS has no `/etc/os-release`.
- Lines 34: Anything else: report failure.

The `exec_root` helper it calls adds `sudo` only when you are not already the administrator.

## Traps worth knowing

These are real and easy to learn from:

- **Sourcing is not running.** The README says to `source` the scripts. Sourcing `install.sh` without an option shows the help and exits your shell. Sourcing `uninstall.sh` runs every removal at once.
- **The uninstaller is drastic.** Running `uninstall.sh` removes Java, Go, Rust, cloud tools and Node, besides the editor settings. Only the Vim and tmux files are backed up. It also calls `uninstall_oh_my_zsh`, which the file never defines, so Oh My Zsh stays.
- **Unquoted here-documents.** The zsh theme and `.tmux.conf` are written with `<< EOF`, so the shell replaces `$variables` while writing. Writing `<< 'EOF'` would keep them as text.
- **tmux settings need their framework.** Most lines follow the Oh my tmux! format, which the script does not install.
- **`update.sh` only defines functions**, so running it does nothing; source it and call one.
- **Versions are pinned to 2021**, such as Go 1.16.5 and .NET 3.1, both past their support.

## A colour lost on the way {#colour}

The unquoted here-document is the hardest of them to see, so here it is in slow motion. A here-document is the block of text between `<< EOF` and `EOF` that a script writes into a file. The installer writes the colours of the prompt that way:

| In `install.sh` | In the file it writes |
| --- | --- |
| `%{$fg_bold[green]%}%n@%m` | `%{[green]%}%n@%m` |
| `RPS1="${return_code}"` | `RPS1=""` |

The written version is what bash really prints when those lines run on their own. The names `$fg_bold` and `$return_code` mean something to zsh later, but nothing to bash while it installs, so bash replaces them with nothing. A prompt that uses this theme then shows the word `[green]` instead of turning green. Two quotes, `<< 'EOF'`, tell bash to copy the text as it is. The mistake is easy to miss here, because the installer writes this theme but turns on another one, `lukerandall`.

Add the quotes and watch the colour come back. Then go back to `<< EOF` and find another way to save it.

There are at least two other ways: a backslash before each `$`, or `%F{green}`, a zsh colour code that has no `$` for bash to replace.

## An install that fails and says it worked {#quiet}

A command answers with a number when it ends: 0 for success, anything else for failure. The next one can read it and stop. Here, `exec_root` runs the command, then always answers 0.

I took its lines and replaced `sudo` with a stand-in that fails the way `apt-get` does when a package does not exist:

| Who answers | Before | Repaired |
| --- | --- | --- |
| The install command | 100, a failure | 100, a failure |
| `exec_root` | 0, success | 100, a failure |
| `install_package` | 0, success | 1, a failure |

The message “Unable to locate package” still goes by on the screen, but the script carries on as if nothing had happened. It is a friend who says “all good” without checking.

The repair takes two small changes. `return $?` in `exec_root` passes on the answer of the last command, and `|| return 1` after each call in `install_package` stops at the first failure.

## Access it needs

| It uses | For | What to know |
| --- | --- | --- |
| `sudo` | Installing and removing packages | Run it as your own user and let it ask |
| Downloads from the internet | Oh My Zsh, nvm, rustup, Docker and others | Several pipe a downloaded script straight into a shell: you trust the publisher each time |
| Your home folder | `.vimrc`, `.zshrc`, `.tmux.conf`, `.bashrc` | `.tmux.conf` is overwritten |
| `/etc/update-motd.d` | `motd/motd.sh`, which shows system information at login | Needs administrator rights |

Try it in a throwaway virtual machine or container before a machine you care about.


