'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const L = require('../logica.js');

const J = x => JSON.stringify(x);
const total = S => S.inf.groups.flat().length + S.inf.discard.length + S.inf.removed.length;
function invariante(S){
  const ids = [...S.inf.groups.flat(), ...S.inf.discard, ...S.inf.removed];
  assert.equal(ids.length, 48);
  assert.equal(new Set(ids).size, 48);
}
// Ciudades de prueba por nombre para no depender de IDs concretos
const id = n => L.CITIES.find(c => c.name === n).id;

test('catálogo: 48 ciudades por color y nombre, 5 eventos', () => {
  assert.equal(L.N_CITIES, 48);
  assert.equal(L.CITIES.length, 53);
  assert.equal(L.CITIES[0].name, 'Atlanta');
  assert.equal(L.CITIES[0].col, 'B');
  assert.equal(L.CITIES[48].name, 'Puente aéreo');
  assert.deepEqual(L.EVENTS.length, 5);
  assert.deepEqual(L.RATE, [2,2,2,3,3,4,4]);
  assert.deepEqual(L.HAND, {2:4,3:3,4:2});
});

test('fresh: 48 cartas en un estrato, descarte y eliminadas vacíos, epi 0', () => {
  const S = L.fresh();
  assert.equal(S.inf.groups.length, 1);
  assert.equal(S.inf.groups[0].length, 48);
  assert.deepEqual(S.inf.discard, []);
  assert.deepEqual(S.inf.removed, []);
  assert.equal(S.inf.epi, 0);
  assert.equal(S.pl.piles, null);
  invariante(S);
});

test('infectionRate: 2,2,2,3,3,4,4 y satura', () => {
  assert.deepEqual([0,1,2,3,4,5,6].map(L.infectionRate), [2,2,2,3,3,4,4]);
  for (const e of [7,8,20]) assert.equal(L.infectionRate(e), 4);
});

test('nextProb: estado inicial da 2/48 a cada ciudad', () => {
  const P = L.nextProb(L.fresh().inf);
  assert.equal(Object.keys(P).length, 48);
  for (let i = 0; i < 48; i++) assert.equal(P[i], 2/48);
});

test('drawInfection: mueve la carta al descarte; carta ausente no hace nada', () => {
  const S = L.fresh();
  const T = L.drawInfection(S, 5);
  assert.deepEqual(T.inf.discard, [5]);
  assert.equal(T.inf.groups[0].length, 47);
  assert.ok(!T.inf.groups[0].includes(5));
  assert.equal(J(L.drawInfection(T, 5)), J(T));
  invariante(T);
});

test('removeFromGame: del descarte a eliminadas', () => {
  const S = L.drawInfection(L.fresh(), 7);
  const T = L.removeFromGame(S, 7);
  assert.deepEqual(T.inf.discard, []);
  assert.deepEqual(T.inf.removed, [7]);
  assert.equal(J(L.removeFromGame(T, 7)), J(T));
  invariante(T);
});

test('epidemic: tras 3 robos y epidemia, montón superior de 4 al 50 %', () => {
  let S = L.fresh();
  for (const i of [0, 1, 2]) S = L.drawInfection(S, i);
  S = L.epidemic(S, 47);
  assert.equal(S.inf.epi, 1);
  assert.deepEqual(S.inf.discard, []);
  const top = S.inf.groups[S.inf.groups.length - 1];
  assert.equal(top.length, 4);
  assert.deepEqual([...top].sort((a, b) => a - b), [0, 1, 2, 47]);
  const P = L.nextProb(S.inf);
  for (const c of top) assert.equal(P[c], 0.5);
  for (let i = 0; i < 48; i++) if (!top.includes(i)) assert.ok(!P[i]);
  invariante(S);
});

test('epidemic: sin ciudad (-1) con mazo y descarte vacíos solo sube la tasa', () => {
  let S = L.fresh();
  S.inf.groups = []; S.inf.discard = [];
  S = L.epidemic(S, -1);
  assert.equal(S.inf.epi, 1);
  assert.deepEqual(S.inf.groups, []);
});

test('epidemic: marca el montón de jugadores si existe', () => {
  let S = L.startPlayerDeck(L.fresh());
  S = L.epidemic(S, 3);
  assert.equal(S.pl.piles[0].n, 1);
  assert.equal(S.pl.piles[0].e, true);
  assert.equal(L.remainingPlayerCards(S.pl), 49);
});

test('planPiles: 4 jugadores/5 epis/eventos y 2 jugadores/4 epis/eventos', () => {
  const a = L.planPiles({ players: 4, epis: 5, events: true });
  assert.equal(a.total, 45); assert.deepEqual(a.cards, [9,9,9,9,9]);
  const b = L.planPiles({ players: 2, epis: 4, events: true });
  assert.equal(b.total, 45); assert.deepEqual(b.cards, [12,11,11,11]);
  assert.deepEqual(L.planPiles({ players: 3, epis: 6, events: true }).cards, [8,8,7,7,7,7]);
  assert.equal(L.planPiles({ players: 4, epis: 5, events: false }).total, 40);
});

test('startPlayerDeck: 5 montones de 10 con 4 jugadores y 5 epidemias', () => {
  const S = L.startPlayerDeck(L.fresh());
  assert.equal(S.pl.piles.length, 5);
  for (const p of S.pl.piles) assert.deepEqual(p, { size: 10, n: 0, e: false });
  assert.deepEqual(S.pl.drawn, []);
});

