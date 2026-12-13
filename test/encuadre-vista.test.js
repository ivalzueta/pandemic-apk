const test = require('node:test');
const assert = require('node:assert/strict');
const M = require('../mapa.js');
const L = require('../logica.js');

const VISTAS = {
  vertical: [347, 560], apaisado: [570, 250], tableta: [996, 520],
  tabletVertical: [1170, 1650], hoy: [1000, 500]
};
const vistas = Object.entries(VISTAS).map(([n, [a, h]]) => [n, M.vistaDe(a, h), a]);
const EPS = 1e-6;
const POS = Object.fromEntries(M.CITIES.map(c => [c.name, c]));
const porColor = (...cols) => L.CITIES.filter(c => cols.includes(c.col)).map(c => c.name);
const kMin = v => Math.min(1, v.h / M.H);
const cerca = (a, b) => ['k', 'x', 'y'].every(p => Math.abs(a[p] - b[p]) < EPS);
// PRNG determinista
let sem = 7; const rnd = () => (sem = (sem * 16807) % 2147483647) / 2147483647;
const arbitrarios = Array.from({ length: 200 }, () =>
  ({ k: 0.3 + rnd() * 8.7, x: -5000 + rnd() * 10000, y: -5000 + rnd() * 10000 }));

function valido(e, v){
  assert.ok(e.k >= kMin(v) - EPS && e.k <= M.ZOOM_MAX + EPS, 'k fuera de rango');
  for (const [p, tm, tv] of [['x', M.W, v.w], ['y', M.H, v.h]]){
    const tam = e.k * tm;
    if (tam > tv) assert.ok(e[p] <= EPS && e[p] >= tv - tam - EPS, `hueco en ${p}`);
    else assert.ok(Math.abs(e[p] - (tv - tam) / 2) < EPS, `${p} sin centrar`);
  }
}

test('vistaDe', () => {
  assert.deepEqual(M.vistaDe(375, 750), { w: 1000, h: 2000 });
  assert.deepEqual(M.vistaDe(1000, 500), { w: 1000, h: 500 });
});

test('la vista por defecto no cambia el comportamiento', () => {
  const v = { w: 1000, h: 500 };
  for (const e of arbitrarios) assert.deepEqual(M.limitarEncuadre(e), M.limitarEncuadre(e, v));
  assert.deepEqual(M.encuadreMundo(), M.ENCUADRE_INICIAL);
});

for (const [nombre, v] of vistas){
  test(`limitarEncuadre válido e idempotente (${nombre})`, () => {
    for (const e of arbitrarios){
      const r = M.limitarEncuadre(e, v);
      valido(r, v);
      assert.deepEqual(M.limitarEncuadre(r, v), r);
    }
  });

  test(`encuadreMundo (${nombre})`, () => {
    const e = M.encuadreMundo(v);
    valido(e, v);
    assert.ok(Math.abs(e.k - kMin(v)) < EPS);
    for (const c of M.CITIES){
      const x = e.x + e.k * c.x, y = e.y + e.k * c.y;
      assert.ok(x > 0 && x < v.w && y > 0 && y < v.h, c.name);
    }
    if (nombre === 'hoy') assert.deepEqual(e, M.ENCUADRE_INICIAL);
  });

  test(`desplazar, pellizcar y dobleToque (${nombre})`, () => {
    const fijo = e => assert.deepEqual(M.limitarEncuadre(e, v), e);
    let e = M.encuadreMundo(v);
    for (const a of arbitrarios.slice(0, 50)){
      fijo(M.desplazar(a, a.x / 10, a.y / 10, v));
      fijo(M.pellizcar(M.limitarEncuadre(a, v), { x: 300, y: 200 }, { x: 400, y: 250 }, a.k / 3, v));
      fijo(M.dobleToque(M.limitarEncuadre(a, v), { x: v.w / 3, y: v.h / 3 }, v, M.encuadreMundo(v)));
    }
    e = M.limitarEncuadre({ k: M.ZOOM_MAX, x: 0, y: 0 }, v);
    const base = { k: 1.7, x: 12, y: 34 };
    assert.deepEqual(M.dobleToque(e, { x: 10, y: 10 }, v, base), base);
  });

  const reservas = {
    cero: undefined,
    realista: { arriba: 40, izquierda: 52, abajo: 52, derecha: 4 }
  };
  const grupos = {
    B: porColor('B'), Y: porColor('Y'), K: porColor('K'), R: porColor('R'),
    'B+Y': porColor('B', 'Y'), 'K+R': porColor('K', 'R'), 'Y+K+R': porColor('Y', 'K', 'R')
  };
  for (const [rn, rpx] of Object.entries(reservas)){
    const f = rpx ? v.w / [...vistas].find(x => x[0] === nombre)[2] : 0;
    const res = rpx && Object.fromEntries(Object.entries(rpx).map(([l, px]) => [l, px * f]));
    test(`encuadreCiudades contiene los grupos (${nombre}, reserva ${rn})`, () => {
      for (const [g, nombres] of Object.entries(grupos)){
        const e = M.encuadreCiudades(nombres, v, res || undefined);
        valido(e, v);
        const r = res || { arriba: 0, derecha: 0, abajo: 0, izquierda: 0 };
        const m = M.R_ANILLO * e.k;
        for (const n of nombres){
          const x = e.x + e.k * POS[n].x, y = e.y + e.k * POS[n].y;
          const msg = `${g} ${n}`;
          // Un eje solo se exime si k es kMin y el mapa llena justo ese eje: no hay holgura para
          // moverlo y la zona libre no es alcanzable (p. ej. apaisado, azul+amarillo, reserva realista).
          const kMundo = M.encuadreMundo(v).k;
          const exento = h => Math.abs(e.k - kMundo) < EPS && Math.abs(e.k * h - (h === M.H ? v.h : v.w)) < EPS;
          if (!exento(M.W))
            assert.ok(x >= r.izquierda + m - EPS && x <= v.w - r.derecha - m + EPS, `x ${msg}`);
          if (!exento(M.H))
            assert.ok(y >= r.arriba + m - EPS && y <= v.h - r.abajo - m + EPS, `y ${msg}`);
        }
        assert.ok(e.k >= M.encuadreMundo(v).k - EPS);
      }
    });
    test(`encuadreCiudades casos de escala (${nombre}, reserva ${rn})`, () => {
      const mundo = M.encuadreMundo(v);
      assert.deepEqual(M.encuadreCiudades(L.CITIES.map(c => c.name), v, res || undefined), mundo);
      assert.ok(M.ZOOM_ENCUADRE <= M.ZOOM_MAX);
      for (const n of [['Tokio'], ['Nueva York', 'Washington']])
        assert.equal(M.encuadreCiudades(n, v, res || undefined).k, M.ZOOM_ENCUADRE);
      const ext = M.encuadreCiudades(['San Francisco', 'Sídney'], v, res || undefined);
      // Las dos ciudades ocupan 764 de 1000 unidades de ancho: con el margen del anillo sale
      // k ≈ 1,24, entre el del mundo y 1,5 veces ese valor.
      assert.ok(ext.k >= mundo.k - EPS && ext.k < mundo.k * 1.5);
    });
  }
}

