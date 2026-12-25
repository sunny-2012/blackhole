# Photon Lab

**A browser-based black hole observatory and interactive physics classroom by Shubham Vernela.**

[Open the simulator](https://blackhole-puce.vercel.app/) · [Run locally](#run-locally) · [Learn the physics](#physics-and-limitations) · [Contribute](CONTRIBUTING.md)

Photon Lab helps curious students, educators, and hobbyists explore gravitational light bending, black hole capture, spacecraft approach, and planetary tidal disruption. It is a self-contained HTML application with procedural visuals and no build step, runtime dependencies, account, or API key. It is designed for experiments and teaching, not as a research-grade numerical relativity package.

## Run locally

1. Download or clone this repository: `git clone https://github.com/sunny-2012/blackhole.git`.
2. Open `index.html` in a modern browser. An internet connection is not required for the simulation itself.
3. Space view uses WebGL; the 2D canvas-based Light-ray lab is available on systems without WebGL. For a slower laptop, start at the lowest render resolution.

## Four interactive modes

| Mode | What to try |
| --- | --- |
| Space view | Rotate the static camera around the lensed disk, adjust exposure and compare cinematic and relativistic brightness. Launch rays to overlay their paths. |
| Light-ray lab | Try **Capture**, **Near orbit**, and **Gentle bend**. Adjust impact parameter, tilt and gravity. Pause or replay the same paths. |
| Cockpit | Select **Flyby** or **Direct descent**; use the displayed controls, throttle, retro burn and test light pulse. |
| Tidal Disruption | Choose the encounter and illustrative planet breakup threshold, then follow the 640 debris tracers or remain at a fixed view. |

### A five-minute classroom experiment

In Light-ray lab, leave gravity on and use a capture impact parameter of 4 M, then near orbit at 5.205 M, then gentle bend at 12 M. Compare the outcome, closest radius and bending angle once each experiment completes. Turn gravity off and repeat to see the straight-line comparison. The ideal capture threshold is 3√3 M ≈ 5.196 M, not the horizon radius of 2 M. In these units, M = GM/c².

## Physics and limitations

- The light-ray model integrates Schwarzschild null geodesics, u'' = -u + 3u², where u = 1/r, in units G = M = c = 1. The ray lab starts incoming photons at infinity, and stops captured paths at r = 2. The photon sphere is at r = 3. Its fourth-order integrator is checked against representative capture, escape, straight-line and step-size cases.
- Space view traces camera rays from a static observer at r = 45 through a thin opaque disk at r = 6–19. It uses simplified bolometric redshift transfer and procedural color, star and disk effects, not a full physical radiative transfer model. Near the critical impact parameter, finite numerical precision matters.
- The cockpit uses simplified game physics and an exterior static-observer optical model: it does not simulate a fully relativistic moving observer.
- The tidal model evolves illustrative equatorial timelike trajectories and releases 640 debris tracers at a chosen disruption radius. It omits collisions, gas pressure and self-gravity. An outbound tracer that passes the display boundary is not necessarily permanently escaped. Planet sizes, textures, flare and brightness are illustrations.
- This is a non-spinning Schwarzschild black hole, not a Kerr simulation. Overlay trails are coordinate illustrations, not visible photons in vacuum. Playback speed is not photon travel time.

References: [Geometry and physics of black holes](https://relativite.obspm.fr/blackholes/bholes.pdf), [Gravitational lensing by spinning black holes in astrophysics, and in the movie Interstellar](https://arxiv.org/abs/1502.03808). The scientific references provide background, not an affiliation or a claim of validation.

## Development and tests

The single `index.html` contains the HTML, CSS, JavaScript and WebGL shaders. The app intentionally has no runtime dependencies. Node.js 22 or later is only needed for development tests.

```sh
node --test tests/physics.test.cjs
```

The tests run the actual embedded numerical functions in isolation without a DOM. They check photon outcomes, closest radius, approximate invariant conservation, step-size agreement, plane rotation, and tidal encounter behavior. They do not test GPU rendering correctness or prove research-grade physical accuracy. Before changing the UI, also run the browser checks in [CONTRIBUTING.md](CONTRIBUTING.md). The GitHub Actions workflow runs the numerical regression suite on pushes and pull requests.

### Deploy

Serve the repository root as a static site, or import it into Vercel using the **Other** framework preset, no build command, and the repository root as the output directory. No environment variables are required.

## Contributing

Bug reports, reproducible physics questions, accessibility improvements, lower-spec graphics improvements, and educational exercises are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request. This is a small project; outside adoption is not yet established.

## License

Released under the [MIT License](LICENSE). See [CHANGELOG.md](CHANGELOG.md) for release notes.
