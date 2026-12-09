# 02: Filtro de un color en la lista del mazo de infección (Tablero)

**Qué construir:** en el Tablero, justo debajo de la franja de la tasa, aparece una fila de botones igual que la del Mapa (Azul, Amarillo, Negro, Rojo y «Todos»), con la misma regla: un color a la vez, y tocar el activo o «Todos» vuelve a todo. La fila es fija (sticky): al desplazar la lista se queda pegada bajo la cabecera. Con un color elegido, la lista del mazo de infección solo muestra las filas de ese color en cada montón, y el montón que se queda sin ninguna fila visible se oculta entero, cabecera incluida. Los porcentajes de las filas y los recuentos de las cabeceras no cambian, porque se calculan con todo el mazo. El Descarte, la nota de infección inicial y la franja no se filtran. Si el color no tiene ninguna ciudad en el mazo, sale «No quedan ciudades de este color en el mazo» en lugar de la lista, y la fila sigue visible. El filtro es solo de vista, empieza en «Todos» cada vez que se entra en el Tablero y se conserva al registrar una carta o al lanzar una epidemia. La compensación del desplazamiento al registrar desde la lista sigue funcionando.

Historias 21-34, 46-51 (Tablero), 68 (Tablero).

**Bloqueado por:** 01 (Mapa con filtro de un solo color, fila de filtros común y sin contador de brotes).

**Estado:** done

## Notas

- **Cálculo puro** en `logica.js`, con test: filtrar el resultado de `listaInfeccion` por un valor `'B'|'Y'|'K'|'R'|'todos'`. Por ejemplo, `Logica.filtrarLista(lista, sel)`: quita las cartas de otro color, omite los montones vacíos, no toca `p` y con `'todos'` devuelve la lista igual. **Cada montón debe llevar su índice en `inf.groups` contado desde el fondo** (el `data-g` de hoy), para que se conserve al omitir montones. Se puede añadir un campo `g` a cada montón de `listaInfeccion` (los tests actuales comparan campos sueltos y `cartas[0]`, así que un campo nuevo no los rompe). La cabecera de cada montón (`e.nombre`, `e.cartas`, `e.porColor` de `resumenEstratos`) se busca por ese índice, no por la posición en la lista filtrada.
- **Fila:** se reutiliza el componente del ticket 01 con el ámbito `infeccion` y las opciones B, Y, K, R y todos. Va como hermana justo después de `[data-franja]` y antes de la nota de infección inicial. En CSS, `position:sticky; top:var(--hdr)`: la cabecera es sticky a `top:0` y mide `--hdr`. Lleva fondo opaco y un `z-index` por debajo de la cabecera (5) y por encima de la lista, para que las filas no se vean a través. No hereda la columna del apaisado bajo, que es solo de `main.mapa`.
- **Reinicio:** `FILTROS.infeccion = 'todos'` cuando `render()` entra en `board`, como el Mapa. Esto incluye la primera carga, porque la app arranca en Tablero.
- **Ancla de desplazamiento:** el gestor de clics ancla la compensación a `[data-g]` vecinos (`q(g-1)`, `q(g+1)`). Con filtro, un montón vecino puede no estar en el DOM, y el montón tocado puede desaparecer al registrar su última fila visible. Los montones ocultos **no se pintan** (nada de `hidden` ni `display:none`: un `getBoundingClientRect` de un oculto da 0). La elección del ancla tiene que buscar el montón pintado más cercano, no solo `g±1`, y contar las filas visibles del montón. Si no hay ninguno, se ancla a `.deck`, como hoy.
- **Mazo vacío:** si `inf.groups` está vacío, sigue saliendo «El mazo está vacío» con cualquier filtro. El texto nuevo es solo para «hay mazo, pero ninguna del color».
- Sin dependencias del Mapa: cambiar este filtro no toca `FILTROS.mapa`, `VIEW` ni `BASE`.
- Subir `CACHE` a `pandemic-v32`.

### Snippets para el verificador

Los de `fb`, `f`, `activos` y `t44` del ticket 01, más estos:

```js
const filas=()=>[...document.querySelectorAll('#app [data-lista="infeccion"] [data-carta]')].map(b=>+b.dataset.carta);
const pp=()=>Object.fromEntries([...document.querySelectorAll('#app [data-carta]')].map(b=>[b.dataset.carta,b.querySelector('.pp').textContent]));
const pegada=()=>{const h=document.querySelector('header').getBoundingClientRect(),fila=document.querySelector('[data-filtros="infeccion"]'),r=fila.getBoundingClientRect();return Math.abs(r.top-h.bottom)<=2&&[...fila.querySelectorAll('button')].every(b=>{const q=b.getBoundingClientRect();return b.contains(document.elementFromPoint(q.x+q.width/2,q.y+q.height/2))})};
```

Escenario con epidemia (montón superior con 3 azules y Yakarta, Fondo con 44 cartas, 11 de ellas rojas):

```js
S=fresh();H=[];save();render();[0,1,2].forEach(i=>ACT.draw(i));ACT.epiPick(47);closeModal();
```

## Criterios de aceptación

En 375x812, 812x375 y 1024x768, salvo que se diga otra cosa.

Lógica:

