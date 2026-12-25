# Contributing to Photon Lab

Contributions to the physics model, beginner-friendly explanations, accessibility, and performance are welcome.

## Report a bug

Open an issue with:
- The browser/version, OS, device and whether WebGL is supported.
- The view, controls, and exact values used.
- Expected vs actual behavior, with a screenshot if helpful.
- Any console errors and a minimal reproduction.

For a physics issue, name the invariant, published reference or known analytic limit used to verify the result. Distinguish actual numerical errors from intentional visual approximations.

## Submit a change

1. Fork and clone the repository; create a descriptive branch.
2. Keep changes focused and preserve the no-runtime-dependencies design unless the maintainer agrees otherwise.
3. Run `node --test tests/physics.test.cjs` using Node.js 22+.
4. Open `index.html` in a browser and manually verify the affected views:
   - Space: camera, exposure and resolution.
   - Light-ray lab: capture (b=4), near orbit (b=5.205), gentle bend (b=12), gravity-off, pause and reset.
   - Cockpit: flyby/descent, steering and reset.
   - Tidal encounters: start, pause, reset and camera mode.
   - Check small-screen layout and the Canvas fallback with WebGL unavailable.
5. Describe the change, reasoning, test results and known limitations in your pull request. Update documentation for behavior changes.

Avoid sharing personal data, credentials or unrelated generated content. For third-party code or assets, document their source and license.

By submitting code for inclusion, you confirm you have the right to contribute it under the project's MIT license. Maintainer review is required before changes are accepted.
