# 02: Máquina de pasos (lógica): preparación guiada y partida completa simulada

**What to build:** La fase de preparación dentro de `Logica.pasoGuia` / `Logica.aplicarGuia` (ticket 01), en orden fijo y con una respuesta por paso (cada respuesta será un paso de Deshacer en la interfaz). Pasos (`fase:'preparacion'`, `paso:`):

1. `'jugadores'`: `{tipo:'jugadores', nombres:[...]}` con 2 a 4 nombres → fija `S.pl.players = nombres.length` y `S.guia.nombres` (vacíos → «Jugador N», como en el 01).
2. `'epidemias'`: `{tipo:'epidemias', v:4|5|6}` → `S.pl.epis`.
3. `'modo'`: `{tipo:'modo', v:'sinApuntar'|'apuntando'}` → `S.pl.modo`.
4. `'eventos'`: `{tipo:'eventos', v:true|false}` → `S.pl.events` (si es `false`, quita los eventos de `S.pl.dealt`, como hoy `toggleEv`).
5. `'resumen'`: `{tipo:'confirmar'}` → empieza el reparto. `pasoGuia` expone lo necesario para pintar el resumen (jugadores con nombres, epidemias, modo, eventos).
6. `'mano'` (una vez por jugador, en orden de turno; `jugador` y `nombre` del que recibe; `n` = `HAND[players]`): `{tipo:'mano', ids:[...]}` con exactamente `HAND[players]` cartas distintas, no repartidas ya, de ciudades o de eventos solo si `events` → se añaden a `S.pl.dealt`. Igual en los dos modos.
7. `'mazo'`: `pasoGuia` expone los montones de `Logica.planPiles` (número y cartas de cada uno, con su epidemia, los mayores arriba); `{tipo:'hecho'}` → `Logica.startPlayerDeck`.
8. `'infeccionInicial'` (`k` de 9, y `cubos` = 3,3,3,2,2,2,1,1,1 según `k`): `{tipo:'ciudad', id}` con una ciudad del mazo → `Logica.drawInfection`. Una ya robada (descarte) no se acepta. Tras la novena, `fase:'robo'`, `jugador:0`, `k:1` (abre el primer jugador de la lista). `k` se deriva del estado (cartas de infección ya fuera del mazo + 1), no de una cuenta propia: cuentan también las robadas desde el Tablero.

**Partida guardada con infección apuntada pero sin montones** (decisión del usuario; sin `S.guia.nombres` ni `S.pl.piles`): la preparación sigue su orden pero da por hecha la infección ya apuntada y no la repite. Si hay menos de 9 cartas de infección fuera del mazo (descarte + eliminadas), `infeccionInicial` empieza en la siguiente (`k` = apuntadas + 1, con sus `cubos`) y pide solo las restantes; con 9 o más, o con `S.inf.epi > 0`, tras el `hecho` del mazo se pasa directamente a `fase:'robo'`, `jugador:0`, `k:1`. Nunca toca las cartas de infección ya apuntadas.

Mientras `S.pl.piles` sea `null`, el modo se puede elegir; una vez creados los montones, `modo` no se acepta (regla vigente). Los ajustes siguen siendo los de `S.pl`, así que la pestaña Jugadores ve lo mismo.

Incluye la **partida completa simulada** (spec, Decisiones de pruebas): preparación entera, varios turnos con rotación, robos en los dos modos (dos partidas), epidemias con sus tres pasos, infección con tasa creciente y Deshacer.

**Blocked by:** 01

**Status:** ready-for-agent

- [ ] `node --test` pasa (los previos incluidos) y `node --check logica.js` sin errores.
- [ ] Test de orden: desde `fresh()`, `pasoGuia(...).paso` recorre `jugadores, epidemias, modo, eventos, resumen, mano ×players, mazo, infeccionInicial ×9` y acaba en `fase:'robo'`, `jugador:0`, `k:1`.
- [ ] Test de valores: con 3 jugadores, 6 epidemias, Apuntando, sin eventos → `S.pl` = `{players:3, epis:6, modo:'apuntando', events:false}`; cada `mano` pide 3 cartas; el paso `mazo` expone 6 montones cuyos tamaños coinciden con `planPiles` y, tras `hecho`, `S.pl.piles` tiene esos tamaños (+1 de la epidemia) y `S.pl.dealt` 9 cartas.
- [ ] Test de manos con 2 y 4 jugadores: piden 4 y 2 cartas; una `mano` con una carta de otra mano, con cartas repetidas, con un número de cartas distinto o con un evento sin eventos incluidos no cambia el estado.
- [ ] Test de manos en Apuntando: tras el reparto, ninguna carta repartida aparece en `Logica.cartasPendientes(S.pl)`.
- [ ] Test de infección inicial: `cubos` por `k` es 3,3,3,2,2,2,1,1,1; `k` va de 1 a 9; repetir una ciudad ya robada no cambia el estado; al acabar, `S.inf.discard` tiene las 9 en orden.
- [ ] Test de infección ya apuntada sin montones: con un estado sin `guia` ni montones y 4 ciudades en el descarte, tras los pasos 1–7 `pasoGuia` da `infeccionInicial` con `k:5` y `cubos:2`; tras 5 ciudades más, `fase:'robo'`; el descarte conserva las 4 primeras en su orden. Con 9 ciudades ya en el descarte (y con otro estado con `S.inf.epi:1`), tras el `hecho` del mazo, `fase:'robo'` directamente y `S.inf` no cambia.
- [ ] Test de infección inicial registrada fuera de la guía: en `infeccionInicial` `k:3`, una `Logica.drawInfection` directa → `k:4`.
- [ ] Test de modo bloqueado: una respuesta `modo` con `S.pl.piles` ya creado no cambia el estado.
- [ ] Test de Deshacer en la preparación (instantáneas como en el 01): desde cada paso (jugadores, epidemias, modo, eventos, resumen, cada mano, mazo, cada carta de la infección inicial), deshacer devuelve el paso anterior con su `pasoGuia` previo; deshacer la novena carta devuelve `infeccionInicial` con `k:9`.
- [ ] Test de partida completa simulada, una en Sin apuntar y otra en Apuntando: preparación entera, al menos 2 vueltas completas de turnos, al menos 2 epidemias (una en la carta 1 y otra en la carta 2), comprobación de `n` de la infección tras cada epidemia, rotación correcta, varios Deshacer intercalados que dejan la partida en el mismo punto, y llegada a `mazoAgotado` robando hasta el final.
- [ ] Build (no hay), lint (no hay) y tests pasan. `index.html` no cambia en este ticket.
