# Progreso: mapa-por-colores

- Rama `feat/mapa-por-colores`, apilada sobre `feat/montones-y-lista` (19bd815).
- Grill-me hecho; spec y tickets 01-05 aprobados por el usuario (aprobación a, «sí»). Commit ed32243.
- Simplificador: el usuario eligió «en todos los tickets» en el proyecto; se sigue aplicando.
- La app publicada (GitHub Pages) sale de `feat/montones-y-lista`: esta rama no se publica hasta la aprobación (b).

## Ticket 01: encuadre por vista y por ciudades

- Desarrollador: hecho, 125 tests. Criterio de San Francisco–Sídney corregido (era imposible: k ≈ 1,24× el del mundo).
- Riesgo para el ticket 03/05: en apaisado (vista 570x250) con la reserva realista, el grupo azul+amarillo no cabe en la zona libre en vertical (San Petersburgo a ~73 unidades del borde frente a ~84 de reserva). Habrá que reducir la reserva en esa vista.
- Verificador: FALLA solo en la zona libre en apaisado 570x250 con azul+amarillo (las otras 34 combinaciones cumplen). Es límite geométrico: a kMin el mapa llena el alto. El jefe de proyecto exime ese eje en el criterio y lo pasa al ticket 05 (apaisado nuevo con filtros en columna y reserva por esquinas).
- Revisor: CAMBIOS (1 bloqueante: la excepción del test eximía el eje Y de más; en vertical nunca se comprobaba). Corrección 1: exención acotada a k = kMin con el eje lleno; comentario obsoleto de SF–Sídney arreglado. 125 tests (comprobado por el jefe de proyecto). Ticket 01 hecho.
  - Mejoras pendientes: `ZOOM_MIN` exportado ya no limita nada (nombre engañoso); `vistaDe(0,0)` da `h:NaN` (guarda o aviso para el ticket 02, si se mide `.map` oculto); en el test, desestructurar el ancho y quitar el `res || undefined` repetido.
  - Para el ticket 03: medir que nombres y porcentajes no se corten en el borde de `.map` ni queden bajo los marcadores con un solo color (márgenes `MARGEN_LADO` 8 y `MARGEN_ETIQUETA` 30).

## Ticket 02: pestaña Mapa

- En curso.
- Desarrollador: hecho (125 tests; v27). Criterio de giro corregido: `--hs` no cambia porque k ≤ 1 tras girar; se comprueba `--u`.
  - Para el ticket 05 (no bloquea): a 375x812 con «Todos», el mundo es una franja de 343x171 en un recuadro de 618 px y el borde del `rect.sea` se nota frente al fondo `#061c33`; cualquier `resize` en Mapa vuelve a `BASE`, y en el navegador móvil mostrar u ocultar la barra de direcciones lo dispara (en la app instalada no hay barra). Valorar reencuadrar solo si cambia el ancho u la orientación.
- Simplificador: `lejosDeBase()` para la condición repetida. Revisor APROBADO; verificador PASA. Ticket 02 hecho.
  - Para el ticket 03 (importante): `medirMapa` recalcula `BASE` en cada `render()`; con `BASE` = `encuadreCiudades(..., reserva medida)` podría variar y hacer aparecer «Ver todo» tras apuntar una carta. Recalcular `BASE` solo cuando cambie el tamaño o el filtro.
  - Mejoras pendientes: `--dockh` acoplado a mano al alto del botón y al padding del dock (comentar); `--hdr` duplicado en la media query apaisada; `body:has(main.mapa) #dock` podría ser una clase en el dock; `toMapUnits` usa `Mapa.W` donde sería más claro `VISTA.w`; `onResize` reencuadra aunque el tamaño no cambie; notch en apaisado (ticket 05); el Tablero ya no conserva el zoom al volver de otra pestaña (desaparece con el ticket 04, que quita el mapa del Tablero).

## Ticket 03: filtro de colores

- En curso.
