# 02: Pantalla Partida: chips de configuración, «En curso» y KPIs

**What to build:** La pestaña Partida adopta el diseño de `diseno/Main.dc.html`: chips con número de jugadores, dificultad con su número de epidemias y modo (mostrando la configuración elegida aunque no haya empezado la partida; modo de partida antigua según `resolveModo`), marca «En curso» solo cuando hay montones, y tres KPIs: «Epidemias» como salidas/configuradas («N/M»), «Cartas de infección» = ritmo de infección actual, «Cartas de jugador» = restantes o «—» sin montones. «Cómo funciona», «Limitaciones» y la zona de peligro (Reiniciar mazo, Nueva partida) con el estilo nuevo y la misma confirmación. Solo presentación: las cifras salen de datos existentes.

**Blocked by:** 01

**Status:** ready-for-agent

- [ ] Con `S=fresh();H=[];save();render()` en Partida: chips muestran los valores de preparación (p. ej. «4 jugadores», dificultad + «5 epidemias», «Sin apuntar») y no aparece «En curso»; KPI de cartas de jugador muestra «—».
- [ ] Tras `ACT.start()`: aparece «En curso»; KPI Epidemias muestra `${S.inf.epi}/${S.pl.epis}` (p. ej. «0/5»); tras una epidemia, «1/5».
- [ ] KPI «Cartas de infección» coincide con la casilla `aria-current="step"` de `[data-marcador="tasa"]` del Tablero; KPI «Cartas de jugador» coincide con el total de cartas de Jugadores.
- [ ] Partida antigua B del CONTEXTO (sin modo, con cartas apuntadas) muestra el chip «Apuntando»; la A, «Sin apuntar».
- [ ] «Nueva partida» pide confirmación y, aceptada, deja la app en Partida con estado nuevo (como antes).
- [ ] A 375×812 y 390×844 la pantalla coincide en estructura con `diseno/Main.dc.html` (las cifras del diseño son de relleno).
- [ ] Botones ≥ 44 px de alto; contraste de texto ≥ 4.5:1 (chips #C5D1D7 incluidos).
- [ ] `node --test` pasa; ganchos `data-*` intactos; prueba de humo correcta.
