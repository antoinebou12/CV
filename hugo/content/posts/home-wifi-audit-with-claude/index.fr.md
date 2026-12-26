---
title: "Auditer son réseau Wi-Fi avec Claude avant d’acheter un routeur"
date: 2026-12-24T13:00:00-05:00
description: "Modem, routeur, réseau maillé : à quoi ils servent, comment tester son Wi-Fi, une consigne à copier pour l’auditer avec Claude, et quoi acheter."
translationKey: home-wifi-audit-with-claude
post_kind: article
topic: platform
tags:
  - Wi-Fi
  - Réseau maillé
  - Réseau
  - Claude Code
images: ["images/cover.png"]
image_alt: "Dessin d'un appartement vu d'en haut : le signal est fort autour de deux boîtiers Wi-Fi et faiblit derrière chaque mur"
---

Mon Wi-Fi coupait sans arrêt, sur tous les appareils en même temps, et j’étais certain que le réseau était surchargé. J’ai passé une journée à le mesurer avec Claude Code. Mes téléversements sont maintenant presque trois fois plus rapides, et je sais que les pannes viennent des boîtiers Wi-Fi et non de la ligne internet. Je n’ai pas encore réussi à les arrêter.

Voici le guide que j’aurais aimé lire avant : à quoi sert chaque boîtier, comment le tester, une consigne à copier, et ce qui vaut la peine d’être acheté. Mon propre réseau sert d’exemple du début à la fin.

<!--more-->

## Modem, routeur, point d’accès

On dit « le Wi-Fi est en panne » pour des problèmes très différents, parce que trois rôles se cachent derrière un seul mot.

| Boîtier | Son rôle | Quand il lâche |
| --- | --- | --- |
| Modem | Relie la maison à la ligne du fournisseur | Le Wi-Fi reste là, mais rien ne charge |
| Routeur | Partage cette connexion et donne une adresse à chaque appareil | Tous les appareils perdent internet, même branchés |
| Point d’accès | Transforme le réseau câblé en Wi-Fi | Le Wi-Fi disparaît, mais un ordinateur branché fonctionne encore |

{{< diagram "article-boxes" "Le chemin de chaque page que vous ouvrez. Le routeur et le point d’accès sont souvent dans le même boîtier, et certains fournisseurs y mettent les trois." >}}

Le boîtier de votre fournisseur fait peut-être les trois. Si vous ajoutez votre propre routeur derrière, un seul des deux doit jouer ce rôle. Désactivez la partie routeur de celui du fournisseur (souvent appelé mode pont, ou « bridge »), ou mettez le vôtre en mode point d’accès. Chez moi, le modem n’est qu’un modem et le réseau maillé fait le reste.

## Le réseau maillé, et où placer les boîtiers

Un réseau maillé (« mesh »), c’est plusieurs points d’accès qui partagent le même nom de réseau. Un boîtier est branché au modem. Les autres prolongent le Wi-Fi, et votre téléphone passe de l’un à l’autre.

Les boîtiers ajoutés ont besoin d’un lien avec le principal. Par Wi-Fi, ce lien occupe une partie du temps d’antenne dont vos appareils ont besoin. Par câble Ethernet, non. C’est pourquoi un câble entre les boîtiers peut être un meilleur achat que de nouveaux boîtiers.

J’ai deux TP-Link Deco X10. Le principal est au salon avec le modem, et le deuxième est dans la chambre.

{{< diagram "article-mesh" "Le deuxième boîtier répète ce qu’il reçoit. Placez-le là où le signal est encore bon, avant la zone morte et non dedans." >}}

Pour les placer :

