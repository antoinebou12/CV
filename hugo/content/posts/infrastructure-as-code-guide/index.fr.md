---
title: "Comment fonctionne l’infrastructure de mon site"
date: 2026-12-24T12:30:00-05:00
lastmod: 2026-12-24T12:30:00-05:00
description: "Le trajet d’une visite, les trois outils qui créent le serveur, ce que GitHub automatise, et une petite version à lancer chez vous."
translationKey: infrastructure-as-code-guide
post_kind: article
topic: platform
tags:
  - Terraform
  - Ansible
  - Caddy
  - GitHub Actions
  - Docker
images: ["images/cover.png"]
image_alt: "Dessin de trois fichiers texte qui mènent à un serveur, puis à trois sites web munis d'un cadenas"
---

Je pourrais supprimer aujourd’hui le serveur placé devant ce site et le retrouver avec une seule commande. Il est décrit dans une poignée de fichiers texte : quelle machine louer, quoi y installer, et quel site répond à quel nom. C’est ce qu’on appelle l’infrastructure en tant que code. Voici comment les pièces s’assemblent, puis une petite version à lancer sur votre ordinateur, sans rien louer.

<!--more-->

## Suivre une visite

Vous venez de faire ce trajet. Votre navigateur a demandé cette page, et la demande est passée par trois endroits avant que la page revienne.

{{< diagram "article-architecture" "Le trajet d’une visite. Caddy est la seule pièce dont je dois m’occuper." >}}

1. **Cloudflare** sait quelle adresse se cache derrière le nom du site. Il répond en premier, donc les visiteurs ne voient jamais l’adresse de mon serveur.
2. **Caddy** tourne sur un petit serveur que je loue. Il travaille comme la réception d’un immeuble : il lit le nom demandé et vous envoie à la bonne porte.
3. **GitHub Pages** garde [ce site et le blogue]({{< ref "/posts/portfolio-hugo-website-refonte/index.fr.md" >}}). Caddy va y chercher la page et vous la remet. D’autres noms mènent à mes applications privées.

Vous pouvez voir ce trajet dans un terminal. Demandez les en-têtes de la page d’accueil, ces notes qu’un serveur joint à sa réponse. Sous Windows, écrivez `curl.exe`.

```bash
curl -I https://antoineboucher.info/
```

Parmi les lignes reçues, ces trois-là nomment chaque arrêt :

```text
server: cloudflare
via: 2.0 Caddy
x-github-request-id: ...
```

## Trois outils, trois questions

Chaque outil répond à une question et laisse les autres tranquilles.

| Question | Qui répond | Quand il travaille |
| --- | --- | --- |
| Qu’est-ce qui doit exister ? | Terraform | Quand il n’y a pas encore de serveur |
| Qu’est-ce qui doit y être installé ? | Ansible | À chaque déploiement |
| Qui va où ? | Caddy | Tout le temps |

Les fichiers ci-dessous sont raccourcis, avec des noms inventés. La forme est celle que j’utilise.

### Terraform : ce qui doit exister

On décrit le résultat, et Terraform trouve les étapes. Ici, un serveur et un nom qui y mène.

{{< walk lang="hcl" file="server.tf, raccourci" >}}
resource "digitalocean_droplet" "web" {
  name   = "my-server"
  region = var.region
  size   = "s-1vcpu-1gb"
  image  = "ubuntu-22-04-x64"
}

resource "cloudflare_record" "everything" {
  zone_id = var.zone_id
  name    = "*"
  type    = "A"
  content = digitalocean_droplet.web.ipv4_address
  proxied = true
}
===
1-6 | Une petite machine : un processeur et un gigaoctet de mémoire. C’est bien assez pour transmettre des demandes.
10 | L’étoile veut dire « n’importe quel nom devant le domaine ». Un nouveau site ne demande aucun nouvel enregistrement.
12 | Personne ne tape l’adresse. Terraform la lit sur le serveur qu’il vient de créer, donc le nom suit toujours la machine.
13 | Le trafic passe par Cloudflare, qui garde l’adresse hors de vue.
{{< /walk >}}