test('currentPile y remainingPlayerCards', () => {
  let S = L.startPlayerDeck(L.fresh());
  assert.equal(L.currentPile(S.pl), 0);
  assert.equal(L.remainingPlayerCards(S.pl), 50);
  S = L.drawPlayer(S, null);
  assert.equal(L.remainingPlayerCards(S.pl), 49);
  S.pl.piles[0].n = 10;
  assert.equal(L.currentPile(S.pl), 1);
  S.pl.piles.forEach(p => p.n = p.size);
  assert.equal(L.currentPile(S.pl), -1);
});

test('drawPlayer: descuenta del montón actual, registra carta; agotado no hace nada', () => {
  let S = L.startPlayerDeck(L.fresh());
  S = L.drawPlayer(S, 12);
  assert.equal(S.pl.piles[0].n, 1);
  assert.deepEqual(S.pl.drawn, [12]);
  S = L.drawPlayer(S, null);
  assert.equal(S.pl.piles[0].n, 2);
  assert.deepEqual(S.pl.drawn, [12]);
  S.pl.piles.forEach(p => p.n = p.size);
  assert.equal(J(L.drawPlayer(S, 3)), J(S));
});

test('probEpidemic: 0 si la epidemia salió y no se cruza; 1 si quedan <=k con epidemia oculta', () => {
  const pl = { piles: [{ size: 10, n: 2, e: true }, { size: 10, n: 0, e: false }] };
  assert.equal(L.probEpidemic(pl, 2), 0);
  assert.equal(L.probEpidemic(pl, 1), 0);
  const q = { piles: [{ size: 10, n: 9, e: false }, { size: 10, n: 0, e: false }] };
  assert.equal(L.probEpidemic(q, 1), 1);
  assert.equal(L.probEpidemic(q, 2), 1);
  const r = { piles: [{ size: 10, n: 0, e: false }] };
  assert.equal(L.probEpidemic(r, 1), 1 - 9/10);
});

test('cityState: en fresh() todas las ciudades están en el montón superior', () => {
  const S = L.fresh();
  for (let i = 0; i < 48; i++) assert.equal(L.cityState(S.inf, i), 'top');
});

test('cityState: robada pasa a discard y eliminada a removed', () => {
  const S = L.drawInfection(L.fresh(), 0);
  assert.equal(L.cityState(S.inf, 0), 'discard');
  assert.equal(L.cityState(S.inf, 1), 'top');
  const T = L.removeFromGame(S, 0);
  assert.equal(L.cityState(T.inf, 0), 'removed');
});

test('cityState: tras 3 robos y una epidemia, las ciudades del estrato inferior son deck', () => {
  let S = L.fresh();
  for (const i of [0, 1, 2]) S = L.drawInfection(S, i);
  S = L.epidemic(S, 47);
  for (const i of [0, 1, 2, 47]) assert.equal(L.cityState(S.inf, i), 'top');
  for (let i = 3; i < 47; i++) assert.equal(L.cityState(S.inf, i), 'deck');
});

test('cityState: una ciudad desconocida o un evento no tiene estado (null)', () => {
  const S = L.fresh();
  assert.equal(L.cityState(S.inf, 48), null);
  assert.equal(L.cityState(S.inf, -1), null);
});

test('invariante: secuencia de robos, eliminaciones y epidemias', () => {
  let S = L.fresh();
  const pasos = [
    s => L.drawInfection(s, id('Madrid')),
    s => L.drawInfection(s, id('Tokio')),
    s => L.drawInfection(s, id('Lima')),
    s => L.removeFromGame(s, id('Tokio')),
    s => L.epidemic(s, S0bottom(s)),
    s => L.drawInfection(s, s.inf.groups[s.inf.groups.length - 1][0]),
    s => L.epidemic(s, S0bottom(s)),
    s => L.epidemic(s, -1),
  ];
  function S0bottom(s){ return s.inf.groups[0][0]; }
  for (const f of pasos){ S = f(S); invariante(S); assert.equal(total(S), 48); }
  assert.equal(S.inf.epi, 3);
});

test('ninguna acción muta el estado de entrada', () => {
  const base = L.startPlayerDeck(L.drawInfection(L.drawInfection(L.fresh(), 4), 9));
  const acciones = [
    s => L.drawInfection(s, 10),
    s => L.removeFromGame(s, 4),
    s => L.epidemic(s, 20),
    s => L.epidemic(s, -1),
    s => L.startPlayerDeck(s),
    s => L.drawPlayer(s, 7),
    s => L.drawPlayer(s, null),
  ];
  for (const f of acciones){
    const antes = J(base);
    const out = f(base);
    assert.equal(J(base), antes);
    assert.notEqual(out, base);
  }
});

/* ---------- resumenEstratos ---------- */
const sumaColor = e => e.porColor.B + e.porColor.Y + e.porColor.K + e.porColor.R;

test('resumenEstratos: fresh() es un solo estrato «Mazo completo» con 48 cartas y 12 por color', () => {
  const r = L.resumenEstratos(L.fresh().inf);
  assert.equal(r.length, 1);
  assert.deepEqual(r[0], { nombre: 'Mazo completo', cartas: 48, porColor: { B: 12, Y: 12, K: 12, R: 12 }, superior: true });
});

