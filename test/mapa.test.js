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
