# DashCTRL : mes premiers serveurs maison, écrits dans des fichiers

> Trois dépôts publics de 2023 qui changent un ordinateur à la maison en machines virtuelles : Proxmox, XCP-ng et une extension Caddy, et ce que je corrigerais.

- Page HTML: https://antoineboucher.info/CV/blog/fr/projects/notes/dashctrl/
- Langue: fr
- Traduction (en): https://antoineboucher.info/CV/blog/projects/notes/dashctrl/index.md
- Publié: 2026-12-29
- Mis à jour: 2026-12-29
- Auteur: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)



## Pourquoi ce projet

En 2023, j'avais à la maison un ordinateur qui en faisait tourner plusieurs autres à l'intérieur. Je créais chacun à coups de clics dans une page web, et je n'arrivais jamais à refaire deux fois le même.

DashCTRL est l'organisation GitHub où j'ai appris à écrire ces machines plutôt qu'à les cliquer. Cette page présente ses trois dépôts publics d'infrastructure. Le reste de l'organisation est privé et n'est pas décrit ici.

| Dépôt | Ce qu'il contient | Quand |
| --- | --- | --- |
| [proxmox-infra](https://github.com/DashCTRL/proxmox-infra) | Des fichiers Terraform qui créent des machines virtuelles sur Proxmox, et des noms de domaine | Avril 2023 |
| [xcp-ng-infra](https://github.com/DashCTRL/xcp-ng-infra) | Un guide, un script et deux fichiers Terraform pour XCP-ng | Juillet 2023 |
| [caddy-tracker](https://github.com/DashCTRL/caddy-tracker) | Une extension du serveur web Caddy, pour savoir d'où viennent les visites | Septembre 2023 |

Voyez-y un cahier d'exercices plutôt qu'un produit. Certaines parties n'ont jamais fonctionné, et ce sont elles qui apprennent le plus. Ce que j'ai construit ensuite se trouve dans la page [Infrastructure du site](https://antoineboucher.info/CV/blog/fr/projects/notes/infrastructure/).

## Comment les pièces s'assemblent {#map}

*Schéma : Un vrai ordinateur, plusieurs virtuels, et une seule porte pour les visites.*

Quatre mots suffisent pour suivre :

| Mot | Ce qu'il veut dire |
| --- | --- |
| Hyperviseur | Le programme qui permet à un ordinateur d'en faire tourner plusieurs autres. Proxmox et XCP-ng en sont deux |
| Machine virtuelle | Un de ces ordinateurs. Elle a son propre système et se croit seule |
| Modèle | Une machine préparée une fois et gardée pour être copiée |
| Terraform | Un outil qui lit la description de ce qui doit exister, la compare à ce qui existe et comble la différence |

On utilise un hyperviseur ou l'autre. J'ai essayé Proxmox d'abord, puis XCP-ng trois mois plus tard.

## Trois façons d'obtenir une machine {#ways}

Le dépôt Proxmox essaie le même travail de plusieurs manières, avec un dossier pour chacune. Elles montrent le vrai choix derrière toute machine virtuelle : à quel moment fait-on le travail ?

*Schéma : Le même résultat, avec un travail fait à trois moments différents.*

- `createclone` fabrique le modèle. Il réemballe l'installateur d'Ubuntu pour qu'il réponde seul à ses propres questions, puis installe Docker. La dernière étape, garder le résultat comme modèle, se fait encore à la main.
- `clone` copie ce genre de modèle. Le travail a été fait une fois, donc la copie démarre prête.
- `cloud-init` part d'une image Ubuntu ordinaire et lui remet une liste d'instructions, lue au premier démarrage.

Un quatrième dossier, `no-cloud-init`, se passe de cette liste.

Copier est le plus rapide à l'usage, mais un modèle vieillit : il garde les versions du jour où on l'a fait. Les instructions au premier démarrage prennent plus de temps chaque fois, et vont toujours chercher ce qui est à jour.

Voici la machine que décrit `clone` :

[terraform/proxmox/clone/clone.tf](https://github.com/DashCTRL/proxmox-infra/blob/e2bcf6d81e7f2e7d43e0e586518537deec43b1c7/terraform/proxmox/clone/clone.tf#L34-L49)

```hcl
resource "proxmox_vm_qemu" "vm" {
    name        = local.vm_name
    target_node = local.node_name
    count = 1

    clone            = "ubuntu-cloud"
    full_clone       = true
    onboot           = true
    agent            = 1
    scsihw           = "virtio-scsi-pci"
    memory           = 2048
    cores            = 2
    sockets          = 1
    cpu              = "host"
    ipconfig0        = "ip=dhcp"
    sshkeys          = local.ssh_pub_key
```

- Lignes 1 : « Il doit y avoir une machine », et non « crée une machine ». Lancez-le deux fois, vous en aurez toujours une.
- Lignes 4 : Remplacez 1 par 3 pour avoir trois machines.
- Lignes 6-7 : Le modèle à copier. Une copie complète continue de fonctionner si le modèle est effacé.
- Lignes 8 : Redémarre seule après une panne de courant.
- Lignes 11-13 : 2 Go de mémoire et deux cœurs.
- Lignes 15 : Le réseau choisit l'adresse. Cette ligne revient dans la section suivante.
- Lignes 16 : La moitié publique d'une clé, pour me connecter sans mot de passe.

## Un crochet vert qui ne prouvait rien {#deploy}

Le but était de modifier un fichier sur GitHub et de voir le serveur suivre. C'est le rôle d'un « workflow » : une liste d'étapes que GitHub exécute sur un ordinateur qu'il prête quelques minutes.

Celui-ci a l'air correct. Il va dans le dossier, vérifie les fichiers, planifie, puis applique. En le relisant aujourd'hui, je vois cinq obstacles, et chacun cache le suivant. Cochez-les un par un :

Le premier est celui à retenir. Chaque étape ouvre une nouvelle fenêtre, donc un `cd` fait dans une étape est oublié par la suivante :

```yaml
# Ce que contient le dépôt : init s'exécute à la racine
- name: Go to the Terraform directory
  run: cd terraform/proxmox/clone
- name: Terraform Init
  run: terraform init

# Ce qu'il lui faut : chaque étape commence dans le dossier
defaults:
  run:
    working-directory: terraform/proxmox/clone
```

`terraform init` et `terraform validate` réussissent dans un dossier vide. On obtient deux crochets verts pour un travail qui n'a rien regardé.

Ce workflow applique aussi chaque changement sans attendre personne. Pour une machine à laquelle on tient, je garderais le plan automatique et je demanderais un clic avant la dernière étape.

## La même idée avec XCP-ng {#xcp}

XCP-ng vient avec une commande appelée `xe`. Le [script](https://github.com/DashCTRL/xcp-ng-infra/blob/75735004eadbd24d321c1da6b6cadd3be945363f/create_vm.sh) s'en sert pour tout faire d'un coup :

**Ce que demande create_vm.sh**

```text
actors: Script | Internet | XCP-ng
Script -> Internet: Télécharge trois installateurs d'Ubuntu
Script -> XCP-ng: Déclare leur dossier comme bibliothèque de disques
Script -> XCP-ng: Copie un modèle dans une nouvelle machine
Script -> XCP-ng: Met un installateur dans son lecteur
Script -> XCP-ng: Ajoute une carte réseau, de la mémoire et un disque de 15 Go
Script -> XCP-ng: La démarre
XCP-ng --> Script: L'installateur vous attend
```

Un script dit quoi faire, et Terraform dit ce qui doit exister. La différence se voit la deuxième fois : Terraform trouve la machine et ne fait rien, alors que ce script en crée une autre avec le même nom et le même numéro de carte réseau. Deux machines qui ont le même numéro sur un réseau ne peuvent pas bien fonctionner toutes les deux.

Il réserve une surprise plus discrète. Le script met « le dernier installateur de la liste » dans le lecteur, mais Bash garde ce genre de liste sans ordre précis. On peut tomber sur Ubuntu 16.04, 18.04 ou 20.04.

## Savoir d'où viennent les visites {#tracker}

`caddy-tracker` devait se loger dans le serveur web. À chaque visite, il aurait cherché le pays de l'adresse dans un fichier du serveur, chronométré la réponse et écrit une ligne dans le journal. Aucun service extérieur n'aurait vu les visites.

Il est resté à l'état de brouillon : le chemin du fichier des pays est un exemple à remplacer et il lui manque des morceaux, donc il ne peut pas être compilé tel quel. Sa fonction principale garde quand même une bonne leçon :

[pkg/tracker.go](https://github.com/DashCTRL/caddy-tracker/blob/5546d1334d6f69f3749a89aa080e92852b9eea86/pkg/tracker.go#L56-L67)

```go
	startTime := time.Now()
	rec := httptest.NewRecorder()
	err = next.ServeHTTP(rec, r)
	if err != nil {
		return err
	}
	duration := time.Since(startTime)
	remoteIp, _, _ := net.SplitHostPort(r.RemoteAddr)
	addr := net.ParseIP(remoteIp)
	if addr == nil {
		return next.ServeHTTP(w, r)
	}
```

- Lignes 2-3 : Le site répond à un enregistreur, un faux visiteur qui garde toute la réponse en mémoire.
- Lignes 7 : On sait ainsi combien de temps elle a pris.
- Lignes 9-11 : Si l'adresse est illisible, le code redemande la page au site, pour le vrai visiteur cette fois. Elle vient d'être produite deux fois.

Pour une page qu'on lit seulement, deux fois est un petit gaspillage. Pour un formulaire qui envoie une commande, ce sont deux commandes. La réponse enregistrée était déjà là, et l'envoyer aurait suffi.

Le brouillon écrit aussi dans le journal l'en-tête de connexion et l'adresse complète de chaque page. Je laisserais les deux de côté, car ils peuvent contenir des mots de passe et des liens privés.

## Pour essayer la partie Proxmox {#run}

Il faut un serveur Proxmox, un modèle nommé `ubuntu-cloud` et Terraform sur votre ordinateur. Les valeurs vont dans des variables dont le nom commence par `TF_VAR_` :

```bash
git clone https://github.com/DashCTRL/proxmox-infra.git
cd proxmox-infra/terraform/proxmox/clone
export TF_VAR_pm_api_url="https://votre-serveur:8006/api2/json"
export TF_VAR_pm_user="terraform@pam"
export TF_VAR_pm_tls_insecure=true
export TF_VAR_domain="exemple.home"
read -rs TF_VAR_pm_password && export TF_VAR_pm_password
terraform init
terraform plan
```

`plan` ne change rien. Il montre ce qui serait créé. J'ai écrit ces commandes à partir des fichiers et je ne les ai pas relancées pour cette page. Avant `apply`, retirez le bloc `provisioner` à la fin de `clone.tf`, qui essaie de se connecter à une adresse qui n'en est pas une.

## Ce qu'il peut toucher {#access}

| Accès | Pour | À savoir |
| --- | --- | --- |
| Un compte Proxmox | Créer et effacer des machines | Prenez un compte fait pour cela, jamais le principal |
| Une clé SSH | Se connecter aux nouvelles machines | Seule la moitié publique y est copiée |
| Les secrets GitHub | Le workflow | GitHub les cache dans ses journaux. Les fichiers Terraform écrivent aussi leur propre journal détaillé, que je désactiverais |
| Le port 8006 | La page de contrôle de Proxmox | À garder à l'intérieur de la maison |

## La suite

Deux idées sont restées : décrire la machine plutôt que les clics, et faire ses essais sur quelque chose qu'on peut perdre. L'[infrastructure de ce site](https://antoineboucher.info/CV/blog/fr/projects/notes/infrastructure/) repose sur les deux, et l'article [Comment fonctionne l'infrastructure de mon site](https://antoineboucher.info/CV/blog/fr/posts/infrastructure-as-code-guide/) contient une version qui tourne sur votre ordinateur en quelques minutes. La [carte de mon réseau maison](https://antoineboucher.info/CV/blog/fr/posts/home-networking-evolution/#map) montre où vivent ce genre de machines.