test('resumenEstratos: tras 3 robos y una epidemia, «Montón superior» (4) y «Fondo» (44), en ese orden', () => {
  let S = L.fresh();
  for (const i of [0, 1, 2]) S = L.drawInfection(S, i);
  S = L.epidemic(S, 47);
  const r = L.resumenEstratos(S.inf);
  assert.deepEqual(r.map(e => [e.nombre, e.cartas, e.superior]), [['Montón superior', 4, true], ['Fondo', 44, false]]);
  for (const e of r) assert.equal(sumaColor(e), e.cartas);
  // 0, 1, 2 son azules (Atlanta, Chicago, Essen) y 47 es rojo (Yakarta)
  assert.deepEqual(r[0].porColor, { B: 3, Y: 0, K: 0, R: 1 });
});

test('resumenEstratos: tras dos epidemias con robos intermedios aparece «Intermedio»', () => {
  let S = L.fresh();
  for (const i of [0, 1, 2]) S = L.drawInfection(S, i);
  S = L.epidemic(S, 47);
  for (const i of [3, 4]) S = L.drawInfection(S, i);
  S = L.epidemic(S, S.inf.groups[0][0]);
  const r = L.resumenEstratos(S.inf);
  assert.deepEqual(r.map(e => e.nombre), ['Montón superior', 'Intermedio', 'Fondo']);
  assert.equal(r.filter(e => e.superior).length, 1);
  assert.equal(r[0].superior, true);
  assert.equal(r.reduce((s, e) => s + e.cartas, 0), S.inf.groups.flat().length);
  for (const e of r) assert.equal(sumaColor(e), e.cartas);
});

test('resumenEstratos: con cuatro estratos solo el primero es Fondo y el último Montón superior', () => {
  const inf = { groups: [[0], [12], [24], [36]], discard: [], removed: [], epi: 3 };
  assert.deepEqual(L.resumenEstratos(inf).map(e => e.nombre), ['Montón superior', 'Intermedio', 'Intermedio', 'Fondo']);
});

test('resumenEstratos: mazo vacío devuelve lista vacía y no muta la entrada', () => {
  const vacio = { groups: [], discard: [], removed: [], epi: 0 };
  assert.deepEqual(L.resumenEstratos(vacio), []);
  const inf = L.epidemic(L.drawInfection(L.fresh(), 5), 20).inf;
  const antes = J(inf);
  L.resumenEstratos(inf);
  assert.equal(J(inf), antes);
});

/* ---------- Marcadores: brotes y pista de tasa ---------- */
const brotes = s => s.board.outbreaks;
const conBrotes = n => { const s = L.fresh(); s.board.outbreaks = n; return s; };

test('brotes: subir desde 0 da 1; bajar desde 0 se queda en 0; subir desde 8 se queda en 8', () => {
  assert.equal(brotes(L.changeOutbreaks(L.fresh(), 1).state), 1);
  assert.equal(brotes(L.changeOutbreaks(L.fresh(), -1).state), 0);
  assert.equal(brotes(L.changeOutbreaks(conBrotes(8), 1).state), 8);
});

test('brotes: reachedEight solo al pasar de 7 a 8, también al volver a subir', () => {
  const a = L.changeOutbreaks(conBrotes(7), 1);
  assert.equal(brotes(a.state), 8); assert.equal(a.reachedEight, true);
  const b = L.changeOutbreaks(a.state, -1);
  assert.equal(brotes(b.state), 7); assert.equal(b.reachedEight, false);
  assert.equal(L.changeOutbreaks(b.state, 1).reachedEight, true);
  const c = L.changeOutbreaks(conBrotes(8), 1);
  assert.equal(brotes(c.state), 8); assert.equal(c.reachedEight, false);
});

test('brotes: no muta el estado de entrada', () => {
  const s = conBrotes(3), copia = JSON.stringify(s);
  L.changeOutbreaks(s, 1);
  assert.equal(JSON.stringify(s), copia);
});

test('rateIndex: 0..8 epidemias da 0,1,2,3,4,5,6,6,6', () => {
  assert.deepEqual([0,1,2,3,4,5,6,7,8].map(L.rateIndex), [0,1,2,3,4,5,6,6,6]);
});

test('normalize: sin el campo nuevo da 0 brotes y conserva inf y pl idénticos', () => {
  const viejo = L.drawInfection(L.fresh(), 3); delete viejo.board;
  const n = L.normalize(viejo);
  assert.equal(brotes(n), 0);
  assert.deepEqual(n.inf, viejo.inf); assert.deepEqual(n.pl, viejo.pl);
  assert.equal(viejo.board, undefined);
});

test('normalize: conserva 5 brotes', () => {
  assert.equal(brotes(L.normalize(conBrotes(5))), 5);
});

/* ---- Curas ---- */
const curas = s => s.board.cures;
const NONE4 = { B:'none', Y:'none', K:'none', R:'none' };

test('curas: el estado inicial es none en las cuatro', () => {
  assert.deepEqual(curas(L.fresh()), NONE4);
});

test('curas: de none a eradicated directamente, y de vuelta a none', () => {
  const a = L.setCure(L.fresh(), 'B', 'eradicated');
  assert.deepEqual(curas(a), { ...NONE4, B:'eradicated' });
  assert.deepEqual(curas(L.setCure(a, 'B', 'none')), NONE4);
});

