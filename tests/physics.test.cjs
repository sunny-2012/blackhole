const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const scripts = [...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)].map(m => m[1]);
const physicsScript = scripts.find(s => s.includes('function photonPath('));
assert.ok(physicsScript, 'Locate the simulator physics script');
const context = { module: { exports: {} } };
vm.runInNewContext(physicsScript, context);
const { photonPath } = context.module.exports;

const approx = (actual, expected, tolerance = 1e-8) =>
  assert.ok(Math.abs(actual - expected) <= tolerance, `${actual} differs from ${expected}`);

test('all inline scripts parse as JavaScript', () => {
  assert.ok(scripts.length >= 2);
  for (const script of scripts) new vm.Script(script);
});

test('radial photon reaches the horizon', () => {
  const p = photonPath(0);
  assert.equal(p.outcome, 'Captured');
  approx(p.minR, 2);
  approx(Math.hypot(...p.points.at(-1).slice(0, 3)), 2);
});

test('subcritical rays are captured and near-critical supercritical rays escape', () => {
  const critical = 3 * Math.sqrt(3);
  for (const b of [4, critical - .006]) {
    const p = photonPath(b);
    assert.equal(p.outcome, 'Captured');
    approx(p.minR, 2);
    approx(Math.hypot(...p.points.at(-1).slice(0, 3)), 2);
  }
  const p = photonPath(critical + .009);
  assert.equal(p.outcome, 'Escaped');
  assert.ok(p.minR > 3);
  assert.ok(p.deflection > 180);
});

test('weak bending decreases as impact parameter increases', () => {
  const deflections = [12, 20, 100].map(b => {
    const p = photonPath(b);
    assert.equal(p.outcome, 'Escaped');
    assert.ok(p.deflection > 0);
    return p.deflection;
  });
  assert.ok(deflections[0] > deflections[1] && deflections[1] > deflections[2]);
});

test('gravity-off traces a straight line at the chosen tilt', () => {
  const b = 8, tilt = Math.PI / 3;
  const p = photonPath(b, tilt, false);
  assert.equal(p.outcome, 'Straight');
  assert.equal(p.deflection, 0);
  for (const [x, y, z] of p.points) {
    assert.ok(Number.isFinite(x));
    approx(y, b * Math.cos(tilt));
    approx(z, b * Math.sin(tilt));
  }
});

test('tilting the orbital plane preserves radial distances and deflection', () => {
  const a = photonPath(12), b = photonPath(12, Math.PI / 4);
  approx(a.deflection, b.deflection);
  approx(a.distance, b.distance);
  assert.equal(a.points.length, b.points.length);
  a.points.forEach((p, i) => approx(Math.hypot(...p.slice(0, 3)),
    Math.hypot(...b.points[i].slice(0, 3))));
});

test('paths remain finite, cumulative distances increase, and invariant errors stay small', () => {
  for (const b of [4, 5.19, 5.205, 12, 20]) {
    const p = photonPath(b);
    assert.ok(p.points.length > 1);
    assert.ok(p.error < 1e-8);
    let previous = -1;
    for (const point of p.points) {
      assert.ok(point.every(Number.isFinite));
      assert.ok(point[3] >= previous);
      previous = point[3];
    }
    approx(previous, p.distance);
  }
});

test('halving RK4 step size gives consistent escape deflection away from threshold', () => {
  const coarse = photonPath(12, 0, true, .004);
  const fine = photonPath(12, 0, true, .002);
  assert.equal(coarse.outcome, fine.outcome);
  approx(coarse.deflection, fine.deflection, .01);
});
