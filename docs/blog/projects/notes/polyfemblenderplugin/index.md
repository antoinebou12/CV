# PolyFEMBlenderPlugin: run PolyFEM from a Blender scene

> A Blender add-on that turns selected objects into a PolyFEM simulation, runs the solver and brings the deformed shapes back as animation.

- HTML page: https://antoineboucher.info/CV/blog/projects/notes/polyfemblenderplugin/
- Language: en
- Translation (fr): https://antoineboucher.info/CV/blog/fr/projects/notes/polyfemblenderplugin/index.md
- Published: 2026-11-05
- Updated: 2026-12-24
- Author: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Repository: https://github.com/ETSim/PolyFEMBlenderPlugin
- Created: 2024-10-01. Last activity: 2024-11-05
- Commits: 71. Stars: 3. License: MIT
- Languages: Python 100%



## Why it exists

The finite element method (FEM) cuts a solid into many small pieces and computes how each one bends and pushes on its neighbours. [PolyFEM](https://polyfem.github.io/) is a solver for this. It takes its instructions from a JSON file written by hand, along with mesh files.

Blender is where people already build and arrange shapes. This add-on closes the gap: select objects, choose materials and settings in a panel, and it writes the files, starts the solver and reloads the result. It was written for simulation work at an ÉTS lab, for people who prepare scenes in Blender and solve them elsewhere. The README calls it experimental.

## What you set in the panel

The **PolyFem** panel sits in the Physics tab of Blender's Properties editor.

| Choice | What it means |
| --- | --- |
| Material | Stiffness (E), how much it bulges sideways (ν) and density (ρ), from presets such as steel or copper, or your own values |
| Mesh format | Surface files (STL, OBJ), or a filled mesh of tetrahedra (MSH) made with TetWild |
| Contact | `dhat`, the distance where surfaces start to push, a friction coefficient and `epsv` |
| Time | Total duration, step size and integrator |
| Execution | Docker, or a PolyFEM program already installed |

A tetrahedron is a pyramid with four triangular faces. A surface mesh is only the skin of an object, and elasticity needs the inside too: that is the job of TetWild. For contact, PolyFEM relies on the IPC method, described on the [ipc-toolkit page](https://antoineboucher.info/CV/blog/projects/notes/ipc-toolkit/).

## The file it writes for you

Say you drop a rubber cube on a steel floor. With the default settings, the interesting part of the JSON looks like this. I shortened it and rounded the numbers, following the code.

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

The last list ties everything together: `volume_selection` gives each shape its material, and the floor is an obstacle, so it stays put. Five seconds in steps of 0.025 make 200 steps, and 200 keyframed shapes on the timeline.

Three defaults deserve a look before you press Run:

- **Stiffness.** The list opens on Steel, but the numbers under it start at E = 210,000 and a density of 1000. The real steel values (200 billion and 8000) arrive when you choose an entry in the list. In pascals, the starting value is about fifty times softer than the rubber above.
- **Gravity.** The 9.81 is on the Y axis, while up is Z in Blender. Check that things fall the way you expect.
- **Friction.** It starts at zero, so everything slides like ice.

Fill in the panel yourself. Choose Steel in the list and watch the stiffness jump, then give the cube and the floor the same material.

Every choice ends up as a line you can read before you wait for a long computation. That is the quickest way to catch a cube of soft steel or a gravity that pulls sideways.

## One run, start to finish

**From selected objects to animation**

```text
actors: You | Add-on | TetWild | PolyFEM
You -> Add-on: Create the JSON file
Add-on -> TetWild: Fill this surface with tetrahedra
TetWild --> Add-on: A volume mesh
Add-on -> Add-on: Writes meshes and settings to JSON
You -> Add-on: Run the simulation
Add-on -> PolyFEM: Starts it with the folder mounted
PolyFEM --> Add-on: One `step_*.vtu` file per time step
You -> Add-on: Render the animation
Add-on -> Add-on: Converts each step and keyframes it
```

## How the pieces fit

*Diagram: Blender only prepares and displays. The heavy computation runs in separate programs that share a folder with it.*

The exchange happens through files. That keeps the add-on small: it does not link to PolyFEM, and you can rerun the same JSON from a terminal. The price is that both sides must agree on paths and formats.

## Running a solver without freezing Blender

A simulation can take minutes. The add-on starts it in a background thread and collects messages in a queue that Blender reads on a timer.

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

- Lines 2-7: The container is removed when it ends. Your export folder appears inside it as `/data`.
- Lines 7: Only the file name is passed, so the JSON must be in the export folder.
- Lines 11-14: A local program needs no container. Check that it exists first.
- Lines 20: Wait for the program and capture what it prints.
- Lines 21-24: Send output and warnings to the queue. The thread never touches Blender's interface.
- Lines 25-30: Turn a failure into a message a user can act on.

## Bringing the shape back

PolyFEM writes, for each point, how far it moved. The new position is the original one plus that vector.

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

- Lines 3-4: The solver stores the displacement under the name `solution`.
- Lines 6-10: Add it to the rest position. Without it, show the shape unmoved and say so.
- Lines 12-21: Blender draws surfaces, so solid cells are reduced to their faces.

Each step becomes its own object. The add-on then shows one per frame by switching visibility, which plays back as an animation on Blender's timeline.

## Install and run

You need Blender 4.2 or later and, for the default mode, Docker. The manifest lists Windows 64-bit as the only platform. Pull the two images, as the README says:

```bash
docker pull yixinhu/tetwild:latest
docker pull antoinebou12/polyfem:latest
```

Then zip the `polyfem` folder and install it through **Edit > Preferences > Add-ons > Install**. The `docs` folder also holds older built zips. Releases of the package are built by a GitHub workflow with `blender --command extension build`. I did not run these steps for this page.

## What it touches on your computer

| Access | Why | Be aware |
| --- | --- | --- |
| Your files | Exports meshes and JSON, reads results | Choose an empty export folder |
| Docker | Runs TetWild and PolyFEM | Docker has wide rights on your machine, and `latest` images change over time |
| Network | Pulls images; installs `meshio` with pip when the add-on registers | It adds a Python package to Blender's user folder |
| A local program | Executable mode | It runs whatever path you give it |

## Limits

- The README lists crashes with complex geometry and mesh export edge cases as known issues.
- Two objects with exactly the same material numbers share one entry in the file, but the second shape keeps its own number, which then points to nothing.
- FBX and glTF appear in the export menu, but the operator refuses them.
- The OBJ export passes Blender an option that belongs to the STL exporter (`ascii_format`), so I expect it to fail. STL is the safer choice.
- Creating the JSON exports every object twice, once beside the file and once in `exported_meshes`. TetWild also runs twice, which you will feel on a large mesh.
- The Docker container has a fixed name, so two simulations cannot run at once.
- The README describes a panel in the 3D viewport sidebar; the code puts it in the Physics tab.
- The `LICENSE` file and the manifest say MIT, while the README still mentions GPL-3.0.
- There are no tests.

The last change to the repository dates from November 2024.


