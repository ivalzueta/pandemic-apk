# 12: Marcadores adaptables, cierre sin conexión y prueba en la tablet

**Qué construir:** el mapa nuevo y los marcadores se leen y se tocan bien en móvil vertical (375x812), móvil apaisado (812x375), tableta (1024x768) y la tablet Android real (1200x1920). El tamaño de la fila de tasa y de la columna de brotes se ajusta al ancho y alto del mapa; en apaisado van sobre el mapa, algo más pequeños, sin bajar de 44 px táctiles. Al girar se recolocan sin perder valores. Cierre de la ampliación: la app funciona sin conexión con el mapa nuevo, las partidas guardadas cargan intactas, se pasa la prueba de humo completa en los tres tamaños, se actualiza el documento de contexto y el jefe de proyecto la prueba en la tablet.

Historias 116-119, 122-124, 127, 128 y 130 de la ampliación, y cierre de la 93-130.

**Bloqueado por:** 11 (Mapa con aire de mesa de juego).

**Estado:** in-progress (falta la prueba en la tablet)

## Notas

- Lo funcional (posición, gestos, lógica) ya está desde el ticket 10; aquí se ajustan tamaños por tamaño de pantalla y se cierra. Si solo hacen falta ajustes de CSS, no se toca la lógica de gestos.
- Medidas de partida del mapa a 1x: unos 347x173 px a 375x812, unos 452x226 px a 812x375 (columna izquierda del Tablero apaisado) y unos 1000x500 px a 1024x768. Escalar con unidades relativas al mapa (`cqw`/`cqh` con `container-type` en `.map`, o variables calculadas en `paintView` al girar) y con mínimos de 44 px en los botones.
- `onResize` ya repinta el encuadre al girar; los marcadores no dependen del encuadre, así que basta con que su CSS sea relativo al mapa.
- `docs/equipo/CONTEXTO.md`: en «Cómo probar la interfaz», añadir los ganchos `[data-marcador="tasa"]`, `[data-marcador="brotes"]` y `.glow`, que el panel `.marc` ya no existe, el snippet de ciudades tapadas del ticket 10 y el `CACHE` actual; en «Patrones del código», que los marcadores viven en `.map` fuera del `svg` y por eso los gestos los ignoran.
- Sin conexión en el panel de navegador: `preview_stop` del servidor y recargar; antes de dar por buena una carga, comprobar `caches.keys()` y `navigator.serviceWorker.controller`.
- Si este ticket cambia archivos cacheados, subir `CACHE` a `pandemic-v25`. Si solo cambia documentación, no.
- **La sección «Prueba en la tablet» la comprueba el jefe de proyecto con adb y capturas, no el verificador.** Conexión: `python3 -m http.server 48123` en la raíz y `adb reverse tcp:48123 tcp:48123`; en la tablet, `http://localhost:48123`. Capturas con `adb exec-out screencap -p > <archivo>.png`, fuera del repo. Si sale en blanco con `Logica.X is not a function`, recargar otra vez. Si hay que corregir algo, es un commit aparte que sube `CACHE` y repite los criterios del verificador afectados.

## Criterios de aceptación (verificador)

En 375x812, 812x375 y 1024x768, en el Tablero:

- [x] `document.documentElement.scrollWidth <= innerWidth` es `true`.
- [x] Los rectángulos de `[data-marcador="tasa"]` y `[data-marcador="brotes"]` están dentro del de `.map` con al menos 4 px de margen, no se cortan entre sí ni con «Ver todo» (a 2x y 4x), y el de la tasa está en el cuarto superior derecho y el de brotes en el cuarto inferior izquierdo del mapa (por su centro).
- [x] Ninguno de los dos marcadores ocupa más del 45 % del alto del mapa (tasa) ni del 85 % (brotes con sus botones), ni más del 60 % del ancho (tasa) ni del 20 % (brotes).
- [x] A 812x375 cada marcador es más pequeño que a 1024x768 (alto de las casillas de tasa y de la columna) y `[data-a="outUp"]`, `[data-a="outDown"]` y «Ver todo» siguen midiendo al menos 44x44 px; lo mismo en los otros dos tamaños.
- [x] Texto legible: el tamaño de letra calculado de los valores de tasa y del contador de brotes es al menos 12 px a 812x375 y 375x812, y al menos 14 px a 1024x768; ningún texto de los marcadores está cortado (`scrollWidth <= clientWidth` en cada casilla y en la etiqueta «n epidemias»).
- [x] Ciudades tapadas: el snippet del ticket 10 devuelve lista vacía en los tres tamaños, o, si el jefe aceptó en el ticket 10 alguna, como mucho esas mismas; el número y los nombres se anotan en el ticket.
- [x] Ninguna ciudad queda inaccesible: para cada ciudad tapada (si hay), `setView(Mapa.dobleToque(Mapa.ENCUADRE_INICIAL,{x:c.x,y:c.y}))` deja su centro fuera de todos los marcadores.
- [x] A 812x375, al cargar sin desplazar: mapa completo a la izquierda con los dos marcadores sobre él, y descarte y lista de infección a la derecha, como antes de la ampliación pero sin el panel; el dock de Epidemia no tapa el mapa.
- [x] Giro: con 3 brotes, 2 epidemias y el mapa a 2x, pasar de 375x812 a 812x375, a 1024x768 y vuelta a 375x812: en cada paso los marcadores muestran 3 brotes y la tercera casilla actual, cumplen los criterios de posición de arriba, `VIEW` es válido (`JSON.stringify(Mapa.limitarEncuadre(VIEW))===JSON.stringify(VIEW)`) y `H.length` no cambia.

