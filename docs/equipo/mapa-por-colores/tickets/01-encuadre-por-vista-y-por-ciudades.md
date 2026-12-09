# 01: Encuadre para una vista de cualquier proporción y encuadre de un grupo de ciudades

**Qué construir:** la geometría del mapa (`mapa.js`) deja de suponer que el contenedor mide 2:1. Las funciones de encuadre aceptan una **vista** (el tamaño del contenedor en unidades) y, si no se les pasa, se comportan exactamente como hoy. Se añade el cálculo que usará la pestaña Mapa: dado un grupo de ciudades, el tamaño de la vista y el espacio reservado por los marcadores, devuelve el encuadre que las contiene todas con margen, válido, sin bajar del mundo entero y sin pasar de un zoom máximo. El Tablero no cambia: es una prefactorización más un cálculo nuevo, comprobable con `node --test`.

Historias 24-27, 29 y 30 (cálculo), y base de la 5-8. Seam 1 de la spec.

**Bloqueado por:** Ninguno (puede empezar ya).

**Estado:** done

## Notas

**Por qué hay que generalizar.** Hoy el encuadre `{k, x, y}` está en unidades del `viewBox 0 0 1000 500` y `limitarEncuadre` asume que el contenedor es ese mismo rectángulo: a 1x el mapa lo cubre entero y nunca hay hueco. Con el mapa a pantalla completa el contenedor puede ser vertical (unos 347x560 px a 375x812) o más ancho que 2:1 (apaisado), y eso deja de ser cierto. Sí hay que generalizar; no basta con cambiar el CSS.

**Interfaz propuesta** (es la que usan los criterios; si se cambia un nombre, se cambia también en los tickets 02 y 03):

- `vistaDe(anchoPx, altoPx)` → `{ w: W, h: W * altoPx / anchoPx }`. La vista mide siempre `W` (1000) unidades de ancho; así `radioTactil` y `--u`/`--hs` (que usan `svg.clientWidth / Mapa.W`) siguen valiendo sin cambios.
- `limitarEncuadre(v, vista = {w: W, h: H})`:
  - `k` entre `kMin(vista) = min(vista.w / W, vista.h / H)` (el mundo entero cabe, «contener») y `ZOOM_MAX`.
  - En cada eje: si el mapa escalado es mayor que la vista, se limita como hoy (no queda hueco en el borde); si es menor, **se centra** (`x = (vista.w − k·W) / 2`, igual en `y`). Es la regla más simple y previsible; el hueco que queda es océano (fondo del contenedor).
  - Con la vista por defecto da exactamente lo mismo que hoy.
- `desplazar(v, dx, dy, vista)`, `pellizcar(v0, desde, hasta, factor, vista)` y `dobleToque(v, p, vista, base = ENCUADRE_INICIAL)`: mismo comportamiento, limitando con la vista. `dobleToque` centra el punto en el centro de la vista (`vista.w/2`, `vista.h/2`) y, a `ZOOM_MAX`, vuelve a `base` (en la pestaña Mapa será el encuadre de la selección, historia 40).
- `encuadreMundo(vista)` → el mundo entero a `kMin`, centrado. Con la vista por defecto es `ENCUADRE_INICIAL`.
- `encuadreCiudades(nombres, vista, reserva = {arriba:0, derecha:0, abajo:0, izquierda:0})` → encuadre que deja el centro de cada ciudad de `nombres` dentro de la **zona libre** (la vista menos la reserva de cada lado, en unidades de vista) con un margen propio que cubra el anillo y la etiqueta (nombre y porcentaje van debajo de la ciudad: margen inferior mayor). Reglas:
  - `k` nunca por debajo de `kMin(vista)` (historia 30) ni por encima de una constante nueva `ZOOM_ENCUADRE` (≤ `ZOOM_MAX`; propuesta 3, el desarrollador la ajusta con los casos de prueba) (historia 29).
  - Si `nombres` son las 48 ciudades, devuelve `encuadreMundo(vista)` (spec: «con los cuatro colores equivale al mundo entero»).
  - El resultado pasa por `limitarEncuadre(·, vista)`.
- `mapa.js` no conoce los colores (están en `logica.js`): recibe nombres. Los tests sacan los nombres por color de `Logica.CITIES` (`c.col`).
- La reserva la medirá `index.html` (ticket 03) a partir de los rectángulos de los marcadores y de «Ver todo», en unidades de vista (`px * vista.w / anchoPx`). Aquí solo se recibe.

**Geometría útil** (unidades del mapa): cajas de cada color — azul x 156–582, y 83–159; amarillo x 176–590, y 159–346; negro x 511–746, y 96–215; rojo x 776–920, y 136–344; todas x 156–920, y 83–346. No hay ciudades con x < 150 ni y < 80, así que el borde del mapa deja sitio a los marcadores.

**Vistas de prueba** (px del contenedor del mapa, aproximados): vertical 347x560, apaisado 570x250, tableta 996x520, tablet vertical 1170x1650, y la 2:1 de hoy 1000x500.

