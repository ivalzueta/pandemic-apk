'use strict';
/* Preparación guiada (pestaña Configuración): nº de jugadores, epidemias, eventos, resumen, mazo e infección inicial.
   Sin modo Apuntar/Sin apuntar, sin nombres y sin manos. */
const test = require('node:test');
const assert = require('node:assert/strict');
const L = require('../logica.js');

const J = x => JSON.stringify(x);
const ap = (S, r) => L.aplicarGuia(S, r);
const aps = (S, ...rs) => rs.reduce(ap, S);
const paso = L.pasoGuia;
const primera = S => S.inf.groups.flat()[0];

const cfg = ({ n = 3, epis = 6, events = false } = {}) => [
  { tipo: 'jugadores', v: n }, { tipo: 'epidemias', v: epis }, { tipo: 'eventos', v: events }, { tipo: 'confirmar' }];
function prepararCompleta(o = {}) {
  let S = ap(aps(L.fresh(), ...cfg(o)), { tipo: 'hecho' });
  while (paso(S).fase === 'preparacion') S = ap(S, { tipo: 'ciudad', id: primera(S) });
  return S;
}

test('orden de la preparación: jugadores, epidemias, eventos, resumen, mazo, infección x9 y partida', () => {
  let S = L.fresh();
  const vistos = [paso(S).paso];
  for (const r of cfg()) { S = ap(S, r); vistos.push(paso(S).paso); }
  S = ap(S, { tipo: 'hecho' }); vistos.push(paso(S).paso);
  for (let k = 1; k <= 9; k++) {
    assert.equal(paso(S).k, k);
    S = ap(S, { tipo: 'ciudad', id: primera(S) });
  }
  vistos.push(paso(S).fase);
  assert.deepEqual(vistos, ['jugadores', 'epidemias', 'eventos', 'resumen', 'mazo', 'infeccionInicial', 'partida']);
});

test('no hay paso modo ni nombres ni mano: esas respuestas no cambian el estado', () => {
  const pasos = new Set();
  let S = L.fresh();
  for (const r of [...cfg(), { tipo: 'hecho' }]) {
    pasos.add(paso(S).paso);
    for (const malo of [{ tipo: 'modo', v: 'apuntando' }, { tipo: 'nombres', nombres: ['Ana', 'Beto'] }, { tipo: 'mano', ids: [1, 2] }])
      assert.equal(J(ap(S, malo)), J(S));
    S = ap(S, r);
  }
  for (const p of ['modo', 'nombres', 'mano']) assert.ok(!pasos.has(p));
  assert.equal(S.pl.modo, undefined);
  assert.equal(S.guia.nombres, undefined);
  assert.deepEqual(S.pl.dealt, []);
});

test('valores: S.pl, resumen sin modo ni nombres y montones del paso mazo = planPiles', () => {
  for (const [n, epis, events] of [[2, 4, true], [3, 5, false], [4, 6, true]]) {
    const S = aps(L.fresh(), ...cfg({ n, epis, events }).slice(0, 3));
    const p = paso(S);
    assert.equal(p.paso, 'resumen');
    assert.deepEqual(p.resumen, { players: n, epis, eventos: events });
    const M = ap(S, { tipo: 'confirmar' }), pm = paso(M), plan = L.planPiles(M.pl);
    assert.equal(pm.paso, 'mazo');
    assert.equal(pm.total, plan.total);
    assert.deepEqual(pm.montones.map(m => m.cartas), plan.cards);
    const D = ap(M, { tipo: 'hecho' });
    assert.deepEqual(D.pl.piles.map(p => p.size), plan.cards.map(c => c + 1));
  }
});

test('respuestas inválidas en cada paso no cambian el estado', () => {
  let S = L.fresh();
  const malas = [
    [{ tipo: 'jugadores', v: 1 }, { tipo: 'jugadores', v: 5 }, { tipo: 'jugadores', v: '3' }, { tipo: 'epidemias', v: 5 }],
    [{ tipo: 'epidemias', v: 3 }, { tipo: 'epidemias', v: 7 }, { tipo: 'confirmar' }],
    [{ tipo: 'eventos', v: 'si' }, { tipo: 'hecho' }],
    [{ tipo: 'hecho' }, { tipo: 'jugadores', v: 2 }],
    [{ tipo: 'confirmar' }, { tipo: 'ciudad', id: 3 }]
  ];
  const buenas = [...cfg(), { tipo: 'hecho' }];
  for (let i = 0; i < malas.length; i++) {
    for (const r of [...malas[i], null, 'x', {}]) assert.equal(J(ap(S, r)), J(S), J(r));
    S = ap(S, buenas[i]);
  }
});

