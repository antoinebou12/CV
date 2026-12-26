---
project_docs: bloc
post_kind: article
title: "Parcourir un stockage infonuagique depuis Blender"
date: 2026-10-23T10:00:00-04:00
lastmod: 2026-12-24T12:00:00-05:00
description: "J'ai dérivé une extension Blender pour Amazon S3 afin d'y ajouter MinIO, plusieurs connexions et l'importation de fichiers 3D en un clic."
translationKey: bloc-blender-cloud-storage
topic: graphics
tags: ["Blender", "Python", "S3", "MinIO"]
images: ["images/featured.png"]
image_alt: "Illustration de bloc, l'extension de stockage infonuagique pour Blender"
---

Sortir un modèle d'un stockage infonuagique pour l'ouvrir dans Blender passe d'habitude par une page web, un dossier de téléchargements et un menu d'importation. Une extension existante plaçait déjà Amazon S3 dans le panneau latéral de Blender. En janvier 2025, je l'ai dérivée pour qu'elle parle aussi à MinIO, un serveur de stockage qu'on peut héberger soi-même. Le travail a pris trois jours.

<!--more-->

## Partir de l'extension de quelqu'un d'autre

[Blender Cloud Storage](https://github.com/MrKuros/Blender-Cloud-Storage) a été écrite par MrKuros, et [ma version](https://github.com/antoinebou12/bloc) conserve ce crédit dans l'extension elle-même. L'originale faisait son travail pour un compte S3. Je voulais deux choses de plus : MinIO, qui parle le même langage que S3, et la possibilité de garder plusieurs connexions côte à côte.

Quelques mots aident pour la suite. Un *compartiment* (*bucket* en anglais) est un contenant nommé sur le serveur de stockage, et tout ce qu'on envoie va dans l'un d'eux. Une *clé d'accès* est une paire de codes qui dit au serveur qui fait la demande, un peu comme un nom d'utilisateur et un mot de passe réservés aux programmes. S3 est le service d'Amazon, devenu si courant que d'autres serveurs ont copié sa façon de répondre aux requêtes. MinIO est l'un d'eux.

Prendre en charge MinIO semble se résumer à changer une adresse, et c'est presque le cas. Les opérations sont les mêmes : lister, télécharger, envoyer. Ce qui change, c'est l'endroit où se trouve le serveur et l'usage ou non de HTTPS. L'extension garde maintenant ces réglages pour chaque connexion, et une liste dans les préférences de l'extension choisit celle qui est active.

## Des dossiers qui n'existent pas

Un stockage d'objets n'a pas de dossiers. Un fichier nommé `props/chairs/stool.obj` porte un seul long nom qui contient des barres obliques. On s'attend quand même à voir des dossiers, alors l'extension découpe chaque nom à ces barres et dessine elle-même l'arborescence, avec des lignes qu'on déplie.

Prenons un compartiment qui contient trois objets nommés `props/chairs/stool.obj`, `props/chairs/oak.obj` et `props/table.stl`. Le serveur renvoie ces trois noms dans une simple liste. L'extension coupe chacun aux barres obliques, remarque que les trois partagent `props`, puis que deux partagent `chairs`, et les regroupe.

{{< diagram "article-tree" "Trois longs noms sur le serveur deviennent cet arbre dans le panneau latéral. Les deux dossiers n'existent que dans le dessin." >}}

Vous pouvez le vérifier ici. Ouvrez `chairs/`, supprimez les deux fichiers et remontez. Coupez ensuite les noms au trait d'union plutôt qu'à la barre oblique.

{{< try "prefix" >}}

La démo demande un dossier à la fois, ce que S3 et MinIO permettent tous les deux. Mon extension ne le fait pas. Elle demande tous les noms du compartiment et les coupe elle-même, et avec S3, cela a un coût dont je reparle à la fin.

À côté de chaque modèle, un bouton le charge dans la scène. L'extension télécharge le fichier dans un emplacement temporaire, regarde son extension et appelle l'importateur Blender qui convient pour STL, OBJ, PLY ou USD. Une boîte de recherche filtre la liste. Dans l'autre sens, un bouton envoie le fichier `.blend` courant vers le stockage. Il envoie ce fichier seul, il faut donc y intégrer les textures au préalable.

## Garder la fenêtre en vie

Blender exécute son interface et son Python sur le même fil. Une requête vers un serveur lent, lancée directement par un bouton, fige toute la fenêtre jusqu'à ce que la réponse arrive.

Un *fil d'exécution* est une file de travail dans un programme. Avec une seule file, une tâche lente retient tout ce qui attend derrière, y compris le rafraîchissement qui montre que votre clic a été reçu.

La liste est donc demandée dans un fil d'arrière-plan, qui ne parle qu'au réseau. Une fois la réponse reçue, il la remet au fil principal de Blender par une minuterie :

```python
def list_in_background(client, bucket, on_done):
    names = client.list_files(bucket)  # network only, no bpy here
    bpy.app.timers.register(lambda: on_done(names))
```

C'est une version abrégée de ce que fait l'extension, et la règle vaut pour tout outil Blender qui attend quelque chose : le fil qui attend ne doit jamais toucher à la scène. J'ai retrouvé la même règle en [installant des paquets Python depuis une extension]({{< ref "/posts/blender-python-packages/index.fr.md" >}}).

{{< sequence title="Actualiser la liste sans figer Blender" >}}
actors: Vous | Fil principal | Fil d'arrière-plan | Serveur
Vous -> Fil principal: Cliquez sur Actualiser
Fil principal -> Fil d'arrière-plan: Va chercher la liste
Fil principal --> Vous: La fenêtre répond toujours
Fil d'arrière-plan -> Serveur: Qu'y a-t-il dans ce compartiment ?
Serveur --> Fil d'arrière-plan: Les noms des objets
Fil d'arrière-plan -> Fil principal: Les voici, confiés à une minuterie
Fil principal --> Vous: Dessine les dossiers
{{< /sequence >}}

## Ce qu'il faut savoir avant de l'essayer

Elle a les limites d'un projet de trois jours. Avec S3, elle demande une seule page de résultats au serveur, c'est-à-dire les 1 000 premiers objets. Les noms arrivent en ordre alphabétique : dans un compartiment de 2 500 fichiers, on voit les `chairs` et pas les `windows`, sans aucun message. La bibliothèque de MinIO, elle, redemande jusqu'à ce que la liste soit complète.

Passer d'une connexion S3 à une autre peut continuer d'afficher la première jusqu'à ce qu'on télécharge un fichier ou qu'on redémarre Blender. J'ai aussi commencé une recherche tolérante aux fautes de frappe que le panneau n'utilise pas encore ; la boîte compare du texte simple.

Les clés d'accès sont enregistrées dans les préférences de Blender. Créez une clé qui donne accès à un seul compartiment et à rien d'autre, et ne partagez pas un dossier de préférences qui la contient.

Le projet d'origine a continué d'avancer et prend maintenant en charge Google Drive : regardez les deux avant de choisir. Si je reviens au mien, les gros compartiments passeront en premier. Charger un dossier seulement quand on l'ouvre réglerait la limite de page et accélérerait l'arborescence du même coup. La [page du projet]({{< ref "/projects/notes/bloc/index.fr.md" >}}) couvre l'installation.
