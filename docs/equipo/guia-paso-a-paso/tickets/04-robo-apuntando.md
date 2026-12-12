# 04: Turno en modo Apuntando: «¿Qué carta salió?» dentro de la guía

**What to build:** En modo Apuntando, el paso de robo de la pestaña Turno pregunta «Carta k de 2 · ¿Qué carta salió?» con la lista de cartas pendientes (`Logica.cartasPendientes`: por colores y los eventos aparte), dentro de la propia guía (no en la hoja modal), con el filtro de un color de la hoja (`B|Y|K|R|E|todos`) en el ámbito `turno`, que vuelve a «Todos» al empezar cada robo. Tocar una carta la registra (`{tipo:'carta', id}`) y un botón «Epidemia» en la misma pregunta abre la epidemia guiada del ticket 03 (`{tipo:'epidemia'}`). Cada respuesta es un paso de Deshacer. La hoja «¿Qué carta salió?» de Jugadores no cambia.

Ganchos: lista `[data-lista="guia-cartas"]` con grupos `[data-grupo="B|Y|K|R|E"]` y cartas `button[data-a="guia"][data-resp="carta"][data-id="<id>"]`; botón `[data-a="guia"][data-resp="epidemia"]`; filtro `[data-filtros="turno"]` con `E` (Eventos) solo si la partida incluye eventos. Mismos mensajes de lista vacía que la hoja («No quedan cartas de este color», «No quedan eventos»).

**Blocked by:** 03

**Status:** ready-for-agent

- [ ] `node --test` pasa y `node --check logica.js` sin errores.
- [ ] Con la partida antigua B del CONTEXTO tras el asistente: `[data-guia][data-fase="robo"]` muestra `[data-lista="guia-cartas"]` y ni 7, ni 12, ni 49 aparecen como `[data-resp="carta"][data-id]`; no hay botones `[data-resp="si"]` ni `[data-resp="no"]`.
- [ ] Tocar una carta: desaparece de la lista, `[data-progreso][data-k]` pasa de 1 a 2, aparece en `S.pl.drawn` y deja de estar en `[data-lista="pendientes"]` de Jugadores. Tras la segunda, `data-fase="infeccion"`.
- [ ] `[data-resp="epidemia"]` lleva a `data-epi-paso="1"`; al acabar el paso 3, la guía vuelve al robo pendiente (o a infectar si era la carta 2).
- [ ] Filtro: con `[data-ambito="turno"][data-v="E"]` solo queda `[data-grupo="E"]`; con `B`, solo azules; con una partida sin eventos no existe `[data-v="E"]`. Al pasar a la carta 2, el pulsado es `todos`.
- [ ] Robo apuntado desde la hoja de Jugadores (`ACT.pdraw()` y `ACT.elegir(id)`) en la carta 1 → al volver a Turno, `data-k="2"` y esa carta ya no está en la lista.
- [ ] Deshacer tras tocar una carta la devuelve a la lista y a `data-k="1"`.
- [ ] Cartas y botón Epidemia ≥ 44 px; contraste ≥ 4.5:1; los ganchos de la hoja de Jugadores (`[data-lista="elegir"]`, `[data-filtros="hoja"]`) siguen funcionando igual.
- [ ] Build (no hay), lint (no hay) y tests pasan.
