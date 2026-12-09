# 04: Jugadores: preparación de partida y lista de pendientes con el estilo nuevo

**What to build:** La preparación (jugadores, epidemias con dificultad, modo, eventos, montones resultantes, mano inicial con rejilla de cartas) y la lista «Cartas que quedan» del modo Apuntando adoptan el estilo nuevo (segmentos, chips, colores fijos por enfermedad, Eventos en verde #3DDC97) sin cambiar opciones ni comportamiento.

**Blocked by:** 01, 03 (mismo `viewPl` en `index.html`)

**Status:** ready-for-agent

- [ ] En preparación, los botones `[data-a="set"]`, `[data-a="modo"]` (con `aria-pressed`) y la casilla de eventos funcionan como antes; el seleccionado se marca en cian; todos ≥ 44 px.
- [ ] Las cartas de la mano inicial se marcan/desmarcan como antes y el contador «N/M» se actualiza.
- [ ] Con modo Apuntando en partida, `[data-lista="pendientes"]` conserva grupos `[data-grupo="B|Y|K|R|E"]` y cartas `[data-pend]`; cada grupo usa su color fijo (Azul #4C8DFF, Amarillo #F5C33B, Negro #B4BEC8, Rojo #FF4D5E, Eventos #3DDC97).
- [ ] Contraste de texto ≥ 4.5:1; sin emojis.
- [ ] `node --test` pasa; prueba de humo correcta.
