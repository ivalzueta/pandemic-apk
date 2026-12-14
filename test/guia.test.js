'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const L = require('../logica.js');

const J = x => JSON.stringify(x);
const NOMBRES = ['Ana', 'Beto', 'Carla', 'Dani'];

/* Partida en curso (con montones y datos de guía): el turno es del jugador 0. */
function partida({ modo = 'sinApuntar', nombres = NOMBRES, epi = 0 } = {}) {
  let S = L.fresh();
  S.pl.players = nombres.length; S.pl.modo = modo;
  S = L.startPlayerDeck(S);
  S.inf.epi = epi;
  S.guia = { nombres: [...nombres], turno: 0, pl0: 0, inf0: 0, epiPaso: 0 };
  return L.normalize(S);
}
const ap = (S, r) => L.aplicarGuia(S, r);
const aps = (S, ...rs) => rs.reduce(ap, S);
const paso = L.pasoGuia;
const topId = S => L.listaGuiaInfeccion(S.inf, 'todos').probables[0].id;
const infectar = (S, n) => { for (let i = 0; i < n; i++) S = ap(S, { tipo: 'ciudad', id: topId(S) }); return S; };
const turnoSinEpidemia = S => {
  const enInfeccion = aps(S, { tipo: 'no' }, { tipo: 'no' });
  return infectar(enInfeccion, paso(enInfeccion).n);
};
const clave = p => J([p.fase, p.paso, p.jugador, p.k, p.epiPaso]);

/* Simula H de index.html: instantáneas JSON antes de cada respuesta. */
function juego(S) {
  const j = { S, H: [] };
  j.resp = r => { j.H.push(J(j.S)); j.S = L.aplicarGuia(j.S, r); return j; };
  j.undo = () => { j.S = L.normalize(JSON.parse(j.H.pop())); return j; };
  return j;
}

test('API exportada y sin mutar la entrada', () => {
  for (const f of ['pasoGuia', 'aplicarGuia', 'listaGuiaInfeccion']) assert.equal(typeof L[f], 'function');
  const S = partida({ modo: 'apuntando' });
  const antes = J(S);
  paso(S); ap(S, { tipo: 'carta', id: 3 }); ap(S, { tipo: 'si' }); L.listaGuiaInfeccion(S.inf, 'R');
  assert.equal(J(S), antes);
});

test('rotación con 2, 3 y 4 jugadores: 0, 1, …, n-1, 0', () => {
  for (const n of [2, 3, 4]) {
    let S = partida({ nombres: NOMBRES.slice(0, n) });
    const vistos = [];
    for (let t = 0; t < n + 1; t++) {
      const p = paso(S);
      assert.equal(p.fase, 'robo'); assert.equal(p.k, 1);
      assert.equal(p.nombre, NOMBRES[p.jugador]);
      vistos.push(p.jugador);
      S = turnoSinEpidemia(S);
    }
    assert.deepEqual(vistos, [...Array(n).keys(), 0]);
  }
});

test('robo Sin apuntar: dos «no» llevan a infección 1 de N; respuestas del otro modo no cambian nada', () => {
  const S0 = partida();
  const antes = S0.pl.piles[0].n;
  assert.equal(J(ap(S0, { tipo: 'epidemia' })), J(S0));
  assert.equal(J(ap(S0, { tipo: 'carta', id: 5 })), J(S0));
  assert.equal(J(ap(S0, { tipo: 'ciudad', id: 5 })), J(S0));
  const S1 = ap(S0, { tipo: 'no' });
  assert.equal(paso(S1).k, 2);
  const S2 = ap(S1, { tipo: 'no' });
  const p = paso(S2);
  assert.equal(p.fase, 'infeccion'); assert.equal(p.k, 1); assert.equal(p.n, 2);
  assert.equal(S2.pl.piles[0].n, antes + 2);
});

test('robo Apuntando: carta pendiente se apunta; repartida o ya salida no; si/no no valen', () => {
  let S = partida({ modo: 'apuntando' });
  S.pl.dealt = [1]; S = L.normalize(S);
  assert.equal(J(ap(S, { tipo: 'no' })), J(S));
  assert.equal(J(ap(S, { tipo: 'si' })), J(S));
  assert.equal(J(ap(S, { tipo: 'carta', id: 1 })), J(S));
  assert.equal(J(ap(S, { tipo: 'carta', id: 99 })), J(S));
  const S1 = ap(S, { tipo: 'carta', id: 7 });
  assert.deepEqual(S1.pl.drawn, [7]);
  assert.equal(paso(S1).k, 2);
  assert.equal(J(ap(S1, { tipo: 'carta', id: 7 })), J(S1));
  const S2 = ap(S1, { tipo: 'carta', id: 50 }); // un evento
  assert.equal(paso(S2).fase, 'infeccion');
});

