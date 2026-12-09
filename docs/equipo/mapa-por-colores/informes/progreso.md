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
- Desarrollador: hecho (v28). Medidas: con un color solo, k 1,6-3 en vertical y tableta; en apaisado queda en el del mundo (ticket 05). Etiquetas: los márgenes de `encuadreCiudades` no cubren los nombres (San Petersburgo, Jartum, Johannesburgo, Sídney se cortarían). Con Azul o Amarillo solos en vertical k < 2 y no se ven nombres.
- Decisión del usuario: con «Todos» no se muestran nombres en Mapa; al filtrar se muestran siempre. Añadido a la spec y como criterios al ticket 03; el encuadre debe dejar sitio a las etiquetas (se permite tocar `encuadreCiudades` con test).
- Tras ver la captura (Azul en vertical, k 1,38, nombres amontonados), el usuario elige «Solo porcentaje junto a la ciudad»: al filtrar se ve siempre el porcentaje y el nombre solo con k ≥ 2; con «Todos», nada. Spec y criterio del ticket 03 actualizados (corrección 2).
- Simplificador: `ciudadesVisibles()`, comentario recolocado, `aria-label` sin ternario. Revisor APROBADO; verificador PASA (130 tests, v28). Ticket 03 hecho.
  - `BASE.k` a 375x812: Azul 1,83 · Amarillo 1,87 · Negro 2,94 · Rojo 3 · Amarillo+Rojo 1,04 · Azul+Amarillo 1,79 · Todos 1. Nombres visibles en `BASE` solo con Negro y Rojo (k ≥ 2). En 812x375 todo queda en 0,352 (ticket 05).
  - Sospechas medidas: ninguna etiqueta cortada (lo más justo: Sídney 6 px con Amarillo+Rojo a 375x812; Buenos Aires 13 px sobre «Ver todo» a 1024x768); «Ver todo» no aparece al apuntar.
  - Mejoras pendientes: clave de `linksD` sacada de `FILTRO` y no de `vis`; nombre de la bandera global `reenc`; literal `['B','Y','K','R']` en `mapBase` en vez de `COLS`; con «Todos» se miden etiquetas sin necesidad; test de etiquetas se salta `k ≤ kMundo` y los ejes limitados; pulsar «Todos» con todo encendido reencuadra y pierde el zoom; unificar las dos ramas de `encuadreCiudades`; con Azul a 2x los nombres de Europa y costa este se solapan (decisión de producto si molesta).

## Ticket 04: Tablero sin mapa, con franja

- En curso.
- Desarrollador: franja `[data-franja]` (54 px; 60 en tableta), lista 114,5 px más arriba que en 19bd815; quitada rejilla apaisada, `#dock.board` y reinicio de `VISTA`/`BASE`. Simplificador: `listaTasa(ri)` compartida. Revisor APROBADO; verificador PASA (130 tests, v29). Ticket 04 hecho.
  - Sospechas medidas: franja cabe a 375 (14 px por lado) y a 320; botones de brotes pegados al contador pero sin solaparse; ancla < 0,2 px; girar en Tablero y entrar en Mapa da `BASE`.
  - Mejorables para el ticket 05: rama muerta del Tablero en `porcentajesVisibles` y su comentario; `onResize` rama `else` sobra; CSS `.map{margin}` y `.map>svg{height:auto}` pisados y comentario «proporción 2:1» obsoleto; comentario de la media query de Jugadores; duplicación de botones/contador/etiqueta de epidemias entre `franja()` y `marcadores()`; icono `#i-map` en la pestaña Tablero (fuera de alcance).
  - Apaisado 812x375: el Mapa mide 778x137 px — es lo que rehace el ticket 05.

## Ticket 05: diseño adaptable, cierre y tablet

- Pendiente.
- Desarrollador: apaisado bajo con filtros en columna a la izquierda y dock a la derecha (`--dockw`), mapa 137 → 247 px; marcadores con `cqmin` (`.map` `container-type:size`); safe-area; limpiezas (rama del Tablero en `porcentajesVisibles`, `else` de `onResize`, CSS `.map` pisado, comentarios); `onResize` no reencuadra si el ancho no cambia y el alto varía < 20 %. v30. Simplificador: quitado un `min-height` repetido.
- CONTEXTO actualizado por el jefe de proyecto (pestaña Mapa, `FILTRO`/`VISTA`/`BASE`, ganchos, apaisado, franja, snippets `tapEn` y de ciudades fuera, v30, lecciones).
- Revisor: CAMBIOS (2 bloqueantes): CONTEXTO decía que «Ver todo» sale con `VIEW.k>1` y faltaba `tapEn` (corregido por el jefe de proyecto); en apaisado `.pips{display:none}` quita el nombre accesible «n de 8 brotes» (corrección 1 al desarrollador).
- Verificador: PASA salvo «Actualización desde v25» NO VERIFICABLE en el panel (no registra el SW servido desde otra copia; 304 del servidor). Se comprobará en la tablet, que tiene instalada la versión publicada (v25).
- `BASE.k` (375x812 / 812x375 / 1024x768 / 1200x1920): Todos 1 / 0,86 / 1 / 1 · Azul 1,83 / 1,91 / 1,97 / 2 · Amarillo 1,87 / 1,14 / 1,84 / 2,07 · Negro 2,94 / 1,65 / 2,58 / 3 · Rojo 3 / 1,04 / 1,68 / 3 · Amarillo+Rojo 1,04 / 1,03 / 1,2 / 1,21.
- Mejorables del ticket 05: `medirMapa(reencuadrar, ajustar)` con dos booleanos excluyentes; en apaisado el foco de los brotes va de derecha a izquierda (DOM `outUp` antes que `outDown` con `order`); el modo `ajustar` acota `BASE` sin recalcularla con la reserva nueva (medido a 375x700: sin problemas); safe-area inferior en apaisado no medible en el panel.
- Corrección 1: `.pips` oculto solo a la vista en apaisado (clip). Revisor APROBADO; verificador PASA. Criterios del verificador marcados salvo «Actualización desde v25» (pendiente, en la tablet). Commit del código antes de la prueba en la tablet.

## Publicación

- Aprobación (b): «Pages desde la rama nueva». Push de `feat/mapa-por-colores`, PR 3 https://github.com/ivalzueta/pandemic-apk/pull/3 (→ `feat/montones-y-lista`). Pages cambiado a `feat/mapa-por-colores` (`/`); el cambio de origen no lanzó build y hubo que pedirlo con `POST pages/builds`. Publicado f23dd2b con `pandemic-v30`.
- Pendiente del usuario: actualizar la app en la tablet y probar (incluida la actualización desde v25).
