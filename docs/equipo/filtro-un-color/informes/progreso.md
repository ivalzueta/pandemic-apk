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

- Criterio (1) de lógica corregido por el jefe de proyecto (Yakarta, roja, está en el montón superior del escenario).
- Desarrollador: `Logica.filtrarLista` y `g` en `listaInfeccion` (6 tests), fila fija `[data-filtros="infeccion"]` («Filtrar mazo por color»), texto de lista vacía, reinicio al entrar, ancla al montón pintado más cercano. v32. Simplificador: nada.
- Revisor CAMBIOS (1 bloqueante) y verificador FALLA: el ancla no compensaba la renumeración de `data-g` cuando el montón tocado se vacía (saltos de 1443 y 293 px; regresión también con «Todos"). Corrección 1: `baja` → buscar `data-g−1`; fila con `margin:0 -14px` para tapar la tira del descarte. Revisor APROBADO; verificador PASA (≤0,2 px con margen). Ticket 02 hecho.
- Mejorables: al cancelar el `confirm` de «no está en el montón superior» la página se desplaza la distancia entre montones (preexistente; decidir `baja` tras la acción); con el scroll en el límite inferior queda un salto de ~144 px por recorte del navegador (preexistente, HEAD salta 150 px); la fila del Mapa sigue con `aria-label="Filtro"`; `+x.dataset.g`; `resumenEstratos` calculado dos veces en `viewBoard`.

## Ticket 03: filtro de la hoja y cierre

- Desarrollador: `Logica.filtrarPendientes` (3 tests), fila `[data-filtros="hoja"]` con «Eventos» (`#i-cards`), `htmlHoja()`, `listaPendientes` con `o.filtro`, reinicio en `askPlayerCard()`, `ACT.filtro` repinta solo `#sheet`, etiqueta «Filtrar mapa por color». v33. El jefe de proyecto actualizó `CONTEXTO.md`. Simplificador: dos ternarios fusionados. Revisor APROBADO; verificador PASA (140 tests, sin conexión, prueba de humo en los tres tamaños, partidas A y B). Ticket 03 hecho.
- Mejorables: `cartasPendientes` se calcula dos veces al pintar la hoja; valor por defecto `etiqueta='Filtro'` sin uso; la etiqueta «Filtrar cartas por color» incluye Eventos; los textos de vacío no tienen `aria-live`; la fila de la hoja no es fija en apaisado (al desplazar la lista desaparece); `ACT.filtro` no valida `v`.

## Siguiente

- Petición del usuario (ruta corta, tras el ticket 03): orden de pestañas Partida, Jugadores, Tablero, Mapa; la app abre en Partida y «Nueva partida» lleva a Partida.
- Ruta corta (eq-becario): pestañas reordenadas, arranque y «Nueva partida» en Partida, v34. Diff revisado por el jefe de proyecto (5 líneas) y comprobado en la vista previa a 375x812. Hecho.

## Verificación final

- eq-verificador (modo final): PASA. Informe en `informes/verificacion-final.md`. Pendiente: aprobación (b) del usuario para push.
