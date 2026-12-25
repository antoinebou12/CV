# Le soir où ma télé LG a effacé son écran d’accueil

> Ma télé LG rootée a supprimé mon lanceur. Comment j’ai trouvé la minuterie en cause, rendu le tout résistant au redémarrage et allégé un Chromecast.

- Page HTML: https://antoineboucher.info/CV/blog/fr/posts/lg-tv-chromecast-setup/
- Langue: fr
- Traduction (en): https://antoineboucher.info/CV/blog/posts/lg-tv-chromecast-setup/index.md
- Publié: 2026-12-24
- Mis à jour: 2026-12-24
- Tags: LG WebOS, Chromecast, Homebrew, Claude Code
- Auteur: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)



J’aime les télés simples : un écran d’accueil propre, les cinq applications que j’utilise pour vrai, pas de pub. C’est ce que j’avais sur ma LG, jusqu’au soir où je l’ai allumée et où tout avait disparu. Voici comment j’ai trouvé ce qui avait tout effacé, comment j’ai fait pour qu’un redémarrage ramène tout, et ce que j’ai changé sur mon Chromecast pendant que j’y étais. J’ai fait tout ça avec Claude Code.

## L’écran d’accueil que je voulais

La télé est une LG 50UN7000, et elle est rootée. Rooter un appareil, c’est obtenir les droits d’administrateur sur quelque chose qui nous appartient, pour y installer des logiciels que le fabricant n’avait pas prévus. La mienne démarre sur un lanceur bâti à partir de [CleanYourTV](https://github.com/lasharor/cleanyourtv-WebOS) plutôt que sur l’accueil de LG.

![Écran d’accueil de la télé sur fond sombre. L’heure, la date et les réglages d’image sont en haut, suivis de Netflix, YouTube, Disney+, Prime Video et Spotify, de deux titres à continuer et de trois entrées HDMI, dont une nommée Game console](https://antoineboucher.info/CV/blog/posts/lg-tv-chromecast-setup/images/lg-tv-launcher.png "L’accueil de la LG après un redémarrage complet. Il est revenu comme ça tout seul.")

Netflix, YouTube, Disney+, Prime Video et Spotify ont droit aux grandes tuiles. Au-dessus, de petites icônes montrent le Wi-Fi, le volume, la luminosité et les modes d’image et de son. Elles sont là pour un coup d’œil, rien de plus.

Les deux autres rangées se remplissent toutes seules. « Continue Watching » suit ce qui est en cours d’écoute, pour chaque profil. La rangée des entrées détecte ce qui est branché dans chaque port HDMI et lui donne un nom : ma console est devenue « Game console » sans que je tape quoi que ce soit. Tout vient de la télé elle-même, donc je n’ai aucune liste à tenir à jour.

AirPlay et la diffusion depuis le téléphone fonctionnent toujours. La pub et le pistage sont bloqués en arrière-plan, sans toucher aux applications de streaming.

## Retour à la case départ

Puis est arrivé le soir où la télé s’est allumée sur l’accueil de LG. Plus de lanceur, plus de rangées d’applications, comme si je n’avais jamais rien installé. La redémarrer n’y changeait rien.

La cause est un piège qui peut attendre d’autres propriétaires de LG rootées. Le homebrew, ces logiciels faits par des passionnés, s’installe dans un dossier nommé `/media/developer`. Ce dossier appartient à l’application Developer Mode de LG, conçue pour les gens qui testent leurs propres applications, et ce mode fonctionne avec une minuterie de [1 000 heures](https://www.webosbrew.org/devmode), un peu moins de six semaines. Quand la session expire, webOS ne fait pas que désactiver les fonctions de développement. Il supprime le dossier au complet.

Mon lanceur était là. Le [Homebrew Channel](https://github.com/webosbrew/webos-homebrew-channel) aussi, et c’est lui qui rétablit l’accès root à chaque démarrage.

*Schéma : Avant la réparation. L’outil qui aurait pu ramener le lanceur se trouvait dans le dossier supprimé.*

Voilà pourquoi redémarrer ne servait à rien. L’outil de réparation avait été effacé en même temps que ce qu’il devait réparer.

On sous-estime facilement cette minuterie, parce qu’il ne se passe rien pendant des semaines. Faites avancer les jours.

Prolonger la session fonctionne, mais la télé devient alors une corvée avec une date limite. La réparation ci-dessous est la version où les jours ne comptent plus.

## Tout ramener, pour de bon

La réparation s’est faite en trois étapes :

1. **Rooter la télé de nouveau.** J’ai utilisé [pwnLG](https://github.com/switchboy/pwnLG), qui s’appuie sur une faille appelée SlopBro et réinstalle le Homebrew Channel. Mon seul geste a été d’accepter une demande de connexion sur la télé.
2. **Sortir le root de la minuterie.** La télé garde un petit marqueur qui indique que Developer Mode est actif. Ce marqueur est maintenant un élément permanent qui appartient au compte administrateur : il n’y a plus de compte à rebours derrière.
3. **Désinstaller l’application Developer Mode.** Sans elle, aucune session ne peut expirer, et rien ne déclenche la suppression.

J’ai aussi fermé quelques portes. L’accès à distance passe seulement par une clé SSH, telnet est désactivé, et les mises à jour automatiques de LG sont bloquées, parce que l’une d’elles pourrait retirer le root sans prévenir.

Ensuite, le test qui comptait : un redémarrage complet, sans rien brancher et sans toucher à la télécommande. Le lanceur est revenu comme page d’accueil. « Continue Watching », les entrées, les icônes d’état, l’accès root et le blocage de la pub aussi.

## Une mise au point pour le Chromecast

Le Chromecast avec Google TV n’avait rien perdu. Il traînait seulement des choses que je n’utilise pas, comme YouTube Music et un navigateur web, et n’avait aucun raccourci en haut. Claude Code y a travaillé par la connexion de débogage qu’offrent les appareils Android.

![Écran d’accueil du Chromecast avec une très grande horloge, six applications dont YouTube Music et un navigateur nommé BrowseHere, et des boutons pour le Play Store, les paramètres et l’ajout d’une application](https://antoineboucher.info/CV/blog/posts/lg-tv-chromecast-setup/images/chromecast-before.png "Avant : une horloge énorme, deux applications que je n’utilise pas et aucun raccourci.")

![Écran d’accueil du Chromecast. YouTube, Prime Video, Disney+, Netflix et Spotify sont dans la première rangée, cinq titres à continuer dans la deuxième, et des raccourcis vers Gemini, le compte et les paramètres en haut à droite](https://antoineboucher.info/CV/blog/posts/lg-tv-chromecast-setup/images/chromecast-after.png "Après : mes cinq applications, mes titres en cours et les raccourcis en haut à droite.")

Il a maintenant les cinq mêmes applications que la LG. Tout ce dont je pouvais me passer a été désinstallé, sauf Moonlight et Steam Link, qui me servent à diffuser des jeux depuis mon PC. (J’ai aussi [travaillé sur un client Moonlight pour la Switch](https://antoineboucher.info/CV/blog/fr/posts/artemis-switch-frame-pacing/).) La rangée du haut a gagné de petites icônes pour Gemini, mon compte et les paramètres.

Le reste se voit moins. Beaucoup d’applications avaient le droit de démarrer avec l’appareil et de rester en mémoire. J’ai arrêté celles qui n’avaient aucune raison de tourner. Nous avons mesuré le temps d’ouverture à froid, la mémoire libre et la charge du processeur, avant et après. Résultat : plus de mémoire libre au repos et des applications qui s’ouvrent plus vite. À la fin, j’ai désactivé l’accès de débogage.

## Le faire soi-même, avec Claude Code

Tout ici est du homebrew pour des appareils qui vous appartiennent, et tout est public. Si l’idée vous tente, voici la forme de ce que j’ai fait. Lisez d’abord le code et les instructions de chaque outil, ne touchez qu’à du matériel qui est à vous, et ne laissez rien écrire dans les partitions système de la télé, car cela peut la briser pour de bon.

Avant tout, mettez les trois sur le même Wi-Fi : la télé LG, le Chromecast et l’ordinateur qui fait tourner Claude Code. S’ils sont sur des réseaux différents, l’ordinateur ne peut pas rejoindre les appareils.

Mon premier message était toujours le même, pour ne pas avoir à lire une adresse sur la télé :

```text
Trouve ma télé LG sur le réseau local et donne-moi son adresse IP.
Ne change rien dessus pour l'instant.
```

### La télé LG, étape par étape

Certaines choses doivent se faire sur la télé, car ce n’est pas à Claude de les faire. Le [guide Developer Mode](https://www.webosbrew.org/devmode) de la communauté les décrit en détail ; en résumé :

1. Ouvrez le **LG Content Store**, cherchez **Developer Mode** et installez l’application **Developer Mode**.
2. Lancez-la, connectez-vous avec un compte développeur LG gratuit, activez **Dev Mode Status** et laissez la télé redémarrer.
3. Rouvrez l’application, vérifiez que **Dev Mode Status** est actif, puis activez **Key Server**. Notez l’adresse IP et le mot de passe affichés.

De retour à l’ordinateur, j’ai demandé à Claude Code de faire le rooting et, dans le même message, de le rendre durable. Le « pour qu’il survive à un redémarrage », c’est tout le propos : c’est exactement ce qui manquait le soir où la télé s’est effacée.

```text
Roote cette télé LG webOS avec pwnLG, à partir de l'adresse IP et du mot
de passe que je t'ai donnés. Rends le root permanent pour qu'il fonctionne
encore après un redémarrage, puis guide-moi pour désinstaller l'application
Developer Mode avant le premier redémarrage. J'accepterai la demande de
jumelage sur la télé.
```

Le seul geste manuel est une demande de jumelage qui apparaît à l’écran. Je l’ai acceptée avec la télécommande, et le reste s’est fait depuis l’ordinateur.

### Le Chromecast, étape par étape

Le Chromecast est plus simple, parce que Google TV a une connexion de débogage intégrée. Les noms de menus bougent un peu d’une version à l’autre, mais c’est proche de ceci (le [guide des options pour développeurs](https://developer.android.com/studio/debug/dev-options) d’Android fait référence) :

1. **Paramètres > Système > À propos**, puis touchez sept fois **Version de l’OS Android TV**, jusqu’à ce qu’on vous déclare développeur.
2. **Paramètres > Système > Options pour les développeurs**, et activez le **débogage USB**.
3. L’adresse IP se trouve dans **Paramètres > Réseau et Internet**, à côté de votre Wi-Fi.

Ensuite, j’ai simplement dit ce que je voulais, un message à la fois, en demandant une capture d’écran chaque fois pour voir le résultat sur l’ordinateur sans me lever :

```text
Connecte-toi à mon Chromecast en ADB sur son adresse IP. Liste les
applications installées, puis enlève tout sauf YouTube, Netflix, Disney+,
Prime Video, Spotify, Moonlight et Steam Link. Arrête les applications qui
démarrent toutes seules au démarrage.
```

```text
Ajoute des raccourcis vers Gemini, mon compte et les paramètres dans la
rangée du haut, puis prends une capture d'écran de l'accueil pour que je vérifie.
```

La première connexion fait apparaître une boîte **Autoriser le débogage USB ?** sur la télé ; je l’ai acceptée, comme la demande de jumelage de la LG. Demander une capture après chaque changement a transformé le tout en boucle : on regarde, on ajuste le message suivant, on regarde de nouveau. Les images avant-après plus haut viennent exactement de là.

## Ce que je dirais à quelqu’un qui a une LG rootée

**Ne remettez pas l’application Developer Mode.** C’est sa minuterie qui a effacé mon installation, et le root n’en a plus besoin. Les instructions de pwnLG s’en servent pendant l’opération, puis demandent de la retirer avant le premier redémarrage. Ne sautez pas cette étape.

*Schéma : L’application est nécessaire au début et nuisible à la fin. C’est au redémarrage que l’ordre compte.*

**Installé ne veut pas dire permanent.** Ce qui se trouve dans `/media/developer` dure tant que le veut bien ce qui gère ce dossier.

**Redémarrez avant de dire que c’est fini.** « Ça devrait revenir », c’est une supposition. J’y ai cru après l’avoir vu.

**Gardez une copie ailleurs.** La page d’accueil, les icônes et le module « Continue Watching » sont aussi sur mon ordinateur. Si la télé perd tout encore une fois, je relance l’outil, j’accepte la demande à l’écran et je renvoie les fichiers.

Les noms à connaître, si vous cherchez : [webosbrew.org](https://www.webosbrew.org/) est le carrefour de la communauté homebrew pour LG, et [Can I RootMyTV](https://cani.rootmy.tv/) indique quelles méthodes fonctionnent sur votre modèle. Le meilleur guide d’introduction est [RootMyTV](https://github.com/RootMyTV/RootMyTV.github.io) ; il explique bien le sujet, mais LG a corrigé les failles qu’il utilisait : il a peu de chances de fonctionner sur un micrologiciel plus récent que la mi-2022.

