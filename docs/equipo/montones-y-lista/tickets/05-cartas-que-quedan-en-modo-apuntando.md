# 05: Cartas que quedan por salir, en modo Apuntando

**Qué construir:** en modo «Apuntando», con la partida empezada, la pestaña Jugadores muestra bajo los montones las cartas de jugador que quedan por salir: ciudades agrupadas por color (azul, amarillo, negro, rojo) y los eventos en un grupo aparte, cada grupo con cuántas cartas le quedan. No cuentan como pendientes las cartas marcadas en la mano inicial ni las ya apuntadas. Si no se marcó la mano inicial funciona igual. Si los eventos están desactivados no aparece su grupo. En modo «Sin apuntar» esta lista no se muestra. En este ticket la lista solo se lee; elegir una carta al robar llega en el ticket 06.

**Bloqueado por:** 03 (Modo de juego en la preparación), 04 (Montones de robar en grande).

**Estado:** ready-for-agent

## Notas

- Lógica nueva en `logica.js`, con tests: una función de cartas pendientes que, a partir de `pl` (`dealt`, `drawn`, `events`), devuelva las ciudades por color y los eventos aparte, con su número. Una carta que esté a la vez en `dealt` y en `drawn` se cuenta una sola vez. Forma propuesta:

  ```js
  cartasPendientes(pl) // → { colores: [{ col:'B', ids:[...], quedan }, {col:'Y',...}, {col:'K',...}, {col:'R',...}],
                       //     eventos: { ids:[...], quedan } | null }   // null si pl.events es false
  ```

- Un único componente de interfaz pinta estos grupos; el ticket 06 lo reutiliza en la hoja de elegir carta con una acción por carta. Aquí se pinta sin acción.
- Ganchos para pruebas: contenedor `[data-lista="pendientes"]`, grupos `[data-grupo="B|Y|K|R|E"]` con su número visible y cartas `[data-pend="<id>"]`.
- Sin manos por jugador, turnos ni descartes de jugadores.
- Subir `CACHE` en `sw.js` una versión.

## Criterios de aceptación

- [ ] `node --test` cubre las cartas pendientes: sin mano ni cartas apuntadas quedan 48 ciudades (12 por color) y 5 eventos; con `events:false` quedan 48 y `eventos` es `null`; una carta de `dealt` no está en pendientes; una carta de `drawn` no está en pendientes; una carta repetida en `dealt` y `drawn` solo resta una vez; los grupos salen en el orden B, Y, K, R y cada `quedan` es igual a la longitud de su `ids`; los eventos no aparecen en ningún grupo de color; no muta la entrada.
- [ ] A 375x812, desde `S=fresh();H=[];save();render()`, Jugadores: elegir «Apuntando», marcar en la mano inicial Atlanta, Bogotá y Puente aéreo, y empezar. Bajo los montones se ve `[data-lista="pendientes"]` con los grupos Azul «11», Amarillo «11», Negro «12», Rojo «12» y Eventos «4», en ese orden y con Eventos separado de las ciudades. Atlanta, Bogotá y Puente aéreo no aparecen.
- [ ] Dentro de cada grupo de color las cartas van ordenadas por nombre.
- [ ] Partida nueva con «Apuntando», sin marcar mano inicial y con eventos desactivados: los grupos de color suman 48 y no existe `[data-grupo="E"]`.
- [ ] Partida nueva con «Sin apuntar» empezada: `document.querySelector('[data-lista="pendientes"]')` devuelve `null`.
- [ ] Cargar la partida B del ticket 03 y recargar: en Jugadores se ve la lista con Azul «11», Amarillo «11», Negro «12», Rojo «12» y Eventos «4»; Nueva York, Bogotá y Población resiliente no aparecen.
- [ ] Cargar la partida A del ticket 03 y recargar: no se ve la lista de pendientes.
- [ ] Pulsar «Epidemia» en modo «Apuntando» no pide ninguna carta de jugador y la lista de pendientes no cambia.
- [ ] `sw.js` tiene `CACHE` una versión por encima del valor previo al ticket y `FILES` sin cambios.
- [ ] Build, lint y tests pasan: `for f in logica.js mapa.js sw.js; do node --check $f; done` y `node --test` terminan con código 0; sin errores en consola durante las pruebas.