test('curas: fijar el mismo estado no cambia el estado; no muta la entrada', () => {
  const s = L.setCure(L.fresh(), 'K', 'cured'), copia = JSON.stringify(s);
  assert.deepEqual(L.setCure(s, 'K', 'cured'), s);
  L.setCure(s, 'Y', 'eradicated');
  assert.equal(JSON.stringify(s), copia);
});

test('curas: valores o enfermedades inválidos se ignoran', () => {
  const s = L.fresh();
  assert.deepEqual(L.setCure(s, 'B', 'x'), s);
  assert.deepEqual(L.setCure(s, 'Z', 'cured'), s);
});

test('curas: allCured falso con tres, verdadero con cuatro mezclando cured/eradicated', () => {
  let s = L.fresh();
  assert.equal(L.allCured(s), false);
  s = L.setCure(L.setCure(L.setCure(s, 'B', 'cured'), 'Y', 'eradicated'), 'K', 'cured');
  assert.equal(L.allCured(s), false);
  s = L.setCure(s, 'R', 'eradicated');
  assert.equal(L.allCured(s), true);
});

test('curas: normalize de un estado sin curas da las cuatro en none y conserva brotes, inf y pl', () => {
  const viejo = L.drawInfection(L.fresh(), 3); viejo.board = { outbreaks: 5 };
  const n = L.normalize(viejo);
  assert.deepEqual(curas(n), NONE4);
  assert.equal(brotes(n), 5);
  assert.deepEqual(n.inf, viejo.inf); assert.deepEqual(n.pl, viejo.pl);
  const sinBoard = L.fresh(); delete sinBoard.board;
  assert.deepEqual(curas(L.normalize(sinBoard)), NONE4);
});

test('curas: normalize conserva las existentes y sanea las inválidas', () => {
  const s = L.fresh(); s.board.cures = { B:'cured', K:'eradicated', R:'raro' };
  assert.deepEqual(curas(L.normalize(s)), { B:'cured', Y:'none', K:'eradicated', R:'none' });
});

/* ---------- listaInfeccion ---------- */
function conEpidemia(){
  let S = L.fresh();
  for (const i of [0, 1, 2]) S = L.drawInfection(S, i);
  return L.epidemic(S, 47);
}

test('listaInfeccion: fresh() es un solo montón «Mazo completo» con 48 cartas, IDs 0..47 y p = 2/48', () => {
  const r = L.listaInfeccion(L.fresh().inf);
  assert.equal(r.length, 1);
  assert.equal(r[0].nombre, 'Mazo completo');
  assert.equal(r[0].superior, true);
  assert.deepEqual(r[0].cartas.map(c => c.id).sort((a, b) => a - b), Array.from({ length: 48 }, (_, i) => i));
  assert.ok(r[0].cartas.every(c => c.p === 2/48));
  assert.deepEqual(r[0].cartas[0], { id: 0, col: 'B', p: 2/48 });
});

test('listaInfeccion: tras 3 robos y una epidemia, «Montón superior» (4, p = 0.5) y «Fondo» (44, p = 0)', () => {
  const r = L.listaInfeccion(conEpidemia().inf);
  assert.deepEqual(r.map(m => [m.nombre, m.cartas.length, m.superior]), [['Montón superior', 4, true], ['Fondo', 44, false]]);
  assert.ok(r[0].cartas.every(c => c.p === 0.5));
  assert.ok(r[1].cartas.every(c => c.p === 0));
});

test('listaInfeccion: tras robar 2 de las 4 del montón superior, las 2 restantes tienen p = 1', () => {
  let S = conEpidemia();
  S = L.drawInfection(S, 0); S = L.drawInfection(S, 1);
  const r = L.listaInfeccion(S.inf);
  assert.equal(r[0].cartas.length, 2);
  assert.ok(r[0].cartas.every(c => c.p === 1));
});

test('listaInfeccion: sin descarte ni eliminadas, cada carta una vez y suma igual al mazo', () => {
  let S = conEpidemia();
  S = L.drawInfection(S, 3); S = L.drawInfection(S, 4); S = L.removeFromGame(S, 4);
  const r = L.listaInfeccion(S.inf), ids = r.flatMap(m => m.cartas.map(c => c.id));
  assert.equal(new Set(ids).size, ids.length);
  assert.equal(ids.length, S.inf.groups.flat().length);
  for (const x of [...S.inf.discard, ...S.inf.removed]) assert.ok(!ids.includes(x));
});

test('listaInfeccion: p coincide con nextProb (0 si no está) y cada montón va ordenado por color y nombre', () => {
  let S = conEpidemia();
  for (const i of [5, 6]) S = L.drawInfection(S, i);
  S = L.epidemic(S, S.inf.groups[0][0]);
  const P = L.nextProb(S.inf);
  for (const m of L.listaInfeccion(S.inf)){
    for (const c of m.cartas) assert.equal(c.p, P[c.id] || 0);
    const ids = m.cartas.map(c => c.id);
    assert.deepEqual(ids, [...ids].sort(L.ordenVista));
  }
});