- Tests nuevos en un archivo nuevo (`test/encuadre-vista.test.js`); los de `test/encuadre.test.js` y `test/mapa.test.js` no se tocan: son la prueba de que la vista por defecto no cambia nada.
- `index.html` no se toca en este ticket.
- Subir `CACHE` en `sw.js` de `pandemic-v25` a `pandemic-v26` (cambia `mapa.js`).

## Criterios de aceptación

- [x] `git diff 19bd815 -- test/encuadre.test.js test/mapa.test.js index.html` está vacío y `node --test` pasa.
- [x] `git diff 19bd815 -- mapa.js` no cambia `GEO`, `NUDGE`, `RAW_LINKS`, `CITIES`, `LINKS` ni `ciudadMasCercana`.
- [x] `Mapa.vistaDe(375, 750)` devuelve `{w:1000, h:2000}` y `Mapa.vistaDe(1000, 500)` devuelve `{w:1000, h:500}`.
- [x] Hay tests que comprueban, en las cinco vistas de prueba:
  - [x] `limitarEncuadre` es idempotente (`limitarEncuadre(limitarEncuadre(v, vista), vista)` igual a `limitarEncuadre(v, vista)`) para encuadres arbitrarios (k de 0,3 a 9, x e y de −5000 a 5000);
  - [x] el resultado nunca deja hueco en un eje donde el mapa es mayor que la vista y queda centrado en un eje donde es menor;
  - [x] `k` del resultado está entre `min(1, vista.h/500)` y `ZOOM_MAX`;
  - [x] `encuadreMundo(vista)` muestra las 48 ciudades dentro de la vista y, en la vista 1000x500, es igual a `ENCUADRE_INICIAL`;
  - [x] `desplazar`, `pellizcar` y `dobleToque` con vista devuelven encuadres válidos (punto fijo de `limitarEncuadre`); `dobleToque` desde `ZOOM_MAX` devuelve la `base` que se le pasa.
- [x] Hay tests de `encuadreCiudades` que comprueban, en las cinco vistas, con reserva cero y con una reserva realista (arriba 40 px, izquierda 52 px, abajo 52 px, derecha 4 px, pasados a unidades de vista):
  - [x] para cada color solo, para azul+amarillo, negro+rojo y amarillo+negro+rojo: el resultado es válido y el centro de cada ciudad del grupo cae dentro de la zona libre, a al menos `R_ANILLO·k` unidades de sus bordes. Excepción (decidida por el jefe de proyecto tras la verificación): en un eje en que, al `k` resultante, el mapa entero no cabe holgado (a `kMin` llena justo ese eje), la zona libre no es alcanzable por geometría y ese eje se exime; pasa solo en la vista apaisada 570x250 con reserva realista y azul+amarillo, y el ticket 05 rehace el apaisado (filtros en columna, reserva por esquinas);
  - [x] con las 48 ciudades el resultado es igual a `encuadreMundo(vista)`;
  - [x] con una sola ciudad (`['Tokio']`) y con dos muy juntas (`['Nueva York','Washington']`), `k === ZOOM_ENCUADRE` y `ZOOM_ENCUADRE <= ZOOM_MAX`;
  - [x] con ciudades en los dos extremos (`['San Francisco','Sídney']`), `k` está entre el de `encuadreMundo(vista)` y 1,5 veces ese valor (corregido por el jefe de proyecto: con margen de anillo, exactamente el del mundo es geométricamente imposible; sale ≈1,24 veces);
  - [x] `k` nunca es menor que el de `encuadreMundo(vista)`.
- [x] Ejemplo de comprobación directa (debe imprimir `true`):
  ```
  node -e 'const M=require("./mapa.js"),L=require("./logica.js"),v=M.vistaDe(347,560),n=L.CITIES.filter(c=>c.col==="R").map(c=>c.name),e=M.encuadreCiudades(n,v),P=Object.fromEntries(M.CITIES.map(c=>[c.name,c]));console.log(JSON.stringify(M.limitarEncuadre(e,v))===JSON.stringify(e)&&e.k>1&&n.every(m=>{const x=e.x+e.k*P[m].x,y=e.y+e.k*P[m].y;return x>0&&x<v.w&&y>0&&y<v.h}))'
  ```
- [x] **Tablero (no se rompe), en el navegador a 375x812:** un toque en `[data-city="0"] .hit` (snippet `tap()` del ticket 10 de montones-y-lista) con espera de 400 ms registra la ciudad 0; dos toques seguidos en `[data-city="10"] .hit` dejan `VIEW.k===2`; «Ver todo» vuelve a `VIEW.k===1`; arrastre y pellizco funcionan como en `19bd815`.
- [x] `sw.js` tiene `CACHE = 'pandemic-v26'` y `git diff 19bd815 -- sw.js` solo cambia esa línea.
- [x] Build, lint y tests pasan: `for f in logica.js mapa.js sw.js; do node --check $f; done` y `node --test` terminan con código 0.
