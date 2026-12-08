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
  ['Chennai', 13.1, 80.3],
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
const CITIES = GEO.map(([name, lat, lon]) => ({
  name,
  x: Math.round((lon + 180) / 360 * W * 10) / 10,
  y: Math.round((90 - lat) / 180 * H * 10) / 10
}));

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
  ['Teherán','Delhi'], ['Karachi','Bombay'], ['Karachi','Delhi'], ['Bombay','Delhi'], ['Bombay','Chennai'],
  ['Delhi','Chennai'], ['Delhi','Calcuta'], ['Chennai','Calcuta'], ['Chennai','Bangkok'],
  ['Chennai','Yakarta'], ['Calcuta','Bangkok'], ['Calcuta','Hong Kong'], ['Bangkok','Yakarta'],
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

const api = { W, H, CITIES, LINKS, neighbors };

if (typeof module !== 'undefined' && module.exports) module.exports = api;
else globalThis.Mapa = api;
})();