test('listaInfeccion: mismos nombres y orden que resumenEstratos', () => {
  let S = conEpidemia();
  for (const i of [5, 6]) S = L.drawInfection(S, i);
  S = L.epidemic(S, S.inf.groups[0][0]);
  assert.deepEqual(L.listaInfeccion(S.inf).map(m => [m.nombre, m.cartas.length, m.superior]),
    L.resumenEstratos(S.inf).map(e => [e.nombre, e.cartas, e.superior]));
});

test('listaInfeccion: con el mazo vacío devuelve [] y no muta la entrada', () => {
  assert.deepEqual(L.listaInfeccion({ groups: [], discard: [], removed: [], epi: 0 }), []);
  const inf = conEpidemia().inf, antes = J(inf);
  L.listaInfeccion(inf);
  assert.equal(J(inf), antes);
});

/* ---- Modo de juego ---- */
const plModo = (modo, drawn) => ({ players:4, epis:5, events:true, dealt:[1], drawn, piles:null, modo });
test('modo: ausente o inválido se decide por las cartas registradas', () => {
  for (const m of [undefined, null, '', 'otro']){
    assert.equal(L.resolveModo(plModo(m, [7])), 'apuntando');
    assert.equal(L.resolveModo(plModo(m, [])), 'sinApuntar');
  }
  const sinCampo = plModo(undefined, [3]); delete sinCampo.modo;
  assert.equal(L.resolveModo(sinCampo), 'apuntando');
});
test('modo: un valor válido se respeta aunque no cuadre con drawn', () => {
  assert.equal(L.resolveModo(plModo('apuntando', [])), 'apuntando');
  assert.equal(L.resolveModo(plModo('sinApuntar', [7])), 'sinApuntar');
});
test('modo: una partida nueva empieza en sinApuntar', () => {
  assert.equal(L.fresh().pl.modo, 'sinApuntar');
});
test('modo: normalize rellena pl.modo, deja el resto de pl idéntico y no muta', () => {
  const s = L.fresh(); s.pl.drawn = [7,12]; s.pl.dealt = [1,2]; s.pl.piles = [{size:10,n:4,e:true}]; delete s.pl.modo;
  const antes = J(s), pl0 = J(s.pl);
  const n = L.normalize(s);
  assert.equal(J(s), antes);
  assert.equal(n.pl.modo, 'apuntando');
  const { modo, ...resto } = n.pl;
  const { modo:_, ...resto0 } = JSON.parse(pl0);
  assert.equal(J(resto), J(resto0));
  const v = L.fresh(); delete v.pl.modo;
  assert.equal(L.normalize(v).pl.modo, 'sinApuntar');
});
test('modo: normalize no falla sin pl ni con pl incompleto', () => {
  assert.doesNotThrow(() => L.normalize({}));
  assert.equal(L.normalize({}).pl, undefined);
  assert.equal(L.normalize({ pl:{} }).pl.modo, 'sinApuntar');
  assert.equal(L.normalize({ pl:{ drawn:'x' } }).pl.modo, 'sinApuntar');
});

/* ---------- Cartas pendientes ---------- */
const plPend = (o={}) => ({ players:4, epis:5, events:true, dealt:[], drawn:[], piles:null, modo:'apuntando', ...o });
const idsDe = r => [...r.colores.flatMap(g=>g.ids), ...(r.eventos?r.eventos.ids:[])];
test('pendientes: sin mano ni apuntadas quedan 48 ciudades (12 por color) y 5 eventos', () => {
  const r = L.cartasPendientes(plPend());
  assert.deepEqual(r.colores.map(g=>g.quedan), [12,12,12,12]);
  assert.equal(r.eventos.quedan, 5);
  assert.equal(idsDe(r).length, 53);
});
test('pendientes: con events:false eventos es null y quedan 48', () => {
  const r = L.cartasPendientes(plPend({ events:false }));
  assert.equal(r.eventos, null);
  assert.equal(idsDe(r).length, 48);
});
test('pendientes: una carta de dealt o de drawn no está en pendientes', () => {
  const r = L.cartasPendientes(plPend({ dealt:[0,12], drawn:[24,49] }));
  const ids = idsDe(r);
  for (const id of [0,12,24,49]) assert.ok(!ids.includes(id));
  assert.deepEqual(r.colores.map(g=>g.quedan), [11,11,11,12]);
  assert.equal(r.eventos.quedan, 4);
});
test('pendientes: una carta repetida en dealt y drawn solo resta una vez', () => {
  const r = L.cartasPendientes(plPend({ dealt:[3,48], drawn:[3,48] }));
  assert.equal(r.colores[0].quedan, 11);
  assert.equal(r.eventos.quedan, 4);
  assert.equal(idsDe(r).length, 51);
});
test('pendientes: grupos en orden B, Y, K, R; quedan = longitud de ids; eventos fuera de los colores', () => {
  const r = L.cartasPendientes(plPend({ dealt:[5], drawn:[30] }));
  assert.deepEqual(r.colores.map(g=>g.col), ['B','Y','K','R']);
  for (const g of r.colores){
    assert.equal(g.quedan, g.ids.length);
    assert.ok(g.ids.every(id => L.CITIES[id].col===g.col && !L.CITIES[id].ev));
  }
  assert.equal(r.eventos.quedan, r.eventos.ids.length);
  assert.ok(r.eventos.ids.every(id => L.CITIES[id].ev));
});
test('pendientes: dentro de cada color las cartas van ordenadas por nombre', () => {
  const r = L.cartasPendientes(plPend({ dealt:[2] }));
  for (const g of r.colores){
    const n = g.ids.map(id=>L.CITIES[id].name);
    assert.deepEqual(n, [...n].sort((a,b)=>a.localeCompare(b,'es')));
  }
});
test('pendientes: no muta la entrada', () => {
  const pl = plPend({ dealt:[1,2], drawn:[2,50] });
  const antes = J(pl);
  L.cartasPendientes(pl);
  assert.equal(J(pl), antes);
});