test('epidemia en la carta 1: pasos 1-2-3 y vuelta al robo carta 2', () => {
  const S0 = partida();
  const S1 = ap(S0, { tipo: 'si' });
  let p = paso(S1);
  assert.equal(p.fase, 'epidemia'); assert.equal(p.epiPaso, 1);
  assert.equal(p.tasaAntes, 2); assert.equal(p.tasaDespues, 2);
  assert.equal(J(S1.inf), J(S0.inf)); assert.equal(J(S1.pl), J(S0.pl));
  const S2 = ap(S1, { tipo: 'hecho' });
  assert.equal(paso(S2).epiPaso, 2);
  assert.equal(J(ap(S2, { tipo: 'hecho' })), J(S2));
  const id = S2.inf.groups[0][0];
  const S3 = ap(S2, { tipo: 'ciudad', id });
  p = paso(S3);
  assert.equal(p.epiPaso, 3);
  assert.equal(S3.inf.epi, 1);
  assert.equal(L.cityState(S3.inf, id), 'top');
  assert.equal(S3.pl.piles[0].e, true);
  const S4 = ap(S3, { tipo: 'hecho' });
  p = paso(S4);
  assert.equal(p.fase, 'robo'); assert.equal(p.k, 2);
});

test('epidemia en la carta 2 (Apuntando): después, infección con la tasa nueva', () => {
  let S = partida({ modo: 'apuntando', epi: 2 });
  S = aps(S, { tipo: 'carta', id: 3 }, { tipo: 'epidemia' }, { tipo: 'hecho' });
  assert.equal(paso(S).tasaAntes, 2); assert.equal(paso(S).tasaDespues, 3);
  S = aps(S, { tipo: 'ciudad', id: S.inf.groups[0][0] }, { tipo: 'hecho' });
  const p = paso(S);
  assert.equal(p.fase, 'infeccion'); assert.equal(p.n, 3); assert.equal(p.k, 1);
});

test('dos epidemias en el mismo turno', () => {
  let S = partida();
  for (let i = 0; i < 2; i++) {
    S = aps(S, { tipo: 'si' });
    assert.equal(paso(S).epiPaso, 1);
    S = ap(S, { tipo: 'hecho' });
    assert.equal(paso(S).epiPaso, 2);
    S = ap(S, { tipo: 'ciudad', id: S.inf.groups[0][0] });
    assert.equal(paso(S).epiPaso, 3);
    S = ap(S, { tipo: 'hecho' });
  }
  assert.equal(S.inf.epi, 2);
  assert.equal(paso(S).fase, 'infeccion');
});

test('paso 2 con una ciudad que no está en el fondo: no cambia', () => {
  let S = partida();
  S.inf.groups = [[...Array(40).keys()], [40, 41, 42, 43, 44, 45, 46, 47]];
  S = aps(S, { tipo: 'si' }, { tipo: 'hecho' });
  assert.equal(J(ap(S, { tipo: 'ciudad', id: 45 })), J(S));
  assert.equal(J(ap(S, { tipo: 'ciudad', id: -1 })), J(S));
  assert.equal(paso(ap(S, { tipo: 'ciudad', id: 3 })).epiPaso, 3);
});

test('paso 2 con el mazo vacío acepta id -1', () => {
  let S = partida();
  S.inf.groups = []; S.inf.discard = [...Array(48).keys()];
  S = aps(S, { tipo: 'si' }, { tipo: 'hecho' }, { tipo: 'ciudad', id: -1 });
  assert.equal(paso(S).epiPaso, 3);
  assert.equal(S.inf.epi, 1);
});

test('infección: N = tasa en las 7 casillas; k sube; descarte o eliminada no cuentan', () => {
  const esperado = [2, 2, 2, 3, 3, 4, 4];
  for (let epi = 0; epi < 7; epi++) {
    let S = partida({ epi });
    const quitada = S.inf.groups[0][0];
    S.inf.groups[0] = S.inf.groups[0].filter(x => x !== quitada); S.inf.removed.push(quitada);
    S = aps(S, { tipo: 'no' }, { tipo: 'no' });
    assert.equal(paso(S).n, esperado[epi]);
    assert.equal(J(ap(S, { tipo: 'ciudad', id: quitada })), J(S));
    assert.equal(J(ap(S, { tipo: 'ciudad', id: 99 })), J(S));
    let usada;
    for (let k = 1; k <= esperado[epi]; k++) {
      const p = paso(S);
      assert.equal(p.fase, 'infeccion'); assert.equal(p.k, k);
      if (usada !== undefined) assert.equal(J(ap(S, { tipo: 'ciudad', id: usada })), J(S));
      usada = topId(S);
      S = ap(S, { tipo: 'ciudad', id: usada });
    }
    assert.equal(paso(S).fase, 'robo'); assert.equal(paso(S).jugador, 1);
  }
});

