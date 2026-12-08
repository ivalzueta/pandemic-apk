'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const M = require('../mapa.js');

/* Encuadre del mapa: {k, x, y} = escala y desplazamiento en unidades del mapa (1000 x 500).
   El punto del mapa (mx, my) se ve en (x + k*mx, y + k*my). */
const near = (v, e) => {
  for (const c of ['k', 'x', 'y']) assert.ok(Math.abs(v[c] - e[c]) < 1e-9, `${c}: ${v[c]} != ${e[c]}`);
};

test('encuadre: el inicial es 1x sin desplazamiento', () => {
  near(M.ENCUADRE_INICIAL, { k: 1, x: 0, y: 0 });
});

test('encuadre: la escala se limita entre 1x y 4x', () => {
  near(M.limitarEncuadre({ k: 9, x: 0, y: 0 }), { k: 4, x: 0, y: 0 });
  near(M.limitarEncuadre({ k: 0.3, x: 0, y: 0 }), { k: 1, x: 0, y: 0 });
});

test('encuadre: el desplazamiento no deja espacio vacío en ningún borde', () => {
  // A 2x el mapa mide 2000 x 1000: x entre -1000 y 0, y entre -500 y 0.
  near(M.limitarEncuadre({ k: 2, x: 50, y: 30 }), { k: 2, x: 0, y: 0 });
  near(M.limitarEncuadre({ k: 2, x: -5000, y: -5000 }), { k: 2, x: -1000, y: -500 });
  near(M.limitarEncuadre({ k: 2, x: -300, y: -200 }), { k: 2, x: -300, y: -200 });
  // A 1x no se puede desplazar.
  near(M.limitarEncuadre({ k: 1, x: -40, y: 25 }), { k: 1, x: 0, y: 0 });
});

test('encuadre: desplazar mueve el mapa y se detiene en el borde', () => {
  near(M.desplazar({ k: 2, x: -500, y: -250 }, 100, -50), { k: 2, x: -400, y: -300 });
  near(M.desplazar({ k: 2, x: -500, y: -250 }, 900, 900), { k: 2, x: 0, y: 0 });
});

test('encuadre: pellizcar sin mover los dedos mantiene fijo el punto entre ellos', () => {
  // Pellizco x2 sobre (500, 250) desde 1x: ese punto sigue en (500, 250).
  near(M.pellizcar(M.ENCUADRE_INICIAL, { x: 500, y: 250 }, { x: 500, y: 250 }, 2), { k: 2, x: -500, y: -250 });
});

test('encuadre: pellizcar no pasa de 4x ni baja de 1x', () => {
  const v = M.pellizcar({ k: 3, x: -1000, y: -500 }, { x: 500, y: 250 }, { x: 500, y: 250 }, 10);
  assert.equal(v.k, 4);
  near(M.pellizcar({ k: 2, x: -200, y: -100 }, { x: 100, y: 100 }, { x: 100, y: 100 }, 0.1), { k: 1, x: 0, y: 0 });
});

test('encuadre: el punto entre los dedos sigue a los dedos cuando se mueven', () => {
  // Desde 2x en (-500,-250), el punto del mapa bajo (500,250) es (500,250). Sin cambiar
  // la escala y moviendo los dedos 40 a la izquierda, el mapa se desplaza 40.
  near(M.pellizcar({ k: 2, x: -500, y: -250 }, { x: 500, y: 250 }, { x: 460, y: 250 }, 1), { k: 2, x: -540, y: -250 });
});

test('encuadre: doble toque acerca x2 y centra el punto tocado', () => {
  // Tocar (500, 250) a 1x: a 2x ese punto queda en el centro.
  near(M.dobleToque(M.ENCUADRE_INICIAL, { x: 500, y: 250 }), { k: 2, x: -500, y: -250 });
  // Tocar (400, 200) a 1x: punto del mapa (400,200) al centro (500,250) a 2x.
  near(M.dobleToque(M.ENCUADRE_INICIAL, { x: 400, y: 200 }), { k: 2, x: -300, y: -150 });
});

test('encuadre: doble toque cerca de un borde centra lo que puede sin salirse', () => {
  near(M.dobleToque(M.ENCUADRE_INICIAL, { x: 10, y: 10 }), { k: 2, x: 0, y: 0 });
});

test('encuadre: dobles toques 1x -> 2x -> 4x -> 1x', () => {
  const p = { x: 500, y: 250 };
  const v2 = M.dobleToque(M.ENCUADRE_INICIAL, p);
  const v4 = M.dobleToque(v2, p);
  assert.equal(v2.k, 2);
  assert.equal(v4.k, 4);
  near(M.dobleToque(v4, p), { k: 1, x: 0, y: 0 });
});

test('encuadre: doble toque desde una escala intermedia no pasa de 4x', () => {
  assert.equal(M.dobleToque({ k: 3, x: -1000, y: -500 }, { x: 500, y: 250 }).k, 4);
});

/* Legibilidad por zoom: área táctil y ciudad más cercana al toque. */
const PX = 347 / 1000;   // píxeles por unidad a 1x en un móvil de 375 px
const at = name => M.CITIES.find(c => c.name === name);
// Punto del contenedor donde se ve la ciudad con el encuadre v.
const vista = (v, c) => ({ x: v.x + v.k * c.x, y: v.y + v.k * c.y });

test('área táctil: a 1x es el anillo y con zoom mide al menos 44 px en pantalla', () => {
  assert.equal(M.radioTactil(1, PX), M.R_ANILLO);
  for (const k of [2, 3, 4]) assert.ok(2 * M.radioTactil(k, PX) * PX * k >= 44, `k=${k}`);
  assert.ok(M.radioTactil(4, 10) >= M.R_ANILLO);   // nunca menor que el anillo
});

test('toque: gana la ciudad cuyo centro está más cerca, aunque las áreas se solapen', () => {
  // A 4x centrado en Europa: tocar el centro de cada ciudad registra esa ciudad.
  const c0 = at('París');
  const v = M.limitarEncuadre({ k: 4, x: 500 - 4 * c0.x, y: 250 - 4 * c0.y });
  const r = M.radioTactil(4, PX);
  for (const n of ['París', 'Londres', 'Essen', 'Madrid', 'Milán'])
    assert.equal(M.ciudadMasCercana(v, vista(v, at(n)), r), n, n);
});

test('toque: sudeste asiático a 4x, Hong Kong frente a Taipéi y Manila', () => {
  const c0 = at('Hong Kong');
  const v = M.limitarEncuadre({ k: 4, x: 500 - 4 * c0.x, y: 250 - 4 * c0.y });
  const r = M.radioTactil(4, PX);
  for (const n of ['Hong Kong', 'Taipéi', 'Manila', 'Ho Chi Minh', 'Shanghái'])
    assert.equal(M.ciudadMasCercana(v, vista(v, at(n)), r), n, n);
});

test('toque: fuera del radio no hay ciudad', () => {
  const v = M.ENCUADRE_INICIAL, sola = [{ name: 'A', x: 100, y: 100 }];
  assert.equal(M.ciudadMasCercana(v, { x: 500, y: 10 }, M.R_ANILLO), null);
  assert.equal(M.ciudadMasCercana(v, { x: 117, y: 100 }, M.R_ANILLO, sola), null);
  assert.equal(M.ciudadMasCercana(v, { x: 115, y: 100 }, M.R_ANILLO, sola), 'A');
});
