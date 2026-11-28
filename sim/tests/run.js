// Smoke tests for the combat engine and visibility. Run: node sim/tests/run.js
const assert = require('assert');
const cfg = require('../config.js'), Geo = require('../geometry.js'), C = require('../combat.js'), ascent = require('../maps/ascent.js');

let passed = 0;
function test(name, fn) { fn(); passed++; console.log('ok', name); }

const tiny = {
  width: 100, height: 100, metersPerUnit: 1, zones: [], paths: [], visOverrides: {},
  walls: [{ x1: 50, y1: 0, x2: 50, y2: 100, base: 0, height: 1.0 }],
  spots: [{ id: 'a', name: 'A', x: 10, y: 50, elevation: 0 }, { id: 'b', name: 'B', x: 90, y: 50, elevation: 0 }]
};
const P = (name, spot, o) => Object.assign({ name, skills: { aim: 10, reaction: 10, movement: 10, headshot: 10 }, hp: 100, shield: 0, weapon: 'vandal', stance: 'holding', spot, facing: null, conditions: [] }, o);

test('skill modifier', () => {
  assert.strictEqual(C.skillMod(10, cfg), 0);
  assert.strictEqual(C.skillMod(16, cfg), 3);
  assert.strictEqual(C.skillMod(4, cfg), -3);
});

test('low wall does not block standing sight, tall wall does', () => {
  assert.strictEqual(Geo.lineOfSight(tiny, tiny.spots[0], tiny.spots[1], cfg).visible, true);
  const tall = Object.assign({}, tiny, { walls: [Object.assign({}, tiny.walls[0], { height: 3 })] });
  assert.strictEqual(Geo.lineOfSight(tall, tall.spots[0], tall.spots[1], cfg).visible, false);
});

test('override beats raycast', () => {
  const m = Object.assign({}, tiny, { visOverrides: { 'a|b': false } });
  assert.strictEqual(Geo.computeVisibility(m, cfg).get('a', 'b'), false);
});

test('no fight without sight', () => {
  const m = Object.assign({}, tiny, { visOverrides: { 'a|b': false } });
  const r = C.resolveFight(P('X', 'a'), P('Y', 'b'), { map: m, vis: Geo.computeVisibility(m, cfg), config: cfg, rng: C.makeRng(1) });
  assert.strictEqual(r.fought, false);
});

test('same seed gives same fight', () => {
  const ctx = { map: tiny, vis: Geo.computeVisibility(tiny, cfg), config: cfg };
  const r1 = C.resolveFight(P('X', 'a'), P('Y', 'b'), Object.assign({ rng: C.makeRng(42) }, ctx));
  const r2 = C.resolveFight(P('X', 'a'), P('Y', 'b'), Object.assign({ rng: C.makeRng(42) }, ctx));
  assert.deepStrictEqual(r1.log, r2.log);
});

test('unaware target loses initiative', () => {
  const ctx = { map: tiny, vis: Geo.computeVisibility(tiny, cfg), config: cfg, rng: C.makeRng(3) };
  const r = C.resolveFight(P('X', 'a'), P('Y', 'b', { facing: { x: 100, y: 50 } }), ctx);
  assert.ok(r.log.some(l => l.text.includes('X catches Y off guard')));
});

test('better player wins more', () => {
  const ctx = { map: tiny, vis: Geo.computeVisibility(tiny, cfg), config: cfg };
  const s = C.simulateMany(P('Pro', 'a', { skills: { aim: 18, reaction: 18, movement: 16, headshot: 18 } }), P('Bot', 'b'), ctx, 2000, 9);
  assert.ok(s.aWins > s.bWins * 2, JSON.stringify(s));
});

test('ascent map is valid', () => {
  const ids = new Set(ascent.zones.map(z => z.id));
  for (const p of ascent.paths) assert.ok(ids.has(p.a) && ids.has(p.b), 'path ' + p.a + '-' + p.b);
  for (const s of ascent.spots) assert.ok(ids.has(s.zone), 'spot zone ' + s.id);
  const vis = Geo.computeVisibility(ascent, cfg);
  assert.strictEqual(vis.get('a_default', 'b_default'), false);
  assert.strictEqual(vis.get('a_main_mouth', 'a_default'), true);
});

console.log(passed + ' tests passed');