- **Mettez le deuxième boîtier à peu près à mi-chemin** de la pièce mal couverte. Dans la zone morte, il n’a qu’un mauvais signal à répéter.
- **Gardez-le à découvert**, loin du métal, du micro-ondes et des murs épais. [Le guide de TP-Link](https://www.tp-link.com/us/support/faq/1446/) conseille aussi de garder les boîtiers à la même hauteur.
- **Vérifiez le lien dans l’application.** Dans l’application Deco, ouvrez Réseau, touchez la ligne qui dit que tout va bien, puis le deuxième boîtier. TP-Link recommande un signal de deux barres. Les autres marques ont l’équivalent.
- **Déplacez un seul boîtier, puis refaites le test** dans la pièce qui compte.

## Quatre choses à mesurer

Un seul test de vitesse ne dit pas grand-chose. Ces quatre mesures ensemble en disent beaucoup.

**La vitesse.** Faites un test à côté du boîtier principal, puis dans la mauvaise pièce, puis par câble si possible. Si c’est bon par câble et mauvais en Wi-Fi, le problème est chez vous. Essayez à plusieurs heures. Mon forfait est de 400 Mbit/s en téléchargement et 50 en téléversement, et ce soir-là j’ai mesuré 411 et 58. Windows affiche aussi une vitesse de liaison, 1 201 Mbit/s chez moi. C’est le maximum de la radio, et les vrais téléchargements sont toujours plus lents.

**Le délai.** C’est le temps que met un petit message à revenir, en millisecondes. Mesurez-le quand le réseau est tranquille, puis pendant un gros téléchargement. S’il passe de 20 à plusieurs centaines, les appels et les jeux vont saccader, même avec un forfait rapide.

**Le signal.** C’est un nombre négatif, en dBm, et plus il est proche de zéro, mieux c’est. En gros, −50 est fort, −67 suffit pour un appel vidéo, et sous −75 il faut s’attendre à des ennuis.

**Le bruit.** Le Wi-Fi des voisins partage le même air. L’écart entre votre signal et le bruit de fond compte plus que le signal seul. [Selon l’échelle de NetSpot](https://www.netspotapp.com/help/what-is-the-signal-to-noise/), 25 dB ou plus, c’est bon.

Du salon, mon PC a entendu 113 radios Wi-Fi, dont 105 chez les voisins. Voici les canaux les plus utilisés :

| Canal | Radios des voisins |
| --- | --- |
| 2,4 GHz, canal 1 | 10 |
| 2,4 GHz, canal 6 | 14 |
| 2,4 GHz, canal 11 | 12 |
| 5 GHz, canaux 36 à 48 | 15 |
| 5 GHz, canaux 149 à 161 | 36 |

Sous Windows, ces deux commandes montrent votre propre lien et tout ce qui vous entoure. Windows peut d’abord demander l’accès à la position.

```powershell
netsh wlan show interfaces
netsh wlan show networks mode=bssid
```

Sur un Mac, maintenez la touche Option, cliquez sur l’icône Wi-Fi et ouvrez [Diagnostics sans fil](https://support.apple.com/guide/mac-help/use-wireless-diagnostics-mchlf4de377f/mac).

### Deux sortes de cartes

Une **carte du réseau** montre ce qui est connecté. L’application ou la page web du routeur en a souvent une, et [Nmap](https://nmap.org/) peut dresser la liste à partir d’un ordinateur. Elle sert à repérer un appareil que vous ne reconnaissez pas. N’analysez que votre propre réseau.

Une **carte de chaleur** montre où le signal est bon. On charge un plan du logement dans une application comme [NetSpot](https://www.netspotapp.com/), on se promène, et on clique là où on se trouve. C’est la façon la plus claire de choisir l’emplacement du deuxième boîtier. Vérifiez quelle édition l’inclut avant de payer. Pour un petit logement, une feuille avec le signal noté dans chaque pièce fait l’affaire.

### Mon logement, examiné avec NetLens

[NetLens](https://play.google.com/store/apps/details?id=com.netlens) est une application Android qui se passe de plan. On tient le téléphone devant soi et on marche. La caméra suit le déplacement, donc chaque mesure tombe au bon endroit et la carte se remplit en chemin. Il faut un téléphone compatible avec ARCore, le service de réalité augmentée de Google.

J’ai balayé deux endroits chez moi en août. L’application a pris 75 mesures et entendu 119 noms de réseaux différents. Voici ce qu’elles disent :

| Ce que j’ai vérifié | Ce que montrent les balayages | Verdict |
| --- | --- | --- |
| Le téléphone entend-il toujours mon réseau ? | Oui, dans 75 mesures sur 75 | Bon |
| Le 2,4 GHz est-il encombré ? | Deux autres réseaux atteignent −49 dBm, un niveau que NetLens juge excellent | Point faible |
| Les voisins utilisent-ils les bons canaux ? | Deux des six mesures en 2,4 GHz sont sur les canaux 3 et 9, qui débordent sur les canaux habituels 1, 6 et 11 | Point faible |
| Le 5 GHz est-il plus calme ? | Les quatre mesures disponibles sont entre −79 et −90 dBm, un signal faible ou mort selon NetLens | Bon |
| Quelle est la force de mon propre signal ? | Absente de l’export gratuit. Mon PC la donne : −58 dBm sur le canal 36 | Suffisant pour un appel vidéo |

Un voisin puissant est une mauvaise nouvelle et un voisin faible en est une bonne, parce que tout le monde partage le même air. Le plan est donc simple :

1. Mettre le PC, la télé et la console sur le 5 GHz.
2. Laisser le 2,4 GHz aux petits appareils, sur le canal 1, 6 ou 11, avec une largeur de 20 MHz.
3. Parcourir chaque pièce avec l’application avant de déplacer un boîtier.

Prenez votre temps pendant le balayage. Chacune de mes mesures a entendu entre 22 et 40 réseaux, et il en apparaissait encore de nouveaux après deux minutes :

{{< try "scanlong" >}}

Ces balayages ont une limite. La version gratuite de NetLens ne donne le signal que pour les dix premières lignes d’un export, et la version payante débloque le reste. C’est pourquoi les lignes sur le signal et les canaux reposent sur dix mesures. Un export contient aussi le nom des réseaux voisins : retirez-les avant de le partager ou de le confier à un assistant.

### Lire le nombre, pas la couleur

NetLens est livré avec la carte d’un étage d’environ 118 m², faite de 2 880 mesures. Elle est idéale pour s’exercer, parce que ses couleurs se lisent facilement de travers :

{{< try "heatscale" >}}

Les couleurs ont été étirées pour cette maison, donc tout ce qui est sous −51 dBm devient rouge. Son point le plus faible est à −60, ce qui reste mieux que les −67 nécessaires à un appel vidéo. Avant d’acheter un deuxième boîtier à cause d’un coin rouge, touchez-le et lisez le nombre.

## Quel boîtier s’est tu ?

C’est ce qui m’a le plus aidé. Envoyez un ping à chaque étape en même temps, et cherchez la première qui ne répond plus. Cochez ce qui répond encore chez vous :

{{< try "wifipath" >}}

Les pannes arrivent rarement pendant qu’on regarde, alors enregistrez-les. Ce script pour Windows vérifie quatre adresses environ toutes les cinq secondes et écrit le résultat dans un fichier. Remplacez les trois premières par les vôtres. L’adresse du routeur est la « passerelle par défaut » dans `ipconfig`, et celle du deuxième boîtier se trouve d’habitude dans l’application du routeur.

```powershell
$checks = [ordered]@{
  Router    = '192.168.1.1'
  SecondBox = '192.168.1.2'
  Modem     = '192.168.100.1'
  Internet  = '1.1.1.1'
}
$file = 'wifi-log.csv'
'Time,' + ($checks.Keys -join ',') | Set-Content $file
while ($true) {
  $row = foreach ($ip in $checks.Values) {
    try { $r = [Net.NetworkInformation.Ping]::new().Send($ip, 1000) } catch { $r = $null }
    if ($r.Status -eq 'Success') { $r.RoundtripTime } else { 'lost' }
  }
  (Get-Date -Format 'yyyy-MM-dd HH:mm:ss') + ',' + ($row -join ',') | Add-Content $file
  Start-Sleep 5
}
```

Laissez-le tourner une journée et arrêtez-le avec Ctrl+C. Utilisez un ordinateur branché par câble si vous en avez un. Sinon, un problème avec le Wi-Fi de cet ordinateur ressemble exactement à une panne du routeur.

Windows garde aussi des traces du passé. Lancez `netsh wlan show wlanreport` en tant qu’administrateur et vous obtenez [une page avec tous les événements Wi-Fi des trois derniers jours](https://support.microsoft.com/fr-ca/help/4000462). Ses journaux remontent parfois beaucoup plus loin. Les miens couvraient presque quatre mois.

## Laisser Claude faire l’audit

[Claude Code](https://code.claude.com/docs) est un assistant IA qui peut lancer des commandes sur votre ordinateur, avec votre permission. Il est bon pour la partie ennuyante : lire des milliers de lignes de journaux, écrire l’enregistreur, refaire dix fois le même test.

Mon premier message était vague. J’ai dit que le réseau plantait sans arrêt, que je ne savais pas pourquoi et que je le croyais surchargé. On y est arrivés, avec des détours. Voici ce que j’enverrais aujourd’hui. Remplacez tout ce qui est entre crochets.

```text
Fais l’audit de mon Wi-Fi et trouve pourquoi il est lent ou coupe souvent.

Mon installation
- Forfait internet : [400] Mbit/s en téléchargement, [50] en téléversement
- Modem : [modèle]. Routeur ou réseau maillé : [modèle, nombre de boîtiers]
- Le boîtier principal est dans [pièce], le deuxième dans [pièce]
- Cet ordinateur est dans [pièce], en [Wi-Fi / câble]
- Ce qui arrive : [tout coupe en même temps, plusieurs fois par jour]
- Ce que je soupçonne : [trop d’appareils]. Vérifie-le, ne le tiens pas pour acquis.

Étape 1 : regarde seulement. Ne change rien.
- Dessine le chemin de cet ordinateur jusqu’à internet : chaque boîtier, son
  adresse, son rôle.
- Liste les appareils connectés et signale ceux que je devrais identifier.
- Lis l’historique Wi-Fi de cet ordinateur. Montre les coupures par heure et par durée.
- Mesure le signal, le canal, les réseaux voisins, la vitesse, et le délai au
  repos puis en pleine charge.

Étape 2 : enregistre.
- Écris un petit script qui envoie un ping à chaque boîtier, au modem et à
  internet toutes les 5 secondes, et garde l’heure exacte dans un fichier CSV.
- Après une coupure, dis-moi quelle étape s’est tue en premier.

Étape 3 : teste un seul réglage à la fois.
- Dis-moi ce que tu veux changer, pourquoi, et comment revenir en arrière. Attends mon oui.
- Mesure avant, après, et après le retour en arrière. Répète chaque test.
- Écarte les tests ratés et dis-le.

Règles
- Ne touche qu’à mon propre réseau.
- Ne me demande jamais mes mots de passe. Je me connecterai au routeur moi-même.
- Pas de mise à jour, de réinitialisation ni d’achat sans me demander.
- Laisse les noms de réseau, les adresses des appareils et mon adresse IP publique
  hors du rapport.

Termine par un tableau : ce que tu as trouvé, la preuve, ton degré de certitude et
la suite. Sépare les faits des hypothèses.
```

Pas de Claude Code ? Lancez vous-même les commandes et l’enregistreur, puis donnez les résultats à n’importe quel assistant avec la même consigne. Enlevez d’abord les noms de réseau et les adresses.

Trois habitudes ont fait la différence :

- **Connectez-vous vous-même.** Tapez le mot de passe du routeur dans sa propre page, jamais dans la conversation.
- **Demandez des preuves.** La surcharge, c’était ma théorie, et les chiffres ne l’appuyaient pas. Seulement 14 appareils étaient connectés, et environ une demi-heure après une panne, le boîtier principal utilisait 9 % de son processeur et 40 % de sa mémoire.
- **Revenez en arrière.** Si le problème suit le réglage dans les deux sens, vous tenez une cause.

## Les réglages aux noms bizarres

**QoS** veut dire qualité de service. Le routeur partage la connexion pour qu’un téléchargement ne bloque pas un appel. Pour y arriver, il doit connaître votre vraie vitesse, et un mauvais chiffre devient une limite. Le mien était réglé à 20 Mbit/s en téléversement, sur un forfait de 50.

| Test, dans l’ordre | Téléversement |
| --- | --- |
| Limite activée, trois premiers tests | 52, 55 et 56 Mbit/s |
| Limite désactivée | 57 et 56 Mbit/s |
| Limite réactivée | 21 et 21 Mbit/s |
| Limite désactivée de nouveau | 58 et 54 Mbit/s |

La première ligne a failli nous tromper, parce que la limite s’affichait comme activée et ne faisait rien. C’est en la désactivant puis en la réactivant qu’on l’a démasquée. Il y a quand même un prix. Sans la limite, les pires délais pendant un gros téléchargement sont passés d’environ 87 à 150 millisecondes. Si vos appels saccadent, gardez la QoS et corrigez le chiffre. [Le guide d’OpenWrt](https://openwrt.org/docs/guide-user/network/traffic-shaping/sqm) propose de commencer à environ 90 % de la vitesse mesurée.

**Le beamforming** concentre le signal vers votre appareil, un peu comme des mains en porte-voix. Il aide d’habitude les téléphones et les portables. Certains objets connectés le supportent mal, et [TP-Link suggère de le désactiver](https://www.tp-link.com/us/support/faq/4420/) si un appareil se déconnecte souvent. Mon téléversement était de 57 Mbit/s avec et de 60 sans : pas de vraie différence.

**Fast Roaming**, l’itinérance rapide, aide un téléphone à changer vite de boîtier. Certains appareils plus simples refusent de se connecter quand elle est activée.

**2,4 et 5 GHz** sont les deux bandes qu’offrent la plupart des routeurs. Le 2,4 GHz porte plus loin, mais il est plus lent et plus encombré. Le 5 GHz est rapide à courte distance. Au salon, un message vers le boîtier principal prenait environ 3 millisecondes en 5 GHz, et de 14 à 34 en 2,4. Mon PC sautait de l’un à l’autre, 14 fois en 30 minutes, jusqu’à ce que je désactive le 2,4 GHz sur le PC.

**Le canal et la largeur.** En 2,4 GHz, choisissez le canal 1, 6 ou 11, parce que les autres débordent sur leurs voisins. Gardez-y une largeur de 20 MHz, comme [Apple le recommande aussi](https://support.apple.com/fr-ca/102766). En 5 GHz, le mode automatique convient à la plupart des logements. J’ai comparé deux canaux et l’écart était trop petit pour compter.

## Ce qu’on a trouvé chez moi

J’étais convaincu que ça coupait à 4 h et à 11 h, tous les jours. Voici les 259 coupures que mon PC avait notées depuis septembre.

{{< try "wifidrops" >}}

La grande barre correspond à un redémarrage de nuit prévu dans les réglages du Deco. Le reste n’a pas d’heure préférée. Les cinq pannes qu’on a captées ont pourtant un point commun : elles ont toutes commencé à moins de 10 secondes d’une dizaine de minutes pile.

| Panne | Boîtier | Écart avec la dizaine | Silence |
| --- | --- | --- | --- |
| 23 déc., 10 h 20 | Principal | 4 secondes avant | Au moins 1 min |
| 23 déc., 12 h 50 | Principal | 8 secondes avant | Environ 1 min 45 s |
| 23 déc., 21 h 10 | Principal | 3 secondes avant | Environ 2 min |
| 24 déc., 0 h 30 | Chambre | 5 secondes avant | Environ 2 min 10 s |
| 24 déc., 8 h | Chambre | 1 seconde après | Environ 2 min 35 s |

Le modem fonctionnait depuis 26 jours, sans broncher pendant les deux premières pannes, alors je l’ai écarté. Le journal du boîtier de la chambre montre qu’il a perdu le principal aux mêmes moments. Ce n’était donc pas seulement mon PC.

Les deux boîtiers ont le même logiciel. Mon hypothèse : quelque chose là-dedans s’exécute toutes les 10 minutes et fait parfois tomber le boîtier. Je ne peux pas le prouver, parce que le principal efface son journal en redémarrant. Je n’ai pas lu non plus le journal du boîtier de la chambre pour ses deux propres pannes, qui pourraient être de simples pertes du lien sans fil.

J’ai désactivé la limite de téléversement, Fast Roaming et le beamforming, et j’ai fixé les canaux. Six heures plus tard, le boîtier principal plantait encore. Les réglages m’ont rendu ma vitesse. Ils n’ont pas réglé les pannes.

## Quoi acheter, et dans quel ordre

Commencez par ce qui coûte le moins cher et qui correspond à vos mesures.

| Ce que vous avez mesuré | Quoi essayer d’abord |
| --- | --- |
| Lent même par câble | Appelez votre fournisseur : un nouveau Wi-Fi n’y changera rien |
| Bon près du boîtier, mauvais dans une pièce | Déplacez le boîtier, puis ajoutez un point d’accès ou un boîtier maillé |
| Mauvais seulement derrière le deuxième boîtier | Tirez un câble Ethernet entre les boîtiers |
| Rapide, mais les appels saccadent pendant un téléchargement | Corrigez la QoS, puis cherchez un routeur avec gestion intelligente des files (SQM) |
| Un boîtier gèle ou redémarre | Mettez son logiciel à jour, puis utilisez la garantie |
| Votre routeur ne reçoit plus de mises à jour | Remplacez-le |

S’il vous faut vraiment du nouveau matériel :

- **Un seul bon routeur** suffit pour un petit logement. Mettez-le au centre, pas dans un placard.
- **Un point d’accès câblé** vaut mieux qu’un boîtier maillé sans fil, si vous pouvez passer le câble.
- **Pour un réseau maillé sans fil, cherchez trois bandes.** Les boîtiers ont alors plus de place pour se parler. [Le mien en a deux](https://www.tp-link.com/us/home-networking/deco/deco-x10/), et son lien les partage avec mes appareils.
- **Le Wi-Fi 6 suffit amplement pour un forfait de 400 Mbit/s.** Le Wi-Fi 7 a plus de sens avec un forfait beaucoup plus rapide et des appareils récents. Lisez la boîte, car certains modèles Wi-Fi 7 n’ont pas la bande de 6 GHz.
- **Vérifiez les ports Ethernet** de chaque boîtier, la durée des mises à jour promises et la politique de retour. Faites vos tests à la maison avant la fin de cette période.

Pour l’instant, je n’achète rien. TP-Link a un logiciel plus récent pour le X10, mais sa page pour ma région ne l’offre pas, et la mise à jour est irréversible. Si je l’installe, je commencerai par le boîtier de la chambre, parce que moins d’appareils en dépendent. Si ça ne marche pas, j’ai des heures et des journaux pour appuyer une demande de remplacement.

## Si vous n’avez que 20 minutes

1. Testez la vitesse à côté du boîtier principal, puis dans la pire pièce.
2. Comparez les chiffres de la QoS, dans l’application du routeur, avec votre forfait.
3. Vérifiez le signal entre les boîtiers, et déplacez-en un s’il est faible.
4. Lancez l’enregistreur et laissez-le tourner jusqu’à la prochaine coupure.
5. Sauvegardez le journal du routeur si vous le pouvez, avant qu’un redémarrage l’efface.

Ensuite, changez une seule chose à la fois. Si ce genre de bricolage vous plaît, [l’histoire de mon homelab]({{< ref "/posts/home-networking-evolution/index.fr.md" >}}) raconte où tout ça a commencé. Je me suis aussi servi de Claude Code pour [retrouver les réglages de ma télé]({{< ref "/posts/lg-tv-chromecast-setup/index.fr.md" >}}) et pour [copier mes sauvegardes de jeu depuis le nuage Xbox]({{< ref "/posts/xbox-gta-6-saves-to-pc/index.fr.md" >}}).