test('robar eligiendo carta: baja el montón, saca la carta de pendientes y no muta el original', () => {
  const S0 = L.startPlayerDeck(L.fresh());
  const antes = J(S0);
  const S1 = L.drawPlayer(S0, 12);
  assert.equal(J(S0), antes);
  assert.equal(S1.pl.piles[0].n, S0.pl.piles[0].n + 1);
  const ids = L.cartasPendientes(S1.pl).colores.flatMap(g => g.ids);
  assert.ok(!ids.includes(12));
  assert.equal(ids.length, L.cartasPendientes(S0.pl).colores.flatMap(g => g.ids).length - 1);
});

test('ids de carta fijos: Madrás conserva el id 28 y el resto no se mueve', () => {
  const esperado = ["Atlanta","Chicago","Essen","Londres","Madrid","Milán","Montreal","Nueva York","París","San Francisco","San Petersburgo","Washington","Bogotá","Buenos Aires","Jartum","Johannesburgo","Kinsasa","Lagos","Lima","Los Ángeles","México","Miami","Santiago","São Paulo","Argel","Bagdad","Bombay","Calcuta","Madrás","Delhi","El Cairo","Estambul","Karachi","Moscú","Riad","Teherán","Bangkok","Ho Chi Minh","Hong Kong","Manila","Osaka","Pekín","Seúl","Shanghái","Sídney","Taipéi","Tokio","Yakarta","Puente aéreo","Población resiliente","Subsidio del gobierno","Noche tranquila","Predicción"];
  assert.deepEqual(L.CITIES.map(c=>c.name), esperado);
  assert.equal(L.CITIES[28].name, 'Madrás');
});
test('presentación: Madrás va después de Karachi en la lista de infección', () => {
  const lista = L.listaInfeccion(L.fresh().inf);
  const k = lista[0].cartas.filter(c=>c.col==='K').map(c=>L.CITIES[c.id].name);
  assert.ok(k.indexOf('Madrás') > k.indexOf('Karachi'));
  assert.deepEqual(k, [...k].sort((a,b)=>a.localeCompare(b,'es')));
});

test('siguienteFiltro: un valor a la vez; el activo o «todos» vuelve a todos', () => {
  assert.equal(L.siguienteFiltro('todos', 'B'), 'B');
  assert.equal(L.siguienteFiltro('B', 'R'), 'R');
  assert.equal(L.siguienteFiltro('B', 'B'), 'todos');
  assert.equal(L.siguienteFiltro('K', 'todos'), 'todos');
  assert.equal(L.siguienteFiltro('E', 'E'), 'todos');
  assert.equal(L.siguienteFiltro('todos', 'todos'), 'todos');
});

/* ---------- filtrarLista ---------- */
const SEL = ['B', 'Y', 'K', 'R'];

test('filtrarLista: con epidemia y «R» quedan Yakarta arriba (g = 1) y las 11 rojas del Fondo (g = 0)', () => {
  const r = L.filtrarLista(L.listaInfeccion(conEpidemia().inf), 'R');
  assert.deepEqual(r.map(m => [m.nombre, m.g, m.cartas.length]), [['Montón superior', 1, 1], ['Fondo', 0, 11]]);
  assert.equal(r[0].cartas[0].id, 47);
  assert.ok(r.every(m => m.cartas.every(c => c.col === 'R')));
});

test('filtrarLista: se omite el montón sin cartas del color (epidemia con una azul: «R» deja solo el Fondo)', () => {
  let S = L.fresh();
  for (const i of [0, 1, 2]) S = L.drawInfection(S, i);
  S = L.epidemic(S, 5);
  const r = L.filtrarLista(L.listaInfeccion(S.inf), 'R');
  assert.deepEqual(r.map(m => [m.nombre, m.g, m.cartas.length]), [['Fondo', 0, 12]]);
});

test('filtrarLista: con «B» quedan el montón superior (g = 1, 3 cartas) y el Fondo (g = 0, 9)', () => {
  const r = L.filtrarLista(L.listaInfeccion(conEpidemia().inf), 'B');
  assert.deepEqual(r.map(m => [m.g, m.cartas.length]), [[1, 3], [0, 9]]);
  assert.ok(r.every(m => m.cartas.every(c => c.col === 'B')));
});

test('filtrarLista: conserva la p de cada carta', () => {
  const lista = L.listaInfeccion(conEpidemia().inf);
  const p = new Map(lista.flatMap(m => m.cartas).map(c => [c.id, c.p]));
  for (const sel of SEL) for (const m of L.filtrarLista(lista, sel)) for (const c of m.cartas) assert.equal(c.p, p.get(c.id));
});

test('filtrarLista: «todos» devuelve la lista completa, y listaInfeccion trae g de cada montón', () => {
  const lista = L.listaInfeccion(conEpidemia().inf);
  assert.deepEqual(L.filtrarLista(lista, 'todos'), lista);
  assert.deepEqual(lista.map(m => m.g), [1, 0]);
});

