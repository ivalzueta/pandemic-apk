# 09: Prueba en la tablet Android real con la app instalada

**Qué construir:** comprobación final en la tablet Android del usuario (1200x1920), con la app instalada desde Chrome: la lista de infección del Tablero y los montones de Jugadores se leen y se tocan bien, los dos modos funcionan y una partida guardada carga. Si algo falla, se corrige y se repite la prueba.

**Bloqueado por:** 08 (Cierre: sin conexión, partidas guardadas y prueba de humo).

**Estado:** ready-for-agent

## Notas

- **Estos criterios los comprueba el jefe de proyecto con adb y capturas, no el verificador.** El desarrollador solo interviene si hay que corregir algo; cualquier corrección es un commit aparte que sube `CACHE` y vuelve a pasar los criterios del ticket 08 que toque.
- Conexión: servidor en el Mac con `python3 -m http.server 48123` desde la raíz del repo y `adb reverse tcp:48123 tcp:48123`; en la tablet se abre `http://localhost:48123`.
- Tras actualizar, puede hacer falta recargar una vez para que el service worker sirva los archivos nuevos. Si sale en blanco con `Logica.X is not a function`, recargar otra vez (mezcla de versiones de un SW antiguo).
- Capturas: `adb exec-out screencap -p > <archivo>.png`, guardadas fuera del repo.

## Criterios de aceptación

- [ ] La app instalada desde Chrome abre en Tablero; en `chrome://inspect` (o por la consola remota) `caches.keys()` contiene el `CACHE` final de la rama.
- [ ] En vertical (1200x1920), Tablero: captura en la que se leen sin acercar los nombres, los símbolos y los porcentajes de la lista de infección, con varias cartas por línea; tocar con el dedo una fila del montón superior la registra con el aviso y «Deshacer», sin tocar la fila vecina.
- [ ] Tras 3 cartas y una Epidemia, captura en la que la lista muestra el nuevo «Montón superior» con sus porcentajes y coincide con el mapa.
- [ ] Jugadores en «Sin apuntar»: captura con los montones en grande y la línea de probabilidad legibles; «Robar» con el dedo baja el montón sin abrir hoja.
- [ ] Jugadores en «Apuntando» (tras Reiniciar mazo de jugadores): «Robar» abre la hoja, elegir una carta con el dedo la apunta, cancelar no roba, deshacer la devuelve; captura de la lista de pendientes por color con eventos aparte.
- [ ] Girar la tablet a apaisado y volver: no se pierde el estado ni el modo, y no hay solapes ni elementos cortados (captura en apaisado).
- [ ] Una partida guardada antes de instalar esta versión carga entera tras actualizar (con el modo que le toque según tenga o no cartas apuntadas).
- [ ] Con la tablet en modo avión, la app instalada abre y permite registrar una carta desde la lista y robar en Jugadores.
- [ ] Si hubo correcciones: build, lint y tests pasan (`for f in logica.js mapa.js sw.js; do node --check $f; done` y `node --test` con código 0).
