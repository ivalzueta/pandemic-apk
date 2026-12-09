# 11: Mapa con aire de mesa de juego (océano, continentes, ciudades luminosas)

**Qué construir:** el mapa del Tablero se redibuja con un aire parecido al del tablero original, sin copiar su arte: océano azul oscuro con un brillo sutil, continentes en un azul más claro, cada ciudad con un halo luminoso del color de su enfermedad (conservando su símbolo) y las conexiones como líneas claras y finas. Mismas 48 ciudades, posiciones, conexiones, encuadre y gestos. Nombres, porcentajes, anillos de probabilidad y marcas de estado (en el mazo, descartada, eliminada, superior) se siguen leyendo y distinguiendo, sin depender solo del color. Los marcadores del ticket 10 mantienen contraste sobre el nuevo fondo. Todo con SVG y CSS propios, sin imágenes ni red.

Historias 93-100, 126 y 127 de la ampliación.

**Bloqueado por:** 10 (Tasa y brotes sobre el mapa). Toca el mismo contenedor y el contraste de los marcadores se mide sobre el fondo final. Si el ticket 10 acabó con ciudades tapadas, esperar a la decisión del jefe de proyecto.

**Estado:** ready-for-agent

## Notas

- Cambia solo el estilo: colores y degradados del océano y la tierra, halo de las ciudades y trazo de las conexiones. Las siluetas de `LAND`/`LAKES` se pueden retocar, pero no copiar de la imagen de referencia; `mapa.js` (ciudades, conexiones, encuadre) no cambia.
- Brillo y luz con recursos propios dentro del `<svg>`: `<defs>` con degradados (`radialGradient`/`linearGradient`) y, si hace falta, filtros. **Rendimiento:** un filtro de desenfoque por ciudad puede ir lento al desplazar a 4x en la tableta; es preferible un círculo con degradado radial por ciudad (o un único filtro aplicado al grupo) antes que 48 filtros. Los `<defs>` van en la parte que se pinta una vez (`mapBase`), no en cada `render()`.
- El halo de texto de las etiquetas (`stroke` de `.lbl text`, hoy `#0a2129`) y el relleno de los lagos deben pasar al nuevo color de océano.
- Gancho para pruebas: cada `[data-city]` contiene un elemento `.glow` (el halo), coloreado con `currentColor` o con el `--<color>` de su enfermedad.
- Partida de prueba con todos los estados: desde `S=fresh();H=[];save();render()`, registrar 3 cartas (`ACT.draw(0)`, `ACT.draw(12)`, `ACT.draw(24)`), lanzar una epidemia (`ACT.epiPick(36)`) y registrar 1 (`ACT.draw(0)` si sigue en el superior, si no otra del superior); eliminar una del descarte desde la tira (acción `remove`). Así hay ciudades `top`, `deck`, `discard`, `removed` y niveles `hi`, `mid`, `low`, `none`.
- Luminancia relativa y contraste según WCAG. Para leer colores: `getComputedStyle(el).fill` / `.stroke` / `.stopColor` en los `stop` del degradado.
- Subir `CACHE` en `sw.js` de `pandemic-v23` a `pandemic-v24`.

## Criterios de aceptación

Aspecto (en 375x812, 812x375 y 1024x768):

