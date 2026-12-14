/* Lógica pura del juego (sin DOM). Script clásico: en Node se exporta con
   module.exports; en el navegador se publica en globalThis.Logica.
   Las funciones de acción reciben un estado y devuelven uno nuevo, sin mutar el de entrada. */
(function () {
'use strict';

/* ---------- Catálogo ---------- */
const CITY_DATA = {
  B:['Atlanta','Chicago','Essen','Londres','Madrid','Milán','Montreal','Nueva York','París','San Francisco','San Petersburgo','Washington'],
  Y:['Bogotá','Buenos Aires','Johannesburgo','Kinsasa','Lagos','Lima','Los Ángeles','México','Miami','Santiago','São Paulo','Jartum'],
  K:['Argel','Bagdad','Bombay','Calcuta','Madrás','Delhi','El Cairo','Estambul','Karachi','Moscú','Riad','Teherán'],
  R:['Bangkok','Ho Chi Minh','Hong Kong','Manila','Osaka','Pekín','Seúl','Shanghái','Sídney','Taipéi','Tokio','Yakarta']
};
const EVENTS = ['Puente aéreo','Población resiliente','Subsidio del gobierno','Noche tranquila','Predicción'];
/* Los ids de carta no pueden cambiar (las partidas guardadas los usan): Madrás ordena
   como el antiguo «Chennai» para conservar el id 28. */
const claveId = n => n==='Madrás' ? 'Chennai' : n;
const CITIES = [];
for (const k of ['B','Y','K','R'])
  [...CITY_DATA[k]].sort((a,b)=>claveId(a).localeCompare(claveId(b),'es')).forEach(n=>CITIES.push({id:CITIES.length,name:n,col:k}));
EVENTS.forEach(n=>CITIES.push({id:CITIES.length,name:n,col:'E',ev:true}));
const N_CITIES = 48;
/* Orden de presentación: por color y nombre (eventos por id); distinto del orden por id. */
const COLORES = ['B','Y','K','R','E'];
const ordenVista = (a,b) => {
  const A = CITIES[a], B = CITIES[b];
  if (A.col !== B.col) return COLORES.indexOf(A.col) - COLORES.indexOf(B.col);
  return A.ev ? a-b : A.name.localeCompare(B.name,'es');
};
const RATE = [2,2,2,3,3,4,4];
const HAND = {2:4,3:3,4:2};

const clone = s => JSON.parse(JSON.stringify(s));

/* Usos gastados de cada evento (máx. 2 por partida): Noche tranquila, Predicción y Población resiliente. */
const USOS_MAX = 2;
const usosIniciales = () => ({ noche:0, pred:0, res:0 });
function fresh(){
  return {
    inf:{ groups:[CITIES.filter(c=>!c.ev).map(c=>c.id)], discard:[], removed:[], epi:0, robadas:0, noche:false, usos:usosIniciales() },
    pl:{ players:4, epis:5, events:true, dealt:[], drawn:[], piles:null },
    board:{ outbreaks:0, cures:{ B:'none', Y:'none', K:'none', R:'none' } },
    guia: guiaInicial()
  };
}
/* Datos de la preparación guiada (dentro de la partida, para que Deshacer los recupere). prep = preguntas
   respondidas: 0 jugadores, 1 epidemias, 2 eventos, 3 resumen; PREP_HECHA = resumen confirmado (toca el mazo).
   La app no lleva turnos: no hay más datos de guía. */
const PASOS_PREP = ['jugadores','epidemias','eventos','resumen'];
const PREP_HECHA = PASOS_PREP.length;
function guiaInicial(){ return { prep:0 }; }
/* Partidas de versiones con turnos (guía con nombres, turno, epiPaso…): su prep tenía también el paso «modo»
   (0 jugadores, 1 epidemias, 2 modo, 3 eventos, 4 resumen, 5 hecha). Se traduce a la numeración actual. */
const PREP_ANTIGUA = [0, 1, 2, 2, 3, 4];
function normalizarGuia(g){
  if (!g || typeof g!=='object') return guiaInicial();
  let p = Number.isInteger(g.prep) ? g.prep : 0;
  if ('nombres' in g || 'turno' in g) p = PREP_ANTIGUA[Math.max(0, Math.min(5, p))];
  return { prep: Math.max(0, Math.min(PREP_HECHA, p)) };
}

/* Rellena los campos nuevos que falten (partidas e instantáneas antiguas) sin tocar el resto.
   No muta la entrada. */
const MAX_OUTBREAKS = 8;
const DISEASES = ['B','Y','K','R'];
const CURE_STATES = ['none','cured','eradicated'];
const clampOutbreaks = n => Math.max(0, Math.min(MAX_OUTBREAKS, n));
function normalize(state){
  const S = clone(state), o = S.board && S.board.outbreaks, c = (S.board && S.board.cures) || {};
  const cures = {};
  for (const k of DISEASES) cures[k] = CURE_STATES.includes(c[k]) ? c[k] : 'none';
  S.board = Object.assign({}, S.board, { outbreaks: Number.isInteger(o) ? clampOutbreaks(o) : 0, cures });
  if (S.pl && typeof S.pl === 'object') delete S.pl.modo;   // ya no hay modo Apuntando: siempre sin apuntar
  if (S.inf && typeof S.inf === 'object' && !Number.isInteger(S.inf.robadas)) S.inf.robadas = 0;
  if (S.inf && typeof S.inf === 'object') S.inf.noche = S.inf.noche === true;   // Noche tranquila pendiente
  if (S.inf && typeof S.inf === 'object'){
    const u = S.inf.usos && typeof S.inf.usos === 'object' ? S.inf.usos : {};
    S.inf.usos = {};
    for (const k of ['noche','pred','res']) S.inf.usos[k] = Number.isInteger(u[k]) ? Math.max(0, Math.min(USOS_MAX, u[k])) : 0;
  }
  S.guia = normalizarGuia(S.guia);
  return S;
}

/* Curas: estado 'none' | 'cured' | 'eradicated' por enfermedad. Se puede pasar de cualquiera a cualquiera. */
function setCure(state, disease, value){
  const S = normalize(state);
  if (DISEASES.includes(disease) && CURE_STATES.includes(value)) S.board.cures[disease] = value;
  return S;
}

/* true si las cuatro enfermedades están curadas o erradicadas (erradicada cuenta como curada). */
function allCured(state){
  const c = normalize(state).board.cures;
  return DISEASES.every(k=>c[k]!=='none');
}

/* Sube o baja los brotes (delta +1/-1) acotados a 0..8. Devuelve { state, reachedEight }:
   reachedEight solo es true si este cambio ha pasado de 7 a 8. */
function changeOutbreaks(state, delta){
  const S = normalize(state), prev = S.board.outbreaks;
  S.board.outbreaks = clampOutbreaks(prev + delta);
  return { state: S, reachedEight: prev<MAX_OUTBREAKS && S.board.outbreaks===MAX_OUTBREAKS };
}

/* Casilla de la pista de tasa (0..6), saturada en la última. */
const rateIndex = epi => Math.max(0, Math.min(epi, RATE.length-1));

/* ---------- Infección ---------- */
const infectionRate = epi => RATE[rateIndex(epi)];

function nextProb(inf){
  const gs = inf.groups; let k = infectionRate(inf.epi); const p = {};
  for (let i=gs.length-1; i>=0 && k>0; i--){
    const g = gs[i], q = Math.min(1, k/g.length);
    g.forEach(id=>p[id]=q); k -= g.length;
  }
  return p;
}

/* Resumen de los estratos del mazo de infección, del montón superior al fondo:
   { nombre, cartas, porColor:{B,Y,K,R}, superior }. No muta la entrada. */
function nombreEstrato(i, total){
  if (total===1) return 'Mazo completo';
  if (i===total-1) return 'Montón superior';
  if (i===0) return 'Fondo';
  return 'Intermedio';
}

function resumenEstratos(inf){
  const gs = inf.groups, out = [];
  for (let i=gs.length-1; i>=0; i--){
    const porColor = { B:0, Y:0, K:0, R:0 };
    gs[i].forEach(id=>{ porColor[CITIES[id].col]++; });
    out.push({ nombre: nombreEstrato(i, gs.length), cartas: gs[i].length, porColor, superior: i===gs.length-1 });
  }
  return out;
}

/* Lista de infección: por montón (superior primero, mismos nombres y orden que resumenEstratos),
   sus cartas ordenadas por color y nombre con su probabilidad de salir en el próximo robo
   (la de nextProb; 0 si no sale). Solo las cartas del mazo. No muta la entrada. */
function listaInfeccion(inf){
  const P = nextProb(inf);
  return resumenEstratos(inf).map((e, j) => {
    const g = inf.groups[inf.groups.length-1-j];
    return { nombre: e.nombre, superior: e.superior, g: inf.groups.length-1-j,
      cartas: [...g].sort(ordenVista).map(id => ({ id, col: CITIES[id].col, p: P[id] || 0 })) };
  });
}

/* Filtra el resultado de listaInfeccion por color (sel: 'B'|'Y'|'K'|'R'|'todos'): quita las cartas de otro
   color y omite los montones que se quedan vacíos. Cada montón conserva su índice g (desde el fondo) y
   cada carta su p. Con 'todos' devuelve la lista igual. No muta la entrada. */
function filtrarLista(lista, sel){
  if (sel==='todos') return lista;
  return lista.map(m => ({ ...m, cartas: m.cartas.filter(c => c.col===sel) })).filter(m => m.cartas.length);
}

/* «Próximas infecciones» del Mapa: las cartas que pueden salir en el próximo robo (p > 0 de listaInfeccion, de
   cualquier montón: con el montón superior más corto que la tasa entra también el siguiente) del color sel
   ('B'|'Y'|'K'|'R'|'todos'), ordenadas por p descendente y luego por nombre (es), recortadas a `max` filas. Las de orden conocido
   (ordenConocido, aunque p=0) van siempre delante, por posición, y no se recortan.
   Devuelve { filas:[{id,col,p}], mas } con `mas` = las que no caben. Mazo vacío: { filas:[], mas:0 }.
   No muta la entrada. */
function proximasInfecciones(inf, sel, max=8){
  const ord = ordenConocido(inf), nom = c => CITIES[c.id].name;
  const cartas = listaInfeccion(inf).flatMap(m => m.cartas).filter(c => sel==='todos' || c.col===sel);
  const conocidas = cartas.filter(c => ord[c.id]).sort((a, b) => ord[a.id] - ord[b.id]);
  const resto = cartas.filter(c => !ord[c.id] && c.p > 0)
    .sort((a, b) => b.p - a.p || nom(a).localeCompare(nom(b), 'es'));
  const hueco = Math.max(0, max - conocidas.length);   // las de orden conocido nunca se recortan
  return { filas: [...conocidas, ...resto.slice(0, hueco)], mas: Math.max(0, resto.length - hueco) };
}

/* Tono (0-360, HSL) del indicador de probabilidad: 120 (verde) en la p más baja de la lista, 0 (rojo) en la
   más alta, interpolado en continuo. Si todas valen igual, 60 (ámbar). null si p <= 0 (gris). */
function colorProb(p, pmin, pmax){
  if (!(p > 0)) return null;
  if (!(pmax > pmin)) return 60;
  const t = Math.min(1, Math.max(0, (p - pmin) / (pmax - pmin)));
  return 120 * (1 - t);
}

/* Estado de una ciudad en el mazo de infección: 'top' (montón superior), 'deck' (en el mazo
   pero no arriba), 'discard' o 'removed'. null si la carta no está en el seguimiento. */
function cityState(inf, id){
  if (inf.removed.includes(id)) return 'removed';
  if (inf.discard.includes(id)) return 'discard';
  const gi = inf.groups.findIndex(g=>g.includes(id));
  if (gi<0) return null;
  return gi===inf.groups.length-1 ? 'top' : 'deck';
}

function drawInfection(state, id){
  const S = clone(state), gs = S.inf.groups, gi = gs.findIndex(g=>g.includes(id));
  if (gi<0) return S;
  gs[gi] = gs[gi].filter(x=>x!==id);
  S.inf.discard.push(id);
  S.inf.groups = gs.filter(g=>g.length);
  S.inf.robadas = (S.inf.robadas||0) + 1;
  return S;
}

function removeFromGame(state, id){
  const S = clone(state);
  if (!S.inf.discard.includes(id)) return S;
  S.inf.discard = S.inf.discard.filter(x=>x!==id);
  S.inf.removed.push(id);
  return S;
}

/* Población resiliente: elimina del juego una carta del descarte y gasta un uso (máx. 2). Si no se puede, estado igual. */
function eliminarPorEvento(state, id){
  const S = normalize(state);
  if (S.inf.usos.res >= USOS_MAX || !S.inf.discard.includes(id)) return clone(state);
  const T = removeFromGame(S, id);
  T.inf.usos.res++;
  return T;
}

/* Epidemia: marca el montón de jugadores (si hay) y baraja el descarte encima. */
function epidemic(state, id){
  const S = clone(state), I = S.inf;
  if (S.pl.piles){ const i = currentPile(S.pl); if (i>=0){ S.pl.piles[i].n++; S.pl.piles[i].e = true; } }
  if (id>=0){
    const gi = I.groups.findIndex(g=>g.includes(id));
    if (gi>=0) I.groups[gi] = I.groups[gi].filter(x=>x!==id);
    I.discard.push(id); I.groups = I.groups.filter(g=>g.length);
  }
  if (I.discard.length) I.groups.push(I.discard.slice());
  I.discard = []; I.epi++;
  return S;
}

/* ---------- Jugadores ---------- */
function planPiles(pl){
  const total = N_CITIES + (pl.events?5:0) - HAND[pl.players]*pl.players;
  const base = Math.floor(total/pl.epis), rem = total % pl.epis, cards = [];
  for (let i=0;i<pl.epis;i++) cards.push(base + (i < rem ? 1 : 0)); // los montones mayores, arriba
  return { total, cards };
}

function startPlayerDeck(state){
  const S = clone(state), pl = S.pl, {cards} = planPiles(pl);
  pl.piles = cards.map(c=>({size:c+1,n:0,e:false}));
  pl.drawn = [];
  return S;
}

const currentPile = pl => pl.piles.findIndex(p=>p.n<p.size);
const remainingPlayerCards = pl => pl.piles.reduce((s,p)=>s+p.size-p.n,0);

function probEpidemic(pl, k){
  let none = 1, left = k;
  for (const p of pl.piles){
    const r = p.size-p.n;
    if (r<=0) continue;
    if (left<=0) break;
    const t = Math.min(left,r);
    if (!p.e) none *= (r-t)/r;
    left -= t;
  }
  return 1-none;
}

/* Frase del panel de riesgo (solo texto; la interfaz la pinta). null con el mazo agotado.
   Prioridad: cruce (queda 1 carta en el montón actual y hay otro con cartas) > epidemia ya salida > normal. */
function fraseRiesgo(pl){
  const i = currentPile(pl);
  if (i<0) return null;
  const p = pl.piles[i], r = p.size-p.n;
  const sig = r===1 ? pl.piles.findIndex((q,j)=>j>i && q.size-q.n>0) : -1;
  if (sig>=0) return { tipo:'cruce', texto:`Robas 2 cartas: la última del montón ${i+1} y la primera del montón ${sig+1}.` };
  if (p.e) return { tipo:'salida', texto:`La epidemia del montón ${i+1} ya salió.` };
  return { tipo:'normal', texto: r===1 ? `Robas la única carta que queda en el montón ${i+1}.` : `Robas 2 de las ${r} cartas que quedan en el montón ${i+1}.` };
}

function drawPlayer(state, cardId){
  const S = clone(state), i = S.pl.piles ? currentPile(S.pl) : -1;
  if (i<0) return S;
  S.pl.piles[i].n++;
  if (cardId!=null) S.pl.drawn.push(cardId);
  return S;
}

/* Regla de selección de los filtros de vista (valores 'B'|'Y'|'K'|'R'|'E'|'todos'): uno a la vez;
   pulsar el activo o «todos» vuelve a «todos». */
const siguienteFiltro = (actual, pulsado) => pulsado==='todos' || pulsado===actual ? 'todos' : pulsado;

/* ---------- Preparación guiada ---------- */
/* Cartas de infección ya fuera del mazo (descarte y eliminadas) y si la infección inicial está cumplida
   (9 cartas fuera del mazo o alguna epidemia ya registrada). */
const fueraDelMazo = S => S.inf.discard.length + S.inf.removed.length;
const infeccionInicialHecha = S => fueraDelMazo(S) >= 9 || S.inf.epi > 0;
const cubosInicial = k => k<=3 ? 3 : k<=6 ? 2 : 1;

/* Qué paso toca, derivado solo del estado. fase 'preparacion' (paso jugadores | epidemias | eventos | resumen |
   mazo | infeccionInicial) o 'partida' (configuración terminada: la app no lleva turnos). No muta la entrada. */
function pasoGuia(state){
  const S = normalize(state), g = S.guia, tasa = infectionRate(S.inf.epi);
  const resumen = { players:S.pl.players, epis:S.pl.epis, eventos:!!S.pl.events };
  if (!S.pl.piles){
    const prep = { fase:'preparacion', tasa };
    if (g.prep < PREP_HECHA){
      const paso = PASOS_PREP[g.prep];
      return paso==='resumen' ? { ...prep, paso, resumen } : { ...prep, paso };
    }
    const pp = planPiles(S.pl);
    return { ...prep, paso:'mazo', total:pp.total,
      montones: pp.cards.map((c,i)=>({ numero:i+1, cartas:c, total:c+1 })) };
  }
  if (g.prep >= PREP_HECHA && !infeccionInicialHecha(S)){
    const k = fueraDelMazo(S)+1;
    return { fase:'preparacion', paso:'infeccionInicial', tasa, k, n:9, cubos:cubosInicial(k) };
  }
  return { fase:'partida', paso:'partida', tasa, resumen };
}

/* «Infectar» de Partida: equivale a robar 2 cartas de jugador sin identificarlas; resta siempre 2 del mazo (las
   que queden si hay menos). Con Noche tranquila activa (S.inf.noche) además la consume: apaga la noche y gasta
   un uso. Sin montones devuelve un estado igual. No muta la entrada. */
function infectarRobos(state){
  let S = clone(state);
  if (!S.pl.piles) return S;
  for (let i=0; i<2; i++) S = drawPlayer(S, null);
  if (S.inf.noche!==true) return S;
  S = normalize(S); S.inf.noche = false; S.inf.usos.noche = Math.min(USOS_MAX, S.inf.usos.noche + 1);
  return S;
}

/* ---------- Eventos ---------- */
/* Noche tranquila: activa o cancela el aviso (lo consume el siguiente Infectar). No muta la entrada. */
function alternarNoche(state){
  const S = normalize(state);
  if (!S.inf.noche && S.inf.usos.noche >= USOS_MAX) return S;
  S.inf.noche = !S.inf.noche;
  return S;
}

/* Predicción: las n = min(6, cartas del mazo) cartas de arriba. Devuelve { n, ids, tocables }:
   ids = cartas de los estratos superiores que suman las n (las que pueden estar arriba); tocables = las que aún se
   pueden elegir después de `elegidas` (en orden) sin que la selección deje de poder completarse: de un estrato que las
   n cubren del todo, cualquiera no elegida; del estrato cubierto en parte, solo mientras falten cartas de él. */
const PREDICCION_MAX = 6;
function candidatasPrediccion(inf, elegidas=[]){
  const gs = inf.groups, n = Math.min(PREDICCION_MAX, gs.reduce((s,g)=>s+g.length,0));
  const ids = [], tocables = [];
  let rem = n;
  for (let i=gs.length-1; i>=0 && rem>0; i--){
    const g = gs[i], parcial = g.length>rem, enG = elegidas.filter(id=>g.includes(id)).length;
    for (const id of g){
      ids.push(id);
      if (!elegidas.includes(id) && (!parcial || enG<rem)) tocables.push(id);
    }
    rem -= g.length;
  }
  return { n, ids, tocables };
}

/* Aplica una Predicción: ids son las n cartas de arriba en el orden en que saldrán (ids[0] primero). Si no son
   válidas (ver candidatasPrediccion) devuelve el estado igual. Quita esas cartas de sus estratos, elimina los vacíos
   y pone cada una como estrato de 1 encima, ids[0] arriba del todo. No muta la entrada. */
function prediccion(state, ids){
  const S = normalize(state);
  if (!Array.isArray(ids) || S.inf.usos.pred >= USOS_MAX) return clone(state);
  const { n } = candidatasPrediccion(S.inf);
  if (!n || ids.length!==n) return clone(state);
  for (let i=0; i<n; i++) if (!candidatasPrediccion(S.inf, ids.slice(0,i)).tocables.includes(ids[i])) return clone(state);
  S.inf.usos.pred++;
  S.inf.groups = S.inf.groups.map(g=>g.filter(id=>!ids.includes(id))).filter(g=>g.length);
  for (let i=n-1; i>=0; i--) S.inf.groups.push([ids[i]]);
  return S;
}

/* Cartas de orden conocido: los estratos de 1 carta consecutivos desde lo alto del mazo. Devuelve { id: posición }
   con la posición desde 1 (la que sale primero). No muta la entrada. */
function ordenConocido(inf){
  const out = {}, gs = inf.groups;
  for (let i=gs.length-1, k=1; i>=0 && gs[i].length===1; i--, k++) out[gs[i][0]] = k;
  return out;
}

/* Aplica una respuesta al paso actual de la preparación y devuelve el estado siguiente (sin mutar el de entrada).
   Una respuesta no válida para el paso actual (o fuera de la preparación) devuelve un estado igual al recibido. */
function aplicarGuia(state, r){
  const igual = () => clone(state);
  if (!r || typeof r!=='object') return igual();
  const P = pasoGuia(state);
  if (P.fase!=='preparacion') return igual();
  let S = normalize(state);
  const g = S.guia;
  if (P.paso==='jugadores'){
    if (r.tipo!=='jugadores' || ![2,3,4].includes(r.v)) return igual();
    S.pl.players = r.v; g.prep = 1;
  } else if (P.paso==='epidemias'){
    if (r.tipo!=='epidemias' || ![4,5,6].includes(r.v)) return igual();
    S.pl.epis = r.v; g.prep = 2;
  } else if (P.paso==='eventos'){
    if (r.tipo!=='eventos' || typeof r.v!=='boolean') return igual();
    S.pl.events = r.v; g.prep = 3;
  } else if (P.paso==='resumen'){
    if (r.tipo!=='confirmar') return igual();
    g.prep = PREP_HECHA;
  } else if (P.paso==='mazo'){
    if (r.tipo!=='hecho') return igual();
    S = startPlayerDeck(S);
  } else if (P.paso==='infeccionInicial'){
    if (r.tipo!=='ciudad') return igual();
    const e = cityState(S.inf, r.id);
    if (e!=='top' && e!=='deck') return igual();
    S = drawInfection(S, r.id);
  }
  return normalize(S);
}

const api = { ordenVista, CITIES, N_CITIES, RATE, HAND, EVENTS, MAX_OUTBREAKS, fresh, normalize, changeOutbreaks, setCure, allCured, DISEASES, CURE_STATES, rateIndex, infectionRate, nextProb, resumenEstratos, listaInfeccion, filtrarLista, proximasInfecciones, colorProb, cityState, drawInfection,
  removeFromGame, eliminarPorEvento, USOS_MAX, epidemic, planPiles, startPlayerDeck, currentPile, remainingPlayerCards,
  probEpidemic, fraseRiesgo, drawPlayer, siguienteFiltro, pasoGuia, aplicarGuia, infectarRobos,
  alternarNoche, candidatasPrediccion, prediccion, ordenConocido };

if (typeof module !== 'undefined' && module.exports) module.exports = api;
else globalThis.Logica = api;
})();
