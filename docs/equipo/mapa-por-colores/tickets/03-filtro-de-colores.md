# 03: Filtro de colores con encuadre sobre la selección

**Qué construir:** en la pestaña Mapa, encima del mapa, una fila con cuatro botones de color (azul, amarillo, negro, rojo, cada uno con su símbolo de enfermedad y nombre accesible) y un botón «Todos». Cada color se enciende y se apaga por separado; «Todos» enciende los cuatro. Solo se ven (y solo se pueden tocar) las ciudades de los colores encendidos y las conexiones entre dos ciudades visibles. Cada cambio de selección vuelve a encuadrar el mapa sobre esas ciudades, con margen para que no queden bajo la tasa, los brotes ni «Ver todo», aunque el usuario hubiera acercado o movido el mapa. El último color encendido no se apaga: el botón sigue encendido y sale el aviso «Elige al menos un color». «Ver todo» y el doble toque desde 4x vuelven al encuadre de la selección. La selección es solo de vista: no toca la partida, no es un paso de Deshacer, no se guarda y vuelve a «Todos» cada vez que se entra en la pestaña.

Historias 10-34, 40, 48, 56 (y la respuesta a la pregunta abierta: no se puede apagar el último color).

**Bloqueado por:** 01 (Encuadre por vista y por ciudades) y 02 (Pestaña Mapa a pantalla completa).

**Estado:** done

## Notas

- **Estado de vista:** una global nueva fuera de `S`, p. ej. `let FILTRO = new Set(['B','Y','K','R'])`, como `VIEW`. `ACT.tab` la reinicia a los cuatro al entrar en `mapa`. No pasa por `commit()` ni `save()`. Acción nueva solo de vista: `ACT.filtro(id, v)` con `v` = `B|Y|K|R|todos`.
- **Ganchos:** fila `[data-filtros]` dentro de `#app`, encima de `.map` (fuera de él: no forma parte del gesto ni de la reserva). Botones `button[data-a="filtro"][data-v="B|Y|K|R"]` con `aria-pressed="true|false"`, `aria-label` con el nombre del color (`COLORS[k].n`: «Azul», «Amarillo», «Negro», «Rojo») y su símbolo `use[href="#d-<k>"]`; y `button[data-a="filtro"][data-v="todos"]` con el texto «Todos». El estado encendido se ve por algo más que el color (relleno o borde marcado, símbolo atenuado al apagar…); el de «Todos» puede quedar `aria-pressed="true"` cuando los cuatro están encendidos.
- **Último color:** pulsar el único encendido no cambia nada y llama a `toast('Elige al menos un color')` (sin Deshacer). No se usa el botón deshabilitado: debe seguir respondiendo para dar el aviso.
- **Pintado:** `boardMap` dibuja hoy todas las ciudades y las conexiones van en `mapBase` (cacheado, un solo `path.links`). Con filtro: no pintar las ciudades ocultas (así no son tocables por teclado ni por lector de pantalla) y construir el `d` de `.links` solo con `Mapa.LINKS` cuyas dos puntas son visibles. Se puede sacar `.links` de `mapBase` y cachearlo por selección (`[...FILTRO].sort().join('')`). Con los cuatro, igual que hoy. El `aria-label` del `svg` debería decir cuántas ciudades se ven.
- **Toque:** el gestor llama a `Mapa.ciudadMasCercana(VIEW, punto, radio)` con todas las ciudades. Debe pasar como cuarto argumento solo las visibles (la función ya lo admite, con su test «fuera del radio»).
- **Encuadre:** al cambiar `FILTRO` (y al entrar y en `onResize`), `BASE = Mapa.encuadreCiudades(nombres visibles, VISTA, reserva)` y `VIEW = BASE`. Con los cuatro devuelve el mundo (ticket 01). La **reserva** se mide tras pintar, de los rectángulos de `[data-marcador="tasa"]` (arriba), `[data-marcador="brotes"]` (izquierda) y del sitio de «Ver todo» (abajo, 44 px + margen, aunque no esté visible a la escala base), pasados a unidades de vista (`px * VISTA.w / map.clientWidth`). Reservar lados enteros es conservador pero simple; si en vertical quita demasiado sitio, se puede afinar por esquinas en el 05.
- **Orden en `render()`:** `render()` reescribe `#app` en cada carta apuntada; no debe recalcular `BASE` ni reiniciar `VIEW` (solo cambiar el filtro, entrar o girar lo hacen). Medir la reserva requiere el DOM pintado: calcular `BASE` después de `app.innerHTML` y antes de `paintView`.
- La lista de infección del Tablero y la pestaña Jugadores **no** se filtran.
- A 375x812 la fila de filtros ocupa unos 52 px: el mapa del ticket 02 se acorta en eso.
- Subir `CACHE` a `pandemic-v28`.

