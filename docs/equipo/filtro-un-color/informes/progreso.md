# Progreso: filtro-un-color

- **Rama:** `feat/mapa-por-colores` (la que publica Pages), sobre f23dd2b.
- **Petición del usuario:** filtro por colores también al elegir las cartas que salen; un solo color a la vez en todas partes (también en el Mapa); sin contador de brotes en ninguna pantalla.
- **Decisiones del grill-me:** en las dos pantallas (lista del Tablero y hoja «¿Qué carta salió?»); colores ocultos no se ven; un solo color, retocar el activo vuelve a Todos; filtros independientes que se reinician; botón «Eventos» en la hoja; el descarte no se filtra; fila fija bajo la franja; textos de lista vacía (propuestas aceptadas).
- **Aprobación (a):** spec y tickets 01-03 aprobados («ok»). Decisiones del arquitecto aceptadas con la aprobación: «Eventos» visible aunque la partida no tenga eventos; puede ir como icono.
- **Simplificador:** en todos los tickets (elección del usuario para este proyecto).
- **Deuda anotada:** `S.board.outbreaks`, `changeOutbreaks` y `MAX_OUTBREAKS` se quedan sin interfaz.

## Ticket 01: Mapa de un color y sin brotes

- En curso.
- Desarrollador: `siguienteFiltro` con test, `FILTROS` por ámbito, `filaFiltros`, Mapa de un color, brotes y «Derrota» fuera, v31. Simplificador: quitado `i-minus`. Revisor APROBADO; verificador PASA (131 tests). Ticket 01 hecho.
  - Para el ticket 02/03: `ACT.filtro` solo repinta el ámbito `mapa` (añadir repintado y reinicio de `infeccion` y `hoja`); no existe `#d-E` (Eventos necesita icono o trato aparte); la etiqueta del grupo es «Filtro» para todos los ámbitos (pasarla por ámbito, habrá dos grupos con la hoja abierta).
  - Mejorables: `ACT.filtro` no valida `v` y falla sin `el`; `filtroMapa()` crea un `Set` por ciudad; `linksD` podría usar `FILTROS.mapa` como clave; comentario «botones de 44 px» en el CSS del marcador ya no aplica; pulsar «Todos» sobre «Todos» reencuadra; `reservaMapa` devuelve `izquierda/derecha` siempre 0.
  - Franja del Tablero: solo la tasa, alineada a la izquierda con hueco a la derecha (estético).

## Ticket 02: filtro de la lista del Tablero

- En curso.
