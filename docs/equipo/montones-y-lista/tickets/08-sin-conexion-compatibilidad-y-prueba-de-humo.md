# 08: Cierre: sin conexión, partidas guardadas y prueba de humo completa

**Qué construir:** cierre de la feature en el navegador. La app abierta sin conexión carga y funciona entera desde la caché del service worker, con la lista de infección y los dos modos de jugadores. Las partidas guardadas con la versión anterior cargan enteras en los dos casos (con y sin cartas apuntadas). Se pasa la prueba de humo completa en los tres tamaños y se actualiza el documento de contexto del equipo con lo nuevo para probar la interfaz.

**Bloqueado por:** 07 (Diseño adaptable de la lista y de Jugadores).

**Estado:** ready-for-agent

## Notas

- Si este ticket cambia algún archivo cacheado, subir `CACHE` otra vez. Si solo cambia documentación, no hace falta.
- En `docs/equipo/CONTEXTO.md`, sección «Cómo probar la interfaz»: añadir `pl.modo` y sus valores, los ganchos `data-lista`, `data-carta`, `data-pile`, `data-grupo`, `data-pend`, `data-elegir`, la acción del selector de modo y la de elegir carta, y las partidas A y B del ticket 03 como fragmentos de prueba. Actualizar el valor de `CACHE` citado.
- Sin conexión en el panel de navegador: `preview_stop` del servidor y recargar (el SW sirve desde caché); luego volver a arrancarlo. Antes de dar por buena una carga, comprobar `caches.keys()` y `navigator.serviceWorker.controller`.

## Criterios de aceptación

- [ ] `sw.js`: `CACHE` es mayor que `pandemic-v13` (el de `main`) y `FILES` es igual que en `main` (`git diff main -- sw.js` solo cambia la línea de `CACHE`); cada archivo de `FILES` existe en la raíz.
- [ ] `grep -nE "https?://" index.html logica.js mapa.js sw.js manifest.webmanifest` solo devuelve URLs de espacio de nombres (p. ej. `http://www.w3.org/2000/svg`). Con conexión, al recargar, la pestaña Network solo muestra peticiones a `localhost:48123`.
- [ ] Sin conexión, a 375x812: tras cargar una vez con conexión y con el SW activo con el `CACHE` nuevo en `caches.keys()`, cortar el servidor y recargar: la app abre en Tablero con el mapa y la lista de infección; se puede registrar una carta desde la lista, lanzar una epidemia, deshacer; en Jugadores se puede preparar en «Apuntando», robar eligiendo carta y deshacer; sin errores en consola.
- [ ] Prueba de humo en 375x812, 812x375 y 1024x768, desde `S=fresh();H=[];save();render()`: registrar 3 ciudades tocando filas de la lista, lanzar Epidemia eligiendo una del fondo, comprobar que la lista muestra «Montón superior · 4» al «50%» y que el mapa muestra esas mismas 4 ciudades en nivel medio, deshacer y comprobar que lista y mapa vuelven atrás.
- [ ] Prueba de humo de Jugadores en los tres tamaños: preparar en «Sin apuntar», robar 2 (sin hoja), lanzar Epidemia, deshacer; después Partida → «Reiniciar mazo de jugadores», preparar en «Apuntando», robar eligiendo 2 cartas, comprobar la lista de pendientes, deshacer.
- [ ] Partida A del ticket 03 cargada y recargada: abre en Tablero, `S.pl.modo==='sinApuntar'`, la lista de infección muestra «Montón superior · 3» y el «Fondo» con 43 cartas, el descarte 1 carta y «1 eliminada», 2 brotes y la cura azul; en Jugadores no hay lista de pendientes y «Robar» no abre hoja.
- [ ] Partida B del ticket 03 cargada y recargada: `S.pl.modo==='apuntando'`, las 3 cartas apuntadas siguen en `S.pl.drawn` y no salen en la lista de pendientes; Deshacer a la instantánea sin modo no da errores.
- [ ] Tras recargar en cualquier pestaña, la app arranca en Tablero.
- [ ] La pestaña Partida muestra lo mismo que en `main` (contadores, «Cómo funciona», «Limitaciones», «Reiniciar mazo de jugadores» y «Nueva partida»).
- [ ] `docs/equipo/CONTEXTO.md` incluye `pl.modo`, los ganchos `data-lista`, `data-carta`, `data-pile`, `data-elegir` y el `CACHE` actual: `grep -c "pl.modo\|data-lista\|data-carta\|data-pile\|data-elegir" docs/equipo/CONTEXTO.md` devuelve al menos 5.
- [ ] Build, lint y tests pasan: `for f in logica.js mapa.js sw.js; do node --check $f; done` y `node --test` terminan con código 0; sin errores en consola durante las pruebas.
