# Photon Lab

An interactive, dependency-free black-hole observatory and educational light-ray simulator by Shubham Vernela. Explore gravitational lensing and orbital trajectories in a browser, without API keys, accounts or a build step.

**Intended users:** students learning general relativity, educators demonstrating black-hole phenomena, and developers experimenting with numerical integration and WebGL rendering. This is an educational model, not a research-grade simulator.

## Quick start

1. Clone or download this repository.
2. Open `index.html` in a modern browser.
3. Try **Light-ray lab → Capture**, then **Near orbit** and **Gentle bend**. Disable ray gravity to compare with a straight line.

For a local HTTP server, run `python -m http.server 8000` in the repository and visit http://localhost:8000. No runtime dependencies are required. WebGL is required for the optical space, cockpit and tidal views; the Canvas light-ray lab is available as a fallback.

## Explore

| View | What you can do |
| --- | --- |
| Space | Orbit a ray-traced Schwarzschild black hole; change quality, exposure and brightness. |
| Light-ray lab | Compare capture, deflection, near-critical paths, and flat-space paths; rotate the orbital plane and launch a five-ray fan. |
| Cockpit | Try a flyby or descent, steer, throttle and compare illustrative flight readings. |
| Tidal encounters | Compare selected disruption thresholds and follow debris tracers in projected space. |

### Reproducible experiment

Set the conserved impact parameter to 4 M, then to 5.205 M, then to 12 M. The first ray is captured, the second winds near the photon sphere and escapes, and the third bends gently and escapes. The ideal critical impact parameter is 3√3 M ≈ 5.196152 M. Results extremely close to the threshold depend on numerical precision.

## Physics and model limitations

- The CPU ray tracer integrates Schwarzschild null geodesics using fourth-order Runge–Kutta: u″ = −u + 3u², where u = 1/r and G = M = c = 1.
- The horizon is at r = 2 M and the photon sphere at r = 3 M. The GPU renderer traces rays from a static observer; the thin opaque disk occupies r = 6–19 M.
- The visualized ray trails are coordinate overlays, not a side view of visible photons in a vacuum. Drawing speed is not physical travel time.
- The space view is non-spinning (Schwarzschild), not Kerr. Disk texture, starfield, color and glow are illustrative. The brightness model uses a simplified bolometric frequency-shift factor.
- Cockpit flight uses simplified game physics and static-observer optical rendering, not a fully relativistic spacecraft simulation.
- The tidal experiment uses illustrative disruption radii and tracer particles; it omits hydrodynamics, collisions and debris self-gravity. Outbound tracers do not prove permanent escape.
- No interior, accretion fluid or time-dilation visualization is modeled. Finite-step GPU tracing may alias close to the photon ring.

## Development and tests

The current implementation is in `index.html`: HTML, CSS, JavaScript, a CPU numerical integrator, and GLSL shaders. The project uses no external runtime dependencies.

With Node.js 22 or newer installed:

```sh
node --test tests/physics.test.cjs
```

These tests exercise the actual embedded integrator, straight-line comparison, capture threshold, deflection, symmetry, numerical invariant and step-size convergence. They also check inline JavaScript syntax; they do not verify GPU rendering or the entire browser UI. See [contributing guidelines](CONTRIBUTING.md) for manual verification.

## Deploy

Import the repository into any static hosting service. For Vercel, select **Other**, leave the build command unset and use the repository root as the output directory. No environment variables are needed.

## Contributing

Bug reports, reproducible physics checks, accessibility improvements, and performance fixes are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md), the [changelog](CHANGELOG.md), and the [issue tracker](https://github.com/sunny-2012/blackhole/issues).

## Reference

- [Geometry and physics of black holes](https://relativite.obspm.fr/blackholes/bholes.pdf)
- [Related black-hole visualization paper](https://arxiv.org/abs/1502.03808)

## License

[MIT](LICENSE).
