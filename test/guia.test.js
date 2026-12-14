'use strict';
/* Partida sin turnos: Infectar (Logica.infectarRobos) y compatibilidad de partidas guardadas con la antigua guía. */
const test = require('node:test');
const assert = require('node:assert/strict');
const L = require('../logica.js');

const J = x => JSON.stringify(x);
const total = x => x.pl.piles.reduce((a, p) => a + p.n, 0);

/* Partida ya configurada (montones e infección inicial hechos). */
function partida({ players = 4, epis = 5 } = {}) {
  let S = L.fresh();
  S.pl.players = players; S.pl.epis = epis; S.guia.prep = 4;
  S = L.startPlayerDeck(S);
  for (let i = 0; i < 9; i++) S = L.drawInfection(S, S.inf.groups[0][0]);
  return L.normalize(S);
}

test('partida(): la configuración está terminada', () => {
  assert.equal(L.pasoGuia(partida()).fase, 'partida');
});

/* ---------- Infectar ---------- */
test('infectarRobos: resta siempre 2 cartas de jugador y no toca la infección; no muta la entrada', () => {
  let S = partida();
  for (let i = 1; i <= 4; i++) {
    const copia = J(S), t = L.infectarRobos(S);
    assert.equal(J(S), copia);
    assert.equal(total(t) - total(S), 2);
    assert.equal(J(t.inf), J(S.inf));
    assert.deepEqual(t.pl.drawn, S.pl.drawn);
    S = t;
  }
});

test('infectarRobos tras una Epidemia: sigue restando 2 (no descuenta la epidemia)', () => {
  let S = L.epidemic(partida(), -1);
  for (let i = 0; i < 3; i++) {
    const t = L.infectarRobos(S);
    assert.equal(total(t) - total(S), 2);
    S = L.epidemic(t, -1);
  }
});

test('infectarRobos tras robar a mano una carta suelta: sigue restando 2', () => {
  const S = L.drawPlayer(partida(), null);
  assert.equal(total(L.infectarRobos(S)) - total(S), 2);
});

test('infectarRobos con menos de 2 cartas resta las que queden; con el mazo agotado no cambia', () => {
  let S = partida();
  const quedan = () => L.remainingPlayerCards(S.pl);
  while (quedan() > 1) S = L.drawPlayer(S, null);
  S = L.infectarRobos(S);
  assert.equal(quedan(), 0);
  assert.equal(L.currentPile(S.pl), -1);
  assert.equal(J(L.infectarRobos(S)), J(S));
});

test('infectarRobos con Noche tranquila: resta 2, apaga la noche y gasta un uso', () => {
  for (const S0 of [partida(), L.epidemic(partida(), -1)]) {
    const S = L.alternarNoche(S0), t = L.infectarRobos(S);
    assert.equal(total(t) - total(S), 2);
    assert.equal(t.inf.noche, false);
    assert.equal(t.inf.usos.noche, 1);
    assert.equal(t.inf.robadas, S.inf.robadas, 'no roba cartas de infección');
    assert.equal(L.pasoGuia(t).fase, 'partida');
  }
});

test('infectarRobos sin montones devuelve el estado igual (también con la noche activa)', () => {
  const S = L.fresh();
  assert.equal(J(L.infectarRobos(S)), J(S));
  S.inf.noche = true;
  assert.equal(J(L.infectarRobos(S)), J(S));
});

/* ---------- Partidas guardadas antiguas ---------- */
const todas = [...Array(48).keys()];
const montones = () => [{ size: 10, n: 4, e: true }, { size: 10, n: 0, e: false }, { size: 10, n: 0, e: false }, { size: 10, n: 0, e: false }, { size: 10, n: 0, e: false }];
/* Versión anterior a la guía: sin guia, sin robadas y con pl.modo (o sin él y cartas apuntadas). */
const preGuia = drawn => ({
  inf: { groups: [todas.slice(5), [0, 1, 2]], discard: [3], removed: [4], epi: 1 },
  pl: { players: 4, epis: 5, events: true, dealt: [], drawn, piles: montones() },
  board: { outbreaks: 2, cures: { B: 'cured', Y: 'none', K: 'none', R: 'none' } }
});
/* Versión con turnos: guía con nombres, turno, marcas y epidemia guiada a medias, modo Apuntando. */
const conTurnos = (guia, piles = montones()) => {
  const S = preGuia([7, 12]);
  S.pl.modo = 'apuntando'; S.pl.dealt = [20, 21, 22, 23]; S.pl.piles = piles;
  S.inf.robadas = 14; S.inf.noche = false;
  S.guia = { nombres: ['Ana', 'Beto', 'Carla', 'Dani'], turno: 2, pl0: 6, inf0: 12, epiPaso: 2, prep: 5, ...guia };
  return S;
};

