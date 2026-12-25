# Deux générations de mon proxy inverse, relues de près

> De Caddy sur une instance EC2 à dix cents par jour à un VPS géré avec Terraform et Ansible, et ce que j’ai appris en relisant mon propre déploiement.

- Page HTML: https://antoineboucher.info/CV/blog/fr/posts/reverse-proxy-infrastructure/
- Langue: fr
- Traduction (en): https://antoineboucher.info/CV/blog/posts/reverse-proxy-infrastructure/index.md
- Publié: 2026-10-22
- Mis à jour: 2026-12-24
- Tags: Caddy, Terraform, Ansible, AWS, CloudWatch
- Auteur: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)



Mes sites personnels se trouvent derrière un petit serveur qui fait tourner Caddy. Je l’ai construit deux fois : d’abord à la main sur AWS, avec une chaîne de traitement nocturne pour savoir qui passait, puis sous forme de code, avec Terraform et Ansible. La deuxième version est bien meilleure. Et pourtant, en la relisant, j’ai découvert que ses contrôles arrivaient trop tard pour protéger quoi que ce soit.

## Dix cents par jour sur AWS

Au printemps 2024, je voulais un point d’entrée public pour mes sites, et je voulais voir leur trafic sans payer un produit de surveillance. Caddy s’imposait : je l’utilisais déjà pour [mon homelab](https://antoineboucher.info/CV/blog/fr/posts/home-networking-evolution/), et il [obtient et renouvelle les certificats HTTPS](https://caddyserver.com/docs/automatic-https) tout seul.

Un proxy inverse est la réception d’un immeuble. Tous les visiteurs arrivent au même comptoir, disent quel site ils cherchent et sont conduits à la bonne porte. Les sites derrière n’ont jamais affaire à la rue, et le chiffrement qui met un cadenas dans le navigateur se gère à un seul endroit.

Voici ce comptoir, avec trois sites inventés derrière. Demandez un site pour lequel personne n’a écrit de règle, puis arrêtez l’application de notes et demandez-la de nouveau.

Une visite passe par un nom, un port, un certificat et une règle avant qu’une application en entende parler. Quand l’application est arrêtée, Caddy répond à sa place, avec une erreur. Plus tard, mes contrôles de santé prendraient cette réponse pour une bonne nouvelle.

Il tournait sur une `t4g.nano`, une des plus petites machines qu’EC2 loue : un demi-gigaoctet de mémoire pour 0,0042 $ US l’heure, soit environ dix cents par jour.

![Page de lancement EC2 avec Amazon Linux 2023 sur Arm et le type d’instance t4g.nano sélectionné](https://antoineboucher.info/CV/blog/posts/reverse-proxy-infrastructure/images/ec2-launch.png "Le serveur au complet, tel que commandé en mai 2024.")

Caddy écrivait ses journaux d’accès en JSON, un fichier par site. Chaque nuit, un script Python envoyait ces fichiers à CloudWatch. Un flux Step Functions exécutait ensuite deux fonctions Lambda à la suite : la première cherchait dans les journaux de la journée les adresses des visiteurs, la seconde trouvait à peu près où chacune se situait. Le résultat aboutissait sur un tableau de bord, à côté du nombre de requêtes et des taux d’erreur.

![Tableau de bord CloudWatch avec quatre panneaux : taux d’erreur et requêtes, trafic réseau de l’instance, un panneau grisé et la taille du stockage](https://antoineboucher.info/CV/blog/posts/reverse-proxy-infrastructure/images/cloudwatch-dashboard.png "Une semaine de trafic en mai 2024. J’ai grisé le panneau qui listait les adresses des visiteurs.")

## Une requête qui répondait toujours un

Un des chiffres était faux depuis le début. Je voulais savoir qui passait et à quelle fréquence, et voici ma requête :

```sql
fields @message
| parse @message /"remote_ip": "(?<remote_ip>[^"]+)"/
| stats count_distinct(remote_ip) as unique_ip by remote_ip
| sort unique_ip desc
```

Chaque ligne affichait 1. La requête regroupe les lignes par adresse, puis compte combien d’adresses différentes contient chaque groupe. La réponse ne peut être qu’une. Ce que je voulais, c’était le nombre de requêtes par adresse :

```sql
fields @message
| parse @message /"remote_ip":\s*"(?<remote_ip>[^"]+)"/
| stats count(*) as requests by remote_ip
| sort requests desc
```

Un cas minuscule le montre. Le visiteur A a fait trois requêtes, et le visiteur B en a fait deux.

| Visiteur | Première requête | Deuxième requête |
| --- | --- | --- |
| A | 1 | 3 |
| B | 1 | 2 |

Les totaux avaient un deuxième problème, une étape plus tôt. Mon script nocturne relisait chaque fichier depuis le début. Une ligne encore présente dans le fichier courant était donc renvoyée la nuit suivante, et comptée deux fois. Il fallait qu’il se souvienne de l’endroit où il s’était arrêté, ou qu’il n’envoie que les fichiers que Caddy avait fini d’écrire.

Aucune de ces erreurs n’a produit de message. La chaîne roulait, le tableau de bord se remplissait et les graphiques avaient l’air raisonnables. La protection la moins chère que je connaisse, c’est d’essayer un nouveau graphique sur un cas dont on connaît déjà la réponse.

## Un serveur que je peux reconstruire

La machine AWS avait été configurée à coups de commandes tapées dessus. Si elle était morte, je l’aurais remontée à partir de mes notes. La deuxième génération règle ce problème. Terraform crée un petit VPS et ses enregistrements DNS, Ansible installe et configure tout ce qui se trouve dessus, et Caddy tourne dans un conteneur.

Un enregistrement DNS est la ligne de l’annuaire d’Internet qui relie un nom à un serveur. Les deux outils lisent une description écrite de ce qui doit exister et mettent la machine en accord avec elle. Les fichiers restent sous gestion de versions : je vois ce qui a changé et je peux les relancer sur un serveur vide.

Partager le travail entre deux outils soulève une question qu’on oublie facilement : quand les deux peuvent modifier le même enregistrement DNS, à qui appartient-il ? Si aucun ne connaît l’existence de l’autre, chaque déploiement peut défaire le précédent. Chez moi, Terraform publie un indicateur disant qu’il gère les enregistrements principaux ; Ansible le lit et n’y touche pas. C’est un tout petit bout de code, et il règle la question : chaque enregistrement a un seul propriétaire, et c’est écrit.

Pour le système entier expliqué depuis le début, avec une petite version à lancer chez vous, voyez [comment fonctionne l’infrastructure de mon site](https://antoineboucher.info/CV/blog/fr/posts/infrastructure-as-code-guide/).

J’ai aussi abandonné la chaîne nocturne. Une commande télécharge les journaux quand je suis curieux, et un script Python en fait un rapport PDF avec les codes de réponse, les temps de réponse et le trafic par heure. Pour un serveur personnel, ça suffit.

## Vérifier le fichier une fois en ligne

À l’automne 2026, j’ai relu tout le dépôt, étape par étape, dans l’ordre où un déploiement s’exécute réellement. Le code est privé : je décris donc la séquence et je laisse les détails de côté.

Un déploiement sauvegardait la configuration en place, écrivait la nouvelle par-dessus, redémarrait Caddy, puis validait le fichier. La validation elle-même était bonne : elle utilisait la même version sur mesure de Caddy que la production, extensions comprises, et attrapait donc des erreurs qu’une image standard aurait laissées passer. Elle arrivait simplement en dernier. Au moment où elle pouvait se plaindre, le fichier brisé était déjà en ligne.

La sauvegarde avait un défaut semblable. La restauration automatique ne couvrait que les dernières étapes du déploiement, alors qu’une mauvaise configuration échoue plus tôt. La copie existait, mais il aurait fallu la remettre en place à la main.

Le bon ordre tient en quelques lignes (simplifiées ici) :

```bash
# 1. Écrire la nouvelle configuration à côté de celle en ligne
render_template > Caddyfile.new
# 2. La valider avec l'image qui va vraiment l'exécuter
caddy validate --config Caddyfile.new --adapter caddyfile
# 3. Seulement ensuite, remplacer le fichier et recharger sans redémarrer
mv Caddyfile.new Caddyfile && caddy reload
```

Si la deuxième étape échoue, il ne s’est encore rien passé, et les sites restent en ligne avec l’ancienne configuration. Le rechargement compte aussi. Un redémarrage coupe toutes les connexions ouvertes, tandis que `caddy reload` change la configuration sur place et refuse celle qu’il n’arrive pas à charger.

## Une intégration continue toujours verte

L’intégration continue semblait complète. À chaque push, elle vérifiait la syntaxe Ansible, lançait l’analyseur statique et validait les fichiers Terraform. Le badge était toujours vert.

Il ne pouvait pas être autre chose. Chaque étape portait cette ligne :

```yaml
continue-on-error: true
```

C’est un réglage courant quand on ajoute un analyseur à un vieux projet et qu’on ne veut pas être bloqué par cent avertissements le premier jour. L’erreur, c’est d’oublier de l’enlever. À partir de là, le badge vert dit que les étapes ont été exécutées, et rien de ce qu’elles ont trouvé.

Les contrôles de santé avaient le même optimisme. Ils étaient écrits pour informer, jamais pour arrêter un déploiement, et presque n’importe quelle réponse HTTP leur convenait. Une page d’erreur du proxy prouve que le proxy est debout. Elle ne dit pas si l’application derrière fonctionne. Un contrôle utile demande à une page importante un code et une phrase que je sais devoir y trouver, et arrête tout quand la réponse est mauvaise.

Dans sa plus petite forme, avec une adresse d’exemple, c’est une seule commande :

```bash
curl --fail --silent --max-time 10 \
  https://example.com/ \
  | grep --quiet "Derniers articles" \
  || exit 1
```

`--fail` transforme un code d’erreur en réponse vide, `grep` cherche la phrase, et `exit 1` est ce qui arrête le déploiement.

| Ce que reçoit le visiteur | « Toute réponse est bonne » | Une page, une phrase |
| --- | --- | --- |
| La bonne page | Passe | Passe |
| La page d’erreur du proxy, code 502 | Passe | Arrête |
| Un code 200 avec une page vide | Passe | Arrête |
| La bonne page, mais la phrase a été reformulée | Passe | Arrête, à tort |

La dernière rangée est le prix à payer : quand le texte change, le contrôle doit changer aussi. Je préfère cette fausse alerte aux deux silences au-dessus.

## L’ordre dans lequel je le construirais

Les deux générations ont échoué de la même façon. En 2024, un tableau de bord affichait des chiffres que personne n’avait testés ; en 2026, un feu vert que personne n’avait testé non plus. Les deux fois, j’avais construit l’outil qui rapporte avant de m’assurer qu’il pouvait rapporter une mauvaise nouvelle.

Je commencerais donc par la panne. Briser la configuration exprès, la pousser, et regarder si quelque chose vire au rouge. Valider avant de remplacer, laisser la restauration couvrir toutes les étapes, et donner à chaque site important un contrôle qui a le droit de bloquer. Rien de tout ça ne se voit un jour normal ; il faut donc l’essayer un jour où je brise les choses volontairement.

*Schéma : L’ordre que je veux. Peu importe le chemin, les sites finissent sur une configuration qui fonctionne.*

Une version antérieure de la partie AWS est parue en anglais sur [Medium](https://medium.com/@antoine.boucher012/making-caddy-aws-ec2-cloudwatch-step-functions-and-lambda-work-together-creating-a-cheap-and-990fd0d9427d).

