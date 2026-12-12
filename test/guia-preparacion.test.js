'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const L = require('../logica.js');

const J = x => JSON.stringify(x);
const NOMBRES = ['Ana', 'Beto', 'Carla', 'Dani'];
const ap = (S, r) => L.aplicarGuia(S, r);
const aps = (S, ...rs) => rs.reduce(ap, S);
const paso = L.pasoGuia;
const clave = p => J([p.fase, p.paso, p.jugador, p.k, p.epiPaso]);
const topId = S => L.listaGuiaInfeccion(S.inf, 'todos').probables[0].id;

/* Respuestas de la preparación hasta el reparto (resumen confirmado). */
const config = ({ n = 3, epis = 6, modo = 'apuntando', events = false } = {}) => [
  { tipo: 'nombres', nombres: NOMBRES.slice(0, n) }, { tipo: 'epidemias', v: epis },
  { tipo: 'modo', v: modo }, { tipo: 'eventos', v: events }, { tipo: 'confirmar' }];
const nombresR = n => ({ tipo: 'nombres', nombres: NOMBRES.slice(0, n) });
/* El primer paso es 'jugadores' y su respuesta lleva tipo 'jugadores'. */
config.fix = rs => rs.map((r, i) => i === 0 ? { tipo: 'jugadores', nombres: r.nombres } : r);
const cfg = o => config.fix(config(o));

/* Reparte manos con las primeras cartas libres. */
function repartir(S) {
  while (paso(S).paso === 'mano') {
    const p = paso(S), libres = L.CITIES.filter(c => !S.pl.dealt.includes(c.id) && (S.pl.events || !c.ev)).map(c => c.id);
    S = ap(S, { tipo: 'mano', ids: libres.slice(0, p.n) });
  }
  return S;
}
function prepararCompleta(o = {}) {
  let S = aps(L.fresh(), ...cfg(o));
  S = repartir(S);
  S = ap(S, { tipo: 'hecho' });
  while (paso(S).fase === 'preparacion') S = ap(S, { tipo: 'ciudad', id: S.inf.groups.flat()[0] });
  return S;
}
function juego(S) {
  const j = { S, H: [] };
  j.resp = r => { j.H.push(J(j.S)); j.S = L.aplicarGuia(j.S, r); return j; };
  j.undo = () => { j.S = L.normalize(JSON.parse(j.H.pop())); return j; };
  return j;
}

test('orden de la preparación desde fresh()', () => {
  let S = L.fresh();
  const vistos = [];
  const reg = () => { vistos.push(paso(S).paso); };
  reg();
  for (const r of cfg({ n: 3 })) { S = ap(S, r); reg(); }
  while (paso(S).paso === 'mano') {
    const p = paso(S);
    assert.equal(p.n, 3);
    S = repartir(S); reg();
  }
  S = ap(S, { tipo: 'hecho' }); reg();
  for (let k = 1; k <= 9; k++) {
    assert.equal(paso(S).k, k);
    S = ap(S, { tipo: 'ciudad', id: S.inf.groups.flat()[0] }); reg();
  }
  assert.deepEqual(vistos.slice(0, 6), ['jugadores', 'epidemias', 'modo', 'eventos', 'resumen', 'mano']);
  assert.equal(vistos.filter(v => v === 'mano').length, 1); // repartir() agrupa las tres manos
  const p = paso(S);
  assert.equal(p.fase, 'robo'); assert.equal(p.jugador, 0); assert.equal(p.k, 1); assert.equal(p.nombre, 'Ana');
});

test('orden paso a paso: jugadores, epidemias, modo, eventos, resumen, mano x players, mazo, infección x9', () => {
  let S = L.fresh();
  const esperado = ['jugadores', 'epidemias', 'modo', 'eventos', 'resumen'];
  const rs = cfg({ n: 4 });
  rs.forEach((r, i) => { assert.equal(paso(S).paso, esperado[i]); S = ap(S, r); });
  const jug = [];
  while (paso(S).paso === 'mano') { jug.push(paso(S).jugador); S = ap(S, { tipo: 'mano', ids: L.CITIES.map(c => c.id).filter(i => !S.pl.dealt.includes(i)).slice(0, 2) }); }
  assert.deepEqual(jug, [0, 1, 2, 3]);
  assert.equal(paso(S).paso, 'mazo');
  S = ap(S, { tipo: 'hecho' });
  for (let k = 1; k <= 9; k++) { assert.equal(paso(S).paso, 'infeccionInicial'); assert.equal(paso(S).k, k); S = ap(S, { tipo: 'ciudad', id: S.inf.groups.flat()[0] }); }
  assert.equal(paso(S).fase, 'robo');
});

