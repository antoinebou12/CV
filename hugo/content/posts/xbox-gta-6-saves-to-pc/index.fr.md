---
post_kind: article
title: "Comment j’ai copié mes sauvegardes de GTA 6 de la Xbox à mon PC"
date: 2026-12-24T12:50:00-05:00
description: "Une copie en lecture seule de mes sauvegardes de GTA 6, du nuage Xbox à mon PC, sans clé USB ni console modifiée, et comment je l’ai vérifiée."
translationKey: xbox-gta-6-saves-to-pc
topic: platform
tags:
  - Xbox
  - GTA 6
  - PowerShell
  - Open Source
  - Claude Code
images: ["images/cover.png"]
image_alt: "Dessin de quatre sauvegardes de deux fichiers chacune qui descendent d'un nuage, chacune cochée"
---

Je voulais faire passer ma partie de GTA 6 de ma Xbox à VODKA, une façon non officielle d’y jouer sur PC, et pour ça, il me fallait ma sauvegarde. J’ai dirigé Claude Code vers deux projets à code ouvert, [Save Garage](https://github.com/NotHGM/save-garage) et [GTA 6 Save to Anything](https://github.com/Noamb15/gta6-save-to-anything), pour qu’il trouve où était ma sauvegarde et la télécharge. Je n’ai eu besoin ni d’une clé USB ni d’une console modifiée : les sauvegardes étaient déjà dans le nuage Xbox, et l’application Xbox de mon PC pouvait les atteindre.

<!--more-->

## Ce que j’ai récupéré

Quatre sauvegardes de l’histoire, plus les réglages du jeu et mon profil de joueur : 12 fichiers, environ 2,5 Mo en tout.

| Sauvegarde | Titre dans le menu de chargement | Progression | Date | Nom dans le nuage Xbox |
| --- | --- | --- | --- | --- |
| Emplacement 3 | Party Hard | 74,2 % | 21 déc. 2026 | `SARC0002` |
| Automatique | Party Hard | 74,2 % | 21 déc. 2026 | `SARC0015` |
| Emplacement 2 | Bricked Up | 66,3 % | 9 déc. 2026 | `SARC0001` |
| Emplacement 1 | Lab Fees | 4,9 % | 18 nov. 2026 | `SARC0000` |

Ces noms ont l’air obscurs, mais la logique est simple : les emplacements se comptent à partir de zéro, et le 15 est la sauvegarde automatique.

## Où étaient les sauvegardes

La Xbox envoie une copie de vos sauvegardes dans le nuage de Microsoft, pour que vous puissiez reprendre votre partie sur une autre console. C’est cette copie que j’ai téléchargée. Rien n’a été lu sur la console elle-même.

Chaque sauvegarde est un petit paquet de deux fichiers : `Save Game Data`, qui contient la progression, et `Save Game Header`, une courte étiquette de 296 octets. Ils vont ensemble, alors je les ai gardés par paires.

## Comment la copie s’est faite

1. **Utiliser la connexion déjà en place.** J’étais connecté à l’application Xbox sur mon PC. Le script de Save Garage s’exécute dans cette application et lui fait signer chaque requête. Je n’ai donc pas eu à lui donner de mot de passe.
2. **Trouver le jeu.** Le script a cherché GTA 6 et son identifiant, `7952987A`, dans mon historique de jeux Xbox.
3. **Lister les sauvegardes.** Le nuage a répondu avec six éléments : quatre sauvegardes de l’histoire, les réglages et le profil de joueur.
4. **Télécharger et vérifier.** Chaque fichier enregistré a été comparé à une empreinte (un hachage SHA-256) prise pendant le téléchargement, pour repérer tout dommage.
5. **Rendre le tout facile à utiliser.** Chaque sauvegarde a son dossier sur le Bureau, avec l’emplacement, le titre, la progression et la date dans le nom, et tous les fichiers sont en lecture seule. Un fichier zip contient les mêmes sauvegardes pour d’autres outils.

La première et la quatrième étape cachent un petit relais. Le script qui veut le fichier ne parle jamais lui-même au nuage :

{{< sequence title="Un fichier, du nuage à mon PC" >}}
actors: Script | Relais | Application Xbox | Nuage Xbox
Script -> Relais: GET, ce fichier
Relais -> Relais: Vérifie que le mot est permis
Relais -> Application Xbox: Signe cette requête pour moi
Application Xbox --> Relais: Une signature, jamais mon mot de passe
Relais -> Nuage Xbox: La requête signée
Nuage Xbox --> Relais: Le fichier
Relais --> Script: Le fichier
Script -> Script: Prend son empreinte et l’enregistre
{{< /sequence >}}

## Rester en lecture seule

Save Garage peut aussi renvoyer des sauvegardes modifiées vers la Xbox, et je ne voulais pas que ce soit possible, même par accident. Claude a donc utilisé une copie à part de son code de téléchargement, avec une seule ligne changée.

La ligne d’origine permet de lire, d’écrire et de supprimer :

```powershell
if ($method -notin @('GET', 'POST', 'PUT', 'DELETE')) { throw 'Unsupported broker HTTP method' }
```

La ligne modifiée permet seulement de lire :

```powershell
if ($method -cne 'GET') { throw 'READ-ONLY: only GET is permitted' }
```

Sur le Web, `GET` veut dire « montre-moi ceci », et `PUT`, « range ceci ici ». Toute demande autre que `GET` s’arrête maintenant sur une erreur. Une deuxième vérification, dans le script de téléchargement, faisait le même travail au cas où la première échouerait.

Voici un nuage pour rire, où essayer les deux lignes. Copiez une sauvegarde, remplacez-la, puis passez à la ligne modifiée et réessayez.

{{< try "readonly" >}}

C’est de `PUT` qu’il faut se méfier : ce qu’il envoie prend la place de la sauvegarde qui était là. [La ligne qui suit cette vérification](https://github.com/NotHGM/save-garage/blob/main/engine/xbox_cloud/windows/native_storage_broker.ps1) dans Save Garage limite déjà `DELETE` à rendre un verrou, la marque qu’il laisse sur le nuage pendant qu’il y travaille.

## Comment je sais que rien n’a changé

- **Seules des lectures ont été envoyées.** Le téléchargement a pris 28 requêtes, et les 28 étaient des `GET`.
- **Le nuage était identique après coup.** Une deuxième liste montrait les six mêmes éléments, avec les mêmes versions, tailles et dates. Microsoft donne à chaque fichier une marque de version qui change dès qu’on y écrit. Si les marques sont les mêmes, personne n’y a touché.
- **Les copies sont exactes.** Chaque fichier de sauvegarde du dossier sur le Bureau est identique au téléchargement, octet par octet.

## Comment le faire vous-même

Vous n’avez pas besoin de ma version modifiée : Save Garage a son propre bouton de téléchargement. Ces étapes viennent de [son guide](https://github.com/NotHGM/save-garage#xbox-cloud-saves-on-windows). De mon côté, j’ai utilisé son code directement, pas l’application. Il faut Windows 10 ou 11.

1. Sur la Xbox, sauvegardez, fermez GTA 6 et laissez-lui le temps de se synchroniser.
2. Sur le PC, connectez-vous à l’application Xbox avec le compte qui vous sert à jouer.
3. Téléchargez Save Garage depuis sa [page officielle](https://github.com/NotHGM/save-garage/releases). Il lui faut aussi un fichier de clés, qu’il propose de télécharger.
4. Choisissez **Xbox Series X|S**, lisez les avertissements et cochez la case qui dit que c’est expérimental, puis choisissez **Check Xbox account** et **Use this account**.
5. Cliquez sur **Download saves**. **Save timestamped backup** les copie ensuite dans le dossier de votre choix.
6. Arrêtez-vous là. **Send to Xbox** remplace les sauvegardes dans le nuage : n’y touchez pas si vous voulez seulement une copie.

## Bon à savoir

- **C’est un instantané.** Ce que vous jouez ensuite n’est pas dans la copie tant que vous ne refaites pas le téléchargement.
- **Ce n’est pas officiel.** Microsoft n’offre pas cet accès aux autres applications, et Save Garage prévient que ça peut cesser de fonctionner à tout moment.
- **Je n’ai pas chargé ces copies dans un jeu.** Je sais qu’elles sont identiques aux sauvegardes du nuage, ce qui n’est pas la même chose que de les avoir testées.
- **Il n’y a pas de lien vers VODKA ici.** GitHub a bloqué son dépôt le 22 décembre 2026, après un [avis de retrait de Take-Two](https://github.com/github/dmca/blob/master/2026/12/2026-12-22-take-two.md), à qui appartient Rockstar Games. Selon cet avis, ces projets reposent sur des copies console du jeu partagées sans permission. Copier vos propres sauvegardes ne demande rien de tout ça.

## Crédits

[Save Garage](https://github.com/NotHGM/save-garage) est gratuit, à code ouvert (GPL-3.0), et créé par NotHGM. Sa prise en charge du nuage Xbox [vient de LotteWS](https://github.com/NotHGM/save-garage/pull/120). Le fichier zip suit le format de sauvegarde de [GTA 6 Save to Anything](https://github.com/Noamb15/gta6-save-to-anything), de Noamb15.

Pour deux autres travaux faits avec Claude Code, voyez [comment j’ai mesuré mon Wi-Fi]({{< ref "/posts/home-wifi-audit-with-claude/index.fr.md" >}}) et [comment j’ai retrouvé les réglages de ma télé]({{< ref "/posts/lg-tv-chromecast-setup/index.fr.md" >}}).
