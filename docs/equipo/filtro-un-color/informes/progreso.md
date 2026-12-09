# Progreso: filtro-un-color

- **Rama:** `feat/mapa-por-colores` (la que publica Pages), sobre f23dd2b.
- **Petición del usuario:** filtro por colores también al elegir las cartas que salen; un solo color a la vez en todas partes (también en el Mapa); sin contador de brotes en ninguna pantalla.
- **Decisiones del grill-me:** en las dos pantallas (lista del Tablero y hoja «¿Qué carta salió?»); colores ocultos no se ven; un solo color, retocar el activo vuelve a Todos; filtros independientes que se reinician; botón «Eventos» en la hoja; el descarte no se filtra; fila fija bajo la franja; textos de lista vacía (propuestas aceptadas).
- **Aprobación (a):** spec y tickets 01-03 aprobados («ok»). Decisiones del arquitecto aceptadas con la aprobación: «Eventos» visible aunque la partida no tenga eventos; puede ir como icono.
- **Simplificador:** en todos los tickets (elección del usuario para este proyecto).
- **Deuda anotada:** `S.board.outbreaks`, `changeOutbreaks` y `MAX_OUTBREAKS` se quedan sin interfaz.

## Ticket 01: Mapa de un color y sin brotes

- En curso.
