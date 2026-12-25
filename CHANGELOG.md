# Changelog

Notable changes to Photon Lab are recorded here.

## 1.0.0 release candidate — 2026-12-25

- Document all four simulator views and reproducible light-ray experiments.
- Clarify the limits of the optical, flight and tidal models.
- Establish contribution and manual verification guidance.
- Adopt MIT licensing, approved by the project copyright holder.
- Add automated regression tests for the existing numerical integrator and JavaScript syntax.
- Add continuous integration for the regression tests.

## Verification before publishing a stable release

- The eight automated numerical/syntax regression tests pass locally and in the existing GitHub Actions check.
- Interactive browser and WebGL smoke testing remains outstanding. The source of the simulator is unchanged.

## Release checklist

- Run the Node.js regression tests and verify all simulator views in a browser.
- Check WebGL fallback and responsive layout.
- Review dependencies, third-party material, and the license.
- Update this changelog with a version and date, then tag the reviewed commit.
- Publish release notes with known limitations. Do not claim unverified compatibility or usage.
