'use strict';
/* Eventos Noche tranquila y Predicción (pestaña Mapa). */
const test = require('node:test');
const assert = require('node:assert/strict');
const L = require('../logica.js');

const J = x => JSON.stringify(x);
const NOMBRES = ['Ana', 'Beto', 'Carla', 'Dani'];

function partida({ modo = 'sinApuntar', epi = 0 } = {}) {
  let S = L.fresh();
  S.pl.players = NOMBRES.length; S.pl.modo = modo;
  S = L.startPlayerDeck(S);
  S.inf.epi = epi;
  S.guia = { nombres: [...NOMBRES], turno: 0, pl0: 0, inf0: 0, epiPaso: 0, prep: 0 };
  return L.normalize(S);
}
const total = x => x.pl.piles.reduce((a, p) => a + p.n, 0);
const topId = S => L.listaGuiaInfeccion(S.inf, 'todos').probables[0].id;

/* ---------- Noche tranquila ---------- */
test('fresh y normalize: noche apagada por defecto; normalize conserva la activa', () => {
  assert.equal(L.fresh().inf.noche, false);
  const viejo = L.fresh(); delete viejo.inf.noche;
  assert.equal(L.normalize(viejo).inf.noche, false);
  const S = L.fresh(); S.inf.noche = true;
  assert.equal(L.normalize(S).inf.noche, true);
  const raro = L.fresh(); raro.inf.noche = 'sí';
  assert.equal(L.normalize(raro).inf.noche, false);
});

test('alternarNoche: activa y cancela sin mutar la entrada', () => {
  const S = partida(), t = L.alternarNoche(S);
  assert.equal(t.inf.noche, true);
  assert.equal(S.inf.noche, false);
  assert.equal(L.alternarNoche(t).inf.noche, false);
  assert.equal(J(L.alternarNoche(t)), J(S));
});

test('infectarRobos con noche: resta 2 cartas, apaga la noche y salta la infección de la guía', () => {
  for (const modo of ['sinApuntar', 'apuntando']) {
    const S = L.alternarNoche(partida({ modo })), copia = J(S);
    const t = L.infectarRobos(S);
    assert.equal(J(S), copia, 'no muta la entrada');
    assert.equal(total(t) - total(S), 2);
    assert.equal(t.inf.noche, false);
    assert.equal(t.inf.robadas, S.inf.robadas, 'no roba cartas de infección');
    const p = L.pasoGuia(t);
    assert.equal(p.fase, 'robo');
    assert.equal(p.jugador, 1);
    assert.equal(p.k, 1);
  }
});

test('infectarRobos con noche tras robar 1 carta en la guía: el turno siguiente arranca con la carta de más', () => {
  const S = L.alternarNoche(L.aplicarGuia(partida(), { tipo: 'no' }));
  const t = L.infectarRobos(S), p = L.pasoGuia(t);
  assert.equal(t.inf.noche, false);
  assert.equal(p.fase, 'robo');
  assert.equal(p.jugador, 1);
  assert.equal(p.k, 2);
});

test('el turno siguiente a una noche tranquila infecta con normalidad', () => {
  let S = L.infectarRobos(L.alternarNoche(partida()));
  S = L.aplicarGuia(L.aplicarGuia(S, { tipo: 'no' }), { tipo: 'no' });
  const p = L.pasoGuia(S);
  assert.equal(p.fase, 'infeccion');
  assert.equal(p.jugador, 1);
  assert.equal(p.k, 1);
  for (let i = 0; i < p.n; i++) S = L.aplicarGuia(S, { tipo: 'ciudad', id: topId(S) });
  assert.equal(L.pasoGuia(S).jugador, 2);
});

test('infectarRobos sin noche no cambia: abre la infección de la guía', () => {
  const t = L.infectarRobos(partida());
  assert.equal(t.inf.noche, false);
  assert.equal(L.pasoGuia(t).fase, 'infeccion');
});