- [ ] Océano: `getComputedStyle(document.querySelector('#app .map .sea')).fill` empieza por `url(` y apunta a un degradado definido en `#app .map svg defs`; todos sus `stop` son azules oscuros (en HSL, tono entre 190 y 240 y luminosidad ≤ 25 %) y no todos iguales (hay brillo).
- [ ] Continentes: el relleno de `.land` es azul (tono entre 190 y 240) y su contraste con el `stop` más claro del océano es al menos 1,5:1.
- [ ] Ciudades: `document.querySelectorAll('#app .map [data-city] .glow').length===48`; en cada ciudad el color calculado del halo coincide con el `--B`, `--Y`, `--K` o `--R` de su enfermedad; cada `[data-city]` sigue teniendo su `use[href^="#d-"]` (símbolo de enfermedad).
- [ ] Conexiones: el número de comandos `M` del `d` de `.links` es igual a `Mapa.LINKS.flatMap(Mapa.segments).length`; su `stroke-width` calculado es ≤ 1,5 px y su color de trazo tiene luminancia relativa ≥ 0,6.
- [ ] Mismos datos: `git diff c3e8abc -- mapa.js` no cambia `GEO`, `NUDGE`, `RAW_LINKS` ni las funciones de encuadre (lo normal: diff vacío); `document.querySelectorAll('#app .map [data-city]').length===48`; los tests de `test/mapa.test.js` y `test/encuadre.test.js` pasan sin cambios.
- [ ] Legibilidad a 2x con la partida de prueba: las etiquetas (`.lbl text`) tienen contraste ≥ 4,5:1 entre su relleno y su halo, y el halo de texto es el color de océano nuevo o más oscuro.
- [ ] Estados y niveles distinguibles sin color: los anillos `hi`, `mid`, `low` tienen `stroke-width` calculado estrictamente decreciente y el `none` tiene `stroke-dasharray` distinto de `none`; las ciudades `discard` tienen `.mk-discard` y las `removed` `.mk-removed`, con opacidad del símbolo menor que la de las vivas (como hoy).
- [ ] Captura a 1x en los tres tamaños con la partida de prueba, adjunta al ticket: se distinguen océano y tierra, los 4 colores de ciudad y las líneas de conexión, y las marcas de descartada y eliminada.
- [ ] Contraste de los marcadores sobre el nuevo fondo: el texto de la casilla actual y de las futuras de la tasa, la etiqueta «n epidemias» y el contador de brotes tienen contraste ≥ 4,5:1 con el fondo calculado de su propia caja (los marcadores llevan fondo propio, no transparente); las casillas superadas, ≥ 3:1 (se distinguen además por el tachado).
- [ ] Coherencia: los marcadores y «Ver todo» siguen usando `var(--f-disp)`/`var(--f-body)` y los iconos del sprite (`use[href^="#i-"]`).

No se rompe:

- [ ] **Toques en el mapa:** desde partida limpia a 1x, el `tap()` sintético del ticket 10 sobre `[data-city="0"] .hit` y espera de 400 ms registra la ciudad 0 (`H.length` +1); dos `tap()` seguidos sobre `[data-city="10"] .hit` dejan `VIEW.k===2` sin registrar nada. Los toques sobre `.glow` también cuentan como toque en su ciudad (no la bloquean ni registran otra).
- [ ] **Marcadores:** los criterios de brotes, Derrota a los 8 y Deshacer del ticket 10 siguen pasando (8 clics en + abren «Derrota»; `ACT.undo()` baja un brote).
- [ ] **Lista de infección:** un clic en una fila `[data-carta]` la registra y la lista y el mapa coinciden en las ciudades del montón superior.
- [ ] **Partidas guardadas:** la partida A de `docs/equipo/CONTEXTO.md` cargada y recargada pinta el mapa sin errores, con 2 brotes, «1 epidemia», la ciudad 3 descartada y la 4 eliminada.
- [ ] Sin recursos de red: `grep -nE "https?://" index.html logica.js mapa.js sw.js manifest.webmanifest` solo devuelve URLs de espacio de nombres; `grep -nE "url\(['\"]?(https?:|//)|@import|@font-face" index.html` no devuelve nada; al recargar, Network solo muestra peticiones a `localhost:48123`.
- [ ] Sin arte del juego original: `git diff --name-only --diff-filter=A c3e8abc` no lista archivos de imagen ni de fuente; `document.querySelectorAll('#app .map image, #app .map foreignObject').length===0`; `git diff c3e8abc -- index.html | grep -iE "^\+.*(pandemi|<image|data:image)"` no devuelve nada.
- [ ] `sw.js` tiene `CACHE = 'pandemic-v24'` y `FILES` sin cambios respecto a `c3e8abc`.
- [ ] Build, lint y tests pasan: `for f in logica.js mapa.js sw.js; do node --check $f; done` y `node --test` terminan con código 0; sin errores en consola durante las pruebas.
