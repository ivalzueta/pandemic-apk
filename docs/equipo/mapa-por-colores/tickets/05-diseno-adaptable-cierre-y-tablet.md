# 05: Diseño adaptable de la pestaña Mapa, cierre sin conexión y prueba en la tablet

**Qué construir:** la pestaña Mapa se usa bien en móvil vertical (375x812), móvil apaisado (812x375), tableta (1024x768) y la tablet Android real (1200x1920): el mapa aprovecha el espacio sin quedar cortado, los botones de color, los marcadores, «Ver todo» y el dock caben sin solaparse, con áreas táctiles de 44 px y textos legibles, y al girar todo se recoloca y se vuelve a encuadrar sin perder la selección ni los valores de la partida. Cierre de la feature: la app funciona sin conexión, las partidas guardadas de la versión anterior cargan intactas, se pasa la prueba de humo en los tres tamaños, se actualiza el documento de contexto y el jefe de proyecto la prueba en la tablet.

Historias 5-9, 16, 41, 54, 56, 62, 72-78 y cierre de la 1-78.

**Bloqueado por:** 03 (Filtro de colores) y 04 (Tablero sin mapa).

**Estado:** in-progress (falta: actualización desde v25 y prueba en la tablet)

## Notas

- **Apaisado (812x375) es el caso difícil.** Con la fila de filtros arriba y el dock abajo, el mapa se quedaría en unos 110 px de alto (812x375: cabecera ~60, nav 62, dock ~90, filtros ~52). Propuesta, a decidir por el desarrollador: en `@media (orientation:landscape) and (max-height:540px)`, los filtros en una columna vertical a un lado del mapa (5 x 44 px + huecos caben en unos 250 px) y el dock de Epidemia limitado a una columna estrecha al otro lado o superpuesto en una esquina libre, como hacía `#dock.board` en el Tablero apaisado. El mapa debe quedar con al menos 200 px de alto.
- **Marcadores con el mapa a pantalla completa:** su CSS escala con `cqw` (ancho del mapa) porque el mapa era 2:1. Ahora el alto no sale del ancho: en apaisado la columna de brotes (dos botones de 44 px + casillas + contador) puede no caber en el alto y en la tablet vertical saldrían enormes. Pasar `.map` a `container-type:size` y usar `cqmin` (o `min(cqw, cqh)`), con mínimos de 44 px en botones y 12 px de letra, y máximos razonables.
- **Reserva del encuadre:** si en vertical reservar lados enteros (ticket 03) deja el mapa con demasiado margen, se puede afinar por esquinas; el criterio de ciudades tapadas es el que manda.
- **Giro:** `onResize` debe recalcular `VISTA`, la reserva y `BASE` de la selección actual, y poner `VIEW = BASE`; la selección (`FILTRO`) se conserva al girar (solo se reinicia al entrar en la pestaña). En la tablet del usuario (MIUI) girar recarga la página y vuelve a Tablero: es conocido y ajeno a esta feature.
- **`docs/equipo/CONTEXTO.md`:** en «Cómo probar la interfaz», la pestaña `mapa` (cuarta), `VISTA`, `BASE` y `FILTRO`, los ganchos `[data-filtros]`, `[data-a="filtro"][data-v]` y `[data-franja]`, que los marcadores `[data-marcador]` están en `#app .map` en la pestaña Mapa y en `[data-franja]` en el Tablero (el Tablero ya no tiene mapa), los snippets `tapEn()` y de ciudades fuera del mapa del ticket 02/03, el aviso «Elige al menos un color» y el `CACHE` final. En «Patrones del código», que el encuadre se calcula para una vista de cualquier proporción (`vistaDe`, `limitarEncuadre(v, vista)`, `encuadreCiudades`) y que la selección de colores es estado de vista fuera de `S`, como `VIEW`.
- Sin conexión en el panel de navegador: `preview_stop` del servidor y recargar; antes de dar una carga por buena, comprobar `caches.keys()` y `navigator.serviceWorker.controller`.
- Si este ticket cambia archivos cacheados, subir `CACHE` a `pandemic-v30` (o la siguiente libre). Si solo cambia documentación, no.
- **La sección «Prueba en la tablet» la comprueba el jefe de proyecto con adb y capturas, no el verificador.** Conexión: `python3 -m http.server 48123` en la raíz y `adb reverse tcp:48123 tcp:48123`; en la tablet, `http://localhost:48123`. Capturas con `adb exec-out screencap -p > <archivo>.png`, fuera del repo. Respaldar antes la partida del usuario (`localStorage`) y restaurarla al final. Si hay que corregir algo, es un commit aparte que sube `CACHE` y repite los criterios del verificador afectados.