test('infectarRobos con noche y sin guía: resta 2 y apaga la noche', () => {
  let S = L.fresh(); S = L.startPlayerDeck(S); S.inf.noche = true;
  const t = L.infectarRobos(S);
  assert.equal(total(t), 2);
  assert.equal(t.inf.noche, false);
  assert.equal(t.inf.robadas, 0);
});

test('infectarRobos sin montones no consume la noche', () => {
  const S = L.fresh(); S.inf.noche = true;
  assert.equal(J(L.infectarRobos(S)), J(S));
});

/* ---------- Predicción ---------- */
/* Mazo con estratos conocidos: fondo [0..39], intermedio [40..43], superior [44,45,46]. */
function mazo() {
  const S = L.fresh();
  S.inf.groups = [[...Array(40).keys()], [40, 41, 42, 43], [44, 45, 46]];
  S.inf.discard = [47];
  return S;
}

test('candidatasPrediccion: estratos de arriba que suman las n; tocables según lo elegido', () => {
  const S = mazo();
  const c = L.candidatasPrediccion(S.inf);
  assert.equal(c.n, 6);
  assert.deepEqual([...c.ids].sort((a, b) => a - b), [40, 41, 42, 43, 44, 45, 46]);
  assert.deepEqual([...c.tocables].sort((a, b) => a - b), [40, 41, 42, 43, 44, 45, 46]);
  // ya elegidas 3 del intermedio (cubre 3 de 4): no se puede elegir otra del intermedio
  const d = L.candidatasPrediccion(S.inf, [40, 41, 42]);
  assert.deepEqual([...d.tocables].sort((a, b) => a - b), [44, 45, 46]);
  const e = L.candidatasPrediccion(S.inf, [44]);
  assert.ok(!e.tocables.includes(44));
});

test('candidatasPrediccion: n = cartas del mazo si quedan menos de 6; 0 con el mazo vacío', () => {
  const S = L.fresh(); S.inf.groups = [[1, 2], [3]];
  const c = L.candidatasPrediccion(S.inf);
  assert.equal(c.n, 3);
  assert.deepEqual([...c.ids].sort(), [1, 2, 3]);
  S.inf.groups = [];
  assert.deepEqual(L.candidatasPrediccion(S.inf), { n: 0, ids: [], tocables: [] });
});

test('prediccion: reordena las n de arriba y ids[0] queda como montón superior', () => {
  const S = mazo(), copia = J(S);
  const ids = [41, 44, 43, 46, 40, 45];
  const t = L.prediccion(S, ids);
  assert.equal(J(S), copia, 'no muta la entrada');
  assert.deepEqual(t.inf.groups, [[...Array(40).keys()], [42], [45], [40], [46], [43], [44], [41]]);
  assert.deepEqual(t.inf.discard, [47]);
  const P = L.nextProb(t.inf);
  assert.equal(P[41], 1);
  assert.equal(P[44], 1);
  assert.equal(P[43] || 0, 0);
});

test('prediccion: elimina estratos vacíos', () => {
  const S = L.fresh(); S.inf.groups = [[...Array(40).keys()], [40, 41], [44, 45, 46, 47]];
  const t = L.prediccion(S, [46, 40, 47, 44, 41, 45]);
  assert.deepEqual(t.inf.groups, [[...Array(40).keys()], [45], [41], [44], [47], [40], [46]]);
});

test('prediccion con el mazo justo de n o menos', () => {
  const S = L.fresh(); S.inf.groups = [[1, 2], [3]];
  assert.deepEqual(L.prediccion(S, [2, 3, 1]).inf.groups, [[1], [3], [2]]);
});