test('valores: S.pl, manos de 3, montones del paso mazo = planPiles y piles tras hecho', () => {
  let S = aps(L.fresh(), ...cfg({ n: 3, epis: 6, modo: 'apuntando', events: false }));
  assert.deepEqual({ players: S.pl.players, epis: S.pl.epis, modo: S.pl.modo, events: S.pl.events }, { players: 3, epis: 6, modo: 'apuntando', events: false });
  const r = paso(ap(S, { tipo: 'jugadores', nombres: ['a', 'b'] })); // fase manos: respuesta de otro paso no cambia
  assert.equal(r.paso, 'mano');
  S = repartir(S);
  assert.equal(S.pl.dealt.length, 9);
  const p = paso(S), plan = L.planPiles(S.pl);
  assert.equal(p.paso, 'mazo');
  assert.equal(p.montones.length, 6);
  assert.deepEqual(p.montones.map(m => m.cartas), plan.cards);
  assert.ok(p.montones[0].cartas >= p.montones.at(-1).cartas);
  S = ap(S, { tipo: 'hecho' });
  assert.deepEqual(S.pl.piles.map(m => m.size), plan.cards.map(c => c + 1));
  assert.equal(S.pl.dealt.length, 9);
});

test('el resumen expone la configuración', () => {
  const S = aps(L.fresh(), ...cfg({ n: 2, epis: 4, modo: 'sinApuntar', events: true }).slice(0, 4));
  const p = paso(S);
  assert.equal(p.paso, 'resumen');
  assert.deepEqual(p.resumen, { nombres: ['Ana', 'Beto'], players: 2, epis: 4, modo: 'sinApuntar', eventos: true });
});

test('respuestas inválidas en cada paso no cambian el estado', () => {
  const S0 = L.fresh();
  for (const r of [{ tipo: 'jugadores', nombres: ['solo'] }, { tipo: 'jugadores', nombres: ['a', 'b', 'c', 'd', 'e'] }, { tipo: 'epidemias', v: 5 }, { tipo: 'hecho' }, null])
    assert.equal(J(ap(S0, r)), J(S0));
  const S1 = ap(S0, { tipo: 'jugadores', nombres: ['Ana', '', 'Carla'] });
  assert.deepEqual(S1.guia.nombres, ['Ana', 'Jugador 2', 'Carla']);
  assert.equal(S1.pl.players, 3);
  for (const v of [3, 7, '5']) assert.equal(J(ap(S1, { tipo: 'epidemias', v })), J(S1));
  const S2 = ap(S1, { tipo: 'epidemias', v: 4 });
  assert.equal(J(ap(S2, { tipo: 'modo', v: 'otro' })), J(S2));
  const S3 = ap(S2, { tipo: 'modo', v: 'apuntando' });
  assert.equal(J(ap(S3, { tipo: 'eventos', v: 'si' })), J(S3));
  const S4 = ap(S3, { tipo: 'eventos', v: true });
  assert.equal(J(ap(S4, { tipo: 'epidemias', v: 6 })), J(S4));
  assert.equal(paso(ap(S4, { tipo: 'confirmar' })).paso, 'mano');
});

test('manos con 2 y 4 jugadores piden 4 y 2 cartas; manos inválidas no cambian el estado', () => {
  for (const [n, h] of [[2, 4], [4, 2]]) {
    let S = aps(L.fresh(), ...cfg({ n, events: false }));
    assert.equal(paso(S).n, h);
    const buenas = [...Array(h).keys()];
    S = ap(S, { tipo: 'mano', ids: buenas });
    assert.equal(paso(S).jugador, 1);
    const antes = J(S);
    const otra = [buenas[0], ...[...Array(h - 1).keys()].map(i => 20 + i)];
    const repetida = [20, 20, ...Array(h - 2).fill(0).map((_, i) => 30 + i)];
    for (const ids of [otra, repetida, [20], [...Array(h + 1).keys()].map(i => 20 + i), [48, ...Array(h - 1).fill(0).map((_, i) => 20 + i)], [20.5, ...Array(h - 1).fill(0).map((_, i) => 25 + i)], 'x', undefined])
      assert.equal(J(ap(S, { tipo: 'mano', ids })), antes);
  }
  // con eventos incluidos, un evento sí vale
  let S = aps(L.fresh(), ...cfg({ n: 4, events: true }));
  S = ap(S, { tipo: 'mano', ids: [48, 0] });
  assert.deepEqual(S.pl.dealt, [48, 0]);
});