test('infección: acepta ciudades del mazo fuera del montón superior', () => {
  let S = partida();
  S.inf.groups = [[10, 11], [12, 13, 14]];
  S = aps(S, { tipo: 'no' }, { tipo: 'no' });
  assert.equal(paso(ap(S, { tipo: 'ciudad', id: 10 })).k, 2);
});

test('mazo agotado: sin respuestas', () => {
  let S = partida();
  S.pl.piles.forEach(p => { p.n = p.size; });
  S.guia.pl0 = S.pl.piles.reduce((t, p) => t + p.size, 0); // el turno empieza con el mazo ya robado
  const p = paso(S);
  assert.equal(p.fase, 'fin'); assert.equal(p.paso, 'mazoAgotado');
  for (const r of [{ tipo: 'no' }, { tipo: 'si' }, { tipo: 'hecho' }, { tipo: 'ciudad', id: 3 }, { tipo: 'carta', id: 3 }, { tipo: 'epidemia' }])
    assert.equal(J(ap(S, r)), J(S));
});

test('Deshacer por instantáneas en cada fase', () => {
  const j = juego(partida({ epi: 3 }));
  const pasos = [{ tipo: 'no' }, { tipo: 'si' }, { tipo: 'hecho' }, { tipo: 'ciudad', id: j.S.inf.groups[0][0] }, { tipo: 'hecho' }];
  const claves = [];
  for (const r of pasos) {
    claves.push(clave(paso(j.S)));
    const epiAntes = j.S.inf.epi;
    j.resp(r);
    assert.notEqual(clave(paso(j.S)), claves.at(-1));
    j.undo();
    assert.equal(clave(paso(j.S)), claves.at(-1));
    assert.equal(j.S.inf.epi, epiAntes);
    j.resp(r);
  }
  // en medio de la infección
  assert.equal(paso(j.S).fase, 'infeccion');
  const k1 = clave(paso(j.S));
  j.resp({ tipo: 'ciudad', id: topId(j.S) });
  const k2 = clave(paso(j.S));
  j.undo(); assert.equal(clave(paso(j.S)), k1);
  j.resp({ tipo: 'ciudad', id: topId(j.S) });
  assert.equal(clave(paso(j.S)), k2);
  // hasta la última infección: cambio de turno y vuelta
  const n = paso(j.S).n;
  for (let i = paso(j.S).k; i <= n; i++) {
    const antes = clave(paso(j.S));
    j.resp({ tipo: 'ciudad', id: topId(j.S) });
    if (i === n) {
      assert.equal(paso(j.S).jugador, 1);
      j.undo();
      assert.equal(clave(paso(j.S)), antes);
      assert.equal(paso(j.S).jugador, 0);
    }
  }
});

test('Deshacer desde el paso 2 y 3 deja epi en su valor previo', () => {
  const j = juego(partida({ epi: 1 }));
  j.resp({ tipo: 'si' }).resp({ tipo: 'hecho' }).resp({ tipo: 'ciudad', id: j.S.inf.groups[0][0] });
  assert.equal(j.S.inf.epi, 2);
  j.undo(); assert.equal(j.S.inf.epi, 1); assert.equal(paso(j.S).epiPaso, 2);
  j.undo(); assert.equal(j.S.inf.epi, 1); assert.equal(paso(j.S).epiPaso, 1);
});