test('prediccion inválida devuelve el estado igual', () => {
  const S = mazo(), igual = J(S);
  const malos = [
    [44, 45, 46, 40, 41],              // faltan cartas
    [44, 45, 46, 40, 41, 42, 43],      // sobran
    [44, 45, 46, 40, 41, 41],          // repetidas
    [44, 45, 40, 41, 42, 43],          // falta una del superior (cubierto del todo)
    [44, 45, 46, 40, 41, 5],           // carta del fondo
    [44, 45, 46, 40, 41, 47],          // carta del descarte
    [44, 45, 46, 40, 41, 99],          // id inexistente
    [44, 45, 46, 40, 41, '42'],        // no entero
  ];
  for (const ids of malos) assert.equal(J(L.prediccion(S, ids)), igual, J(ids));
  assert.equal(J(L.prediccion(S, null)), igual);
  const vacio = L.fresh(); vacio.inf.groups = [];
  assert.equal(J(L.prediccion(vacio, [])), J(vacio));
});

test('ordenConocido: posiciones de los estratos de 1 carta en lo alto', () => {
  const t = L.prediccion(mazo(), [41, 44, 43, 46, 40, 45]);
  // 42 es la única que queda de su estrato: también se sabe que es la 7.ª
  assert.deepEqual(L.ordenConocido(t.inf), { 41: 1, 44: 2, 43: 3, 46: 4, 40: 5, 45: 6, 42: 7 });
  assert.deepEqual(L.ordenConocido(mazo().inf), {});
  const S = L.fresh(); S.inf.groups = [[1, 2], [3], [4]];
  assert.deepEqual(L.ordenConocido(S.inf), { 4: 1, 3: 2 });
  const D = L.drawInfection(t, 41);
  assert.deepEqual(L.ordenConocido(D.inf), { 44: 1, 43: 2, 46: 3, 40: 4, 45: 5, 42: 6 });
});

/* ---------- Límite de 2 usos por evento ---------- */
test('usos: fresh a 0, normalize sanea', () => {
  assert.deepEqual(L.fresh().inf.usos, { noche: 0, pred: 0, res: 0 });
  const v = L.fresh(); delete v.inf.usos;
  assert.deepEqual(L.normalize(v).inf.usos, { noche: 0, pred: 0, res: 0 });
  v.inf.usos = { noche: 9, pred: -1, res: 1.5 };
  assert.deepEqual(L.normalize(v).inf.usos, { noche: 2, pred: 0, res: 0 });
});

test('usos: Noche tranquila cuenta al consumirse y a la tercera no se activa', () => {
  let S = partida();
  S = L.alternarNoche(S); assert.equal(S.inf.usos.noche, 0);
  S = L.alternarNoche(S); assert.equal(S.inf.usos.noche, 0);
  for (let i = 1; i <= 2; i++) {
    S = L.infectarRobos(L.alternarNoche(S));
    assert.equal(S.inf.usos.noche, i); assert.equal(S.inf.noche, false);
  }
  assert.equal(J(L.alternarNoche(S)), J(S));
});

test('usos: Predicción cuenta y a la tercera devuelve el estado igual', () => {
  let S = partida();
  for (let i = 1; i <= 2; i++) {
    const ids = L.candidatasPrediccion(S.inf).ids.slice(0, L.candidatasPrediccion(S.inf).n);
    S = L.prediccion(S, ids); assert.equal(S.inf.usos.pred, i);
  }
  const ids = L.candidatasPrediccion(S.inf).ids.slice(0, 6);
  assert.equal(J(L.prediccion(S, ids)), J(S));
});

test('usos: Población resiliente cuenta al eliminar y a la tercera no elimina', () => {
  let S = partida();
  S.inf.discard = ['a', 'b', 'c'];
  assert.equal(J(L.eliminarPorEvento(S, 'zz')), J(S));
  S = L.eliminarPorEvento(S, 'a'); S = L.eliminarPorEvento(S, 'b');
  assert.equal(S.inf.usos.res, 2); assert.deepEqual(S.inf.removed, ['a', 'b']);
  assert.equal(J(L.eliminarPorEvento(S, 'c')), J(S));
});