test('normalize de partidas antiguas: guía reducida a prep, sin modo, el resto igual; idempotente', () => {
  for (const S0 of [preGuia([]), preGuia([7, 12, 49]), conTurnos({})]) {
    const N = L.normalize(S0);
    assert.deepEqual(Object.keys(N.guia), ['prep']);
    assert.equal(N.pl.modo, undefined);
    assert.equal(J(N.inf.groups), J(S0.inf.groups));
    assert.deepEqual(N.pl.piles, S0.pl.piles);
    assert.deepEqual(N.pl.drawn, S0.pl.drawn);
    assert.deepEqual(N.board.cures, S0.board.cures);
    assert.equal(J(L.normalize(N)), J(N));
  }
});

test('partidas antiguas con montones caen en la partida (sin pedir nombres ni a quién le toca)', () => {
  for (const S0 of [preGuia([]), preGuia([7, 12, 49]), conTurnos({}), conTurnos({ turno: null, epiPaso: 0 }), conTurnos({ prep: 2, turno: null })]) {
    const p = L.pasoGuia(S0);
    assert.equal(p.fase, 'partida');
    assert.equal(p.paso, 'partida');
    const t = L.infectarRobos(L.normalize(S0));
    assert.equal(total(t) - total(L.normalize(S0)), 2);
  }
});

test('partidas antiguas a mitad de preparación: prep se traduce sin el paso modo', () => {
  const sinMontones = prep => conTurnos({ prep, turno: null, nombres: prep ? ['Ana', 'Beto'] : null }, null);
  const esperado = ['jugadores', 'epidemias', 'eventos', 'eventos', 'resumen', 'mazo'];
  for (let prep = 0; prep <= 5; prep++) assert.equal(L.pasoGuia(sinMontones(prep)).paso, esperado[prep], `prep ${prep}`);
  // la que estaba repartiendo manos en Apuntando (prep 5, mano a medias) va al mazo y sigue
  const S = L.aplicarGuia(sinMontones(5), { tipo: 'hecho' });
  assert.ok(S.pl.piles);
  assert.equal(L.pasoGuia(S).fase, 'partida');   // la infección de preGuia ya tiene una epidemia
});

test('normalize sanea una guía rara sin fallar', () => {
  for (const guia of [null, 'x', 7, [], { prep: 99 }, { prep: -3 }, { prep: 1.5 }, { nombres: 'x', prep: 'y' }, { turno: 3, prep: 42 }]) {
    const S = L.fresh(); S.guia = guia;
    const N = L.normalize(S);
    assert.ok(Number.isInteger(N.guia.prep) && N.guia.prep >= 0 && N.guia.prep <= 4, J(guia));
    assert.doesNotThrow(() => L.pasoGuia(S));
  }
});

test('fresh: guía solo con prep 0, sin modo; normalize(fresh) es estable', () => {
  const f = L.fresh();
  assert.deepEqual(f.guia, { prep: 0 });
  assert.equal(f.pl.modo, undefined);
  assert.equal(J(L.normalize(f)), J(f));
});

test('drawInfection cuenta robadas solo si la carta está en el mazo', () => {
  const S = L.drawInfection(L.fresh(), 3);
  assert.equal(S.inf.robadas, 1);
  assert.equal(L.drawInfection(S, 3).inf.robadas, 1);
});

test('API sin la guía de turnos', () => {
  for (const f of ['pasoGuia', 'aplicarGuia', 'infectarRobos', 'probEpidemic']) assert.equal(typeof L[f], 'function');
  for (const f of ['listaGuiaInfeccion', 'resolveModo', 'cartasPendientes', 'filtrarPendientes', 'MODOS']) assert.equal(L[f], undefined);
});