### Ansible : ce qui doit être installé

Un serveur neuf est vide. Ansible s’y connecte et le compare à une liste. Si Docker est déjà là, il passe au point suivant. C’est pourquoi la même commande peut tourner dix fois sans dégât.

{{< walk lang="yaml" file="site.yml, raccourci" >}}
- hosts: web
  become: true
  tasks:
    - name: Docker is installed
      ansible.builtin.apt:
        name: docker.io
        state: present
        update_cache: true

    - name: The list of sites is in place
      ansible.builtin.template:
        src: Caddyfile.j2
        dest: /srv/caddy/Caddyfile
      notify: Reload Caddy

  handlers:
    - name: Reload Caddy
      ansible.builtin.command: docker exec caddy caddy reload --config /etc/caddy/Caddyfile
===
4-8 | Chaque tâche décrit un état : « est installé », et non « installer ».
10-14 | Le fichier n’est copié que s’il diffère. C’est seulement alors qu’Ansible appelle la dernière étape.
16-18 | Caddy prend le nouveau fichier sans couper les visites en cours. Mes fichiers arrêtent encore Caddy puis le redémarrent, une courte interruption que je veux éliminer.
{{< /walk >}}

### Caddy : qui va où

Un bloc par site. Caddy obtient aussi le certificat derrière le cadenas de votre navigateur, et le renouvelle tout seul.

{{< walk lang="text" file="Caddyfile, raccourci" >}}
example.com {
	reverse_proxy https://my-account.github.io {
		header_up Host my-account.github.io
	}
}

notes.example.com {
	reverse_proxy notes:80
}
===
1-5 | Le site public vit sur GitHub Pages. Caddy dit à GitHub quel site il veut, puis remet la réponse sous mon propre nom.
7-9 | Une appli privée tourne dans un conteneur nommé `notes`, à côté de Caddy. Elle n’a aucune porte à elle sur Internet.
{{< /walk >}}

Avec l’étoile du premier fichier, ajouter un site revient à ajouter un bloc ici.

## Une commande, dans le bon ordre

Trois outils dans le bon ordre, c’est encore une chose à retenir. Un court script s’en charge. Il commence par une question : le serveur répond-il ?

{{< diagram "article-deployment" "Tout part des fichiers. Les traits pleins sont ce que j’utilise aujourd’hui. Le trait en tirets est prêt, mais pas encore activé." >}}

Si le serveur répond, le script saute Terraform et passe tout de suite à Ansible. Si rien ne répond, il me demande avant de dépenser, crée la machine, dirige les noms vers elle, attend qu’elle accepte une connexion, puis continue comme d’habitude.

Essayez les quatre situations. Faites ensuite une faute dans le fichier, et voyez ce que change une seule vérification.

{{< try "deploy" >}}

## Ce que fait GitHub, et ce qui manque

Les fichiers vivent dans un dépôt GitHub privé, avec trois flux de travail. Un flux de travail est une liste d’étapes que GitHub exécute sur une machine prêtée pour quelques minutes.

- **Vérifier** : à chaque envoi, chercher des fautes dans les fichiers.
- **Déployer** : quand la liste des sites change sur la branche principale, ou quand j’appuie sur un bouton, lancer la même commande que sur mon ordinateur.
- **Créer ou supprimer le serveur** : seulement avec un bouton.

Raccourci, le flux de déploiement ressemble à ceci :

{{< walk lang="yaml" file="deploy.yml, raccourci" >}}
on:
  push:
    branches: [main]
    paths: ["ansible/**"]
  workflow_dispatch:

concurrency: production

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: ./deploy.sh
        env:
          CLOUD_TOKEN: ${{ secrets.CLOUD_TOKEN }}
===
1-5 | Il démarre quand un fichier important change, ou avec un bouton.
7 | Un seul déploiement à la fois. Le mien n’a pas encore cette ligne, et il le devrait.
16 | La clé reste dans le coffre de GitHub. Le fichier dit seulement comment elle s’appelle.
{{< /walk >}}

