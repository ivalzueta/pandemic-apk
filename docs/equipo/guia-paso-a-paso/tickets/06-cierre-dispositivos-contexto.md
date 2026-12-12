# 06: Cierre: dispositivos, apaisado bajo, sin conexión, accesibilidad y contexto

**What to build:** La pestaña Turno se ve y funciona bien en todos los tamaños de la spec y sin red, con la barra de 5 pestañas, y el contexto del proyecto queda al día para los siguientes equipos. Ajustes de estilo «centro de control» en la guía donde haga falta (tamaño móvil 375×812 y también 375×667 y 360×640, tablet, apaisado bajo `orientation:landscape` y `max-height:540px`), sin cambiar la lógica. Si cambia la lista de archivos cacheados del service worker, se sube `CACHE`; si no, no es obligatorio. Se actualiza `docs/equipo/CONTEXTO.md`: arranque en Turno y orden de pestañas (`turno`, `game`, `pl`, `board`, `mapa`), estado `S.guia` y su compatibilidad, `Logica.pasoGuia` / `aplicarGuia` / `listaGuiaInfeccion`, ámbito de filtro `turno` y la lista de ganchos de la guía.

**Blocked by:** 03, 04, 05

**Status:** ready-for-agent

- [ ] `node --test` pasa y `for f in logica.js mapa.js sw.js; do node --check $f; done` sin errores.
- [ ] A 375×812, 375×667, 360×640 y a tamaño tablet (p. ej. 800×1280 y 1280×800), en cada paso de la guía (jugadores, mano, mazo, infección inicial, robo en los dos modos, epidemia 1-2-3, infección, mazo agotado) ningún botón de respuesta queda tapado por la cabecera, la barra de pestañas ni el dock (`document.elementFromPoint` en el centro de cada `[data-a="guia"]` visible tras desplazarlo a la vista devuelve el propio botón o un hijo), y no hay desbordamiento horizontal (`document.documentElement.scrollWidth <= innerWidth`).
- [ ] Las 5 pestañas caben en la barra a 360 px de ancho con su etiqueta completa y miden ≥ 44 px.
- [ ] En apaisado bajo (p. ej. 812×375) la guía es usable: el paso actual y sus botones se alcanzan con scroll y miden ≥ 44 px.
- [ ] Girar la pantalla (cambiar el viewport de 375×812 a 812×375 y volver) conserva `data-fase`, `data-paso`, `data-jugador`, `data-k` y el filtro activo; y recargar la página en mitad de una epidemia (`data-epi-paso="2"`) vuelve a Turno en el mismo paso.
- [ ] Todos los botones y filas de la guía miden ≥ 44 px; todo texto de la guía tiene contraste ≥ 4.5:1 (ignorando elementos con `opacity:0`); los botones de solo icono tienen nombre accesible; la guía no contiene emojis.
- [ ] Sin conexión (servidor parado, página recargada desde el SW): la app arranca en Turno y se puede jugar un turno completo; `caches.keys()` incluye el `CACHE` vigente de `sw.js`.
- [ ] Una partida completa jugada en el navegador a 375×812 y a tamaño tablet (preparación, varios turnos, una epidemia en cada carta, Deshacer en cada fase) acaba en «Mazo agotado» sin pasos incoherentes.
- [ ] Regresión: filtros de un color en Tablero, Mapa y hoja (siempre uno pulsado), fila de filtros fija bajo la cabecera del Tablero, snippets de ciudades tapadas y fuera del mapa del CONTEXTO dan `[]`, apaisado de Tablero y Mapa igual que antes; prueba de humo (registrar infección, epidemia, deshacer) correcta.
- [ ] `docs/equipo/CONTEXTO.md` describe el arranque en Turno, el orden de pestañas, `S.guia`, las tres funciones nuevas de `logica.js`, el ámbito `turno` y todos los ganchos `data-*` de la guía, y ya no dice que la app arranca en Partida.
- [ ] Build (no hay), lint (no hay) y tests pasan.
