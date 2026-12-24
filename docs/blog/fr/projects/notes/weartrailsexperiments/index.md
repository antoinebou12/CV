# WearTrailsExperiments : des traces d'usure nées du contact, dans le navigateur

> Expériences web avec three.js et Ammo.js : des objets tombent sur un sol, et contact, frottement et glissement deviennent des cartes d'usure et de direction.

- Page HTML: https://antoineboucher.info/CV/blog/fr/projects/notes/weartrailsexperiments/
- Langue: fr
- Traduction (en): https://antoineboucher.info/CV/blog/projects/notes/weartrailsexperiments/index.md
- Publié: 2026-11-05
- Mis à jour: 2026-12-24
- Auteur: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Dépôt: https://github.com/ETSim/WearTrailsExperiments
- Créé: 2025-08-22. Dernière activité: 2025-10-27
- Commits : 17. Étoiles : 0. Licence : MIT
- Langages : HTML 100%



## Une trace seulement là où il y a eu contact

Poussez une boîte sur un plancher de bois. Elle laisse une marque là où elle a touché, plus foncée où elle a appuyé fort et glissé loin. Les jeux peignent souvent cette marque à la main. Ces prototypes essaient de la calculer à partir du contact.

Ils explorent en JavaScript une idée de ma recherche de maîtrise : écrire l'information de contact dans une texture, l'image posée sur une surface, seulement là où le contact se produit. Le dépôt s'adresse aux chercheurs en infographie et aux développeurs curieux qui veulent essayer sans construire un simulateur natif. On ouvre une page, on lâche une forme, et le sol s'en souvient.