Ils sont écrits, mais à ce jour GitHub n’en montre aucune exécution. Je déploie encore depuis mon ordinateur, et il y a une bonne raison de ne pas les activer tout de suite.

Terraform tient un carnet de ce qu’il a créé, appelé **l’état**. Le mien est un fichier sur mon ordinateur. La machine que GitHub prête démarre vide et s’efface à la fin. Sans le carnet, elle croit que rien n’existe et commanderait un deuxième serveur.

La solution est de garder le carnet à un endroit que les deux peuvent lire, avec un verrou pour qu’un seul y écrive à la fois. HashiCorp, qui fait Terraform, offre un tel endroit :

```hcl
terraform {
  cloud {
    organization = "my-organization"
    workspaces {
      name = "website"
    }
  }
}
```

C’est la prochaine étape chez moi. Les flux de travail viendront après, une fois qu’une faute volontaire les fera passer au rouge. J’ai raconté cette histoire dans [ce que la révision de mon proxy a révélé]({{< ref "/posts/reverse-proxy-infrastructure/index.fr.md" >}}).

## Essayez sur votre ordinateur

Il vous faut [Docker](https://docs.docker.com/get-started/get-docker/), et rien d’autre. Aucun compte, aucun domaine, aucune facture. Caddy joue ici tous les rôles : la réception, et deux petits sites derrière elle.

Créez un dossier avec ces deux fichiers.

`compose.yaml` dit ce qui doit exister :

```yaml
services:
  caddy:
    image: caddy:2
    ports: ["127.0.0.1:8080:80"]
    volumes: ["./caddy:/etc/caddy:ro"]
    working_dir: /etc/caddy
  blog:
    image: caddy:2
    command: caddy respond --listen :80 "Hello from the blog"
  notes:
    image: caddy:2
    command: caddy respond --listen :80 "Hello from my notes"
```

`caddy/Caddyfile` dit qui va où :

```text
http://blog.localhost {
	reverse_proxy blog:80
}

http://notes.localhost {
	reverse_proxy notes:80
}
```

Démarrez le tout :

```bash
docker compose up -d
```

Ouvrez `http://blog.localhost:8080`, puis `http://notes.localhost:8080`. Même machine, même port, deux sites. Les noms qui finissent par `.localhost` désignent toujours votre propre ordinateur, donc rien n’est visible de l’extérieur. Si votre navigateur ne les connaît pas, demandez avec `curl -H "Host: blog.localhost" http://localhost:8080`.

Maintenant, jouez avec.

**Ajoutez un site.** Copiez un bloc, nommez-le `http://hello.localhost`, dirigez-le vers `blog:80`, puis vérifiez et rechargez :

```bash
docker compose exec caddy caddy validate --config Caddyfile
docker compose exec caddy caddy reload --config Caddyfile
```

**Cassez-le.** Retirez une accolade fermante et relancez la première commande. Elle dit ce qui ne va pas, et vos sites répondent encore, parce que le Caddy en marche n’a pas lu le fichier.

**Détruisez-le.** Supprimez tout, puis ramenez-le :

```bash
docker compose down
docker compose up -d
```

Le troisième essai est tout le propos de l’article. Ce que vous avez supprimé était une copie. L’original, ce sont les deux fichiers.

## Ce qui reste hors des fichiers

Une description qu’on peut partager ne contient aucun secret. Avant de mettre la vôtre sur GitHub :

| Quoi | Où le mettre |
| --- | --- |
| Clés et mots de passe | Un fichier que Git ignore, et les secrets de GitHub |
| L’état de Terraform | Jamais dans Git : il peut contenir des mots de passe en clair |
| La vraie adresse du serveur | Dans l’état. Les fichiers ne font qu’y renvoyer |
| Une clé déjà passée par Git | Remplacez-la. Effacer la ligne la laisse dans l’historique |

Mon propre dépôt reste privé, d’où les exemples raccourcis. La [page du projet]({{< ref "/projects/notes/infrastructure/index.fr.md" >}}) détaille chaque partie : ce qui tourne sur le serveur, les commandes, les permissions nécessaires et les limites.