test('registros fuera de la guía cuentan para el turno', () => {
  // robo carta 1 + drawPlayer
  let S = L.drawPlayer(partida(), null);
  assert.equal(paso(S).fase, 'robo'); assert.equal(paso(S).k, 2);
  // robo carta 1 + epidemic externa
  S = L.epidemic(partida(), partida().inf.groups[0][0]);
  assert.equal(paso(S).fase, 'robo'); assert.equal(paso(S).k, 2);
  // infección 1 de 3, una externa, otra por la guía
  S = partida({ epi: 3 });
  S = aps(S, { tipo: 'no' }, { tipo: 'no' });
  S = ap(S, { tipo: 'ciudad', id: topId(S) });
  assert.equal(paso(S).k, 2);
  const antes = J(S);
  S = L.drawInfection(S, topId(S));
  assert.equal(J(S) === antes, false);
  assert.equal(paso(S).k, 3);
  S = ap(S, { tipo: 'ciudad', id: topId(S) });
  assert.equal(paso(S).fase, 'robo'); assert.equal(paso(S).jugador, 1);
  // todas las ciudades con drawInfection
  S = partida({ epi: 3 });
  S = aps(S, { tipo: 'no' }, { tipo: 'no' });
  for (let i = 0; i < 3; i++) S = L.drawInfection(S, topId(S));
  let p = paso(S);
  assert.equal(p.fase, 'robo'); assert.equal(p.k, 1); assert.equal(p.jugador, 1);
  S = aps(S, { tipo: 'no' }, { tipo: 'no' });
  p = paso(S);
  assert.equal(p.fase, 'infeccion'); assert.equal(p.jugador, 1); assert.equal(p.n, 3); assert.equal(p.k, 1);
  S = infectar(S, 3);
  assert.equal(paso(S).jugador, 2); assert.equal(paso(S).k, 1);
});

test('Deshacer de un registro externo', () => {
  let S = aps(partida(), { tipo: 'no' }, { tipo: 'no' });
  const snap = J(S), antes = clave(paso(S));
  S = L.drawInfection(S, topId(S));
  assert.notEqual(clave(paso(S)), antes);
  S = L.normalize(JSON.parse(snap));
  assert.equal(clave(paso(S)), antes);
});

const todas = [...Array(48).keys()];
const viejo = drawn => ({
  inf: { groups: [todas.slice(5), [0, 1, 2]], discard: [3], removed: [4], epi: 1 },
  pl: { players: 4, epis: 5, events: true, dealt: [], drawn, piles: [{ size: 10, n: 4, e: true }, { size: 10, n: 0, e: false }, { size: 10, n: 0, e: false }, { size: 10, n: 0, e: false }, { size: 10, n: 0, e: false }] },
  board: { outbreaks: 2, cures: { B: 'cured', Y: 'none', K: 'none', R: 'none' } }
});

test('partida antigua (A y B): nombres, quién empieza y robo', () => {
  for (const [drawn, modo] of [[[], 'sinApuntar'], [[7, 12, 49], 'apuntando']]) {
    const S0 = L.normalize(viejo(drawn));
    let p = paso(S0);
    assert.equal(p.fase, 'antigua'); assert.equal(p.paso, 'nombres');
    assert.equal(J(ap(S0, { tipo: 'nombres', nombres: ['A', 'B', 'C'] })), J(S0));
    assert.equal(J(ap(S0, { tipo: 'empieza', jugador: 0 })), J(S0));
    const S1 = ap(S0, { tipo: 'nombres', nombres: NOMBRES });
    p = paso(S1);
    assert.equal(p.fase, 'antigua'); assert.equal(p.paso, 'quienEmpieza');
    assert.equal(J(ap(S1, { tipo: 'empieza', jugador: 4 })), J(S1));
    assert.equal(J(ap(S1, { tipo: 'nombres', nombres: NOMBRES })), J(S1));
    const S2 = ap(S1, { tipo: 'empieza', jugador: 2 });
    p = paso(S2);
    assert.equal(p.fase, 'robo'); assert.equal(p.jugador, 2); assert.equal(p.k, 1); assert.equal(p.nombre, 'Carla');
    assert.equal(J(S2.inf), J(L.normalize(viejo(drawn)).inf));
    assert.equal(J(S2.pl), J(S0.pl));
    assert.equal(J(S2.board), J(S0.board));
    assert.equal(L.resolveModo(S2.pl), modo);
    // la guía sigue: un robo cuenta desde ahora, no los 4 del montón
    const S3 = modo === 'sinApuntar' ? ap(S2, { tipo: 'no' }) : ap(S2, { tipo: 'carta', id: 20 });
    assert.equal(paso(S3).k, 2);
  }
});

test('nombres vacíos se guardan como «Jugador N»; el resto recortado', () => {
  const S = ap(L.normalize(viejo([])), { tipo: 'nombres', nombres: ['Ana', '', '  ', ' Luis '] });
  assert.deepEqual(S.guia.nombres, ['Ana', 'Jugador 2', 'Jugador 3', 'Luis']);
});

