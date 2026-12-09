# 05: Tablero: lista del mazo de infección y pista de 7 casillas

**What to build:** El Tablero adopta `diseno/Tablero.dc.html`: todos los montones del mazo de infección; el de arriba con borde cian y cabecera «ARRIBA · N CARTAS»; barra de porcentaje por ciudad (escala sobre 100 %, número al lado) en todos los montones con porcentaje; «Mazo completo» al final. La franja `[data-franja]` muestra la tasa como pista de 7 casillas con la actual en naranja, solo lectura, conservando `[data-marcador="tasa"]`, `aria-current="step"` y `.past`. Filtro de un color con el estilo nuevo, fijo bajo la cabecera, con su comportamiento actual (omitir montones sin el color, mensaje de vacío).

**Blocked by:** 01

**Status:** ready-for-agent

- [ ] Ganchos intactos: `.deck[data-lista="infeccion"]`, `section[data-stratum][data-g]`, `button[data-a="draw"][data-carta][data-level]`; tocar una fila registra la carta como antes (y conserva el anclaje de scroll).
- [ ] El montón superior tiene borde cian (#5CC8FF) y su cabecera dice «ARRIBA · N CARTAS» con N = tamaño del montón superior.
- [ ] Cada fila con porcentaje lleva barra cuyo ancho es p×100 % del carril y el número al lado; los porcentajes coinciden con `Logica.listaInfeccion(S.inf)`.
- [ ] El último montón se rotula «Mazo completo».
- [ ] `[data-marcador="tasa"]` tiene 7 casillas, exactamente una con `aria-current="step"` y en naranja (#FF6B3D); tocarla no cambia nada.
- [ ] El snippet `pegada()` del CONTEXTO da `true` tras hacer scroll; con filtro activo se omiten montones sin el color y, si no queda ninguno, aparece «No quedan ciudades de este color en el mazo».
- [ ] A 375×812 y 390×844 coincide en estructura con `diseno/Tablero.dc.html`; contraste ≥ 4.5:1; filas ≥ 44 px.
- [ ] `node --test` pasa; prueba de humo correcta.