- [x] La función de filtrado está en `logica.js` con tests en `node --test`, sobre el escenario con epidemia de arriba. Los tests comprueban cinco cosas. (1) Con `'R'` quedan dos montones: el superior (índice 1) solo con Yakarta y el Fondo (índice 0) con 11 cartas, todas rojas; y en un escenario con epidemia sobre una ciudad azul (montón superior sin rojas), con `'R'` el montón superior se omite y queda solo el Fondo con índice 0 (corregido por el jefe de proyecto: el escenario de arriba tiene a Yakarta, roja, en el montón superior). (2) Con `'B'` quedan dos montones con 3 y 9 cartas y sus índices son 1 y 0. (3) La `p` de cada carta que queda es la misma que en `listaInfeccion` sin filtrar. (4) Con `'todos'` el resultado es `deepEqual` a la lista completa. (5) No muta la entrada. Los tests existentes de `listaInfeccion` siguen pasando.

Fila:

- [x] `[data-franja]` va seguido directamente de `[data-filtros="infeccion"]`, con 5 botones `[data-ambito="infeccion"]` (B, Y, K, R y todos) que cumplen los mismos criterios de nombre accesible, símbolo, 44x44 px, distinción sin color y sin desplazamiento horizontal que la fila del Mapa del ticket 01. `grep -c 'data-filtros=' index.html` sigue en 1.
- [x] Fija: con «Todos», `window.scrollTo(0, document.documentElement.scrollHeight)` deja `pegada()===true`. A 812x375, además, el `bottom` de la fila es menor o igual que el `top` de `#dock .in`. Desde ahí, `f('infeccion','K')` deja la fila visible entera entre la cabecera y el dock, aunque el navegador recorte el desplazamiento.
- [x] Al cargar la app y al entrar en Tablero, `activos('infeccion')==='todos'` y `filas().length` es igual al número de cartas del mazo.

Filtrado (con la partida A de `docs/equipo/CONTEXTO.md`, cuyo montón superior tiene 0, 1 y 2, todas azules, y cuyo Fondo tiene de la 5 a la 47):

- [x] Con Azul: `filas()` son 10 cartas, todas azules. Hay dos `section[data-stratum]`: `[data-g="1"]` con la cabecera «Montón superior · 3» y `[data-g="0"]` con «Fondo · 43». Los recuentos por color de la cabecera (`.cols`) son iguales que con «Todos».
- [x] Con Rojo: `filas()` son las 12 rojas, no hay `[data-g="1"]` en el DOM, y `[data-g="0"]` sigue con «Fondo · 43» y sus recuentos completos.
- [x] Porcentajes: guardar `const t=pp()` con «Todos». Con cada color, cada `[data-carta]` visible tiene en `pp()` el mismo texto que en `t`.
- [x] Descarte y nota: con cada color, `.strip .mini` tiene el mismo número de elementos que con «Todos». En una partida limpia con 2 cartas registradas, la `.note` de infección inicial sigue con «carta 3 de 9».
- [x] Un toque: tocar el color activo o «Todos» vuelve a `activos('infeccion')==='todos'` y a la lista completa. En todo momento hay exactamente un botón con `aria-pressed="true"` en la fila.
- [x] Lista vacía: en una partida limpia, tras `for(let i=0;i<12;i++)ACT.draw(i)`, `f('infeccion','B')` muestra el texto «No quedan ciudades de este color en el mazo» dentro de `[data-lista="infeccion"]`, sin `[data-carta]` ni `section[data-stratum]`, y la fila sigue visible con Azul activo. Con Rojo se ven las 12 rojas.

Registrar con filtro (a 375x812):

- [x] En una partida limpia con Azul, desplazar hasta que `[data-stratum]` quede a unos 200 px del borde superior. Tocar 3 filas azules seguidas y medir `document.querySelector('[data-stratum]').getBoundingClientRect().top` antes y después de cada toque: la diferencia es de 2 px como mucho. Tras cada toque, `activos('infeccion')==='B'` y `filas()` tiene una menos.
- [x] El montón desaparece: en el escenario con epidemia y con Rojo, `const s=document.querySelector('[data-g="1"]'); window.scrollBy(0, s.getBoundingClientRect().top-130)`. Guardar el `top` de `[data-g="0"]` y tocar la fila de Yakarta (`[data-carta="47"]`). Yakarta pasa al descarte, `[data-g="1"]` ya no está en el DOM, `activos('infeccion')==='R'` y el `top` de `[data-g="0"]` cambia 2 px como mucho.
- [x] Repintado por la partida: con Azul, lanzar Epidemia desde el dock (eligiendo una del fondo y «Seguir») y luego `ACT.undo()`: en los dos casos sigue `activos('infeccion')==='B'` y `filas()` solo contiene azules.

Independencia y vista:

- [x] Solo vista: después de 10 cambios de filtro, `H.length`, `JSON.stringify(S)` y `localStorage.getItem('pandemic-tracker-v1')` no cambian.
- [x] Reinicio: con Azul, ir a Mapa y volver a Tablero deja `'todos'`. Lo mismo tras recargar.
- [x] Independencia: con Rojo en Mapa, al entrar en Tablero está `activos('infeccion')==='todos'`. Con Azul en Tablero, al entrar en Mapa está `activos('mapa')==='todos'`. Cambiar el filtro del Tablero no cambia `VIEW` ni `BASE` (`JSON.stringify` igual antes y después).

No se rompe:

- [x] Los criterios del ticket 01 sobre el Mapa (un color a la vez, encuadre, toques) y sobre la ausencia de brotes siguen pasando a 375x812.
- [x] `sw.js` tiene `CACHE = 'pandemic-v32'` y `FILES` no cambia. Sin recursos de red ni emojis (las mismas comprobaciones del ticket 01).
- [x] Build, lint y tests pasan: `for f in logica.js mapa.js sw.js; do node --check $f; done` y `node --test` terminan con código 0. No hay errores en consola durante las pruebas.