test('infección inicial: cubos, k, repetidas, descarte en orden', () => {
  let S = ap(aps(L.fresh(), ...cfg()), { tipo: 'hecho' });
  const orden = [], cubos = [];
  for (let k = 1; k <= 9; k++) {
    const p = paso(S);
    assert.equal(p.k, k); assert.equal(p.n, 9); cubos.push(p.cubos);
    if (orden.length) assert.equal(J(ap(S, { tipo: 'ciudad', id: orden.at(-1) })), J(S));
    assert.equal(J(ap(S, { tipo: 'ciudad', id: 99 })), J(S));
    assert.equal(J(ap(S, { tipo: 'hecho' })), J(S));
    const id = S.inf.groups.flat()[k * 3];
    orden.push(id);
    S = ap(S, { tipo: 'ciudad', id });
  }
  assert.deepEqual(cubos, [3, 3, 3, 2, 2, 2, 1, 1, 1]);
  assert.deepEqual(S.inf.discard, orden);
});

test('infección inicial registrada fuera de la guía: k sube', () => {
  let S = ap(aps(L.fresh(), ...cfg()), { tipo: 'hecho' });
  for (let i = 0; i < 2; i++) S = ap(S, { tipo: 'ciudad', id: primera(S) });
  assert.equal(paso(S).k, 3);
  S = L.drawInfection(S, primera(S));
  assert.equal(paso(S).k, 4);
});

/* Partida con infección apuntada pero sin montones. */
const sinMontones = (ya, epi = 0) => {
  let S = L.fresh();
  for (let i = 0; i < ya; i++) S = L.drawInfection(S, S.inf.groups.flat()[i]);
  S.inf.epi = epi;
  return L.normalize(S);
};

test('infección ya apuntada sin montones: pide solo las que faltan y conserva las apuntadas', () => {
  let S = sinMontones(4);
  const previas = [...S.inf.discard];
  S = ap(aps(S, ...cfg()), { tipo: 'hecho' });
  let p = paso(S);
  assert.equal(p.paso, 'infeccionInicial'); assert.equal(p.k, 5); assert.equal(p.cubos, 2);
  for (let i = 0; i < 5; i++) S = ap(S, { tipo: 'ciudad', id: primera(S) });
  assert.equal(paso(S).fase, 'partida');
  assert.deepEqual(S.inf.discard.slice(0, 4), previas);
  assert.equal(S.inf.discard.length, 9);
});

test('infección ya apuntada (9 o más, o epidemia): tras el mazo, directo a la partida y sin tocar S.inf', () => {
  for (const S0 of [sinMontones(9), sinMontones(0, 1), sinMontones(11)]) {
    let S = aps(S0, ...cfg());
    const inf = J(S.inf);
    S = ap(S, { tipo: 'hecho' });
    assert.equal(paso(S).fase, 'partida');
    assert.equal(J(S.inf), inf);
  }
});

test('en partida: resumen de la configuración y ninguna respuesta cambia el estado', () => {
  const S = prepararCompleta({ n: 4, epis: 5, events: true });
  const p = paso(S);
  assert.equal(p.fase, 'partida');
  assert.deepEqual(p.resumen, { players: 4, epis: 5, eventos: true });
  assert.equal(p.tasa, 2);
  for (const r of [...cfg(), { tipo: 'hecho' }, { tipo: 'ciudad', id: primera(S) }, { tipo: 'si' }, { tipo: 'no' }, { tipo: 'empieza', jugador: 0 }])
    assert.equal(J(ap(S, r)), J(S), J(r));
});

test('reiniciar el mazo de jugadores en partida vuelve al paso mazo y luego a la partida', () => {
  const S = prepararCompleta();
  const R = L.normalize({ ...S, pl: { ...S.pl, piles: null, drawn: [], dealt: [] } });
  assert.equal(paso(R).paso, 'mazo');
  assert.equal(paso(ap(R, { tipo: 'hecho' })).fase, 'partida');
});

test('Deshacer en la preparación: cada respuesta es un paso', () => {
  let S = L.fresh();
  const H = [], claves = [];
  const clave = p => J([p.fase, p.paso, p.k]);
  const sec = [...cfg(), { tipo: 'hecho' }];
  for (let k = 0; k < 9; k++) sec.push(() => ({ tipo: 'ciudad', id: primera(S) }));
  for (const r of sec) {
    claves.push(clave(paso(S))); H.push(J(S));
    S = ap(S, typeof r === 'function' ? r() : r);
  }
  assert.equal(paso(S).fase, 'partida');
  while (H.length) {
    S = L.normalize(JSON.parse(H.pop()));
    assert.equal(clave(paso(S)), claves.pop());
  }
  assert.equal(J(S), J(L.fresh()));
});

test('pasoGuia y aplicarGuia no mutan la entrada', () => {
  const S = aps(L.fresh(), ...cfg().slice(0, 2)), copia = J(S);
  paso(S); ap(S, { tipo: 'eventos', v: true });
  assert.equal(J(S), copia);
});
