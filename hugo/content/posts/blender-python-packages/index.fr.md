---
title: "Installer des paquets Python pour Blender sans figer l'interface"
date: 2025-02-08T12:00:00-04:00
lastmod: 2026-12-24T12:00:00-05:00
description: "Un court script qui installe des paquets pip dans le Python de Blender sans bloquer l'interface, et les cas où il vaut mieux livrer des wheels."
translationKey: blender-python-packages
topic: graphics
post_kind: tutorial
tags:
  - Blender
  - Python
  - pip
  - Addons
images:
  - images/blender-scripting-installer.webp
image_alt: "L'espace Scripting de Blender avec un script d'installation ouvert dans l'éditeur de texte et la console système à côté"
show_hero: false
---

Vous écrivez une extension Blender, elle a besoin de `meshio`, vous lancez `pip install meshio`, et Blender répète que le module n'existe pas. Le paquet est allé dans le mauvais Python. Voici un court script qui le place dans le bon pendant que l'interface reste utilisable, et la raison d'être de chaque partie.

<!--more-->

## Deux Python sur un même ordinateur

Blender est livré avec son propre interpréteur Python. Celui de votre terminal est un autre programme, avec un autre dossier de paquets, souvent une autre version, et aucun des deux ne regarde dans le dossier de l'autre.

*pip* est l'outil qui télécharge les paquets Python et les range dans un dossier. Il travaille pour le Python qui l'a lancé. Dans un terminal, c'est celui de l'ordinateur : l'installation réussit, et Blender ne trouve toujours rien.

{{< diagram "article-pythons" "Les deux installations réussissent. Seule celle du script arrive là où Blender regarde." >}}

Deux éléments règlent le problème. Dans Blender, `sys.executable` désigne le Python de Blender : on peut donc s'en servir pour lancer pip. Et chaque utilisateur a un dossier `scripts/modules` que Blender ajoute à son chemin d'importation. On peut y écrire sans droits d'administrateur, contrairement au dossier du programme sous Windows.

Installez un paquet de quatre façons et voyez ce que chacune donne. Pip annonce une réussite à tout coup.

{{< try "whichpython" >}}

Le piège le mieux caché est le Python de Blender sans `--target`. Il ne peut pas écrire dans le dossier du programme, alors pip se rabat sur votre dossier personnel pour cette version de Python. Blender ne regarde pas dans ce dossier, à moins d'être lancé avec [`--python-use-system-env`](https://docs.blender.org/manual/en/latest/advanced/command_line/arguments.html).

Je suis tombé sur ce problème en ajoutant des paquets à [bloc, mon extension de stockage infonuagique]({{< ref "/posts/bloc-blender-cloud-storage/index.fr.md" >}}), qui utilise la même astuce.

![Blender 4.3 avec la première version de l'installateur dans l'éditeur de texte, la console à gauche et le cube par défaut au-dessus](images/blender-scripting-installer.webp "La première version de l'installateur dans l'espace Scripting de Blender.")

## Le script

```python
import importlib.util
import site
import subprocess
import sys

import bpy

REQUIRED = {
    "meshio": "meshio==5.3.4",
    "fileseq": "fileseq==1.15.2",
}


def modules_dir():
    path = bpy.utils.user_resource("SCRIPTS", path="modules", create=True)
    site.addsitedir(path)
    return path


def popup(message, icon="INFO"):
    def draw(self, _context):
        self.layout.label(text=message)

    bpy.context.window_manager.popup_menu(draw, title="Python packages", icon=icon)


def install_missing():
    target = modules_dir()
    missing = [
        spec for name, spec in REQUIRED.items()
        if importlib.util.find_spec(name) is None
    ]
    if not missing:
        return

    process = subprocess.Popen(
        [sys.executable, "-m", "pip", "install", "--target", target, *missing]
    )

    def check():
        code = process.poll()
        if code is None:
            return 1.0  # still installing, look again in one second
        importlib.invalidate_caches()
        if code == 0:
            popup("Packages installed. Restart Blender if an import still fails.")
        else:
            popup("pip failed. Open the system console for details.", icon="ERROR")
        return None  # stop the timer

    bpy.app.timers.register(check, first_interval=1.0)


install_missing()
```

Pour l'essayer, ouvrez l'espace Scripting, collez-le dans l'éditeur de texte et appuyez sur Run Script. Sous Windows, `Window > Toggle System Console` montre ce que fait pip.

Dans une extension, gardez les fonctions et appelez `install_missing()` depuis `register()`. Importez les paquets dans les opérateurs qui s'en servent. Un import en haut du fichier s'exécute avant l'installation et empêche l'extension de se charger.

`REQUIRED` associe le nom qu'on importe au nom qu'on installe, parce qu'ils peuvent différer : on installe `Pillow` et on importe `PIL`.

Lu de haut en bas, le script fait ceci :

