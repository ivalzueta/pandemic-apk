'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const L = require('../logica.js');
const M = require('../mapa.js');

const byName = n => M.CITIES.find(c => c.name === n);
const key = (a, b) => [a, b].sort().join('|');

test('mapa: 48 ciudades con nombres únicos', () => {
  assert.equal(M.CITIES.length, 48);
  assert.equal(new Set(M.CITIES.map(c => c.name)).size, 48);
});

test('mapa: las ciudades coinciden con las 48 del catálogo (sin eventos)', () => {
  const cat = L.CITIES.filter(c => !c.ev).map(c => c.name).sort();
  assert.deepEqual(M.CITIES.map(c => c.name).sort(), cat);
});

test('mapa: cada posición cae dentro de los límites', () => {
  for (const c of M.CITIES) {
    assert.ok(c.x >= 0 && c.x <= M.W, `${c.name} x=${c.x}`);
    assert.ok(c.y >= 0 && c.y <= M.H, `${c.name} y=${c.y}`);
  }
});

test('conexiones: sin ciudades inexistentes, bucles ni duplicadas', () => {
  const names = new Set(M.CITIES.map(c => c.name));
  const vistas = new Set();
  for (const l of M.LINKS) {
    assert.ok(names.has(l.a), `no existe ${l.a}`);
    assert.ok(names.has(l.b), `no existe ${l.b}`);
    assert.notEqual(l.a, l.b);
    const k = key(l.a, l.b);
    assert.ok(!vistas.has(k), `duplicada ${k}`);
    vistas.add(k);
  }
});

test('conexiones: simetría de los vecinos y ninguna ciudad aislada', () => {
  for (const c of M.CITIES) {
    const vs = M.neighbors(c.name);
    assert.ok(vs.length >= 1, `${c.name} sin conexiones`);
    for (const v of vs) assert.ok(M.neighbors(v).includes(c.name), `${c.name}-${v}`);
  }
});

test('conexiones: 93 en total y 3 envolventes del Pacífico', () => {
  assert.equal(M.LINKS.length, 93);
  const wraps = M.LINKS.filter(l => l.wrap).map(l => key(l.a, l.b)).sort();
  assert.deepEqual(wraps, [
    key('San Francisco', 'Tokio'), key('San Francisco', 'Manila'), key('Los Ángeles', 'Sídney')
  ].sort());
});

test('conexiones: muestras de vecinos', () => {
  assert.deepEqual(M.neighbors('Santiago'), ['Lima']);
  assert.equal(M.neighbors('Estambul').length, 6);
  assert.equal(M.neighbors('Hong Kong').length, 6);
});

test('posiciones: coherencia geográfica', () => {
  const america = ['Atlanta','Chicago','Montreal','Nueva York','San Francisco','Washington',
    'Bogotá','Buenos Aires','Lima','Los Ángeles','México','Miami','Santiago','São Paulo'];
  const londres = byName('Londres').x;
  for (const n of america) assert.ok(byName(n).x < londres, n);
  const rojas = L.CITIES.filter(c => c.col === 'R').map(c => byName(c.name));
  const sur = rojas.reduce((m, c) => c.y > m.y ? c : m);
  assert.equal(sur.name, 'Sídney');
});

test('posiciones: ninguna ciudad a menos de 26 unidades de otra (se distinguen a 1x)', () => {
  const C = M.CITIES;
  for (let i = 0; i < C.length; i++)
    for (let j = i + 1; j < C.length; j++) {
      const d = Math.hypot(C[i].x - C[j].x, C[i].y - C[j].y);
      assert.ok(d >= 26, `${C[i].name}–${C[j].name} a ${d.toFixed(1)}`);
    }
});

test('tramos: una conexión normal es un solo tramo entre sus dos ciudades', () => {
  const l = M.LINKS.find(l => key(l.a, l.b) === key('Madrid', 'São Paulo'));
  const [s, ...resto] = M.segments(l);
  assert.equal(resto.length, 0);
  const a = byName(l.a), b = byName(l.b);
  assert.deepEqual([s.x1, s.y1, s.x2, s.y2], [a.x, a.y, b.x, b.y]);
});

test('tramos: cada envolvente son dos tramos que salen por bordes opuestos a la misma altura', () => {
  for (const l of M.LINKS.filter(l => l.wrap)) {
    const segs = M.segments(l);
    assert.equal(segs.length, 2, `${l.a}–${l.b}`);
    const ends = segs.map(s => ({ city: [s.x1, s.y1], edge: [s.x2, s.y2] }));
    // Cada tramo empieza en una de las dos ciudades.
    const pos = [byName(l.a), byName(l.b)].map(c => [c.x, c.y]);
    assert.deepEqual(ends.map(e => e.city).sort(), pos.sort());
    // Uno acaba en el borde izquierdo y otro en el derecho, a la misma altura.
    assert.deepEqual(ends.map(e => e.edge[0]).sort((p, q) => p - q), [0, M.W]);
    assert.ok(Math.abs(ends[0].edge[1] - ends[1].edge[1]) < 1e-9);
    // La ciudad más occidental (América) sale por la izquierda.
    for (const e of ends) assert.equal(e.edge[0], e.city[0] < M.W / 2 ? 0 : M.W);
  }
});

test('tramos: ninguna línea cruza el mapa de lado a lado', () => {
  for (const l of M.LINKS)
    for (const s of M.segments(l))
      assert.ok(Math.abs(s.x2 - s.x1) < M.W / 2, `${l.a}–${l.b}`);
});
