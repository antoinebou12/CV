# ipc-toolkit: contact and friction for physics simulations

> A C++ and Python library that keeps simulated objects from passing through each other, with my merged work on friction.

- HTML page: https://antoineboucher.info/CV/blog/projects/notes/ipc-toolkit/
- Language: en
- Translation (fr): https://antoineboucher.info/CV/blog/fr/projects/notes/ipc-toolkit/index.md
- Published: 2026-10-23
- Updated: 2026-12-24
- Author: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Repository: https://github.com/antoinebou12/ipc-toolkit
- Created: 2024-09-24. Last activity: 2026-04-16. Fork of ipc-sim/ipc-toolkit
- Commits: 756. Stars: 0. License: MIT
- Languages: C++ 94%, CMake 3%, Python 2%



## What a simulator needs from it

Drop a cloth on a table in a physics program. Nothing in the equations of motion says the cloth has to stop at the table. Without a rule for contact, one surface slides straight through the other.

IPC Toolkit supplies that rule. It is the library form of Incremental Potential Contact (IPC), a method published in 2020. You give it triangle meshes and vertex positions. It tells your solver which parts are close, how hard they should push apart, how much friction resists sliding, and how far a step can go before something crosses.

The library belongs to [ipc-sim](https://github.com/ipc-sim/ipc-toolkit) and its authors, with Zachary Ferguson as maintainer. It is not mine. My copy is a fork I used to prepare changes, and five of my pull requests were merged into the original.

## What I contributed

| Merged | Pull request | What it changed |
| --- | --- | --- |
| September 2024 | [#123](https://github.com/ipc-sim/ipc-toolkit/pull/123) | The GPU collision check did not compile: two values were never declared |
| November 2024 | [#136](https://github.com/ipc-sim/ipc-toolkit/pull/136) | A dev container, CMake presets and formatting hooks |
| December 2024 | [#144](https://github.com/ipc-sim/ipc-toolkit/pull/144) | A first draft of the documentation on adhesion |
| January 2026 | [#208](https://github.com/ipc-sim/ipc-toolkit/pull/208) | The GPU path now uses the caller's tolerance and iteration limit |
| April 2026 | [#210](https://github.com/ipc-sim/ipc-toolkit/pull/210) | Friction that depends on the sliding direction |

The last one went through a long review, and some commits on that branch are the maintainer's. The barrier, the collision detection and the rest of the library are by the original authors. The story of this work is in the article [From a broken GPU build to anisotropic friction](https://antoineboucher.info/CV/blog/posts/ipc-toolkit-contact-library/).

## A barrier: a spring that only wakes up up close

Think of two magnets that repel, but only when they are less than a millimetre apart. IPC calls that distance `dhat`. Farther than `dhat`, the pair costs nothing. Closer, the cost rises, and it goes to infinity as the gap goes to zero. A solver that looks for the lowest cost can therefore never choose to touch.

The default cost is `b(d) = -(d - dhat)² ln(d / dhat)`. Take `dhat = 1` to keep the numbers readable.

| Gap `d` | Cost `b(d)` |
| --- | --- |
| 1 or more | 0 |
| 0.5 | 0.17 |
| 0.1 | 1.87 |
| 0.01 | 4.51 |
| 0.001 | 6.89, and still climbing |

The cost starts very gently, with no jump at `dhat`, which keeps Newton's method calm. By default the library feeds the function squared distances, and multiplies the sum by a stiffness you choose.

[src/ipc/barrier/barrier.cpp](https://github.com/ipc-sim/ipc-toolkit/blob/8641738931feb11bf4d73cb7483637802429bc56/src/ipc/barrier/barrier.cpp#L22-L45)

```cpp
template <typename T> IPC_TOOLKIT_HOST_DEVICE T barrier(const T d, const T dhat)
{
    using namespace ipc::numext; // log
    // b(d) = -(d-d̂)²ln(d / d̂)
    return select_lazy(
        d <= T(0), [&] { return infinity<T>(); }, //
        d < dhat, [&] { return -sqr(d - dhat) * log(d / dhat); },
        [&] { return T(0); });
}

template <typename T>
IPC_TOOLKIT_HOST_DEVICE T barrier_first_derivative(const T d, const T dhat)
{
    using namespace ipc::numext; // log
    // b(d) = -(d - d̂)²ln(d / d̂)
    // b'(d) = -2(d - d̂)ln(d / d̂) - (d-d̂)²(1 / d)
    //       = (d - d̂) * (-2ln(d/d̂) - (d - d̂) / d)
    //       = (d̂ - d) * (2ln(d/d̂) - d̂/d + 1)
    return select_lazy(
        d <= T(0), [&] { return T(0); }, //
        d < dhat,
        [&] { return (dhat - d) * (2 * log(d / dhat) - dhat / d + 1); },
        [&] { return T(0); });
}
```

- Lines 1: The same function compiles for the processor and for an NVIDIA GPU.
- Lines 6: A gap of zero or less costs infinity: that state is forbidden.
- Lines 7: Inside the activation distance, the formula from the table above.
- Lines 8: Far away, nothing. Most pairs of a scene end up here.
- Lines 11-12: The slope of the cost. The solver reads it as a force.
- Lines 22: A negative slope: getting closer raises the cost, so the force pushes apart.

## Friction, and friction with a grain

Friction is limited by how hard two things press together. With a coefficient `mu = 0.5` and a contact force of 10 N, sliding is resisted by up to 5 N.

Wood does not resist the same way along the grain and across it. The model I added gives each contact two coefficients, one per direction on the surface, and blends them with an ellipse: split the direction of sliding into its two parts, multiply each part by its own coefficient, and measure the length of the result. Take static coefficients of 0.8 and 0.4, as in the library's example, and a contact force of 10 N.

| Direction of sliding | Effective coefficient | Most resistance |
| --- | --- | --- |
| Along the first axis | 0.8 | 8 N |
| Along the second axis | 0.4 | 4 N |
| Halfway, at 45 degrees | √(0.57² + 0.28²) = 0.63 | 6.3 N |

Turn the arrow to try the other directions, then give both axes the same coefficient.

The point runs along the ellipse, but the friction does not have to point at it. The library keeps the length and lays it exactly against the motion. That is why friction drawn for every direction makes a peanut and not an ellipse.

[src/ipc/friction/smooth_mu.cpp](https://github.com/ipc-sim/ipc-toolkit/blob/8641738931feb11bf4d73cb7483637802429bc56/src/ipc/friction/smooth_mu.cpp#L39-L69)

```cpp
std::pair<double, double> anisotropic_mu_eff_from_tau_aniso(
    Eigen::ConstRef<Eigen::Vector2d> tau_aniso,
    Eigen::ConstRef<Eigen::Vector2d> mu_s_aniso,
    Eigen::ConstRef<Eigen::Vector2d> mu_k_aniso,
    const double mu_s_isotropic,
    const double mu_k_isotropic,
    const bool no_mu)
{
    if (no_mu) {
        return std::make_pair(1.0, 1.0);
    }

    // Anisotropic when at least one of mu_s_aniso, mu_k_aniso is non-zero.
    // Compute mu_s_eff and mu_k_eff independently (ellipse or isotropic).
    const bool use_aniso_s = mu_s_aniso.squaredNorm() > 0;
    const bool use_aniso_k = mu_k_aniso.squaredNorm() > 0;

    if (!use_aniso_s && !use_aniso_k) {
        return std::make_pair(mu_s_isotropic, mu_k_isotropic);
    }

    const Eigen::Vector2d tau_dir = anisotropic_x_from_tau_aniso(tau_aniso);
    auto mu_eff = anisotropic_mu_eff_f(tau_dir, mu_s_aniso, mu_k_aniso);
    if (!use_aniso_s) {
        mu_eff.first = mu_s_isotropic;
    }
    if (!use_aniso_k) {
        mu_eff.second = mu_k_isotropic;
    }
    return mu_eff;
}
```

- Lines 2-4: The sliding velocity in the contact's flat plane, and the two ellipses: static and kinetic.
- Lines 9-11: A caller who turned coefficients off gets a neutral value.
- Lines 15-16: An ellipse left at zero means "not used", so old programs behave as before.
- Lines 18-20: No direction dependence at all: return the ordinary single numbers.
- Lines 22-23: Turn the velocity into a direction, then measure the ellipse along it.
- Lines 24-29: Static and kinetic are chosen independently of each other.

One subtlety came out of the review. The library derives friction from a potential, a function whose slope is the force. If the coefficient changes while the solver is differentiating, no such function exists exactly. So the coefficient is computed from the previous state, held fixed, then refreshed. That is an approximation, and it keeps the force and its derivatives consistent.

## One time step, seen from your program

The library does not run the simulation. Your program owns time, mass, elasticity and the solver, and asks questions.

**Adding contact to one implicit step**

```text
actors: Your simulator | Collision mesh | Potentials | CCD
Your simulator -> Collision mesh: Vertices, edges, faces
Your simulator -> Collision mesh: Which pairs are closer than `dhat`?
Collision mesh --> Your simulator: A list of normal collisions
Your simulator -> Potentials: Barrier and friction for these pairs
Potentials --> Your simulator: Energy, gradient, sparse Hessian
Your simulator -> Your simulator: Solves for a Newton direction
Your simulator -> CCD: How far can I move without crossing?
CCD --> Your simulator: A step size between 0 and 1
== Repeat until the solver converges
```

The last question is continuous collision detection (CCD). Checking only the end of a step would miss a fast vertex that jumps through a thin sheet. CCD checks the whole path.

## The parts

*Diagram: Your solver stays outside the box. Inside, finding close pairs is separate from computing what they cost.*

Finding candidates happens in two passes. A broad phase, such as a hash grid or a tree of bounding boxes, throws away pairs that are obviously far. A narrow phase then measures the few that remain.

*Diagram: The order of the calls with friction: the lagged coefficients are refreshed before the solve, not during it.*

## Try it

The Python package is the short road.

```bash
pip install ipctk
```

```python
import ipctk, numpy as np

# two triangles, 0.0005 apart
low = [[0.0, 0.0, 0.0], [1.0, 0.0, 0.0], [0.5, 1.0, 0.0]]
vertices = np.array(low + [[x, y, 0.0005] for x, y, _ in low])
edges = np.array([[0, 1], [1, 2], [2, 0], [3, 4], [4, 5], [5, 3]])
faces = np.array([[0, 1, 2], [3, 4, 5]])

mesh = ipctk.CollisionMesh(vertices, edges, faces)
collisions = ipctk.NormalCollisions()
collisions.build(mesh, vertices, dhat=1e-3)
B = ipctk.BarrierPotential(1e-3, stiffness=1e3)
print(B(collisions, mesh, vertices))
```

I adapted these lines from the README and did not run them for this page. Direction-dependent friction is in releases 1.6.0 and later. After building the tangential collisions, set `mu_s_aniso` and `mu_k_aniso` on each one, then call `update_lagged_anisotropic_friction_coefficients` whenever the lagged positions or velocities change.

For C++, add the library to a CMake project. CMake downloads the dependencies, so the first build needs the network. Two options matter here: `IPC_TOOLKIT_BUILD_PYTHON` for the bindings and `IPC_TOOLKIT_WITH_CUDA` for the GPU check, which needs an NVIDIA card and the CUDA toolkit. Both are off by default.

There is nothing to host. The library runs inside your own program, on your machine, and needs no account or open port.

## What to watch out for

- The result depends on your choices of `dhat`, stiffness, tolerances and time step. The library does not pick a scene's physics for you.
- Friction uses values from the previous iteration. Forgetting to refresh them gives a plausible but wrong answer.
- Set `mu_s_aniso`, even if you only care about friction during sliding. When only `mu_k_aniso` is given, the refresh skips the contact and it keeps its ordinary single coefficients.
- The upstream documentation marks separate static and kinetic coefficients as experimental.
- Vertices are passed as an Eigen matrix, one row per point.