### Snippets para el verificador

`tap()`, `drag()`, el de ciudades fuera del mapa y el de ciudades tapadas: los del ticket 02. Pulsar filtros:
```js
const f=v=>document.querySelector('[data-a="filtro"][data-v="'+v+'"]').click();
```

Colores visibles y conexiones esperadas:
```js
const vis=()=>[...document.querySelectorAll('#app .map [data-city]')].map(e=>CITIES[+e.dataset.city]);
const cols=()=>[...new Set(vis().map(c=>c.col))].sort().join('');
const linksOk=()=>{const n=new Set(vis().map(c=>c.name));const esp=Mapa.LINKS.filter(l=>n.has(l.a)&&n.has(l.b)).flatMap(Mapa.segments).length;return (document.querySelector('#app .map .links').getAttribute('d').match(/M/g)||[]).length===esp};
```
Toque en la posición de una ciudad oculta (punto de pantalla a partir de `VIEW`):
```js
const tapEn=(nombre)=>{const c=Mapa.CITIES.find(c=>c.name===nombre),svg=document.querySelector('#app .map>svg'),r=svg.getBoundingClientRect(),s=r.width/VISTA.w,o={bubbles:true,pointerId:9,pointerType:'touch',clientX:r.x+(VIEW.x+VIEW.k*c.x)*s,clientY:r.y+(VIEW.y+VIEW.k*c.y)*s};svg.dispatchEvent(new PointerEvent('pointerdown',o));window.dispatchEvent(new PointerEvent('pointerup',o));return o};
```

## Criterios de aceptación

En 375x812, 812x375 y 1024x768 salvo que se diga otra cosa:

Botones:

- [x] `[data-filtros]` está dentro de `#app`, encima de `.map` (su `bottom` ≤ `top` del mapa) y fuera de él; tiene 4 `[data-a="filtro"][data-v]` de color en orden B, Y, K, R, cada uno con `aria-label` «Azul», «Amarillo», «Negro», «Rojo» y su `use[href="#d-<k>"]`, y uno `[data-v="todos"]` con el texto «Todos».
- [x] Los 5 botones miden al menos 44x44 px y caben en el ancho sin desplazamiento horizontal (`document.documentElement.scrollWidth <= innerWidth`).
- [x] Encendido frente a apagado se distingue sin color: entre un botón con `aria-pressed="true"` y el mismo con `"false"` cambia al menos una propiedad calculada que no sea de color (`border-width`, `opacity`, `box-shadow`, `font-weight`, `outline` o la presencia de una marca).

Selección:

- [x] Al entrar en Mapa los cuatro tienen `aria-pressed="true"` y `cols()==='BKRY'`. Un clic en Azul lo apaga (`aria-pressed="false"`) y `cols()==='KRY'`; otro lo enciende. Se combinan: con solo Amarillo y Rojo encendidos, `cols()==='RY'`.
- [x] Desde solo Negro, «Todos» enciende los cuatro y `vis().length===48`.
- [x] **Último color:** con solo Rojo encendido, un clic en Rojo lo deja `aria-pressed="true"`, `cols()==='R'` y `#toast.show` contiene «Elige al menos un color».
- [x] Etiquetas (decisión del usuario tras la implementación, corregida tras ver la captura): con «Todos», en la pestaña Mapa, no se ve ningún nombre ni porcentaje a 1x, 2x ni 4x. Con cualquier selección que no sea «Todos», el porcentaje de cada ciudad viva se ve a cualquier zoom (también a `BASE`) y el nombre solo con `VIEW.k ≥ 2`. El Tablero no cambia (nombre y porcentaje con k ≥ 2). Se anotan los ganchos (clases) usados para nombre y porcentaje.
- [x] Etiquetas sin cortar: con cada color solo, con Amarillo+Rojo y con Azul+Amarillo, a `BASE` en 375x812 y 1024x768, el rectángulo de cada etiqueta visible (porcentaje y, si se ve, nombre) está dentro del de `.map` y no corta ningún marcador ni el sitio de «Ver todo». En 812x375 se anota (el apaisado es del ticket 05).
- [x] Si para lo anterior cambia `encuadreCiudades` (por ejemplo, un margen de etiqueta en unidades de vista que pasa `index.html`), lleva test en `test/encuadre-vista.test.js` y los tests existentes siguen pasando.
- [x] Ciudades: con solo Azul hay 12 `[data-city]`, todas azules, cada una con su `.glow`, símbolo, anillo (si está viva) y etiqueta como en el ticket 02; `linksOk()` es `true` con cada color solo, con Amarillo+Rojo y con los cuatro.
- [x] Estados iguales: con la partida de prueba del ticket 11 de montones-y-lista (hay ciudades `top`, `deck`, `discard`, `removed`), el `data-state` y el `data-level` de cada ciudad visible coinciden con los que tenía con los cuatro colores.
- [x] Solo vista: tras 10 cambios de filtro, `H.length`, `JSON.stringify(S)` y `localStorage.getItem('pandemic-tracker-v1')` no cambian.
- [x] Reinicio: con solo Rojo, ir a Tablero y volver a Mapa deja los cuatro encendidos y `VIEW` igual a `Mapa.encuadreMundo(VISTA)`; tras recargar la página e ir a Mapa, también.

Encuadre:

- [x] Para cada color solo, para Amarillo+Rojo y para los cuatro: tras el clic (y un fotograma), `JSON.stringify(VIEW)===JSON.stringify(BASE)`, `BASE` es válido (`JSON.stringify(Mapa.limitarEncuadre(BASE,VISTA))===JSON.stringify(BASE)`), el snippet de ciudades fuera del mapa da `[]` y el de ciudades tapadas da `[]`. Se anotan en el ticket `BASE.k` de cada caso a 375x812.
- [x] Con un solo color, `VIEW.k` es mayor que el de `Mapa.encuadreMundo(VISTA)` a 375x812 (las ciudades se ven más grandes) y no pasa de `Mapa.ZOOM_ENCUADRE`.
- [x] Recalcula aunque se haya movido: con solo Azul, acercar a 4x y arrastrar; luego encender Rojo: `VIEW` es el nuevo `BASE` (Azul+Rojo) y «Ver todo» no está.
- [x] «Ver todo» vuelve a la selección: con solo Negro, doble toque en una ciudad (`VIEW.k` sube) y clic en «Ver todo»: `VIEW` igual a `BASE` de Negro, no al mundo. Dobles toques hasta pasar de `ZOOM_MAX` vuelven también a ese `BASE`.

Toques:

- [x] Con solo Azul, `tap()` sobre el `.hit` de Londres y espera de 400 ms registra Londres (descarte, aviso con Deshacer).
- [x] Nunca una oculta: con solo Negro, para cada ciudad azul y roja cuyo punto (`tapEn(nombre)`) cae dentro del rectángulo del mapa, tocar y esperar 400 ms: ninguna carta de color distinto de negro entra en `S.inf.discard` (deshacer lo negro que se registre). Lo mismo con solo Amarillo y las ciudades azules.
- [x] Teclado: con solo Rojo, `document.querySelectorAll('#app .map [data-city][data-a="draw"]')` solo contiene ciudades rojas.

No se rompe:

- [x] Tablero: la lista de infección muestra todas las cartas aunque en Mapa haya un solo color encendido (mismo número de `[data-carta]` que con los cuatro).
- [x] Marcadores, Epidemia y Deshacer en Mapa siguen pasando los criterios del ticket 02 con un solo color encendido (8 brotes abren «Derrota»; Epidemia avanza la tasa; Deshacer revierte).
- [x] `sw.js` tiene `CACHE = 'pandemic-v28'` y `FILES` sin cambios; sin recursos de red ni arte del juego (mismas comprobaciones del ticket 02).
- [x] Build, lint y tests pasan: `for f in logica.js mapa.js sw.js; do node --check $f; done` y `node --test` terminan con código 0; sin errores en consola durante las pruebas.
