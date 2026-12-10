# Photon Lab

A self-contained interactive black-hole observatory and light-ray simulator by Shubham Vernela.

## Run

Open `index.html` in a modern browser. No build, dependencies, API keys, or network requests are needed. WebGL enables Space view; the Canvas ray lab remains available if WebGL is unavailable.

## Explore

- Drag to orbit, scroll to zoom, or use the camera buttons.
- Launch a ray or a five-ray fan in either Space view or the ray lab.
- Compare gentle bending, near-orbit escape, and capture.
- Change the impact parameter and plane tilt; pause, replay, or clear experiments.
- Adjust render quality, exposure, Doppler brightness, stars, and bloom.
- Save a composite image including ray overlays.

## Deploy to Vercel

Import this Git repository in Vercel. Select **Other** as the framework. Leave the build command unset and use the repository root as the output directory. No environment variables are needed.

## Physics and limits

Both renderers integrate Schwarzschild null geodesics: u'' = -u + 3u², with u = 1/r and G = M = c = 1. The critical impact parameter is 3√3. Space view traces camera rays from r = 45 through a thin opaque disk at r = 6–19. The ray lab traces incoming photons from infinity and stops captured paths at r = 2.

This is a non-spinning black hole, not Kerr or a gas dynamics simulation. Disk textures and colors are procedural art. Relativistic brightness uses a simplified bolometric redshift transfer. Animation speed is a teaching aid, not photon travel time. Visible experimental trails in Space view are un-lensed coordinate overlays drawn over the optical disk, not a physically observable view of photons in vacuum.

Reference: https://arxiv.org/abs/1502.03808
