# Verificación final: guía paso a paso

- Rama: `feat/guia-paso-a-paso` (base 1bf1180, en `feat/rediseno-centro-control`).
- Fecha: 2026-12-12.
- Verificador: **PASA**. Seguridad: **SEGURO** (sin bloqueantes).

## Commits

| Commit | Contenido |
|---|---|
| 5cf11c6 | docs: spec y tickets |
| 630c026 | 01: máquina de pasos del turno |
| e8898a9 | 02: preparación en la máquina de pasos |
| de872d9 | 03: pestaña Turno con el turno guiado (Sin apuntar) |
| 068fe29 | 04: «¿Qué carta salió?» en la guía (Apuntando) |
| a220192 | 05: preparación guiada en la pestaña Turno |
| 2bc8956 | 06: cierre en pantallas bajas, apaisado y contexto |

## Comandos

| Comando | Resultado |
|---|---|
| `node --test` | 194/194 (155 previos + 39 nuevos) |
| `node --check logica.js mapa.js sw.js` | correcto |
| Partida completa en navegador (preparación, 5 epidemias, Deshacer en cada tipo de paso, hasta «Mazo agotado») | 375x812 y 800x1280, en los dos modos: 157 pasos sin problemas (botones tapados, < 44 px, desbordamiento, contraste < 4.5, emojis) |
| Dispositivos | 360x640, 375x667, 375x812, 812x375, 800x1280 y 1280x800 sin fallos |
| Sin conexión | arranca en Turno desde el SW (`pandemic-v35`) y se juega un turno completo |

## Criterios de la spec, por bloques

Todos PASAN: pestaña Turno y arranque; preparación (jugadores, configuración, mano inicial, mazo con los montones mayores arriba, infección inicial con cubos); turnos con rotación; robo Sin apuntar y Apuntando; epidemia en tres pasos; infección por probabilidad con filtro; Deshacer; partidas guardadas antiguas (A, B y del rediseño con montones: el asistente no cambia `S.inf`, `S.pl` ni `S.board`); registros desde otras pestañas; accesibilidad, estilo y dispositivos; giro y recarga; sin conexión; regresión de Tablero, Mapa, Jugadores y Partida.

## No verificable

- Tablet y móvil reales (solo emulación con Chrome for Testing).
- Rotación de turnos con 2 y 4 jugadores en navegador: cubierta por los tests de lógica.

## Seguridad

- Los nombres de jugadores (texto libre) se escapan en todos los puntos donde se pintan. Sin dependencias, red ni cambios en `sw.js`.
- Mejorable: `normalize()` no valida `S.guia`. Con un `localStorage` manipulado (mismo origen), `turno` fuera de rango muestra «Turno de undefined», `epiPaso: 5` muestra «paso 5 de 3», y valores extremos de `pl0`/`inf0` podrían colgar la app al arrancar. Siempre se puede salir con «Nueva partida» en los casos medidos.

## Ajenos

Ninguno. Los fallos conocidos del CONTEXTO no se han tocado.

## Mejoras pendientes (no bloqueantes)

- Validar `S.guia` y `S.inf.robadas` en `normalize()` y escapar los valores numéricos que van en atributos (seguridad).
- Tests de «Mazo agotado» a mitad de turno y con el mazo vaciado en la carta 2 (el comportamiento ya es correcto).
- `aplicarGuia` con respuesta inválida devuelve el estado sin normalizar; guarda `|| S.pl.piles` inalcanzable en la rama `modo`.
- Paso `mano` con `dealt` parcial no múltiplo de la mano (partida guardada rara) desalinea las manos.
- Restos en `test/guia-preparacion.test.js`; la partida simulada solo usa 3 jugadores.
- Accesibilidad: sin foco ni `aria-live` al cambiar de paso; se pierde el foco al marcar carta o elegir el número de jugadores.
- Doble toque en Sí/No registra dos respuestas (Deshacer lo corrige).
- La lista de la infección inicial se arma en `index.html` (mejor en `logica.js` con test).
- `GUIA_SEL` puede conservar cartas repartidas desde Jugadores.
- Duplicados: texto del `confirm` de ciudad y CSS de filtros de Turno; `input{…}` global; `cartasPendientes` calculado dos veces; `data-pend` en las cartas de la guía; comentario de `listaPendientes` desactualizado.
- Con todos los eventos robados, el botón E sigue apareciendo.
- Botón Confirmar deshabilitado de la mano a 2,69:1 (exento en WCAG; el contador sí cumple).
- Apaisado bajo: la fila de filtros de Turno conserva `margin:0 -14px` sin compensar (estético).
- «Mazo agotado» dice «la partida está perdida» (la spec deja la derrota fuera salvo este paso).

## Decisiones tomadas durante la construcción (para el usuario)

- Epidemias, modo y eventos aparecen resaltados con el valor actual antes de responder.
- En la mano se pueden marcar más cartas de las que tocan; «Confirmar» solo se activa con el número exacto.
- Los textos de las preguntas y del resumen («¿Todo correcto?», «Confirmar y repartir»…) los propuso el desarrollador.