test('filtrarLista: no muta la entrada y un color sin ciudades en el mazo da lista vacía', () => {
  const lista = L.listaInfeccion(conEpidemia().inf), copia = JSON.parse(JSON.stringify(lista));
  for (const sel of [...SEL, 'todos']) L.filtrarLista(lista, sel);
  assert.deepEqual(lista, copia);
  let S = L.fresh();
  for (let i = 0; i < 12; i++) S = L.drawInfection(S, i);
  assert.deepEqual(L.filtrarLista(L.listaInfeccion(S.inf), 'B'), []);
});

test('filtrarPendientes: un color deja solo su grupo y eventos null', () => {
  const P = L.cartasPendientes(plPend({ drawn:[7,12,49] }));
  const r = L.filtrarPendientes(P, 'B');
  assert.deepEqual(r.colores.map(g=>g.col), ['B']);
  assert.equal(r.colores[0].quedan, 11);
  assert.equal(r.eventos, null);
});
test('filtrarPendientes: E deja colores vacío y los eventos como estaban', () => {
  const P = L.cartasPendientes(plPend({ drawn:[7,12,49] }));
  const r = L.filtrarPendientes(P, 'E');
  assert.deepEqual(r.colores, []);
  assert.equal(r.eventos.quedan, 4);
  assert.deepEqual(r.eventos, P.eventos);
});
test('filtrarPendientes: todos es igual a cartasPendientes; sin eventos E no deja cartas; no muta', () => {
  const pl = plPend({ drawn:[7,12,49] });
  const P = L.cartasPendientes(pl);
  const copia = JSON.parse(JSON.stringify(P));
  assert.deepEqual(L.filtrarPendientes(P, 'todos'), L.cartasPendientes(pl));
  for (const s of ['B','Y','K','R','E']) L.filtrarPendientes(P, s);
  assert.deepEqual(P, copia);
  assert.equal(idsDe(L.filtrarPendientes(L.cartasPendientes(plPend({ events:false })), 'E')).length, 0);
});

/* ---------- fraseRiesgo ---------- */
const mazoJ = (...ps) => ({ piles: ps.map(([size, n, e]) => ({ size, n, e })) });

test('fraseRiesgo: caso normal, 2 de las N cartas del montón actual', () => {
  const pl = mazoJ([10, 2, false], [10, 0, false]);
  assert.deepEqual(L.fraseRiesgo(pl), { tipo: 'normal', texto: 'Robas 2 de las 8 cartas que quedan en el montón 1.' });
  const q = mazoJ([10, 10, true], [10, 2, false]);
  assert.equal(L.fraseRiesgo(q).texto, 'Robas 2 de las 8 cartas que quedan en el montón 2.');
});

test('fraseRiesgo: singular con una sola carta en el último montón', () => {
  const pl = mazoJ([10, 10, true], [10, 9, false]);
  assert.deepEqual(L.fraseRiesgo(pl), { tipo: 'normal', texto: 'Robas la única carta que queda en el montón 2.' });
});

test('fraseRiesgo: epidemia del montón actual ya salida', () => {
  const pl = mazoJ([10, 3, true], [10, 0, false]);
  assert.deepEqual(L.fraseRiesgo(pl), { tipo: 'salida', texto: 'La epidemia del montón 1 ya salió.' });
});

test('fraseRiesgo: el robo cruza de un montón al siguiente', () => {
  const pl = mazoJ([10, 9, false], [10, 0, false]);
  assert.deepEqual(L.fraseRiesgo(pl), { tipo: 'cruce', texto: 'Robas 2 cartas: la última del montón 1 y la primera del montón 2.' });
});

test('fraseRiesgo: el cruce gana aunque la epidemia del montón actual ya haya salido', () => {
  const pl = mazoJ([10, 9, true], [10, 0, false]);
  assert.equal(L.fraseRiesgo(pl).texto, 'Robas 2 cartas: la última del montón 1 y la primera del montón 2.');
});

test('fraseRiesgo: mazo agotado devuelve null', () => {
  assert.equal(L.fraseRiesgo(mazoJ([10, 10, true], [10, 10, true])), null);
});

test('colorProb: verde (120) en la p mínima, rojo (0) en la máxima, continuo en medio', () => {
  assert.equal(L.colorProb(0.1, 0.1, 0.5), 120);
  assert.equal(L.colorProb(0.5, 0.1, 0.5), 0);
  assert.ok(Math.abs(L.colorProb(0.3, 0.1, 0.5) - 60) < 1e-9);
  assert.ok(L.colorProb(0.2, 0.1, 0.5) > L.colorProb(0.4, 0.1, 0.5));
});

test('colorProb: todas iguales da ámbar (60); p = 0 da null; fuera de rango se acota', () => {
  assert.equal(L.colorProb(0.25, 0.25, 0.25), 60);
  assert.equal(L.colorProb(0, 0, 0.5), null);
  assert.equal(L.colorProb(0.9, 0.1, 0.5), 0);
  assert.equal(L.colorProb(0.05, 0.1, 0.5), 120);
});

/* ---------- proximasInfecciones (lista «Próximas infecciones» del Mapa) ---------- */
const nom = c => L.CITIES[c.id].name;
const porNombre = (a, b) => a.localeCompare(b, 'es');
const sinCartas = { groups: [], discard: [], removed: [], epi: 0 };

