# Progreso: guía paso a paso

- Rama: `feat/guia-paso-a-paso` (sale de `feat/rediseno-centro-control`, commit 1bf1180). PR propio apilado sobre el PR 4.
- Fase: aprobación (b). Verificación final PASA; seguridad SEGURO. Aprobación (a) dada el 2026-12-12 («Sí, adelante»).
- Simplificador: «en todos los tickets» (elección del usuario en rediseno-centro-control; se mantiene).
- Decisiones posteriores a la spec: «Hecho» en el paso 1 de la epidemia; lo apuntado en otras pestañas cuenta para el turno; partida con infección y sin montones sigue la preparación sin repetir la infección.

## Tickets
| # | Estado |
|---|---|
| 01 | hecho (revisor APROBADO, verificador PASA 18/18; 177 tests) |
| 02 | hecho (revisor APROBADO, verificador PASA; 194 tests) |
| 03 | hecho (revisor APROBADO, verificador PASA 17/17; «Mazo agotado» verificado por la vía real) |
| 04 | hecho (revisor APROBADO, verificador PASA) |
| 05 | hecho (revisor APROBADO, verificador PASA) |
| 06 | hecho (revisor APROBADO, verificador PASA) |

## Mejoras pendientes (no bloqueantes)
- T01 (revisor): faltan tests de «Mazo agotado» a mitad de turno (1 carta robada y mazo vacío) y de mazo vaciado con la carta 2 que aún infecta (el comportamiento ya es correcto).
- T01 (revisor): `aplicarGuia` con respuesta inválida devuelve `clone(state)` sin normalizar (las válidas sí normalizan).
- T02 (revisor): guarda `|| S.pl.piles` en la rama `modo` de `aplicarGuia` nunca se cumple (inofensiva, sin test que la ejercite).
- T02 (revisor): paso `mano` con `dealt` parcial no múltiplo de la mano (partida guardada rara) desalinea las manos.
- T02 (revisor): restos en test/guia-preparacion.test.js (`nombresR`, `sinEpi`, `config.fix`); la partida simulada usa solo 3 jugadores y pocos Deshacer en el robo.
- T03: el criterio de «Mazo agotado» del ticket usaba un snippet inválido (llenar montones de golpe); se verificó robando la última carta.
- T03 (revisor): sin foco ni aria-live al cambiar de paso; doble toque en Sí/No registra dos respuestas (Deshacer lo arregla); confirm duplicado con ACT.draw; CSS de filtros de Turno duplica el del Tablero; `input{font:inherit;user-select:text}` global; rama «la tasa se mantiene» casi inalcanzable; «la partida está perdida» en Mazo agotado; viewTurno muta FILTROS/GUIA_*; nombres sin tope en la lógica.
- T03 (verificador): en apaisado 812x375 la lista de la guía deja ~205 px visibles (4 filas).
- CONTEXTO.md: actualizar al cierre (arranque en Turno, 5 pestañas, FILTROS.turno, ganchos de la guía).
- T04 (verificador): a 360x640 no se ve ninguna carta de la guía sin desplazar (Epidemia + filtros + barra de pestañas).
- T04 (revisor): las cartas de la guía llevan también `data-pend`; `cartasPendientes` se calcula dos veces por pintado; comentario de `listaPendientes` desactualizado; con todos los eventos robados el botón E sigue apareciendo.
- T05 (decisiones aceptadas por el jefe, a enseñar al usuario): epidemias/modo/eventos resaltan el valor actual antes de responder; en la mano se pueden marcar más de n (Confirmar solo con n exactas); textos de las preguntas propuestos por el desarrollador.
- T05 (revisor): la lista de la infección inicial se arma en index.html (mover a logica.js con test); GUIA_SEL puede conservar cartas repartidas desde Jugadores; se pierde el foco al marcar carta o elegir nº de jugadores.
- T05 (verificador): botón Confirmar deshabilitado de la mano a 2,69:1 (opacidad .5; exento WCAG, el contador sí cumple).
- T06 (revisor): en apaisado bajo `main.turno .filtros` conserva `margin:0 -14px` sin el padding que compensaba (estético; medido sin desborde).
