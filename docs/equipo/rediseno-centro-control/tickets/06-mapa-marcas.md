# 06: Mapa: estilo nuevo y marca de cada ciudad según dónde está su carta

**What to build:** El mapa conserva su geometría (continentes y rutas, sin la cuadrícula de puntos del diseño) pintada con la paleta nueva, y cada ciudad se marca según su carta esté arriba del mazo, en el mazo o en el descarte (eliminadas: aspa actual), usando `Logica.cityState` (ya existe y tiene los 4 estados; si hace falta otra función, va en `logica.js` con test). Leyenda de las marcas. Marcador de tasa, «Ver todo», zoom, arrastre, doble toque y filtro de un color siguen igual. Sin contador de brotes. Referencia: `diseno/Mapa.dc.html`.

**Blocked by:** 01

**Status:** ready-for-agent

- [ ] Cada `[data-city]` lleva una marca distinguible por estado (p. ej. clase o atributo derivado de `cityState`): una carta registrada con `ACT.draw(id)` pasa a marca de descarte; tras una epidemia, las del descarte pasan a marca «arriba».
- [ ] Hay una leyenda visible con las tres marcas («arriba del mazo», «en el mazo», «en el descarte») más el aspa «eliminada del juego»; las ciudades eliminadas conservan el aspa.
- [ ] Snippet «Ciudades tapadas por los marcadores» del CONTEXTO da `[]` a 375×812, 390×844 y apaisado bajo; snippet «Ciudades visibles fuera del mapa» da `[]`.
- [ ] Zoom, arrastre, doble toque, «Ver todo» y filtro (`[data-filtros="mapa"]`) funcionan como antes; `tapEn('Madrid')` registra tras 400 ms.
- [ ] No existe contador de brotes (`document.body.innerText` no contiene «brote»).
- [ ] Contraste ≥ 4.5:1 de etiquetas `.lbl` y leyenda sobre el océano; el océano mantiene luminosidad ≤ 25 %.
- [ ] `node --test` pasa (incluido `test/mapa.test.js`).
