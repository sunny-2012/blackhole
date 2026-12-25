'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const source = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');

// Keep the app self-contained: exercise the exact embedded functions, not a
// second copy of the model. A changed source boundary fails the tests loudly.
function loadFunctions(start, end, exports) {
  const from = source.indexOf(start);
  const to = source.indexOf(end, from + start.length);
  assert.ok(from >= 0 && to > from, 'Numerical model source boundaries must exist');
  return vm.runInNewContext(source.slice(from, to) + '\n' + exports, Object.create(null), {timeout: 1000});
}

const photonPath = loadFunctions('function photonPath(', "if(typeof module", 'photonPath');
const {makeEncounter, tidalStep} = loadFunctions('const tidePitch=', 'function startTides()', '({makeEncounter, tidalStep})');

function near(actual, expected, tolerance = 1e-8) {
  assert.ok(Math.abs(actual - expected) < tolerance, `${actual} differs from ${expected} by more than ${tolerance}`);
}

test('radial light ray reaches the event horizon without numerical singularities', () => {
  const result = photonPath(0);
  assert.equal(result.outcome, 'Captured');
  assert.equal(result.minR, 2);
  const last = result.points.at(-1);
  near(Math.hypot(...last.slice(0, 3)), 2);
  assert.ok(result.points.every(p => p.every(Number.isFinite)));
});

test('rays below and above the critical impact parameter have different outcomes', () => {
  const critical = 3 * Math.sqrt(3);
  const capture = photonPath(critical - 0.01);
  const escape = photonPath(critical + 0.01);
  assert.equal(capture.outcome, 'Captured');
  near(capture.minR, 2);
  assert.equal(escape.outcome, 'Escaped');
  assert.ok(escape.minR > 3);
});

test('large-impact rays escape with smaller bending, and invariant error stays small', () => {
  const close = photonPath(5.205);
  const far = photonPath(12);
  assert.equal(close.outcome, 'Escaped');
  assert.equal(far.outcome, 'Escaped');
  assert.ok(close.deflection > far.deflection && far.deflection > 0);
  assert.ok(close.error < 1e-8 && far.error < 1e-8);
});

test('halving integration step agrees at representative noncritical impact parameters', () => {
  for (const b of [5.205, 12]) {
    const coarse = photonPath(b, 0, true, .004);
    const fine = photonPath(b, 0, true, .002);
    assert.equal(coarse.outcome, fine.outcome);
    near(coarse.deflection, fine.deflection, .01);
    near(coarse.minR, fine.minR, .01);
  }
});

test('the gravity-off comparison is a straight line with constant offset', () => {
  const result = photonPath(8, 0, false);
  assert.equal(result.outcome, 'Straight');
  assert.equal(result.deflection, 0);
  for (const point of result.points) {
    near(point[1], 8);
    near(point[2], 0);
  }
});

test('tilting the plane changes orientation rather than radial physics', () => {
  const a = photonPath(5.205);
  const b = photonPath(5.205, Math.PI / 4);
  assert.equal(a.outcome, b.outcome);
  near(a.minR, b.minR);
  near(a.distance, b.distance);
  assert.ok(b.points.some(point => Math.abs(point[2]) > 1));
});

function evolve(kind, breakupRadius = 8) {
  const state = makeEncounter(kind, breakupRadius);
  for (let i = 0; i < 3500 && !state.done; i++) tidalStep(state, .1);
  assert.ok(state.done, 'Encounter should terminate within its expected simulation limit');
  return state;
}

test('distant flyby passes outside the illustrative breakup radius', () => {
  const state = evolve('flyby');
  assert.equal(state.broken, false);
  assert.ok(state.closest > state.radius);
  assert.equal(state.particles.length, 0);
});

test('tidal breakup generates finite debris trajectories with valid states', () => {
  const state = evolve('strip');
  assert.equal(state.broken, true);
  assert.equal(state.particles.length, 640);
  assert.ok(state.closest <= state.radius);
  for (const particle of state.particles) {
    assert.ok([particle.x, particle.y, particle.vx, particle.vy].every(Number.isFinite));
    assert.ok(['moving', 'captured', 'outbound'].includes(particle.state));
  }
  assert.ok(state.particles.some(particle => particle.state === 'captured'));
  assert.ok(state.particles.some(particle => particle.state === 'outbound'));
});

test('direct plunge debris is captured without passing the outbound boundary', () => {
  const state = evolve('plunge');
  assert.ok(state.broken);
  assert.equal(state.particles.length, 640);
  assert.ok(state.particles.every(particle => particle.state === 'captured'));
});
