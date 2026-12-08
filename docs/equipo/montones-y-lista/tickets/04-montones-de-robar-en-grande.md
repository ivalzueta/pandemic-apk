# 04: Montones de robar en grande y sin cuadrícula de 53 cartas

**Qué construir:** con la partida de jugadores empezada, la pestaña Jugadores muestra en grande los montones de robar: cuántas cartas quedan en cada uno, si su epidemia ya salió o sigue oculta, y cuál es el montón actual frente a los terminados y los pendientes. Encima o debajo, una línea con la probabilidad de epidemia en este turno (el mismo cálculo de hoy) y el total de cartas que quedan en el mazo. Desaparece la cuadrícula de 53 cartas («toca para registrar»). «Robar» avanza el montón actual con un solo toque, sin pedir carta, y se puede deshacer. «Epidemia» funciona como hoy. Con el mazo agotado se ve un aviso claro y Robar y Epidemia quedan desactivados.

**Bloqueado por:** Ninguno (puede empezar ya).

**Estado:** ready-for-agent

## Notas

- Solo interfaz; la lógica de montones, `probEpidemic`, `drawPlayer` y `epidemic` ya existe y no cambia.
- La línea de probabilidad usa `probEpidemic(pl, 2)` (dos cartas por turno), igual que el indicador actual; puede reducirse el indicador actual a una línea siempre que conserve el porcentaje y su nivel de color.
- Se quitan la cuadrícula de la partida y la acción `pcard`. El componente de fichas (`tile`) y `cardGrid('setup')` se mantienen: los usan la mano inicial y la hoja de epidemia.
- Las cartas ya apuntadas de partidas antiguas (`pl.drawn`) se conservan en el estado aunque en este ticket no se muestren; vuelven a verse en el ticket 05.
- Hasta el ticket 06, en modo «Apuntando» Robar también avanza sin carta. Es un estado intermedio aceptado.
- Ganchos para pruebas: cada montón `[data-pile="<índice>"]` con `data-estado="actual|hecho|pendiente"` y `data-epi="salida|oculta"`. Que «salida» y «oculta» no dependan solo del color: icono más texto o `aria-label`.
- Si en el ticket 03 ya existe la etiqueta del modo activo, se conserva.
- Subir `CACHE` en `sw.js` una versión.

## Criterios de aceptación

- [ ] A 375x812, desde `S=fresh();H=[];save();render()`, Jugadores con 4 jugadores, 5 epidemias y eventos → «Preparar mazo y empezar»: se ven 5 montones `[data-pile]`, cada uno con «10» cartas en grande (número de al menos 24 px de alto de letra) y epidemia `oculta`; el primero es `data-estado="actual"` y se distingue visualmente de los otros 4 (`pendiente`).
- [ ] Se ve la línea de probabilidad con «Epidemia en este turno» y «20%», y el total «50 cartas».
- [ ] No hay cuadrícula: `document.querySelectorAll('#app .tile').length` devuelve 0, no aparece el texto «toca para registrar» y `ACT.pcard` es `undefined`.
- [ ] El botón «Robar» mide al menos 44x44 px.
- [ ] Pulsar «Robar» una vez: no se abre ninguna hoja (`#modal` sin la clase `show`), el montón actual pasa a «9», el total a «49», la línea a «22%» (1 − 7/9) y `H.length` sube en 1. Pulsar Deshacer: vuelve a «10», «50 cartas» y «20%».
- [ ] Pulsar «Robar» 3 veces y lanzar Epidemia desde el dock eligiendo la carta del fondo: el montón actual muestra la epidemia como `salida` (icono y texto o `aria-label`), le quedan 6 cartas y la línea muestra «0%». El Tablero refleja la epidemia (tasa a 1 epidemia y nuevo montón superior en la lista de infección). Deshacer devuelve el montón a `oculta` con 7 cartas.
- [ ] Robar hasta terminar el primer montón: ese montón pasa a `data-estado="hecho"` con aspecto distinto (atenuado o tachado) y el siguiente es `actual`.
- [ ] Mazo agotado (en consola: `S.pl.piles.forEach(p=>{p.n=p.size;p.e=true});save();render()`): se ve «Mazo agotado» con su explicación, el total «0 cartas», y «Robar» y «Epidemia» están desactivados; no hay errores en consola.
- [ ] Cargar la partida B del ticket 03 y recargar: en Jugadores el primer montón muestra 6 cartas con la epidemia `salida` y `JSON.stringify(S.pl.drawn)==='[7,12,49]'` (no se pierden las cartas apuntadas).
- [ ] La preparación (antes de empezar) sigue igual, con la mano inicial opcional en fichas.
- [ ] `sw.js` tiene `CACHE` una versión por encima del valor previo al ticket y `FILES` sin cambios.
- [ ] Build, lint y tests pasan: `for f in logica.js mapa.js sw.js; do node --check $f; done` y `node --test` terminan con código 0; sin errores en consola durante las pruebas.
