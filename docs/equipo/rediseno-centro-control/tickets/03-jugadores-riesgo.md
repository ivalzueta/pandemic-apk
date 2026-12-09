# 03: Jugadores en partida: panel de riesgo, montones y nota de Epidemia

**What to build:** En Jugadores con partida en curso: panel grande «Epidemia en este turno» con porcentaje y barra (gris con 0 %, ámbar #FFB23E bajo 50 %, naranja #FF6B3D desde 50 %), frase explicativa, cartas en el mazo y «turnos de margen» (`floor(restantes/2)`, el mismo cálculo actual). Frase (lógica pura nueva en `logica.js` con tests, la interfaz solo pinta): normal «Robas 2 de las N cartas que quedan en el montón X.» (singular si N=1); si la epidemia del montón actual ya salió «La epidemia del montón X ya salió.»; si el robo cruza de montón «Robas 2 cartas: la última del montón X y la primera del montón Y.» (esta gana aunque la epidemia del montón actual ya haya salido); con el mazo agotado se mantiene el aviso actual. Umbrales de color nuevos e intencionados (sustituyen 20 %/50 %). Montones con estado agotado/actual/pendiente (actual en cian; agotado con texto #7A8C96, panel más oscuro y etiqueta «Agotado») y leyenda con solo «epidemia ya salió» y «aún oculta» (se quita «N turnos»). Botón Epidemia como acción principal naranja con nota «Si sale la epidemia, pulsa Epidemia y el riesgo baja a 0 % hasta el montón X+1.» (último montón: «…hasta el final del mazo.»), solo mientras la epidemia del montón actual sigue oculta. Mazo agotado conserva su aviso. Referencia: `diseno/Jugadores.dc.html`.

**Blocked by:** 01

**Status:** ready-for-agent

- [ ] Nuevos tests en `test/logica.test.js` para la frase: caso normal, singular (N=1), epidemia ya salida, robo que cruza dos montones (texto exacto «Robas 2 cartas: la última del montón X y la primera del montón Y.») y cruce con la epidemia del montón actual ya salida (gana la de cruce); `node --test` pasa.
- [ ] El porcentaje del panel es el mismo valor que hoy (`Logica.probEpidemic(S.pl,2)`); con 0 % el color computado es `rgb(147, 164, 174)`, con 0 < p < 50 % `rgb(255, 178, 62)` y con ≥ 50 % `rgb(255, 107, 61)`; la barra usa el mismo color y su ancho corresponde al porcentaje.
- [ ] «Turnos de margen» muestra `Math.floor(restantes/2)`; el panel no existe sin montones (preparación).
- [ ] Con el mazo agotado se ve el aviso actual («Mazo agotado» y su texto), sin frase de riesgo.
- [ ] La nota de Epidemia aparece solo si el montón actual tiene `data-epi="oculta"`, nombra el montón siguiente, y en el último dice «hasta el final del mazo.».
- [ ] Ganchos `[data-pile][data-estado][data-epi]` intactos; el montón `data-estado="actual"` tiene borde/acento cian (#5CC8FF); los `data-estado="hecho"` tienen texto `rgb(122, 140, 150)` (#7A8C96), fondo más oscuro que los pendientes y la etiqueta «Agotado»; la leyenda contiene «epidemia ya salió» y «aún oculta» y no contiene «turnos».
- [ ] Botón Epidemia naranja (#FF6B3D, texto #1A0A04), ≥ 44 px, y sigue abriendo el flujo de epidemia; contraste ≥ 4.5:1 en todo el panel.
- [ ] A 375×812 y 390×844 coincide en estructura con `diseno/Jugadores.dc.html`.
- [ ] Prueba de humo correcta y apaisado bajo mantiene el dock a la derecha.
