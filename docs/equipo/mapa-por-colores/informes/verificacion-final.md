# Verificación final: mapa-por-colores

- **Rama:** `feat/mapa-por-colores`
- **Base:** 19bd815
- **HEAD:** 9ef3ee3
- **Fecha:** 9-12-2026

**VEREDICTO: PASA.** No hay fallas ni ajenos. Una historia queda **NO VERIFICABLE** en el panel: la 77, «Actualización desde v25». Se comprobará en la tablet después de publicar.

## Commits de la rama

| Commit | Mensaje |
|---|---|
| ed32243 | docs(mapa-por-colores): spec y tickets |
| c3f8b4a | feat(mapa): encuadre para vistas de cualquier proporción y por grupo de ciudades (ticket 01) |
| 0f863e4 | feat(mapa): pestaña Mapa con el mapa a pantalla completa (ticket 02) |
| 0efed18 | feat(mapa): filtro de colores con encuadre por selección (ticket 03) |
| 9f28dcc | feat(tablero): Tablero sin mapa, con franja de tasa y brotes (ticket 04) |
| 9ef3ee3 | feat(mapa): diseño adaptable de la pestaña Mapa y contexto al día (ticket 05) |

## Comandos

| Comando | Resultado |
|---|---|
| `for f in logica.js mapa.js sw.js; do node --check $f; done` | OK |
| `node --test` | 130 tests: 130 pasan, 0 fallan |
| `git diff 19bd815 -- sw.js` | Solo cambia `CACHE`, de `pandemic-v25` a `pandemic-v30` |
| `git diff 19bd815 -- logica.js` | Vacío |
| Grep de URLs, `@import` y `@font-face` | Sin resultados |
| Archivos nuevos que no sean `.md` ni tests | Ninguno: ni imágenes ni fuentes |
| Grep de arte original (`pandemi`, `<image`, `data:image`) | Sin resultados |
| Grep de emojis en `index.html` | Sin resultados |
| `grep -c 'data-filtros\|data-franja\|VISTA\|encuadreCiudades' CONTEXTO.md` | 6, y cita `pandemic-v30` |

## Historias de la spec

Medidas en la vista previa a 375x812, 812x375 y 1024x768.

| Historias | Resultado | Evidencia |
|---|---|---|
| 1-3: pestaña Mapa | PASA | Orden de pestañas: Tablero, Jugadores, Partida, Mapa. La app arranca en Tablero. |
| 4-9: pantalla completa y giro | PASA | Mapa de 566, 247 y 522 px de alto (mínimos: 480, 200 y 420). Sin desplazamiento ni solapes. Al girar se conserva el filtro, `VIEW===BASE` y los valores de la partida. |
| 10-16, 20-21: botones de color | PASA | 4 colores más «Todos», con `aria-pressed` y de 44 px o más. El último color no se apaga y sale el aviso «Elige al menos un color». |
| 17-19, 22-23, 48: solo las ciudades elegidas | PASA | Se ven 12, 24 o 48 ciudades según la selección. Las conexiones solo unen ciudades visibles. Un toque sobre una ciudad oculta no registra nada. |
| 24-30: encuadre | PASA | `BASE.k` en la tabla de abajo. En todos los casos, ciudades tapadas y ciudades fuera del mapa dan `[]`. Al cambiar la selección, el mapa se vuelve a encuadrar. |
| 31-34: estado | PASA | El filtro vuelve a los cuatro colores al entrar en la pestaña. No se guarda ni deja pasos en Deshacer. |
| 35, 76: partidas A y B | PASA | Cargan y se recargan: franja «1 epidemia», 2/8, «Montón superior · 3». En el Mapa, la ciudad 3 sale descartada y la 4 eliminada. El modo de Jugadores es el correcto. |
| 36-50: gestos y registro | PASA | Arrastrar, pellizcar, doble toque, «Ver todo» (vuelve a `BASE`) y registrar con un toque, con los cuatro colores y con un solo color. |
| Etiquetas (decisión posterior a la aprobación) | PASA | Con «Todos» no se ve nada. Al filtrar, el porcentaje se ve siempre y el nombre con k ≥ 2. Nada sale cortado. |
| 51-56, 62: marcadores | PASA | Tasa arriba a la derecha y brotes abajo a la izquierda, con 5 px de margen. Letra de 12/14 px en móvil y 14/16 px en tableta. El nombre accesible se mantiene, también en apaisado. |
| 58-61: dock, Epidemia, Deshacer, Derrota | PASA | La tasa y la franja coinciden en las dos pestañas. Deshacer revierte en ambas. «Derrota» sale a 8 y no vuelve a salir al deshacer. |
| 63-72: Tablero | PASA | Sin mapa. La franja es el primer elemento (54 px; 60 px en tableta). La lista empieza 114,5 px más arriba y no se filtra. |
| 73: sin conexión | PASA | Con solo `pandemic-v30` en caché y el servidor parado se puede filtrar, registrar, cambiar brotes y lanzar y deshacer una epidemia. |
| 74-75, 78: español, sin red, sin arte, lógica intacta | PASA | Lo confirman los greps de arriba. |
| 77: actualización desde v25 | NO VERIFICABLE | El panel no registra el service worker servido desde la copia de 19bd815. Evidencia estática: `sw.js` solo cambia `CACHE`, y su `activate` borra las cachés de otras versiones. |