test('ejemplo de la spec', () => {
  const v = M.vistaDe(347, 560), n = porColor('R');
  const e = M.encuadreCiudades(n, v);
  assert.deepEqual(M.limitarEncuadre(e, v), e);
  assert.ok(e.k > 1);
});

// Etiquetas: miden en píxeles (no escalan con k), así que el encuadre recibe su tamaño en unidades de vista.
test('encuadreCiudades sin etiqueta no cambia con null ni con undefined', () => {
  for (const [, v] of vistas)
    for (const nombres of Object.values({ a: porColor('B'), b: porColor('K', 'R') })){
      const base = M.encuadreCiudades(nombres, v);
      assert.deepEqual(M.encuadreCiudades(nombres, v, undefined, null), base);
      assert.deepEqual(M.encuadreCiudades(nombres, v, {}, undefined), base);
    }
});

for (const [nombre, v] of vistas.filter(([n]) => n !== 'apaisado')){
  test(`encuadreCiudades deja sitio a las etiquetas (${nombre})`, () => {
    const f = v.w / 375, res = { arriba: 40 * f, izquierda: 52 * f, abajo: 52 * f, derecha: 4 * f };
    const et = { semiancho: 45 * f, alto: 28 * f };
    const kMundo = M.encuadreMundo(v).k;
    for (const nombres of [porColor('B'), porColor('Y'), porColor('K'), porColor('R'), porColor('Y', 'R'), porColor('B', 'Y')]){
      const e = M.encuadreCiudades(nombres, v, res, et);
      valido(e, v);
      assert.ok(e.k <= M.ZOOM_ENCUADRE + EPS);
      if (e.k <= kMundo + EPS) continue;   // a kMin no hay holgura
      for (const n of nombres){
        const x = e.x + e.k * POS[n].x, y = e.y + e.k * POS[n].y;
        // Si el borde del mapa frena el desplazamiento (limitarEncuadre), ese lado no se puede holgar.
        const tope = (p, tam, tv) => Math.abs(e[p]) < EPS || Math.abs(e[p] - (tv - e.k * tam)) < EPS;
        if (!tope('x', M.W, v.w))
          assert.ok(x - et.semiancho >= res.izquierda - EPS && x + et.semiancho <= v.w - res.derecha + EPS, `x ${n}`);
        if (!tope('y', M.H, v.h)){
          assert.ok(y - M.R_ANILLO * e.k >= res.arriba - EPS, `arriba ${n}`);
          assert.ok(y + (M.R_ANILLO + 2) * e.k + et.alto <= v.h - res.abajo + EPS, `etiqueta abajo ${n}`);
        }
      }
    }
  });
}
