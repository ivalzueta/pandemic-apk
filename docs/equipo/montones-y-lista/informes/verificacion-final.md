# Verificación final: montones-y-lista

- **Rama:** `feat/montones-y-lista`
- **Base:** `feat/tablero-original`
- **Fecha:** 2026-12-08
- **Veredicto del verificador:** **PASA**

## Qué entra

| Ticket | Qué hace |
|---|---|
| 01 | Tablero: lista de infección bajo el mapa |
| 02 | Tablero: registrar desde la lista |
| 03 | Jugadores: modo de juego en la preparación |
| 04 | Jugadores: montones en grande |
| 05 | Jugadores: cartas que quedan en modo Apuntando |
| 06 | Jugadores: robar eligiendo la carta |
| 07 | Diseño adaptable |
| 08 | Cierre: sin conexión, partidas guardadas y prueba de humo |
| 09 | Prueba en la tablet Android |

Cambios pedidos por el usuario durante el ticket 09 (ruta corta):

- **Sin curas en el Tablero:** se quita el bloque de curas del panel de marcadores. El estado conserva `board.cures`.
- **Chennai pasa a llamarse Madrás:** conserva el id 28 para no romper las partidas guardadas, y las listas lo muestran ordenado por nombre.

No entra la ampliación «mapa y marcadores sobre el mapa» (historias 93-130, tickets 10-12). Está pendiente de aprobación.

## Comandos

| Comando | Resultado |
|---|---|
| `for f in logica.js mapa.js sw.js; do node --check $f; done` | OK |
| `node --test` | 87 pass, 0 fail |
| `grep -nE "https?://" index.html logica.js mapa.js sw.js manifest.webmanifest` | Sin coincidencias |
| `git diff feat/tablero-original -- sw.js` | Solo cambia `CACHE`: de `pandemic-v13` a `pandemic-v22` |

## Prueba de humo

En el navegador, a 375x812, 812x375 y 1024x768:

- **Caché:** se carga la v22. Sin conexión queda solo `pandemic-v22`.
- **Tablero:**
  - La lista de infección tiene 48 filas.
  - Al tocar una fila se registra, con un paso de Deshacer.
  - Al lanzar una Epidemia, la carta elegida queda como «Montón superior» al 100%.
  - Deshacer vuelve atrás.
  - No queda nada de las curas.
- **Madrás:** sale en el mapa y en las listas, después de Karachi. Una partida con el id 28 lo muestra como Madrás.
- **Jugadores:**
  - En «Sin apuntar», Robar no abre ninguna hoja.
  - En «Apuntando», Robar abre «¿Qué carta salió?». Al elegir una carta sale de las pendientes, y Cancelar y Deshacer funcionan.
  - Las pendientes salen por color, con los eventos aparte.
- **Partidas de la versión anterior:**
  - La A carga en «Sin apuntar».
  - La B carga en «Apuntando» con sus 3 cartas apuntadas.
  - Las partidas con curas marcadas cargan sin errores.
- **Sin conexión:** con el servidor parado, la app carga desde la caché y funciona.
- **Consola:** sin errores de página.

## Tablet Android (ticket 09, jefe de proyecto con adb)

Con la app instalada en la tablet, de 1200x1920:

- La lista se lee bien.
- El toque con el dedo registra solo la fila tocada.
- Tras una Epidemia, la lista y el mapa coinciden.
- Los dos modos de Jugadores funcionan.
- La partida antigua B carga bien.
- Al girar no se pierde el estado. En esta tablet, girar recarga la página y vuelve a Tablero.
- Sin conexión funciona.

## No verificable

- Las historias 1-92 se cubrieron por bloques funcionales y con los tests, no una por una.

## Mejoras pendientes (no bloquean)

**Ticket 01**
- `viewBoard` empareja `resumenEstratos` y `listaInfeccion` por índice.

**Ticket 02**
- Tras pulsar Enter se pierde el foco.
- Las filas no dicen el color en su `aria-label`.
- Con el scroll al máximo, el salto no se compensa.

**Ticket 03**
- Hay dos `MODOS` con forma distinta.
- `.seg.modo` no tiene `role="group"`.
- Con un historial antiguo, Deshacer hasta una instantánea sin modo y con montones podría cambiar el modo a mitad de partida. Arreglo propuesto: heredar el modo actual.

**Ticket 04**
- La leyenda «salió/oculta» repite lo que ya dicen los montones.
- El lector de pantalla dice «1 cartas».
- Con el mazo agotado, el total sale «0 CARTAS» en mayúsculas.

**Ticket 05**
- `cartasPendientes` falla si `dealt` o `drawn` llegan como número u objeto.
- La lista de solo lectura usa botones desactivados.
- Falta un test que fije el orden de los eventos.

**Ticket 06**
- Con un doble toque rápido, el segundo toque reabre la hoja.
- El «+» probablemente entra en el nombre accesible de la carta.
- Las hojas no mueven el foco y no tienen `aria-labelledby` (era así antes de esta feature).
- La tecla Atrás de Android cierra la app.

**Ticket 07**
- En móvil, la lista de infección va en una columna: el Tablero mide 3513 px de alto a 375x812.
- Hay un `!important` en `.gauge p`.
- A 812x375, la leyenda de los montones toca el dock (se solapan 3 px).

**General**
- Una partida guardada corrupta deja la app en blanco (era así antes de esta feature).
