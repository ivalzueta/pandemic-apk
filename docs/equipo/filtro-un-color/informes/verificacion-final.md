# Verificación final: filtro-un-color

- **Rama:** `feat/mapa-por-colores`
- **HEAD:** bfd83a1
- **Verificador:** eq-verificador, modo final
- **Veredicto:** **PASA** (sin fallas, sin ajenos, sin no verificables)

## Commits de la feature (desde f23dd2b)

| Commit | Contenido |
|---|---|
| 09b2f0f | docs(filtro-un-color): spec y tickets |
| 235c14c | Ticket 01: Mapa de un solo color y sin contador de brotes |
| 081f294 | Ticket 02: filtro de un color en la lista del mazo de infección |
| 743510f | Ticket 03: filtro de un color y eventos en la hoja de cartas, y CONTEXTO al día |
| bfd83a1 | Ruta corta, a petición del usuario: pestañas en orden Partida, Jugadores, Tablero, Mapa; arranque y «Nueva partida» en Partida; v34 |

## Comandos

| Comando | Resultado |
|---|---|
| `node --check` de `logica.js`, `mapa.js` y `sw.js` | OK |
| `node --test` | 140 pasan, 0 fallan |
| grep de red, de emojis y de brotes (`outUp`, `outDown`, `mk-brotes`, `Derrota`, «Elige al menos un color») en `index.html` | Sin resultados |
| `git diff f23dd2b -- sw.js` | Solo cambia `CACHE` (`pandemic-v34`) |
| Líneas borradas en `logica.js` | Solo se amplían `listaInfeccion` y `api`; no se quita lógica de juego |

## Criterios

Todos pasan en 375x812, 812x375 y 1024x768.

**Mapa**
- Un color a la vez.
- Entrar en la pestaña reinicia a «Todos».
- `VIEW` es igual a `BASE` con cada filtro.
- `tapEn` funciona solo sobre las ciudades visibles.
- Solo queda el marcador de la tasa.
- En apaisado no hay solapes.

**Tablero**
- La fila de filtros queda fija bajo la cabecera.
- Con Rojo se ven 12 filas.
- Registrar una ciudad conserva el filtro.
- La franja solo muestra la tasa.

**Hoja de cartas**
- Seis botones.
- Con Rojo hay 12 cartas, con Eventos 5, y en la partida B 11, 11 y 4.
- Al elegir una carta, la hoja se cierra.
- Al reabrirla vuelve a «Todos».
- La lista de Jugadores no se filtra.

**Comunes**
- Los tres filtros son independientes entre sí.
- No hay contador de brotes en ninguna pantalla ni tamaño.
- Las partidas A y B cargan bien. La A conserva sus 2 brotes guardados.
- Arranca en Partida, con las pestañas en orden Partida, Jugadores, Tablero, Mapa.
- Funciona sin conexión con `pandemic-v34`.
- Ningún error de consola.

## Revisión y verificación por ticket

| Ticket | Revisor | Verificador | Vueltas |
|---|---|---|---|
| 01 | APROBADO | PASA | 0 |
| 02 | CAMBIOS (1 bloqueante), luego APROBADO | FALLA, luego PASA | 1 |
| 03 | APROBADO | PASA | 0 |

**Corrección del ticket 02.** Al tocar la última carta de un montón, el ancla del desplazamiento perdía la renumeración de los montones. Ahora busca `data-g − 1`.

## Mejoras pendientes (no bloqueantes)

**Filtros (`ACT.filtro`)**
- No valida `v` y falla si no recibe `el`.
- Pulsar «Todos» cuando ya está «Todos» vuelve a encuadrar el mapa.
- `filtroMapa()` crea un `Set` por ciudad.
- `filaFiltros` lleva el valor por defecto `etiqueta='Filtro'`, que ya no se usa.

**Tablero: desplazamiento de la lista**
- Con la página en el límite inferior, queda un salto de unos 144 px al quitar el último montón. El navegador recorta `scrollY`; ya pasaba antes de esta feature.
- Al cancelar el `confirm` de «no está en el montón superior», la página se desplaza. También pasaba antes.

**Hoja de cartas**
- En apaisado, la fila de filtros no queda fija: al bajar por la lista desaparece.
- Los textos de lista vacía no tienen `aria-live`.
- La etiqueta «Filtrar cartas por color» incluye también Eventos.

**Cálculos repetidos**
- `cartasPendientes` se calcula dos veces al pintar la hoja.
- `resumenEstratos` se calcula dos veces en `viewBoard`.

**Aspecto**
- La franja del Tablero, solo con la tasa, deja un hueco a la derecha.
- Hay un comentario obsoleto: «botones de 44 px».

**Deuda**
- `S.board.outbreaks`, `changeOutbreaks` y `MAX_OUTBREAKS` siguen en el estado y en la lógica, pero ya no se usan en la interfaz.

## Observaciones

- Las capturas finales se vieron en el navegador integrado, pero no se guardaron como archivo. Las de los tickets sí están en el scratchpad.
- No se probó en la tablet real.