### `BASE.k` por tamaño

| Selección | 375x812 | 812x375 | 1024x768 | 1200x1920 |
|---|---|---|---|---|
| Todos | 1 | 0,86 | 1 | 1 |
| Azul | 1,83 | 1,91 | 1,97 | 2 |
| Amarillo | 1,87 | 1,14 | 1,84 | 2,07 |
| Negro | 2,94 | 1,65 | 2,58 | 3 |
| Rojo | 3 | 1,04 | 1,68 | 3 |
| Amarillo+Rojo | 1,04 | 1,03 | 1,2 | 1,21 |

Hay pequeñas variaciones entre partidas, porque la reserva de etiquetas depende de qué ciudades siguen vivas.

## No verificable

- **Actualización desde v25 (historia 77).** Se comprueba en la tablet, que tiene instalada la versión publicada v25.
- **Prueba en la tablet (ticket 05).** No se hizo con adb porque la tablet no estaba conectada. El usuario eligió «Publica y pruebo yo».
- **Robar en Jugadores sin conexión.** No hay medida fiable en la verificación final. La pestaña se pinta sin errores.

## Observaciones

- **Porcentajes tras una epidemia.** Al filtrar, una ciudad que no está en el montón superior no muestra porcentaje, porque no tiene probabilidad de salir en la próxima carta. Es el mismo criterio que antes de la rama. Si ninguna ciudad del color está en el montón superior, ese color sale sin porcentajes.
- **Rojo y Amarillo+Rojo en móvil apaisado.** El mapa apenas se acerca (k 1,04): el grupo es muy alto para 247 px. Es un límite geométrico.
- **«Todos» a 375x812.** Muestra el mundo entero en proporción 2:1, con mucho hueco vertical. Es lo que pide la spec.

## Mejoras pendientes (no bloqueantes)

- **Pestaña Mapa:**
  - `--dockh` está acoplado a mano al tamaño del botón; ahora lleva un comentario.
  - Se usa `body:has(main.mapa)` en lugar de una clase en el dock.
  - `toMapUnits` usa `Mapa.W` donde `VISTA.w` sería más claro.
  - `medirMapa(reencuadrar, ajustar)` recibe dos booleanos excluyentes.
  - El modo `ajustar` acota `BASE` sin recalcularla con la reserva nueva. Medido a 375x700 sin problemas.
  - En apaisado, el foco de teclado de − y + va de derecha a izquierda.
  - El margen de la muesca (safe-area) en apaisado no se pudo medir en el panel.
- **Filtro:**
  - La clave de `linksD` sale de `FILTRO` y no de `vis`.
  - El nombre de la bandera `reenc` no es claro.
  - `mapBase` usa el literal `['B','Y','K','R']` en lugar de `COLS`.
  - Con «Todos» se miden las etiquetas sin necesidad.
  - Pulsar «Todos» con los cuatro colores encendidos reencuadra y pierde el zoom.
  - Las dos ramas de `encuadreCiudades` se podrían unificar.
  - El test de etiquetas se salta `k ≤ kMundo` y los ejes limitados.
- **Tablero:**
  - Los botones, el contador y la etiqueta «n epidemias» están duplicados entre `franja()` y `marcadores()`.
  - La pestaña Tablero sigue con el icono de mapa (`#i-map`).
- **Producto:** con Azul a 2x, los nombres de Europa y de la costa este se solapan. Si molesta, hay que decidir qué hacer.
- **Heredadas de antes:** `load()` solo sanea `board`.