test('normalize: añade guia y robadas; no cambia lo completo; fresh es estable', () => {
  const S = L.normalize(viejo([]));
  assert.deepEqual(S.guia, { nombres: null, turno: null, pl0: 0, inf0: 0, epiPaso: 0, prep: 0 });
  assert.equal(S.inf.robadas, 0);
  const P = partida();
  P.guia = { nombres: ['x', 'y'], turno: 1, pl0: 6, inf0: 5, epiPaso: 2, prep: 0 };
  assert.equal(J(L.normalize(P)), J(P));
  const f = L.fresh();
  assert.equal(f.guia.nombres, null);
  assert.equal(J(L.normalize(f)), J(f));
});

test('drawInfection cuenta robadas solo si la carta está en el mazo', () => {
  const S = L.drawInfection(L.fresh(), 3);
  assert.equal(S.inf.robadas, 1);
  assert.equal(L.drawInfection(S, 3).inf.robadas, 1);
});

test('sin montones y sin datos de guía: preparación', () => {
  const p = paso(L.fresh());
  assert.equal(p.fase, 'preparacion');
  assert.equal(p.jugador, null);
});

test('listaGuiaInfeccion: probables por p desc y nombre; resto por nombre; sin descarte ni eliminadas; filtro', () => {
  let S = L.fresh();
  S.inf.removed = [4]; S.inf.groups[0] = S.inf.groups[0].filter(x => x !== 4);
  S = L.drawInfection(L.drawInfection(L.drawInfection(S, 10), 20), 30);
  S = L.epidemic(S, S.inf.groups[0][0]); // descarte barajado encima: montón superior de 4
  S = L.drawInfection(S, 20); // una del superior al descarte: quedan 3
  const inf = S.inf, P = L.nextProb(inf), nom = i => L.CITIES[i].name;
  const { probables, resto } = L.listaGuiaInfeccion(inf, 'todos');
  const enMazo = inf.groups.flat();
  assert.equal(probables.length + resto.length, enMazo.length);
  assert.ok(probables.length > 0 && resto.length > 0);
  assert.ok(probables.every(c => c.p > 0 && c.p === P[c.id]));
  assert.ok(resto.every(c => c.p === 0));
  for (let i = 1; i < probables.length; i++) {
    const a = probables[i - 1], b = probables[i];
    assert.ok(a.p > b.p || (a.p === b.p && nom(a.id).localeCompare(nom(b.id), 'es') <= 0));
  }
  for (let i = 1; i < resto.length; i++) assert.ok(nom(resto[i - 1].id).localeCompare(nom(resto[i].id), 'es') <= 0);
  const ids = [...probables, ...resto].map(c => c.id);
  assert.ok(ids.every(i => enMazo.includes(i)));
  assert.ok(![...inf.discard, ...inf.removed].some(i => ids.includes(i)));
  const R = L.listaGuiaInfeccion(inf, 'R');
  assert.ok([...R.probables, ...R.resto].every(c => c.col === 'R'));
  assert.equal(R.probables.length + R.resto.length, enMazo.filter(i => L.CITIES[i].col === 'R').length);
});

test('infectarRobos: resta 2 cartas del mazo en cualquier modo, o las que queden', () => {
  const total = x => x.pl.piles.reduce((a, p) => a + p.n, 0);
  for (const modo of ['sinApuntar', 'apuntando']) {
    const S = partida({ modo }), t = L.infectarRobos(S);
    assert.equal(total(t) - total(S), 2);
    assert.equal(t.pl.drawn.length, S.pl.drawn.length);
    assert.equal(L.pasoGuia(t).fase, 'infeccion');
  }
  const u = L.infectarRobos(L.aplicarGuia(partida(), { tipo: 'no' }));
  assert.equal(L.pasoGuia(u).fase, 'infeccion');
  const sin = L.fresh();
  assert.equal(J(L.infectarRobos(sin)), J(sin));
});

test('preparación: sinApuntar salta de resumen a mazo; apuntando pasa por mano', () => {
  const base = modo => aps(L.fresh(),
    { tipo: 'jugadores', nombres: NOMBRES }, { tipo: 'epidemias', v: 5 },
    { tipo: 'modo', v: modo }, { tipo: 'eventos', v: true });
  assert.equal(paso(base('sinApuntar')).paso, 'resumen');
  const sin = ap(base('sinApuntar'), { tipo: 'confirmar' });
  assert.equal(paso(sin).paso, 'mazo');
  assert.equal(paso(sin).total, L.planPiles(sin.pl).total);
  const con = ap(base('apuntando'), { tipo: 'confirmar' });
  assert.equal(paso(con).paso, 'mano');
});