Il fait partie d'un ensemble de quatre dépôts sur les surfaces qui s'usent sous des objets glissants. [WearMachine](https://antoineboucher.info/CV/blog/fr/projects/notes/wearmachine/) use de vrais échantillons, [WearSurfacesDatasets](https://antoineboucher.info/CV/blog/fr/projects/notes/wearsurfacesdatasets/) conserve leurs numérisations, et [WearBlender](https://antoineboucher.info/CV/blog/fr/projects/notes/wearblender/) imite l'aspect à la main. Rien ici n'est étalonné sur ces numérisations.

## Ce qu'on peut essayer

- Lâcher un cube, un cube mou, une sphère, un palet en anneau, un palet cylindrique, un cône ou votre propre modèle GLB.
- Régler la gravité, le frottement, la restitution (le rebond), la vitesse et la force.
- Choisir comment encadrer la zone de contact : une boîte alignée sur les axes, une boîte tournée selon la zone par analyse en composantes principales, le plus petit rectangle trouvé par pieds à coulisse tournants, un KDOP-8 à huit côtés ou une méthode hybride.
- Suivre huit vignettes : les masques du dessus, du dessous et du recouvrement, la vitesse tangentielle, la traction, la distance glissée cumulée et locale, et l'usure locale.
- Charger un sol à variantes de matériaux et laisser l'usure passer de l'une à l'autre.
- Exporter les tampons et les cartes d'usure en PNG.

## Une image de la simulation

**D'un objet qui tombe à une marque au sol**

```text
actors: Physique | Contacts | Vignettes | Carte d'usure
Physique -> Contacts: L'objet touche le sol
Contacts -> Contacts: Rassemble les points de contact
Contacts -> Contacts: Ajuste une boîte autour
Contacts -> Vignettes: Rend la zone vue de dessus et de dessous
Vignettes -> Carte d'usure: Pixels présents dans les deux vues
Carte d'usure -> Carte d'usure: Ajoute l'usure selon frottement et glissement
Carte d'usure -> Carte d'usure: Met à jour la direction de glissement
Carte d'usure -> Carte d'usure: Repeint la texture du sol
```

Une vignette « incrustée » est une deuxième caméra dessinée dans un coin. Ici, elles font un vrai travail : un pixel compte comme contact s'il apparaît à la fois vu de dessus et vu de dessous.

*Schéma : La carte d'usure est calculée dans des tableaux JavaScript puis peinte sur un canevas de 2048 par 2048 au-dessus du sol.*

## La règle d'usure

L'idée est ancienne et simple : l'usure augmente avec la force d'appui, le frottement et la distance de glissement.

[docs/js/main-clean-complete.js](https://github.com/ETSim/WearTrailsExperiments/blob/065ad38507733d951f35359059dd7d33c809c5b6/docs/js/main-clean-complete.js#L674-L693)

```javascript
// Get friction coefficient from physics simulation
const mu = window.bodyManager ? window.bodyManager.friction : 0.5;

// No wear if no friction
if (mu <= 0) {
  continue;
}

// Calculate tangential traction (shear stress): τ = μ × σ_n
const tangential_traction = mu * pressure;

// Calculate energy dissipation (power per unit area)
const energyDissipation = tangential_traction * velMag;

// Sliding distance = velocity × time
const slidingDistance = velMag * dt;

// Base wear rate = K × traction × sliding distance
// Wear ∝ Force × Distance = (μ × σ_n) × (v × δt)
const wearRate = this.K * tangential_traction * slidingDistance;
```

- Lignes 1-2 : Lit le frottement réglé avec le curseur.
- Lignes 4-7 : Sans frottement, ce pixel n'enregistre rien. Le curseur commence à zéro.
- Lignes 9-10 : La traction est le frottement multiplié par la pression : la traînée latérale sur chaque parcelle.
- Lignes 12-13 : Puissance perdue par frottement. La suite n'utilise pas cette valeur.
- Lignes 15-16 : La vitesse multipliée par le temps depuis le dernier tampon donne la distance glissée.
- Lignes 18-20 : La nouvelle usure : une constante `K`, la traînée et la distance.

La pression est ici une estimation. Le code prend la masse multipliée par la gravité, ajoute un surplus quand l'objet tombe, puis divise par l'aire de contact. Il ne demande pas au moteur physique les vraies forces de contact.

## Des rayures qui gardent le même sens

Une deuxième règle fait qu'un glissement répété dans une direction use plus vite qu'un frottement au hasard.

[docs/js/main-clean-complete.js](https://github.com/ETSim/WearTrailsExperiments/blob/065ad38507733d951f35359059dd7d33c809c5b6/docs/js/main-clean-complete.js#L715-L746)

```javascript
// Get stored direction
const storedDirX = this.flowDirX[canvasIdx];
const storedDirZ = this.flowDirZ[canvasIdx];
const storedMag = Math.sqrt(storedDirX * storedDirX + storedDirZ * storedDirZ);

let directionMultiplier = 1.0;

// Calculate cosine similarity if we have an existing direction
if (storedMag > 0.01) {
  const storedDirX_norm = storedDirX / storedMag;
  const storedDirZ_norm = storedDirZ / storedMag;

  // Cosine similarity: dot product of normalized vectors
  const cosineSimilarity = normDirX * storedDirX_norm + normDirZ * storedDirZ_norm;

  if (cosineSimilarity >= this.cosineSimilarityThreshold) {
    // Consistent direction → reinforce wear (1.0 to 3.0x multiplier)
    directionMultiplier = 1.0 + this.directionSaturation[canvasIdx] * 2.0;

    // Increase saturation for next time
    this.directionSaturation[canvasIdx] = Math.min(1.0,
      this.directionSaturation[canvasIdx] + this.saturationGrowthRate
    );
  } else {
    // Direction changed → reset saturation
    this.directionSaturation[canvasIdx] = this.minSaturation;
  }
}

// Apply direction multiplier and bilinear weight to wear
const finalWearRate = wearRate * directionMultiplier * weight;
this.wearAccumulation[canvasIdx] += finalWearRate;
```

- Lignes 1-4 : Chaque pixel du sol retient dans quel sens on a glissé dessus la dernière fois.
- Lignes 9-11 : Ramène cette mémoire à une longueur de un.
- Lignes 14 : Compare l'ancienne et la nouvelle direction. 1 signifie le même sens, 0 un angle droit.
- Lignes 16-23 : Assez proche (0,7 ou plus) : l'usure est multipliée, jusqu'à 3 fois, et l'« habitude » grandit d'un petit cran.
- Lignes 24-26 : Une nouvelle direction efface l'habitude.
- Lignes 30-32 : Ajoute le résultat, partagé entre pixels voisins selon `weight`.

Ce multiplicateur est un choix visuel du code, pas une loi mesurée de la tribologie, l'étude du frottement et de l'usure.

Il a une conséquence facile à manquer : un retour compte comme une nouvelle direction. Si on frotte en va-et-vient, l'habitude s'efface à chaque demi-tour. Les deux traces ci-dessous couvrent la même distance avec le même bloc. Glissez le bloc pour faire la vôtre, ou changez d'abord sa masse et sa taille.

Réduisez de moitié le côté du bloc et la coupe se creuse, parce que la même masse appuie sur quatre fois moins de surface. Il manque un curseur pour le matériau, et c'est normal. La règle ne connaît pas la dureté : la constante `K` vaut 0,15 pour tous les sols, bois ou acier.

## Lancer le projet

Les pages utilisent des modules ES : un navigateur ne les charge pas directement depuis le disque. Ces commandes viennent du README de `docs/` ; je ne les ai pas relancées pour cette page.

```bash
cd docs
python -m http.server 8000
# open http://localhost:8000
```

Cliquez sur **Start**, puis montez le curseur de **friction** au-dessus de zéro, sinon aucune usure n'apparaît. **Pause**, **Step Frame** et **Apply Angular Impulse** aident à suivre un contact. **Export Wear Map** et **Save Stamps** enregistrent des PNG.

## Ce qu'il faut et où ça tourne

| Il faut | Pourquoi |
| --- | --- |
| Un navigateur avec WebGL | Dessine la scène et les vignettes |
| Un serveur web local | Les modules ES |
| Un accès Internet | three.js et Ammo.js viennent du CDN jsDelivr |
| Un peu de mémoire | Plusieurs tableaux et canevas de 2048 par 2048 |

Aucun compte, aucun code serveur, aucune étape de construction. Pour essayer un autre sol, chargez votre propre fichier GLB dans la page.

## S'y retrouver dans le code

- `docs/index.html` : l'application et son panneau de réglages.
- `docs/js/main-clean-complete.js` : le fichier d'entrée. Il contient aussi les classes d'usure que la page utilise réellement.
- `docs/js/bodies/`, `bounding-box/` et `pip/` : les formes, l'ajustement des boîtes et les vignettes.
- Certains fichiers de `docs/js/managers/`, comme `flow-accumulation-manager.js`, contiennent une version antérieure des mêmes idées. La page ne les charge pas.
- `experiments/` : neuf prototypes en un seul fichier (masques de contact, traces peintes, champs de glissement, peinture en couches, simulations d'usure).

## Limites {#limits}

- Ce sont des prototypes de recherche. Les valeurs d'usure sont une heuristique visuelle, pas un modèle étalonné.
- Le rythme d'affichage compte : le tampon suit l'horloge du navigateur, et les rotations très rapides font sauter des mises à jour du contact.
- `docs/README.md` décrit une ancienne organisation à six vignettes, et le README principal tient en une phrase.
- Ammo.js est tiré d'une branche mouvante (`@HEAD` ou `@main`) dans plusieurs pages : le comportement peut changer sans aucun commit.
- L'application utilise three.js 0.158, la plupart des expériences 0.160.
- Aucun test.

## Sources {#sources}

- [README](https://github.com/ETSim/WearTrailsExperiments/blob/main/README.md)
- [`docs/README.md`](https://github.com/ETSim/WearTrailsExperiments/blob/main/docs/README.md)
- [`docs/js/main-clean-complete.js`](https://github.com/ETSim/WearTrailsExperiments/blob/main/docs/js/main-clean-complete.js)
- [`docs/js/managers/ground-variant-manager.js`](https://github.com/ETSim/WearTrailsExperiments/blob/main/docs/js/managers/ground-variant-manager.js)


