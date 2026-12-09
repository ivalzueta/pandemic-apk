/* Datos del mapa del tablero original (sin DOM ni dibujo). Script clásico: en Node se
   exporta con module.exports; en el navegador se publica en globalThis.Mapa.
   Las ciudades se identifican por su nombre exacto en el catálogo de logica.js. */
(function () {
'use strict';

/* Sistema de coordenadas del mapa: viewBox 0 0 W H, proyección equirectangular aproximada. */
const W = 1000, H = 500;

/* [nombre, latitud, longitud] -> posición x,y en el mapa. */
const GEO = [
  ['Atlanta', 33.7, -84.4],
  ['Chicago', 41.9, -87.6],
  ['Essen', 51.5, 7.0],
  ['Londres', 51.5, -0.1],
  ['Madrid', 40.4, -3.7],
  ['Milán', 45.5, 9.2],
  ['Montreal', 45.5, -73.6],
  ['Nueva York', 40.7, -74.0],
  ['París', 48.9, 2.4],
  ['San Francisco', 37.8, -122.4],
  ['San Petersburgo', 59.9, 30.3],
  ['Washington', 38.9, -77.0],
  ['Bogotá', 4.7, -74.1],
  ['Buenos Aires', -34.6, -58.4],
  ['Johannesburgo', -26.2, 28.0],
  ['Kinsasa', -4.3, 15.3],
  ['Lagos', 6.5, 3.4],
  ['Lima', -12.0, -77.0],
  ['Los Ángeles', 34.1, -118.2],
  ['México', 19.4, -99.1],
  ['Miami', 25.8, -80.2],
  ['Santiago', -33.4, -70.7],
  ['São Paulo', -23.5, -46.6],
  ['Jartum', 15.5, 32.5],
  ['Argel', 36.8, 3.1],
  ['Bagdad', 33.3, 44.4],
  ['Bombay', 19.1, 72.9],
  ['Calcuta', 22.6, 88.4],
  ['Madrás', 13.1, 80.3],
  ['Delhi', 28.6, 77.2],
  ['El Cairo', 30.0, 31.2],
  ['Estambul', 41.0, 29.0],
  ['Karachi', 24.9, 67.0],
  ['Moscú', 55.8, 37.6],
  ['Riad', 24.7, 46.7],
  ['Teherán', 35.7, 51.4],
  ['Bangkok', 13.8, 100.5],
  ['Ho Chi Minh', 10.8, 106.7],
  ['Hong Kong', 22.3, 114.2],
  ['Manila', 14.6, 121.0],
  ['Osaka', 34.7, 135.5],
  ['Pekín', 39.9, 116.4],
  ['Seúl', 37.6, 127.0],
  ['Shanghái', 31.2, 121.5],
  ['Sídney', -33.9, 151.2],
  ['Taipéi', 25.0, 121.5],
  ['Tokio', 35.7, 139.7],
  ['Yakarta', -6.2, 106.8]
];
/* Pequeños desplazamientos [dx, dy] (en unidades del mapa) sobre la posición geográfica,
   para que las ciudades muy juntas (Nueva York–Washington, Londres–París, Osaka–Tokio...)
   queden a 26 unidades o más y se distingan a 1x en un móvil. */
const NUDGE = {
  'Atlanta':[-5,3], 'Chicago':[-2,-1], 'Essen':[3,-5], 'Londres':[-4,-9], 'Madrid':[-5,2],
  'Milán':[6,3], 'Montreal':[-1,-6], 'Nueva York':[13,5], 'París':[-1,8], 'San Francisco':[-4,-4],
  'San Petersburgo':[-2,-1], 'Washington':[-6,-1], 'Los Ángeles':[4,4], 'Miami':[1,1],
  'Argel':[2,1], 'Bagdad':[-3,0], 'Bombay':[1,1], 'Madrás':[1,1], 'Karachi':[-2,-2], 'Moscú':[2,1],
  'Riad':[0,1], 'Teherán':[3,-1], 'Bangkok':[-3,-2], 'Ho Chi Minh':[3,2], 'Hong Kong':[-2,0],
  'Manila':[-1,2], 'Osaka':[-5,6], 'Pekín':[-1,-3], 'Seúl':[0,-5], 'Shanghái':[-3,-3],
  'Taipéi':[5,5], 'Tokio':[7,-4]
};
const CITIES = GEO.map(([name, lat, lon]) => {
  const [dx, dy] = NUDGE[name] || [0, 0];
  return {
    name,
    x: Math.round(((lon + 180) / 360 * W + dx) * 10) / 10,
    y: Math.round(((90 - lat) / 180 * H + dy) * 10) / 10
  };
});

/* Conexiones del tablero, cada una una sola vez. Las envolventes (cruzan el borde del
   Pacífico) van como {a, b, wrap:true}. */
const RAW_LINKS = [
  {a:'San Francisco', b:'Tokio', wrap:true}, {a:'San Francisco', b:'Manila', wrap:true},
  ['San Francisco','Los Ángeles'], ['San Francisco','Chicago'], ['Chicago','Los Ángeles'],
  ['Chicago','México'], ['Chicago','Atlanta'], ['Chicago','Montreal'], ['Montreal','Nueva York'],
  ['Montreal','Washington'], ['Nueva York','Washington'], ['Nueva York','Londres'], ['Nueva York','Madrid'],
  ['Washington','Atlanta'], ['Washington','Miami'], ['Atlanta','Miami'], ['Londres','Madrid'],
  ['Londres','París'], ['Londres','Essen'], ['Madrid','París'], ['Madrid','Argel'], ['Madrid','São Paulo'],
  ['París','Argel'], ['París','Milán'], ['París','Essen'], ['Essen','Milán'], ['Essen','San Petersburgo'],
  ['Milán','Estambul'], ['San Petersburgo','Estambul'], ['San Petersburgo','Moscú'], ['Los Ángeles','México'],
  {a:'Los Ángeles', b:'Sídney', wrap:true}, ['México','Miami'], ['México','Bogotá'], ['México','Lima'],
  ['Miami','Bogotá'], ['Bogotá','Lima'], ['Bogotá','Buenos Aires'], ['Bogotá','São Paulo'],
  ['Lima','Santiago'], ['Buenos Aires','São Paulo'], ['São Paulo','Lagos'], ['Lagos','Kinsasa'],
  ['Lagos','Jartum'], ['Kinsasa','Jartum'], ['Kinsasa','Johannesburgo'], ['Johannesburgo','Jartum'],
  ['Jartum','El Cairo'], ['Argel','Estambul'], ['Argel','El Cairo'], ['El Cairo','Estambul'],
  ['El Cairo','Bagdad'], ['El Cairo','Riad'], ['Estambul','Moscú'], ['Estambul','Bagdad'], ['Moscú','Teherán'],
  ['Bagdad','Riad'], ['Bagdad','Karachi'], ['Bagdad','Teherán'], ['Riad','Karachi'], ['Teherán','Karachi'],
  ['Teherán','Delhi'], ['Karachi','Bombay'], ['Karachi','Delhi'], ['Bombay','Delhi'], ['Bombay','Madrás'],
  ['Delhi','Madrás'], ['Delhi','Calcuta'], ['Madrás','Calcuta'], ['Madrás','Bangkok'],
  ['Madrás','Yakarta'], ['Calcuta','Bangkok'], ['Calcuta','Hong Kong'], ['Bangkok','Yakarta'],
  ['Bangkok','Ho Chi Minh'], ['Bangkok','Hong Kong'], ['Yakarta','Ho Chi Minh'], ['Yakarta','Sídney'],
  ['Ho Chi Minh','Hong Kong'], ['Ho Chi Minh','Manila'], ['Hong Kong','Manila'], ['Hong Kong','Taipéi'],
  ['Hong Kong','Shanghái'], ['Shanghái','Pekín'], ['Shanghái','Seúl'], ['Shanghái','Tokio'],
  ['Shanghái','Taipéi'], ['Pekín','Seúl'], ['Seúl','Tokio'], ['Tokio','Osaka'], ['Osaka','Taipéi'],
  ['Taipéi','Manila'], ['Manila','Sídney'],
];
const LINKS = RAW_LINKS.map(l => Array.isArray(l) ? { a: l[0], b: l[1], wrap: false } : l);

/* Vecinos de una ciudad (las conexiones valen en ambos sentidos). */
function neighbors(name){
  const out = [];
  for (const l of LINKS){
    if (l.a === name) out.push(l.b);
    else if (l.b === name) out.push(l.a);
  }
  return out;
}

/* Tramos rectos {x1,y1,x2,y2} con los que se dibuja una conexión. Una normal es un tramo
   entre sus dos ciudades. Una envolvente son dos: cada ciudad sale hacia el borde del Pacífico
   (la de América por la izquierda, la de Asia u Oceanía por la derecha) y ambos tramos tocan
   el borde a la misma altura, como si el mapa se repitiera a cada lado. */
const POS = Object.fromEntries(CITIES.map(c => [c.name, c]));
function segments(link){
  const a = POS[link.a], b = POS[link.b];
  if (!link.wrap) return [{ x1: a.x, y1: a.y, x2: b.x, y2: b.y }];
  const [oeste, este] = a.x < b.x ? [a, b] : [b, a];   // oeste: América; este: Asia/Oceanía
  const t = (W - este.x) / (oeste.x + W - este.x);
  const y = este.y + t * (oeste.y - este.y);
  const borde = c => c === oeste ? 0 : W;
  return [
    { x1: a.x, y1: a.y, x2: borde(a), y2: y },
    { x1: b.x, y1: b.y, x2: borde(b), y2: y }
  ];
}

/* Encuadre del mapa (zoom y desplazamiento), solo de vista. Es {k, x, y}: escala y
   desplazamiento en unidades del mapa; el punto (mx, my) del mapa se ve en (x + k*mx, y + k*my).
   La vista {w, h} es el tamaño del contenedor en unidades; por defecto, el propio mapa (2:1).
   Si el mapa escalado es mayor que la vista en un eje no queda hueco en el borde; si es menor, se centra. */
const ZOOM_MIN = 1, ZOOM_MAX = 4;
const ENCUADRE_INICIAL = Object.freeze({ k: 1, x: 0, y: 0 });
const VISTA_MAPA = Object.freeze({ w: W, h: H });
const entre = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
/* Vista de un contenedor de anchoPx x altoPx: siempre W unidades de ancho. */
function vistaDe(anchoPx, altoPx){ return { w: W, h: W * altoPx / anchoPx }; }
/* Escala mínima: el mundo entero cabe en la vista. */
const kMin = vista => Math.min(vista.w / W, vista.h / H);
const eje = (pos, k, tamMapa, tamVista) =>
  k * tamMapa <= tamVista ? (tamVista - k * tamMapa) / 2 : entre(pos, tamVista - k * tamMapa, 0);
function limitarEncuadre(v, vista = VISTA_MAPA){
  const k = entre(v.k, kMin(vista), ZOOM_MAX);
  return { k, x: eje(v.x, k, W, vista.w), y: eje(v.y, k, H, vista.h) };
}
function desplazar(v, dx, dy, vista = VISTA_MAPA){
  return limitarEncuadre({ k: v.k, x: v.x + dx, y: v.y + dy }, vista);
}
/* Pellizco: el punto del mapa que estaba bajo `desde` (centro de los dedos al empezar, con el
   encuadre v0) pasa a verse bajo `hasta` (centro actual), con la escala multiplicada por `factor`. */
function pellizcar(v0, desde, hasta, factor, vista = VISTA_MAPA){
  const k = entre(v0.k * factor, kMin(vista), ZOOM_MAX);
  const mx = (desde.x - v0.x) / v0.k, my = (desde.y - v0.y) / v0.k;
  return limitarEncuadre({ k, x: hasta.x - mx * k, y: hasta.y - my * k }, vista);
}
/* Doble toque: acerca x2 (hasta 4x) y lleva el punto tocado al centro de la vista; a 4x vuelve a `base`. */
function dobleToque(v, p, vista = VISTA_MAPA, base = ENCUADRE_INICIAL){
  if (v.k >= ZOOM_MAX - 1e-6) return { ...base };
  const k = Math.min(ZOOM_MAX, v.k * 2);
  const mx = (p.x - v.x) / v.k, my = (p.y - v.y) / v.k;
  return limitarEncuadre({ k, x: vista.w / 2 - mx * k, y: vista.h / 2 - my * k }, vista);
}

/* El mundo entero, a la escala mínima y centrado. */
function encuadreMundo(vista = VISTA_MAPA){
  return limitarEncuadre({ k: kMin(vista), x: 0, y: 0 }, vista);
}

/* Encuadre que contiene los centros de las ciudades `nombres` en la zona libre de la vista (la vista
   menos `reserva` por lado, en unidades de vista), con margen para el anillo (R_ANILLO·k) y, debajo,
   para el nombre y el porcentaje. k entre kMin(vista) y ZOOM_ENCUADRE.
   `etiqueta` (opcional, unidades de vista) = { semiancho, alto }: medidas de la etiqueta visible más
   ancha y de la más alta. Las etiquetas miden en píxeles, no escalan con k: cuelgan (R_ANILLO + 2)·k
   bajo el centro y ocupan `alto`; el margen lateral es al menos `semiancho`. Sin `etiqueta`, se usa
   el margen fijo MARGEN_ETIQUETA debajo y nada extra a los lados. */
const ZOOM_ENCUADRE = 3;
const MARGEN_LADO = 8, MARGEN_ETIQUETA = 30, DESNIVEL_ETIQUETA = 2;
function encuadreCiudades(nombres, vista = VISTA_MAPA, reserva = {}, etiqueta = null){
  const pos = nombres.map(n => CITIES.find(c => c.name === n)).filter(Boolean);
  if (!pos.length || CITIES.every(c => nombres.includes(c.name))) return encuadreMundo(vista);
  const r = { arriba: 0, derecha: 0, abajo: 0, izquierda: 0, ...reserva };
  const xs = pos.map(c => c.x), ys = pos.map(c => c.y);
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  const libreW = vista.w - r.izquierda - r.derecha, libreH = vista.h - r.arriba - r.abajo;
  const dx = x1 - x0, dy = y1 - y0, et = etiqueta;
  const extraH = 2 * MARGEN_LADO;
  let kx = (libreW - extraH) / (dx + 2 * R_ANILLO), ky, mAbajoK;
  if (et){
    if (dx > 0) kx = Math.min(kx, (libreW - extraH - 2 * et.semiancho) / dx);
    ky = (libreH - extraH - et.alto) / (dy + 2 * R_ANILLO + DESNIVEL_ETIQUETA);
    mAbajoK = k => (R_ANILLO + DESNIVEL_ETIQUETA) * k + et.alto + MARGEN_LADO;
  } else {
    ky = (libreH - extraH - MARGEN_ETIQUETA) / (dy + 2 * R_ANILLO);
    mAbajoK = k => R_ANILLO * k + MARGEN_LADO + MARGEN_ETIQUETA;
  }
  const k = entre(Math.min(kx, ky), kMin(vista), ZOOM_ENCUADRE);
  const m = R_ANILLO * k + MARGEN_LADO;
  const mLado = et ? Math.max(R_ANILLO * k, et.semiancho) + MARGEN_LADO : m;
  const mAbajo = mAbajoK(k);
  const x = r.izquierda + mLado + (libreW - 2 * mLado - k * dx) / 2 - k * x0;
  const y = r.arriba + m + (libreH - m - mAbajo - k * dy) / 2 - k * y0;
  return limitarEncuadre({ k, x, y }, vista);
}

/* Legibilidad por zoom y área táctil. A partir de ZOOM_ETIQUETAS se ven nombre y porcentaje.
   El área táctil de una ciudad tiene R_ANILLO unidades de radio y, con zoom, crece lo justo para
   medir TACTIL_PX en pantalla (diámetro). Las áreas vecinas se solapan: manda el centro más cercano. */
const ZOOM_ETIQUETAS = 2, R_ANILLO = 16, TACTIL_PX = 46;
/* Radio del área táctil en unidades del mapa. pxPorUnidad: píxeles de pantalla por unidad a 1x. */
function radioTactil(k, pxPorUnidad){
  if (k < ZOOM_ETIQUETAS) return R_ANILLO;
  return Math.max(R_ANILLO, TACTIL_PX / 2 / (pxPorUnidad * k));
}
/* Nombre de la ciudad cuyo centro está más cerca del punto `p` (unidades del contenedor, como
   en `encuadre`), dentro de `radio` unidades del mapa; null si ninguna llega. */
function ciudadMasCercana(v, p, radio, ciudades = CITIES){
  const mx = (p.x - v.x) / v.k, my = (p.y - v.y) / v.k;
  let mejor = null, dMin = radio;
  for (const c of ciudades){
    const d = Math.hypot(c.x - mx, c.y - my);
    if (d <= dMin){ mejor = c.name; dMin = d; }
  }
  return mejor;
}

const api = { W, H, CITIES, LINKS, neighbors, segments,
  ZOOM_MIN, ZOOM_MAX, ZOOM_ENCUADRE, ENCUADRE_INICIAL, vistaDe, encuadreMundo, encuadreCiudades, limitarEncuadre, desplazar, pellizcar, dobleToque,
  ZOOM_ETIQUETAS, R_ANILLO, TACTIL_PX, radioTactil, ciudadMasCercana };

if (typeof module !== 'undefined' && module.exports) module.exports = api;
else globalThis.Mapa = api;
})();