Prueba de humo en los tres tamaños, desde `S=fresh();H=[];save();render()`:

- [x] Registrar 3 ciudades tocando filas de la lista; registrar 1 tocando el mapa (`tap()` del ticket 10, espera 400 ms); doble toque en el mapa hace `VIEW.k===2` sin registrar; «Ver todo» vuelve a 1x.
- [x] Lanzar Epidemia eligiendo una del fondo: la tasa pasa a la segunda casilla con «1 epidemia» y la lista muestra «Montón superior · 5» (las 4 registradas más la de la epidemia) y el mapa esas 5 ciudades; deshacer vuelve atrás tasa, lista y mapa.
- [x] Subir 8 brotes con el botón +: aviso «Derrota», cerrar, bajar a 7 con −; `ACT.undo()` sube a 8 sin volver a abrir el aviso, como hoy; otro `ACT.undo()` vuelve a 7.
- [x] Un clic, un arrastre y un pellizco sintéticos (ticket 10) que empiezan sobre cada marcador no registran ciudad ni cambian `VIEW`.

Cierre:

- [x] Partidas guardadas: las partidas A y B de `docs/equipo/CONTEXTO.md` cargadas y recargadas abren en Tablero con el mapa nuevo, 2 brotes, la tasa en la segunda casilla con «1 epidemia», «Montón superior · 3» en la lista, y en Jugadores el modo que les corresponde (`sinApuntar` en A, `apuntando` en B).
- [x] Sin conexión a 375x812: tras cargar con conexión y con el `CACHE` final en `caches.keys()` y el SW controlando la página, cortar el servidor y recargar: el Tablero abre con el mapa nuevo y los marcadores; se puede registrar una carta desde la lista y otra desde el mapa, subir y bajar un brote, lanzar una epidemia y deshacer; Jugadores roba; sin errores en consola.
- [x] Sin recursos de red: `grep -nE "https?://" index.html logica.js mapa.js sw.js manifest.webmanifest` solo devuelve URLs de espacio de nombres; `grep -nE "url\(['\"]?(https?:|//)|@import|@font-face" index.html` no devuelve nada; con conexión, Network solo muestra peticiones a `localhost:48123`.
- [x] Sin arte del juego original: `git diff --name-only --diff-filter=A c3e8abc` no lista archivos de imagen ni de fuente; `document.querySelectorAll('#app .map image, #app .map foreignObject').length===0`; `git diff c3e8abc -- index.html | grep -iE "^\+.*(pandemi|<image|data:image)"` no devuelve nada.
- [x] `sw.js`: `CACHE` es mayor que `pandemic-v23` (y una versión por encima de la del ticket 11 si este ticket cambió archivos cacheados); `git diff c3e8abc -- sw.js` solo cambia la línea de `CACHE`; cada archivo de `FILES` existe.
- [x] La lista de infección, la pestaña Jugadores y la pestaña Partida se ven y funcionan como en `c3e8abc` (los criterios de áreas táctiles y de nombres sin cortar del ticket 07 siguen pasando en los tres tamaños).
- [x] `docs/equipo/CONTEXTO.md` incluye los ganchos nuevos y el `CACHE` actual: `grep -c 'data-marcador\|\.glow\|pandemic-v2[2-9]' docs/equipo/CONTEXTO.md` devuelve al menos 3 y `grep -c '\.marc\b' docs/equipo/CONTEXTO.md` devuelve 0 o solo menciona que ya no existe.
- [x] Build, lint y tests pasan: `for f in logica.js mapa.js sw.js; do node --check $f; done` y `node --test` terminan con código 0; sin errores en consola durante las pruebas.

## Prueba en la tablet (jefe de proyecto, con adb)

- [ ] La app instalada abre en Tablero; `caches.keys()` (consola remota) contiene el `CACHE` final.
- [ ] Vertical (1200x1920), captura a 1x: océano, continentes, ciudades luminosas y conexiones se distinguen; la tasa y los brotes se leen sin acercar y no tapan ciudades (o solo las anotadas).
- [ ] Con el dedo: + y − cambian los brotes sin registrar ciudades; un toque en una ciudad registra; un doble toque acerca; arrastrar y pellizcar desde un marcador no mueve el mapa; a 4x los marcadores siguen en su esquina y «Ver todo» vuelve a 1x.
- [ ] A 8 brotes sale «Derrota», se cierra y se baja a 7; Deshacer funciona.
- [ ] Desplazar a 4x va fluido (sin tirones visibles con el nuevo aspecto).
- [ ] Girar a apaisado y volver: los marcadores se recolocan sobre el mapa sin perder valores, sin solapes ni cortes (captura en apaisado).
- [ ] Una partida guardada antes de esta versión carga con sus brotes y su tasa.
- [ ] En modo avión, la app instalada abre y permite registrar una carta y subir un brote.
