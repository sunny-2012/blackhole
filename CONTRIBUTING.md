# Contributing to Photon Lab

Thank you for helping make black-hole physics easier to explore. The project is maintained by Shubham Vernela.

## Getting started

- Fork or clone the repository, then create a focused branch.
- Open `index.html` directly in a modern browser. If you prefer a local HTTP server, run `python3 -m http.server 8000` and visit `http://localhost:8000`.
- Keep the single-file application usable offline and independent of additional runtime packages. Do not include credentials, proprietary assets, or other people's personal data.

## Reporting bugs and suggesting improvements

Use an issue with a reproducible description. Include the browser and operating system, the mode, selected render resolution, input settings, steps, expected behavior and actual behavior. A screenshot can help with graphics issues; avoid including private information.

For physics issues, separate numerical behavior from artistic approximations, state the assumptions and units, and provide a reproducible input or reference if possible.

## Tests and manual smoke checks

Run `node --test tests/physics.test.cjs` using Node.js 22 or newer. Add regression tests for changes to the mathematical model and explain any updated tolerances.

Check this browser flow before submitting an interface change:

1. Open the HTML locally; verify the simulator loads without JavaScript errors.
2. Switch to Light-ray lab. Try Capture and Gentle bend; verify pause, resume, replay and clear.
3. Switch to Space view at low resolution. Orbit and adjust exposure. Check the fallback to Light-ray lab when WebGL is unavailable.
4. Open Cockpit, choose Flyby, change resolution, pause/resume and reset. Verify the instrument values remain finite.
5. Open Tidal Disruption, choose an encounter, pause/resume and reset. Inspect the status and try the fixed and follow camera settings.
6. At mobile and desktop widths, check that the modes and controls are reachable without page-wide horizontal scrolling.

GPU rendering performance varies by platform; report the device and browser rather than making universal performance claims.

## Pull requests

Describe the problem, your change, and the test results. Keep unrelated formatting or feature changes in separate pull requests. Reviewers should be able to repeat your experiment using the supplied settings. By contributing, you confirm that you have the right to submit the change under the project's MIT license.