test('proximasInfecciones: mazo recién empezado, 8 filas por nombre con p = 2/48 y «y 40 más»', () => {
  const inf = L.fresh().inf, r = L.proximasInfecciones(inf, 'todos');
  assert.equal(r.filas.length, 8);
  assert.equal(r.mas, 40);
  assert.ok(r.filas.every(c => c.p === 2/48));
  assert.deepEqual(r.filas.map(nom), L.listaInfeccion(inf)[0].cartas.map(nom).sort(porNombre).slice(0, 8));
});

test('proximasInfecciones: las filas son cartas {id, col, p} del montón superior, ordenadas por nombre', () => {
  const r = L.proximasInfecciones(conEpidemia().inf, 'todos');
  assert.equal(r.filas.length, 4);
  assert.equal(r.mas, 0);
  assert.ok(r.filas.every(c => c.p === 0.5 && c.col === L.CITIES[c.id].col));
  const n = r.filas.map(nom);
  assert.deepEqual(n, [...n].sort(porNombre));
});

test('proximasInfecciones: con 9 cartas, 8 filas y «y 1 más»; con 8, sin «más»', () => {
  const r9 = L.proximasInfecciones({ ...sinCartas, groups: [[...Array(9).keys()]] }, 'todos');
  assert.deepEqual([r9.filas.length, r9.mas], [8, 1]);
  const r8 = L.proximasInfecciones({ ...sinCartas, groups: [[...Array(8).keys()]] }, 'todos');
  assert.deepEqual([r8.filas.length, r8.mas], [8, 0]);
});

test('proximasInfecciones: con filtro solo las del color; «más» cuenta las de ese color', () => {
  const r = L.proximasInfecciones(L.fresh().inf, 'R');
  assert.equal(r.filas.length, 8);
  assert.equal(r.mas, 4);
  assert.ok(r.filas.every(c => c.col === 'R'));
});

test('proximasInfecciones: sin cartas del color con p > 0 la lista queda vacía (montón de abajo con p = 0)', () => {
  const inf = { ...sinCartas, epi: 1, groups: [[id('Bangkok'), id('Manila')], [id('Atlanta'), id('Chicago')]] };
  assert.deepEqual(L.proximasInfecciones(inf, 'R'), { filas: [], mas: 0 });
  assert.deepEqual(L.proximasInfecciones(inf, 'B').filas.map(nom), ['Atlanta', 'Chicago']);
});

test('proximasInfecciones: cruce, superior [Atlanta] y siguiente de 3 con tasa 2: Atlanta 100 % y las otras al 33 %', () => {
  const inf = { ...sinCartas, groups: [[id('Bangkok'), id('Manila'), id('Chicago')], [id('Atlanta')]] };
  const r = L.proximasInfecciones(inf, 'todos');
  assert.deepEqual(r.filas.map(nom), ['Atlanta', 'Bangkok', 'Chicago', 'Manila']);
  assert.deepEqual(r.filas.map(c => c.p), [1, 1/3, 1/3, 1/3]);
  assert.equal(r.mas, 0);
});

test('proximasInfecciones: cruce con filtro Rojo cuenta las de ambos montones (Bangkok y Manila, no vacío)', () => {
  const inf = { ...sinCartas, groups: [[id('Bangkok'), id('Manila'), id('Chicago')], [id('Atlanta')]] };
  assert.deepEqual(L.proximasInfecciones(inf, 'R').filas.map(nom), ['Bangkok', 'Manila']);
});

test('proximasInfecciones: cruce 43 + 1 con tasa 2: Madrid 100 % y 7 filas de 2,33 %, «y 36 más»', () => {
  const todos = [...Array(48).keys()], madrid = id('Madrid'), r0 = todos.filter(i => i !== madrid).slice(0, 43);
  const inf = { ...sinCartas, groups: [r0, [madrid]] };
  const r = L.proximasInfecciones(inf, 'todos');
  assert.equal(nom(r.filas[0]), 'Madrid'); assert.equal(r.filas[0].p, 1);
  assert.equal(r.filas.length, 8);
  assert.equal(r.mas, 36);
});

test('proximasInfecciones: mazo vacío da lista vacía, el máximo es configurable y no muta la entrada', () => {
  assert.deepEqual(L.proximasInfecciones(sinCartas, 'todos'), { filas: [], mas: 0 });
  const inf = L.fresh().inf, antes = J(inf);
  const r = L.proximasInfecciones(inf, 'todos', 3);
  assert.deepEqual([r.filas.length, r.mas], [3, 45]);
  assert.equal(J(inf), antes);
});

test('proximasInfecciones: las de orden conocido salen siempre delante, por posición, aunque p=0, y no se recortan', () => {
  const inf = { ...sinCartas, groups: [[...Array(20).keys()].slice(3), [2], [1], [0]], epi: 0 };
  const r = L.proximasInfecciones(inf, 'todos', 2);
  assert.deepEqual(r.filas.slice(0, 3).map(c => c.id), [0, 1, 2]);
  assert.equal(r.filas.length, 3);
  assert.equal(r.filas[2].p, 0);
  assert.equal(r.mas, 0);   // el resto del mazo tiene p=0 y no se lista
});
