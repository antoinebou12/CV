# WearSurfacesDatasets : des surfaces mesurées pendant leur usure

> Cartes de surfaces de matériaux usés à grain, charge et distance connus, avec outils d'alignement et visionneuse web, pour la recherche en rendu et en usure.

- Page HTML: https://antoineboucher.info/CV/blog/fr/projects/notes/wearsurfacesdatasets/
- Langue: fr
- Traduction (en): https://antoineboucher.info/CV/blog/projects/notes/wearsurfacesdatasets/index.md
- Publié: 2026-11-05
- Mis à jour: 2026-12-25
- Auteur: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Dépôt: https://github.com/ETSim/WearSurfacesDatasets
- Créé: 2025-04-02. Dernière activité: 2026-08-31
- Commits : 61. Étoiles : 0. Licence : MIT
- Langages : Python 100%



## Pourquoi mesurer la vraie usure

Une simulation peut dessiner une rayure convaincante qu'aucun matériau réel ne ferait. Pour savoir si une usure simulée est juste, il faut la même surface mesurée encore et encore pendant qu'elle s'use.

Ce dépôt contient ces mesures. Un échantillon frotte sur du papier abrasif sur le banc [WearMachine](https://antoineboucher.info/CV/blog/fr/projects/notes/wearmachine/), on le retire à des distances fixées et on le numérise avec un capteur GelSight. Chaque palier est un ensemble de cartes : un folioscope d'une zone de surface qui perd son relief. Ces données appuient ma recherche de maîtrise sur l'usure.

Il vise les gens en infographie et en tribologie, l'étude du frottement et de l'usure, qui ont besoin de vraies progressions comme point de comparaison.

## Ce qui est mesuré

Chaque état est un fichier Parquet, et le chemin de son dossier dit ce que l'échantillon a subi :

```text
data/parquet/<material>/<shape>/<direction>/S<grit>/<load>g/<distance>mm/data.parquet
```

Ainsi, `Cartboard/Raw/Normal/S60/200g/800mm` désigne du carton, grain 60, une masse de 200 g, après 800 mm de glissement. (`Cartboard` est une ancienne graphie conservée dans les chemins.) À l'intérieur, chaque ligne est une carte en octets JPEG, étiquetée selon son type : normales, hauteur, déplacement, bosses, occlusion ambiante ou ombrage. Une carte de normales note, sous forme de couleur, la direction vers laquelle chaque petit morceau de surface est tourné.

`data/parquet/sequences.json` énumère 20 chronologies :

| Matériau | Séquences |
| --- | --- |
| Carton | cinq charges, de 10 à 200 g, grain 60 |
| Mousse, bois tendre | une chacun |
| MDF | un trajet circulaire et un trajet droit |
| PLA (imprimé en 3D) | plusieurs grains, mouvement linéaire ou non |
| Papier abrasif neuf | références du grain 40 à 240 |

En voici une : du carton frotté sur du grain 60 sous une masse de 200 g.

![Quatre cartes de relief colorées du même carton : des fibres désordonnées au départ, puis un sillon horizontal, puis une bande de crêtes](https://antoineboucher.info/CV/blog/projects/notes/wearsurfacesdatasets/images/cardboard-scans.webp "Cartes de normales après 0, 400, 1200 et 2400 mm de glissement, de gauche à droite puis de haut en bas. Tirées des diapositives d'exemple du dépôt.")

À 0 mm, on ne voit que les fibres du papier. À 400 mm, quelques grains ont creusé un mince sillon. À 1200 mm, c'est une bande, et à 2400 mm des lignes plus pâles sont apparues en dessous. Regardez aussi la courte marque en diagonale en bas à droite : elle apparaît à 400 mm et reste ensuite à sa place. Ce sont des marques comme celle-là qui permettent de superposer les numérisations.

Une bonne comparaison ne change qu'une chose à la fois. Ces groupes de séquences le permettent :

| Question | Séquences à comparer | Distances en commun |
| --- | --- | --- |
| Que change la charge ? | Carton, 10, 20, 50, 100 et 200 g | 0, 200, 400, 800, 1200, 2000 et 2400 mm |
| Que change le grain ? | PLA, linéaire, grains 60, 120 et 240 | 0, 200, 400, 600 et 800 mm |
| Que se passe-t-il sur une longue distance ? | Mousse seule, grain 40, 200 g | 0, puis des paliers jusqu'à 8000 mm |

Les mêmes enregistrements sont aussi empaquetés en archives WebDataset, de `shard-0000.tar` à `shard-0839.tar`, pratiques pour du code d'entraînement qui lit les fichiers en flux.

## Pourquoi il faut aligner les numérisations

On ne remet jamais un échantillon exactement au même endroit sous le capteur. Il revient un peu décalé et un peu tourné. Comparer deux numérisations pixel par pixel reviendrait à comparer deux bosses différentes.

La solution est celle de vos yeux quand ils superposent deux photos : repérer des détails dans les deux, puis déplacer et tourner l'une jusqu'à ce que les détails coïncident.

*Schéma : Seules les cartes de normales décident de l'alignement. Les autres cartes subissent le même mouvement.*

Voici le problème en petit. Une rayure se cache entre deux numérisations de la même surface bosselée. Faites glisser l'une sur l'autre jusqu'à la voir.

Avant l'alignement, la soustraction montre chaque bosse deux fois, et la rayure s'y perd. Cette démo ne fait que glisser. Un vrai échantillon revient aussi tourné : c'est pourquoi le projet associe des détails au lieu d'essayer toutes les positions.

## Retrouver deux fois la même bosse

Voici l'étape d'appariement dans `alignment/align.py`. Elle utilise SIFT, une méthode classique pour trouver des points distinctifs dans une image, puis garde le mouvement sur lequel le plus de points s'accordent.

[alignment/align.py](https://github.com/ETSim/WearSurfacesDatasets/blob/6841dff6be997b20c0ec288fd1f2f36a9d8bd8fe/alignment/align.py#L83-L113)

```python
if best_transform is None:
    for ref_idx in range(max(0, i - 3), i):
        kp1, des1 = sift.detectAndCompute(work_grays[i], None)
        kp2, des2 = sift.detectAndCompute(work_grays[ref_idx], None)
        if des1 is None or des2 is None or len(des1) < 4 or len(des2) < 4:
            continue
        try:
            matches = matcher.knnMatch(des1, des2, k=2)
        except cv.error:
            continue
        good = []
        for pair in matches:
            if len(pair) == 2:
                m, n_other = pair
                if m.distance < cfg.lowe_ratio * n_other.distance:
                    good.append(m)
        if len(good) < 10:
            continue
        pts1 = np.float32([kp1[m.queryIdx].pt for m in good])
        pts2 = np.float32([kp2[m.trainIdx].pt for m in good])
        M, inliers = cv.estimateAffinePartial2D(
            pts1,
            pts2,
            method=cv.RANSAC,
            ransacReprojThreshold=cfg.ransac_thresh,
            maxIters=cfg.ransac_iters,
        )
        if M is not None and inliers is not None and np.sum(inliers) > best_score:
            best_transform = M
            best_score = float(np.sum(inliers))
            best_ref_idx = ref_idx
```

- Lignes 2 : Une image est comparée à un maximum de trois précédentes, pas seulement à la première, peut-être très différente à ce stade.
- Lignes 3-4 : SIFT repère des points et décrit le voisinage de chacun.
- Lignes 11-16 : Test du ratio de Lowe : un appariement ne compte que s'il est nettement meilleur que le deuxième. Les textures répétitives y échouent.
- Lignes 17-18 : Moins de dix bons appariements ne suffit pas pour avoir confiance.
- Lignes 21-27 : RANSAC essaie des mouvements tirés de quelques points et garde celui que la majorité confirme. Seuls le décalage, la rotation et l'échelle uniforme sont permis.
- Lignes 28-31 : La référence qui réunit le plus de points d'accord l'emporte.

Les mouvements sont ensuite enchaînés jusqu'à la première numérisation, une deuxième passe les affine, et le plus grand rectangle couvert par toutes les images est découpé. Si une séquence dépasse la mémoire, le code n'applique aucun mouvement et les images restent non alignées. Il ne le signale qu'en mode verbeux.

## Parcourir une séquence

La visionneuse `docs/index.html` lit le Parquet dans le navigateur avec parquet-wasm et dessine le matériau avec WebGPU. Un petit serveur FastAPI fournit les fichiers et fait l'alignement.

**Parcourir une séquence d'usure**

```text
actors: Vous | Visionneuse | Serveur | Fichiers Parquet
Vous -> Visionneuse: Choisit une séquence, clique sur Load
Visionneuse -> Serveur: Demande les fichiers
Serveur -> Fichiers Parquet: Lit une feuille par distance
Serveur --> Visionneuse: Envoie les octets Parquet
Visionneuse -> Visionneuse: Décode les cartes
Vous -> Visionneuse: Clique sur Align
Visionneuse -> Serveur: `POST /api/align/sequence`
Serveur -> Serveur: Aligne, recadre, met en cache
Serveur --> Visionneuse: Liens vers les images alignées
Vous -> Visionneuse: Glisse le curseur de distance
```

## Les images jamais mesurées

`alignment/bake.py` peut combler les trous et dépasser la fin. Les points intermédiaires entre deux numérisations viennent d'une courbe de Catmull-Rom, qui passe en douceur par les valeurs mesurées. Les images futures viennent de `extrapolate.py` : il mesure comment les images ont changé dans le domaine des fréquences (une FFT) et répète ce changement vers l'avant.

Voyez-les comme le dessin d'une hypothèse. Le code garde seulement l'inclinaison de chaque pixel, pas sa direction, et reconstruit la carte de normales à partir de cela. Les images produites sont écrites dans des dossiers nommés par distance, comme les numérisations : notez quelles distances ont été mesurées avant de citer un chiffre.

*Schéma : Git LFS porte les gros fichiers. Tout le reste est du code qui les lit ou les reconstruit.*

## Lancer le projet

Ces commandes viennent du README ; je ne les ai pas relancées pour cette page. Git LFS est nécessaire, car les données sont stockées hors du Git ordinaire.

```bash
git clone https://github.com/ETSim/WearSurfacesDatasets
cd WearSurfacesDatasets
git lfs pull
pip install -r requirements.txt
python docs/serve_local.py --host 127.0.0.1
# open http://127.0.0.1:8080/docs/index.html
```

Pour traiter une séquence et la réempaqueter :

```bash
python -m alignment.bake --sequence-id cartboard-raw-normal-s60-200g --pack
```

Pour reconstruire le jeu de données à partir de vos cartes PNG, ou pour extraire les images :

```bash
python generate_datasets.py parquet --input-dir wear --output-dir data/parquet
python read_datasets.py decompress --shards-dir data/shards --output-dir data/images
```

## Accès et précautions

| Il utilise | Pour | À savoir |
| --- | --- | --- |
| Bande passante Git LFS et disque | Télécharger les données | Un clone sans `git lfs pull` ne contient que de petits fichiers pointeurs |
| Le port 8080 | La visionneuse locale | Le serveur écoute sur toutes les interfaces réseau sauf avec `--host 127.0.0.1`, et il n'a pas de connexion par mot de passe |
| Mémoire et processeur | L'alignement et le traitement | Les séquences en pleine résolution peuvent être lourdes |
| Un navigateur avec WebGPU | La visionneuse | Sur un hébergement statique, les images se chargent mais l'alignement est désactivé |

Python, pandas et pyarrow gèrent les tables, OpenCV le traitement d'image. Parquet garde une carte et ses étiquettes ensemble dans un même fichier.

## Limites {#limits}

- Le README et `metadata.json` nomment Alu et Resin, mais aucune donnée ni séquence de ce type n'est dans le dépôt.
- L'arborescence de PNG qui sert à construire le jeu de données n'est pas incluse.
- Les séquences ont des longueurs très différentes. Certaines n'ont que deux paliers, et deux paliers ont un nom douteux : `4000000mm` pour la mousse et `200000mm` pour le PLA. Le reste du jeu s'arrête à 8000 mm : laissez ces deux-là de côté tant qu'ils ne sont pas vérifiés.
- `docs/README.md` et `metadata.json` donnent des réglages de capture différents : lisez-les comme des descriptions, pas comme un étalonnage.
- Aucun test automatisé.

## Sources {#sources}

- [README](https://github.com/ETSim/WearSurfacesDatasets/blob/main/README.md)
- [`data/parquet/sequences.json`](https://github.com/ETSim/WearSurfacesDatasets/blob/main/data/parquet/sequences.json)
- [`alignment/align.py`](https://github.com/ETSim/WearSurfacesDatasets/blob/main/alignment/align.py)
- [`docs/serve_local.py`](https://github.com/ETSim/WearSurfacesDatasets/blob/main/docs/serve_local.py)