## Criterios de aceptación (verificador)

En la pestaña Mapa, en 375x812, 812x375 y 1024x768:

- [x] Sin desplazamiento: `document.documentElement.scrollWidth <= innerWidth` y `document.documentElement.scrollHeight <= innerHeight`.
- [x] El mapa mide al menos 480 px de alto a 375x812, 200 px a 812x375 y 420 px a 1024x768; no se solapa con `[data-filtros]`, `#dock .in`, la cabecera ni `#tabs`.
- [x] Los 5 botones de filtro, `[data-a="outUp"]`, `[data-a="outDown"]`, «Ver todo» (a 2x) y `#dock [data-a="epi"]` miden al menos 44x44 px y no se cortan entre sí.
- [x] Marcadores dentro del mapa con al menos 4 px de margen, sin cortarse entre sí ni con «Ver todo» (a 2x y 4x); tasa en el cuarto superior derecho y brotes en el cuarto inferior izquierdo (por su centro). Letra calculada de las casillas de tasa y del contador de brotes ≥ 12 px en móvil y ≥ 14 px a 1024x768; ningún texto cortado (`scrollWidth <= clientWidth`).
- [x] Ciudades tapadas y fuera del mapa: con los cuatro colores, con cada color solo y con Amarillo+Rojo, los snippets de ciudades tapadas y de ciudades fuera del mapa dan `[]`. Se anota en el ticket `BASE.k` de cada caso en cada tamaño.
- [x] Contraste: el texto de la casilla actual y de las futuras de la tasa, la etiqueta «n epidemias» y el contador de brotes tienen contraste ≥ 4,5:1 con el fondo calculado de su caja; los botones de filtro apagados y encendidos se distinguen sin color (criterio del ticket 03).
- [x] Giro: con solo Negro encendido, 3 brotes, 2 epidemias y el mapa a 2x, pasar de 375x812 a 812x375, a 1024x768 y vuelta a 375x812: en cada paso sigue solo Negro (`aria-pressed`), `VIEW` es igual a `BASE` y válido para `VISTA`, los criterios de posición de arriba se cumplen, los marcadores muestran 3 brotes y la tercera casilla actual, y `H.length` no cambia.

En el Tablero, en los tres tamaños:

- [x] Sin desplazamiento horizontal; franja y lista sin textos cortados; los criterios de áreas táctiles y nombres sin cortar del ticket 07 de montones-y-lista siguen pasando.

Prueba de humo en los tres tamaños, desde `S=fresh();H=[];save();render()`:

- [x] Tablero: registrar 2 ciudades tocando filas de la lista. Mapa: registrar 1 tocando el mapa con los cuatro colores y otra con solo Azul (`tap()`, espera 400 ms); doble toque acerca sin registrar; «Ver todo» vuelve al encuadre de la selección.
- [x] Lanzar Epidemia desde el dock del Mapa eligiendo una del fondo: la tasa del mapa pasa a la segunda casilla con «1 epidemia» y en el Tablero la franja coincide y la lista muestra «Montón superior · 5»; Deshacer (cabecera) lo revierte en ambas pestañas.
- [x] Subir 8 brotes desde el Mapa: «Derrota», cerrar, bajar a 7 desde la franja del Tablero; `ACT.undo()` sube a 8 sin volver a abrir el aviso; otro `ACT.undo()` vuelve a 7.
- [x] Toque, arrastre y pellizco sintéticos que empiezan sobre cada marcador del Mapa no registran ciudad ni cambian `VIEW`.

Cierre:

- [x] Partidas guardadas: las partidas A y B de `docs/equipo/CONTEXTO.md` cargadas y recargadas abren en Tablero con la franja (2 brotes, segunda casilla, «1 epidemia») y «Montón superior · 3» en la lista; en Mapa, la ciudad 3 está descartada y la 4 eliminada, con los cuatro colores y con solo Azul; en Jugadores, el modo `sinApuntar` en A y `apuntando` en B.
- [x] Sin conexión a 375x812: tras cargar con conexión, con el `CACHE` final en `caches.keys()` y el SW controlando la página, cortar el servidor y recargar: el Tablero abre con la franja; en Mapa se ve el mapa, se filtra por un color, se registra una ciudad tocándola, se sube y baja un brote, se lanza una epidemia y se deshace; Jugadores roba; sin errores en consola.
- [ ] Actualización: con el SW de `19bd815` instalado (`pandemic-v25`), al cargar la versión nueva con conexión `caches.keys()` acaba conteniendo solo el `CACHE` final.
- [x] Sin recursos de red: `grep -nE "https?://" index.html logica.js mapa.js sw.js manifest.webmanifest` solo devuelve URLs de espacio de nombres; `grep -nE "url\(['\"]?(https?:|//)|@import|@font-face" index.html` no devuelve nada; con conexión, Network solo muestra peticiones a `localhost:48123`.
- [x] Sin arte del juego original: `git diff --name-only --diff-filter=A 19bd815` no lista imágenes ni fuentes; `document.querySelectorAll('#app .map image, #app .map foreignObject').length===0`; `git diff 19bd815 -- index.html | grep -iE "^\+.*(pandemi|<image|data:image)"` no devuelve nada.
- [x] La lógica del juego no cambia: `git diff 19bd815 -- logica.js` está vacío.
- [x] Español: todos los textos visibles nuevos (pestaña «Mapa», «Todos», nombres de color, «Elige al menos un color», «Ver todo», «n epidemias») están en español; ningún emoji en `index.html` (`grep -nP "[\x{1F300}-\x{1FAFF}\x{2600}-\x{27BF}]" index.html` no devuelve nada).
- [x] `sw.js`: `CACHE` es mayor que `pandemic-v28` (y `pandemic-v30` o la siguiente libre si este ticket cambió archivos cacheados); `git diff 19bd815 -- sw.js` solo cambia la línea de `CACHE`; cada archivo de `FILES` existe.
- [x] `docs/equipo/CONTEXTO.md` está al día: `grep -c 'data-filtros\|data-franja\|VISTA\|encuadreCiudades' docs/equipo/CONTEXTO.md` devuelve al menos 4 y el `CACHE` que cita es el final.
- [x] Build, lint y tests pasan: `for f in logica.js mapa.js sw.js; do node --check $f; done` y `node --test` terminan con código 0; sin errores en consola durante las pruebas.

## Prueba en la tablet (jefe de proyecto, con adb)

- [ ] La app instalada abre en Tablero con la franja; `caches.keys()` (consola remota) contiene el `CACHE` final.
- [ ] Vertical (1200x1920), pestaña Mapa, captura con los cuatro colores y con solo Rojo: el mapa llena la pantalla entre filtros y dock, las ciudades y sus porcentajes se leen sin acercar con un solo color, y los marcadores no tapan ciudades.
- [ ] Con el dedo: los botones de color se encienden y apagan; el último no se apaga y sale «Elige al menos un color»; «Todos» vuelve al mundo; un toque en una ciudad registra; doble toque acerca; «Ver todo» vuelve a la selección; + y − cambian los brotes sin registrar ciudades.
- [ ] Desplazar y pellizcar con un solo color a 4x va fluido.
- [ ] Girar a apaisado y volver: todo cabe sin solapes ni cortes (captura en apaisado), aunque la página se recargue y vuelva a Tablero.
- [ ] Una partida guardada antes de esta versión carga con sus brotes, su tasa y su descarte en el Tablero y en el Mapa.
- [ ] En modo avión, la app instalada abre, filtra por color y permite registrar una carta desde el Mapa.