{{< diagram "article-install" "La boucle garde Blender utilisable. Elle pose une courte question chaque seconde et n'attend jamais la réponse." >}}

## Pourquoi il n'y a pas de fil d'exécution

Ma première version lançait pip dans un fil d'arrière-plan et mettait à jour la barre de progression de Blender à partir de là. C'est justement ce que la documentation de Blender [déconseille](https://docs.blender.org/api/current/info_gotchas_threading.html) : son interface Python n'est pas prévue pour plusieurs fils, et y toucher depuis un autre fil peut faire planter le programme d'une manière difficile à retracer.

Pip n'a pas besoin de fil, puisqu'il s'exécute déjà dans un processus séparé. `Popen` le démarre et rend la main tout de suite. Une minuterie s'exécute ensuite chaque seconde sur le fil principal de Blender et demande si le processus a terminé. Elle seule touche à l'interface.

La première version annonçait aussi un succès même quand un paquet avait échoué. Celle-ci lit le code de sortie de pip.

Un *code de sortie* est le nombre que chaque programme laisse en se terminant. Zéro veut dire que tout s'est bien passé, et toute autre valeur que quelque chose a échoué.

Cette version a été vérifiée dans Blender 5.0.1 sous Windows, en mode sans interface, en installant un petit paquet local dans un profil vide.

## Quand un paquet amène ses amis

Avec `--target`, pip ignore ce que Blender possède déjà. `meshio` dépend de NumPy, alors pip télécharge un autre NumPy à côté de celui de Blender. Si les versions diffèrent, d'autres extensions peuvent cesser de fonctionner de façon déroutante.

Vérifiez la version de Blender dans sa console Python avec `import numpy; numpy.__version__`, puis fixez cette même version dans `REQUIRED`, ou installez avec `--no-deps` et dressez vous-même la liste de ce qu'il faut. Fixez aussi tout le reste. Une nouvelle version de Blender peut passer à un Python plus récent, et un paquet compilé pour l'un ne se chargera pas dans l'autre.

## Si l'importation échoue encore

Deux lignes tapées dans la console Python de Blender répondent à la plupart des questions :

```python
import importlib.util
import sys

print(sys.executable)
print(importlib.util.find_spec("meshio"))
```

La première indique quel Python s'exécute. Sur mon ordinateur Windows, c'est `C:\Program Files\Blender Foundation\Blender 5.0\5.0\python\bin\python.exe`. Si le chemin est hors du dossier de Blender, vous êtes dans la mauvaise console. La deuxième dit où le paquet a été trouvé, ou `None` si Blender ne le voit pas.

| Ce que vous voyez | Cause probable | Quoi faire |
| --- | --- | --- |
| `None`, alors que pip a annoncé une réussite | Le pip du terminal l'a installé pour l'autre Python | Lancez le script dans Blender |
| `None`, et la fenêtre a dit que pip a échoué | Pas de réseau, ou une version qui n'existe pas | Lisez le message de pip dans la console système |
| Le paquet est trouvé, mais l'extension ne se charge pas | Une importation en haut du fichier s'exécute trop tôt | Déplacez-la dans l'opérateur |
| `None`, et pip a dit « Defaulting to user installation » | Le paquet est dans votre dossier personnel, que Blender ignore | Ajoutez `--target`, comme le fait le script |
| `cannot import name '_imaging'`, ou une autre plainte sur une partie compilée | Le paquet a été compilé pour une autre version de Python | Installez-le avec le Python de Blender |
| Une autre extension a cessé de marcher en même temps | Un deuxième NumPy est arrivé | Comparez les versions, comme dans la section précédente |

## Si vous comptez la publier

Télécharger du code au premier lancement convient à vos propres outils ou à une petite équipe. Pour ce que vous distribuez, Blender 4.2 a apporté une meilleure solution : des extensions qui transportent leurs paquets. On télécharge les fichiers wheel, on les place dans un dossier `wheels` et on les énumère dans `blender_manifest.toml` :

Un *wheel* est un paquet déjà prêt à installer, dans un seul fichier. Son nom dit à quoi il convient. Dans l'exemple donné ici, `py3-none-any` signifie n'importe quel Python 3, sur n'importe quel système.

```toml
wheels = [
  "./wheels/fileseq-1.15.2-py3-none-any.whl",
]
```

Blender les installe avec l'extension, hors ligne, et il n'y a plus d'étape de premier lancement à expliquer. La [page du manuel sur les wheels](https://docs.blender.org/manual/en/latest/advanced/extensions/python_wheels.html) traite des paquets qui contiennent du code compilé, pour lesquels il faut un fichier par plateforme.

Je commencerais par là aujourd'hui, et je garderais le script pour les expériences qui ne quittent jamais mon ordinateur. Une version antérieure de cet article a paru sur [Medium](https://medium.com/@antoine.boucher012/a-method-to-install-python-packages-for-add-ons-plugins-in-blender-windows-blender-4-2-98bcbe10fa81).