test('quitar eventos retira los eventos ya repartidos', () => {
  let S = aps(L.fresh(), ...cfg({ n: 4, events: true }).slice(0, 3));
  S.pl.dealt = [0, 48]; S = L.normalize(S);
  S = ap(S, { tipo: 'eventos', v: false });
  assert.deepEqual(S.pl.dealt, [0]);
});

test('manos en Apuntando: ninguna carta repartida es pendiente; en Sin apuntar también se piden', () => {
  for (const modo of ['apuntando', 'sinApuntar']) {
    const S = repartir(aps(L.fresh(), ...cfg({ n: 3, modo, events: true })));
    assert.equal(S.pl.dealt.length, 9);
    const P = L.cartasPendientes(S.pl), pend = [...P.colores.flatMap(c => c.ids), ...P.eventos.ids];
    assert.ok(S.pl.dealt.every(id => !pend.includes(id)));
    assert.equal(pend.length, 53 - 9);
  }
});

test('infección inicial: cubos, k, repetidas, descarte en orden', () => {
  let S = repartir(aps(L.fresh(), ...cfg()));
  S = ap(S, { tipo: 'hecho' });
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
  let S = repartir(aps(L.fresh(), ...cfg()));
  S = ap(S, { tipo: 'hecho' });
  for (let i = 0; i < 2; i++) S = ap(S, { tipo: 'ciudad', id: S.inf.groups.flat()[0] });
  assert.equal(paso(S).k, 3);
  S = L.drawInfection(S, S.inf.groups.flat()[0]);
  assert.equal(paso(S).k, 4);
});

/* Partida con infección apuntada pero sin montones (ni datos de guía). */
const sinMontones = (ya, epi = 0) => {
  let S = L.fresh();
  for (let i = 0; i < ya; i++) S = L.drawInfection(S, S.inf.groups.flat()[i]);
  S.inf.epi = epi;
  return L.normalize(S);
};

test('infección ya apuntada sin montones: pide solo las que faltan y conserva las apuntadas', () => {
  let S = sinMontones(4);
  const previas = [...S.inf.discard];
  S = repartir(aps(S, ...cfg()));
  assert.equal(paso(S).paso, 'mazo');
  S = ap(S, { tipo: 'hecho' });
  let p = paso(S);
  assert.equal(p.paso, 'infeccionInicial'); assert.equal(p.k, 5); assert.equal(p.cubos, 2);
  for (let i = 0; i < 5; i++) S = ap(S, { tipo: 'ciudad', id: S.inf.groups.flat()[0] });
  p = paso(S);
  assert.equal(p.fase, 'robo'); assert.equal(p.jugador, 0); assert.equal(p.k, 1);
  assert.deepEqual(S.inf.discard.slice(0, 4), previas);
  assert.equal(S.inf.discard.length, 9);
});

test('infección ya apuntada (9 o más, o epidemia): tras el mazo, directo al robo y sin tocar S.inf', () => {
  for (const S0 of [sinMontones(9), sinMontones(0, 1), sinMontones(11)]) {
    let S = repartir(aps(S0, ...cfg()));
    const inf = J(S.inf);
    S = ap(S, { tipo: 'hecho' });
    const p = paso(S);
    assert.equal(p.fase, 'robo'); assert.equal(p.jugador, 0); assert.equal(p.k, 1);
    assert.equal(J(S.inf), inf);
  }
});

test('modo bloqueado con montones creados', () => {
  const S = prepararCompleta();
  assert.equal(J(ap(S, { tipo: 'modo', v: 'sinApuntar' })), J(S));
  assert.equal(S.pl.modo, 'apuntando');
});

test('Deshacer en la preparación: cada respuesta es un paso', () => {
  const j = juego(L.fresh());
  const respuestas = cfg({ n: 3 });
  const mano = () => ({ tipo: 'mano', ids: L.CITIES.map(c => c.id).filter(i => !j.S.pl.dealt.includes(i)).slice(0, 3) });
  const sec = [...respuestas, mano, mano, mano, { tipo: 'hecho' }];
  for (let k = 0; k < 9; k++) sec.push(() => ({ tipo: 'ciudad', id: j.S.inf.groups.flat()[0] }));
  for (const x of sec) {
    const r = typeof x === 'function' ? x() : x;
    const antes = J(paso(j.S)), estado = J(j.S);
    j.resp(r);
    assert.notEqual(J(paso(j.S)), antes);
    j.undo();
    assert.equal(J(paso(j.S)), antes);
    assert.equal(J(j.S), estado);
    j.resp(r);
  }
  assert.equal(paso(j.S).fase, 'robo');
  j.undo();
  assert.equal(paso(j.S).paso, 'infeccionInicial'); assert.equal(paso(j.S).k, 9);
});

