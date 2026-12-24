# PolyFEMBlenderPlugin : lancer PolyFEM depuis une scène Blender

> Une extension Blender qui transforme les objets choisis en simulation PolyFEM, lance le solveur et ramène les formes déformées en animation.

- Page HTML: https://antoineboucher.info/CV/blog/fr/projects/notes/polyfemblenderplugin/
- Langue: fr
- Traduction (en): https://antoineboucher.info/CV/blog/projects/notes/polyfemblenderplugin/index.md
- Publié: 2026-11-05
- Mis à jour: 2026-12-24
- Auteur: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Dépôt: https://github.com/ETSim/PolyFEMBlenderPlugin
- Créé: 2024-10-01. Dernière activité: 2024-11-05
- Commits : 71. Étoiles : 3. Licence : MIT
- Langages : Python 100%



## Pourquoi ce projet

La méthode des éléments finis (MEF) découpe un solide en de nombreux petits morceaux et calcule comment chacun se plie et pousse sur ses voisins. [PolyFEM](https://polyfem.github.io/) est un solveur pour cela. Il reçoit ses consignes d'un fichier JSON écrit à la main, accompagné de fichiers de maillage.

Blender est l'endroit où l'on construit et place déjà des formes. Cette extension comble l'écart : on choisit les objets, les matériaux et les réglages dans un panneau, et elle écrit les fichiers, lance le solveur et recharge le résultat. Elle a été écrite pour des travaux de simulation dans un laboratoire de l'ÉTS, pour les gens qui préparent leurs scènes dans Blender et les résolvent ailleurs. Le README la dit expérimentale.

## Ce qu'on règle dans le panneau

Le panneau **PolyFem** se trouve dans l'onglet Physique de l'éditeur de propriétés de Blender.

| Réglage | Ce qu'il veut dire |
| --- | --- |
| Matériau | Rigidité (E), gonflement latéral (ν) et masse volumique (ρ), à partir de préréglages comme l'acier ou le cuivre, ou de vos valeurs |
| Format du maillage | Fichiers de surface (STL, OBJ), ou maillage plein de tétraèdres (MSH) fait avec TetWild |
| Contact | `dhat`, la distance où les surfaces commencent à se repousser, un coefficient de frottement et `epsv` |
| Temps | Durée totale, taille du pas et intégrateur |
| Exécution | Docker, ou un programme PolyFEM déjà installé |

Un tétraèdre est une pyramide à quatre faces triangulaires. Un maillage de surface n'est que la peau d'un objet, et l'élasticité a besoin de l'intérieur : c'est le travail de TetWild. Pour le contact, PolyFEM s'appuie sur la méthode IPC, décrite sur la [page d'ipc-toolkit](https://antoineboucher.info/CV/blog/fr/projects/notes/ipc-toolkit/).

## Le fichier qu'elle écrit pour vous

Supposons qu'on lâche un cube de caoutchouc sur un plancher d'acier. Avec les réglages par défaut, la partie intéressante du JSON ressemble à ceci. Je l'ai raccourcie et j'ai arrondi les nombres, en suivant le code.

```json
{
  "contact": { "enabled": true, "dhat": 0.001, "friction_coefficient": 0.0, "epsv": 0.001 },
  "time": { "integrator": "ImplicitEuler", "tend": 5.0, "dt": 0.025 },
  "boundary_conditions": { "rhs": [0.0, 9.81, 0.0] },
  "materials": [
    { "id": 1, "type": "NeoHookean", "E": 10000000.0, "nu": 0.47, "rho": 1200.0 },
    { "id": 2, "type": "NeoHookean", "E": 200000000000.0, "nu": 0.3, "rho": 8000.0 }
  ],
  "geometry": [
    { "mesh": "Cube.msh", "volume_selection": 1, "is_obstacle": false },
    { "mesh": "Floor.msh", "volume_selection": 2, "is_obstacle": true }
  ]
}
```

La dernière liste relie le tout : `volume_selection` donne à chaque forme son matériau, et le plancher est un obstacle, donc il ne bouge pas. Cinq secondes par pas de 0,025 font 200 pas, et 200 formes avec leurs clés sur la ligne de temps.

Trois valeurs par défaut méritent un coup d'œil avant de lancer :

- **La rigidité.** La liste s'ouvre sur Steel (acier), mais les nombres en dessous commencent à E = 210 000 et une masse volumique de 1000. Les vraies valeurs de l'acier (200 milliards et 8000) arrivent quand on choisit une entrée dans la liste. En pascals, la valeur de départ est environ cinquante fois plus molle que le caoutchouc ci-dessus.
- **La gravité.** Le 9,81 est sur l'axe Y, alors que le haut est Z dans Blender. Vérifiez que les objets tombent du bon côté.
- **Le frottement.** Il part de zéro : tout glisse comme sur de la glace.

Remplissez le panneau vous-même. Choisissez l'acier dans la liste et regardez la rigidité bondir, puis donnez le même matériau au cube et au plancher.

Chaque choix devient une ligne qu'on peut lire avant d'attendre un long calcul. C'est la façon la plus rapide de repérer un cube d'acier mou ou une gravité qui tire de côté.

## Un calcul, du début à la fin

**Des objets choisis à l'animation**

```text
actors: Vous | Extension | TetWild | PolyFEM
Vous -> Extension: Créer le fichier JSON
Extension -> TetWild: Remplis cette surface de tétraèdres
TetWild --> Extension: Un maillage volumique
Extension -> Extension: Écrit maillages et réglages en JSON
Vous -> Extension: Lancer la simulation
Extension -> PolyFEM: Le démarre avec le dossier monté
PolyFEM --> Extension: Un fichier `step_*.vtu` par pas de temps
Vous -> Extension: Produire l'animation
Extension -> Extension: Convertit chaque pas et pose des clés
```

## Comment les pièces s'assemblent

*Schéma : Blender ne fait que préparer et afficher. Le gros calcul tourne dans des programmes à part, qui partagent un dossier avec lui.*

Les échanges passent par des fichiers. L'extension reste ainsi petite : elle n'est pas liée à PolyFEM, et on peut relancer le même JSON depuis un terminal. En contrepartie, les deux côtés doivent s'entendre sur les chemins et les formats.

## Lancer un solveur sans figer Blender

Une simulation peut durer des minutes. L'extension la démarre dans un fil d'exécution à part et accumule les messages dans une file que Blender lit à intervalles réguliers.

[polyfem/operators/run_polyfem.py](https://github.com/ETSim/PolyFEMBlenderPlugin/blob/70794d3107843eeaa55210ff899d1f86a9ba5cf5/polyfem/operators/run_polyfem.py#L100-L130)

```python
def run_docker_simulation(self, json_input, export_path):
    container_name = "polyfem_simulation"
    command = [
        'docker', 'run', '--rm', '--name', container_name,
        '-v', f'{export_path}:/data',
        'antoinebou12/polyfem',
        '--json', f'/data/{os.path.basename(json_input)}'
    ]
    self.execute_command(command)

def run_executable_simulation(self, json_input, export_path, executable_path):
    if not os.path.isfile(executable_path):
        self.report_queue.put(('ERROR', f"Executable not found at path: {executable_path}"))
        return

    command = [executable_path, '--json', json_input, '--output', export_path]
    self.execute_command(command)

def execute_command(self, command):
    try:
        result = subprocess.run(command, capture_output=True, text=True, check=True)
        self.report_queue.put(('INFO', f"Command Output:\n{result.stdout}"))
        if result.stderr:
            self.report_queue.put(('WARNING', f"Warnings:\n{result.stderr}"))
        self.report_queue.put(('INFO', "PolyFem simulation completed successfully."))
    except subprocess.CalledProcessError as e:
        self.report_queue.put(('ERROR', f"Command failed with error:\n{e.stderr}"))
    except FileNotFoundError:
        self.report_queue.put(('ERROR', "Command not found. Please ensure it is available in the system's PATH."))
    except Exception as e:
        self.report_queue.put(('ERROR', f"Unexpected error:\n{e}"))
```

- Lignes 2-7 : Le conteneur est supprimé à la fin. Votre dossier d'export y apparaît sous `/data`.
- Lignes 7 : Seul le nom du fichier est transmis : le JSON doit donc être dans le dossier d'export.
- Lignes 11-14 : Un programme local ne demande pas de conteneur. On vérifie d'abord qu'il existe.
- Lignes 20 : On attend le programme et on capture ce qu'il affiche.
- Lignes 21-24 : La sortie et les avertissements vont dans la file. Le fil ne touche jamais à l'interface de Blender.
- Lignes 25-30 : Un échec devient un message sur lequel on peut agir.

## Ramener la forme

PolyFEM écrit, pour chaque point, de combien il a bougé. La nouvelle position est l'ancienne plus ce vecteur.

[polyfem/operators/run_polyfem.py](https://github.com/ETSim/PolyFEMBlenderPlugin/blob/70794d3107843eeaa55210ff899d1f86a9ba5cf5/polyfem/operators/run_polyfem.py#L408-L428)

```python
def get_triangle_cells(self, mesh, scale_factor=1.0):
    """Extract triangle cells and apply deformation."""
    solution_vectors = mesh.point_data.get("solution")
    points = mesh.points

    if solution_vectors is not None:
        deformed_points = points + scale_factor * solution_vectors
    else:
        self.report_queue.put(('WARNING', "No 'solution' data found, using original points."))
        deformed_points = points

    triangles = []
    for cell_block in mesh.cells:
        if cell_block.type == "triangle":
            triangles.extend(cell_block.data.tolist())
        elif cell_block.type == "tetra":
            triangles.extend(self.get_tetra_faces(cell_block.data))
        elif cell_block.type == "hexahedron":
            triangles.extend(self.get_hexa_faces(cell_block.data))
        elif cell_block.type == "quad":
            triangles.extend(self.get_quad_faces(cell_block.data))
```

- Lignes 3-4 : Le solveur range le déplacement sous le nom `solution`.
- Lignes 6-10 : On l'ajoute à la position de repos. Sans lui, on montre la forme immobile et on le dit.
- Lignes 12-21 : Blender dessine des surfaces : les cellules pleines sont ramenées à leurs faces.

Chaque pas devient un objet à part. L'extension en montre ensuite un par image en jouant sur la visibilité, ce qui donne une animation sur la ligne de temps de Blender.

## Installer et lancer

Il faut Blender 4.2 ou plus récent et, pour le mode par défaut, Docker. Le manifeste n'indique que Windows 64 bits comme plateforme. On télécharge les deux images, comme le dit le README :

```bash
docker pull yixinhu/tetwild:latest
docker pull antoinebou12/polyfem:latest
```

On compresse ensuite le dossier `polyfem` et on l'installe par **Edit > Preferences > Add-ons > Install**. Le dossier `docs` contient aussi d'anciennes archives déjà construites. Les paquets sont produits par un flux GitHub avec `blender --command extension build`. Je n'ai pas exécuté ces étapes pour cette page.

## Ce qu'il touche sur votre ordinateur

| Accès | Pourquoi | À savoir |
| --- | --- | --- |
| Vos fichiers | Exporte maillages et JSON, lit les résultats | Choisissez un dossier d'export vide |
| Docker | Fait tourner TetWild et PolyFEM | Docker a des droits étendus sur la machine, et les images `latest` changent avec le temps |
| Réseau | Télécharge les images ; installe `meshio` avec pip à l'activation de l'extension | Un paquet Python s'ajoute au dossier utilisateur de Blender |
| Un programme local | Mode exécutable | Il lance le chemin que vous lui donnez |

## Les limites

- Le README signale comme problèmes connus des plantages avec une géométrie complexe et des cas limites à l'export.
- Deux objets aux nombres de matériau identiques partagent une seule entrée dans le fichier, mais la deuxième forme garde son propre numéro, qui ne mène alors à rien.
- FBX et glTF apparaissent dans le menu d'export, mais l'opérateur les refuse.
- L'export OBJ transmet à Blender une option qui appartient à l'export STL (`ascii_format`) : je m'attends à ce qu'il échoue. Le STL est le choix le plus sûr.
- La création du JSON exporte chaque objet deux fois, une fois à côté du fichier et une fois dans `exported_meshes`. TetWild tourne donc deux fois aussi, ce qui se sent sur un gros maillage.
- Le conteneur Docker a un nom fixe : deux simulations ne peuvent pas tourner en même temps.
- Le README décrit un panneau dans la barre latérale de la vue 3D ; le code le place dans l'onglet Physique.
- Le fichier `LICENSE` et le manifeste disent MIT, alors que le README mentionne encore GPL-3.0.
- Il n'y a aucun test.

La dernière modification du dépôt date de novembre 2024.