/* ---- Partida completa simulada ---- */
for (const modo of ['sinApuntar', 'apuntando']) {
  test(`partida completa simulada (${modo})`, () => {
    const n = 3;
    const j = juego(L.fresh());
    for (const r of cfg({ n, epis: 4, modo, events: false })) j.resp(r);
    j.S = repartir(j.S);
    j.resp({ tipo: 'hecho' });
    for (let k = 0; k < 9; k++) j.resp({ tipo: 'ciudad', id: j.S.inf.groups.flat()[0] });
    assert.equal(paso(j.S).fase, 'robo');

    const sinEpi = new Set(); // en Apuntando, ids de epidemias no existen: se decide por posición
    const epiAl = new Set([1, 2, 30, 40]); // cartas robadas (índice global) que son epidemia
    let robadas = 0, turnos = [], epis = 0, undosHechos = 0;
    const roba = () => {
      const esEpi = epiAl.has(robadas);
      robadas++;
      if (esEpi) {
        const infAntes = j.S.inf.epi;
        j.resp({ tipo: modo === 'sinApuntar' ? 'si' : 'epidemia' });
        assert.equal(paso(j.S).epiPaso, 1);
        j.resp({ tipo: 'hecho' });
        assert.equal(paso(j.S).epiPaso, 2);
        // Deshacer intercalado: vuelve al paso 1 con la tasa anterior y se repite
        if (undosHechos < 2) { const c = clave(paso(j.S)); j.undo(); assert.equal(paso(j.S).epiPaso, 1); j.resp({ tipo: 'hecho' }); assert.equal(clave(paso(j.S)), c); undosHechos++; }
        j.resp({ tipo: 'ciudad', id: j.S.inf.groups[0][0] });
        assert.equal(j.S.inf.epi, infAntes + 1);
        assert.equal(paso(j.S).epiPaso, 3);
        j.resp({ tipo: 'hecho' });
        epis++;
      } else if (modo === 'sinApuntar') j.resp({ tipo: 'no' });
      else {
        const P = L.cartasPendientes(j.S.pl);
        j.resp({ tipo: 'carta', id: P.colores.flatMap(c => c.ids)[0] });
      }
    };
    let guard = 0;
    while (paso(j.S).fase !== 'fin' && guard++ < 400) {
      const p = paso(j.S);
      if (p.fase === 'robo') {
        if (p.k === 1 && (turnos.length === 0 || turnos.at(-1) !== `${p.jugador}`)) turnos.push(`${p.jugador}`);
        roba();
      } else if (p.fase === 'infeccion') {
        assert.equal(p.n, L.infectionRate(j.S.inf.epi));
        const c = clave(p), S0 = J(j.S);
        j.resp({ tipo: 'ciudad', id: topId(j.S) });
        if (turnos.length === 2 && guard % 2 === 0) { j.undo(); assert.equal(clave(paso(j.S)), c); assert.equal(J(j.S), S0); j.resp({ tipo: 'ciudad', id: topId(j.S) }); }
      } else assert.fail('fase inesperada ' + p.fase);
    }
    assert.equal(paso(j.S).paso, 'mazoAgotado');
    assert.equal(epis, 4);
    // rotación: 0,1,2,0,1,2,...
    turnos.forEach((t, i) => assert.equal(t, `${i % n}`));
    assert.ok(turnos.length >= 2 * n);
    assert.equal(sinEpi.size, 0);
    // tras la epidemia en la carta 1 el turno siguió con la 2; no se robó de más
    assert.equal(L.remainingPlayerCards(j.S.pl), 0);
  });
}

test('tasa tras epidemias: N de la infección sube con la casilla', () => {
  let S = prepararCompleta({ modo: 'sinApuntar' });
  const ns = [];
  for (let e = 0; e < 4; e++) {
    S = aps(S, { tipo: 'si' }, { tipo: 'hecho' }, { tipo: 'ciudad', id: S.inf.groups[0][0] }, { tipo: 'hecho' }, { tipo: 'no' });
    ns.push(paso(S).n);
    for (let i = 0; i < ns.at(-1); i++) S = ap(S, { tipo: 'ciudad', id: topId(S) });
    assert.equal(paso(S).fase, 'robo');
  }
  assert.deepEqual(ns, [2, 2, 3, 3]);
});
