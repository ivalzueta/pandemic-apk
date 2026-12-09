# 03: Filtro en la hoja «¿Qué carta salió?» y cierre de la feature

**Qué construir:** en la hoja «¿Qué carta salió?» (Robar en modo Apuntando) aparece, encima de la lista, una fila con Azul, Amarillo, Negro, Rojo, «Eventos» y «Todos», con la misma regla que las otras filas. Con un color solo se ven las cartas pendientes de ese color, sin eventos. Con «Eventos» solo se ven los eventos. Tocar el activo o «Todos» vuelve a todo. La hoja siempre se abre en «Todos», también si se cancela y se vuelve a abrir. Elegir una carta cierra la hoja y la apunta igual que ahora. Si el filtro se queda sin cartas, sale «No quedan cartas de este color» o «No quedan eventos», con la fila visible. La lista de pendientes de solo lectura de la pestaña Jugadores no se filtra. El filtro de la hoja es independiente de los del Mapa y del Tablero.

Cierre de la feature: la app funciona sin conexión, las partidas A y B cargan y se ven bien en el Mapa, el Tablero y la hoja, se pasa la prueba de humo en los tres tamaños y se actualiza `docs/equipo/CONTEXTO.md`.

Historias 35-45, 46-51 (hoja), 63-68 y cierre de la 1-69.

**Bloqueado por:** 01 (Mapa con filtro de un solo color, fila de filtros común y sin contador de brotes) y 02 (Filtro de la lista del Tablero).

**Estado:** ready-for-agent

## Notas

- **Cálculo puro** en `logica.js`, con test: filtrar el resultado de `cartasPendientes(pl)` por `'B'|'Y'|'K'|'R'|'E'|'todos'`. Por ejemplo, `Logica.filtrarPendientes(P, sel)`, que devuelve la misma forma `{ colores, eventos }`. Con un color, `colores` es solo ese grupo y `eventos` es `null`. Con `'E'`, `colores` es `[]` y `eventos` queda como estaba. Con `'todos'`, devuelve lo mismo que recibe.
- **Pintado:** `listaPendientes(pl, o)` la comparten la hoja y la lista de solo lectura de Jugadores. Hay que añadir una opción (por ejemplo `o.filtro`) que solo pase la hoja. Sin ella, la lista de solo lectura queda igual. Hoy `listaPendientes` pinta también los grupos con `quedan: 0`. Con un filtro, el texto de vacío sale cuando el grupo elegido no tiene cartas (`quedan === 0`) o es `null` (partida sin eventos y «Eventos» elegido).
- **Fila:** se reutiliza el componente del ticket 01 con el ámbito `hoja` y las opciones B, Y, K, R, E y todos. El botón `E` lleva `aria-label="Eventos"`. A 375 px el contenido de la hoja mide unos 341 px, y 6 botones con huecos de 8 px solo caben si «Eventos» y «Todos» suman unos 125 px. Para que quepa sin cortar texto se puede usar un símbolo para «Eventos» (hay `#i-cards` en el sprite), o huecos de 6 px en la hoja. Hay que medirlo. La fila va dentro de `#sheet`, entre `.shd` y `[data-lista="elegir"]`.
- **Estado y repintado:** `askPlayerCard()` pone `FILTROS.hoja = 'todos'` antes de abrir. Cambiar el filtro de la hoja repinta solo el contenido de `#sheet` (no llama a `render()`, así que el Tablero o Jugadores de debajo no cambian) y devuelve el foco al botón pulsado, buscándolo con su ámbito.
- **Sin ninguna carta pendiente** (`hay` falso): se mantiene el texto actual «No quedan cartas por apuntar», sin fila.
- **`docs/equipo/CONTEXTO.md`:** en «Cómo probar la interfaz»:
  - los ganchos nuevos (`[data-filtros="mapa|infeccion|hoja"]`, `[data-a="filtro"][data-ambito][data-v]`, el valor `E`);
  - el estado `FILTROS` (o como se llame) en lugar de `FILTRO`, y qué lo reinicia;
  - que ya no hay brotes ni aviso «Elige al menos un color»;
  - la franja solo con la tasa, y en el Mapa solo el marcador de la tasa;
  - el apaisado bajo sin brotes;
  - el `CACHE` final;
  - los snippets `activos()` y `pegada()`.

  En «Patrones del código»:
  - las funciones puras nuevas;
  - que `S.board.outbreaks`, `changeOutbreaks` y `MAX_OUTBREAKS` se quedan sin uso en la interfaz, como deuda.

  Se quitan las frases que describen el filtro de varios colores y los brotes.
- Subir `CACHE` a `pandemic-v33`.

### Snippets para el verificador

Los de `fb`, `f`, `activos` y `t44` del ticket 01, y `filas()` y `pegada()` del ticket 02, más estos:

```js
const abierta=()=>document.querySelector('#modal').classList.contains('show');
const hoja=()=>abierta()?[...document.querySelectorAll('#sheet [data-elegir]')].map(b=>+b.dataset.elegir):null;
const grupos=()=>[...document.querySelectorAll('#sheet [data-lista="elegir"] [data-grupo]')].map(s=>s.dataset.grupo).join('');
```

Partida en Apuntando con el mazo de jugadores preparado:

```js
S=fresh();H=[];S.pl.modo='apuntando';save();render();ACT.start();
```

## Criterios de aceptación

En 375x812, 812x375 y 1024x768, salvo que se diga otra cosa. Medir las áreas táctiles con la animación de la hoja terminada (esperar 500 ms después de abrirla).

Lógica:

- [ ] La función de filtrado de pendientes está en `logica.js` con tests en `node --test`. Con `drawn:[7,12,49]`: `'B'` da un solo grupo B con 11 cartas y `eventos` `null`; `'E'` da `colores` vacío y 4 eventos; `'todos'` es `deepEqual` a `cartasPendientes`. Con `events:false` y `'E'`, no hay ninguna carta. La función no muta la entrada. Los tests de `cartasPendientes` siguen pasando.

Hoja:

- [ ] En la partida en Apuntando, `ACT.pdraw()` abre la hoja (`abierta()`). Dentro de `#sheet` hay `[data-filtros="hoja"]` antes de `[data-lista="elegir"]`, con 6 botones `[data-ambito="hoja"]` con `data-v` B, Y, K, R, E y todos, en ese orden. Los de color tienen su `aria-label` y su símbolo, el `E` tiene `aria-label="Eventos"` y el de todos el texto «Todos». Está activo `'todos'` y `hoja().length===53`.
- [ ] Los 6 botones miden al menos 44x44 px (`t44('[data-ambito="hoja"]')`). No hay desplazamiento horizontal en la hoja (`#sheet.scrollWidth <= #sheet.clientWidth`). Ningún texto de botón se corta (`scrollWidth <= clientWidth`). El activo se distingue sin color (el mismo criterio del ticket 01).
- [ ] Con Azul, `grupos()==='B'` y `hoja()` son las 12 azules, sin eventos. Con Eventos, `grupos()==='E'` y `hoja()` son 48, 49, 50, 51 y 52. Tocar el activo o «Todos» vuelve a `'todos'` y a 53 cartas. En todo momento hay exactamente un botón con `aria-pressed="true"` en la fila.
- [ ] Elegir con filtro: con Rojo, clic en una carta roja de la hoja. La hoja se cierra, la carta entra en `S.pl.drawn`, aparece el aviso «<nombre> robada» con «Deshacer», y `H.length` sube en 1. `ACT.pdraw()` vuelve a abrir la hoja con `'todos'`.
- [ ] Cancelar: con Eventos, cerrar con «Cancelar» (o la X) y volver a abrir con `ACT.pdraw()` deja `'todos'`.
- [ ] Vacío: tras `for(const id of [...Array(12).keys(),48,49,50,51,52])ACT.elegir(id)`, al abrir la hoja: Azul muestra «No quedan cartas de este color» sin `[data-elegir]`; Eventos muestra «No quedan eventos». En los dos casos `[data-filtros="hoja"]` sigue visible. Con Amarillo hay 12 cartas.
- [ ] Solo vista: después de 10 cambios en la fila de la hoja, `H.length`, `JSON.stringify(S)` y `localStorage.getItem('pandemic-tracker-v1')` no cambian.
- [ ] Solo lectura sin filtro: en Jugadores, con la hoja abierta en Azul, `document.querySelectorAll('#app [data-lista="pendientes"] [data-pend]').length` es igual al total de pendientes (53 al empezar), y lo sigue siendo tras cerrar la hoja.
- [ ] Independencia: en Tablero con `f('infeccion','B')`, `ACT.pdraw()` abre la hoja con `'todos'`. Elegir Rojo en la hoja deja `activos('infeccion')==='B'` y `filas()` sigue siendo solo azul. Elegir una carta roja cierra la hoja y el repintado del Tablero sigue en `'B'`.

Cierre:

- [ ] Partidas A y B de `docs/equipo/CONTEXTO.md`, cargadas y recargadas. Abren en Tablero sin errores en consola, con la franja en la segunda casilla y «1 epidemia», sin brotes y con «Montón superior · 3». Con Azul en el Tablero se ven 10 filas.
- [ ] En el Mapa de las dos partidas, la ciudad 3 sale descartada y la 4 eliminada, con «Todos» y con Azul.
- [ ] En Jugadores, A está en `sinApuntar` y B en `apuntando`. En B, `ACT.pdraw()` abre la hoja con 50 cartas; Azul da 11, Amarillo 11 y Eventos 4.
- [ ] Deshacer con historial antiguo: en A, `ACT.undo()` restaura sin errores y sigue `S.board.outbreaks===2`.
- [ ] Prueba de humo en los tres tamaños, desde `S=fresh();H=[];save();render()`. En el Tablero, registrar 2 ciudades con Todos y 1 con Rojo. En el Mapa, registrar 1 con Azul tocando el mapa (`tapEn`, espera de 400 ms). Lanzar una Epidemia desde el dock: el Tablero y el Mapa coinciden en la tasa. Deshacer lo revierte. En Jugadores, en Apuntando, robar una carta con la hoja filtrada.
- [ ] Sin conexión a 375x812. Antes, cargar con conexión, con `pandemic-v33` en `caches.keys()` y el SW controlando la página. Después, cortar el servidor y recargar. El Tablero abre y filtra por un color. El Mapa filtra por un color y registra una ciudad tocándola. Se lanza una epidemia y se deshace. Jugadores, en Apuntando, roba con la hoja filtrada por Eventos. No hay errores en consola.
- [ ] Sin recursos de red: `grep -nE "https?://" index.html logica.js mapa.js sw.js manifest.webmanifest` solo devuelve URLs de espacio de nombres, y `grep -nE "url\(['\"]?(https?:|//)|@import|@font-face" index.html` no devuelve nada.
- [ ] Sin arte del juego original: `git diff --name-only --diff-filter=A f23dd2b` no lista imágenes ni fuentes.
- [ ] Español: los textos nuevos («Todos», «Eventos», «No quedan cartas de este color», «No quedan eventos», «No quedan ciudades de este color en el mazo») están en `index.html`. No hay emojis (`grep -nP "[\x{1F300}-\x{1FAFF}\x{2600}-\x{27BF}]" index.html` no devuelve nada).
- [ ] La lógica del juego no cambia. `git diff f23dd2b -- logica.js | grep -E '^-'` solo contiene la cabecera `---` y, como mucho, la línea de `listaInfeccion` que añade el índice del montón y la de `api`/exports. Los tests de mazos, epidemias, curas, tasa y brotes siguen pasando.
- [ ] `sw.js`: `CACHE = 'pandemic-v33'`. `git diff f23dd2b -- sw.js` solo cambia la línea de `CACHE`, y cada archivo de `FILES` existe.
- [ ] `docs/equipo/CONTEXTO.md` está al día:
  - `grep -c 'data-ambito' docs/equipo/CONTEXTO.md` devuelve al menos 1;
  - `grep -c 'pandemic-v33' docs/equipo/CONTEXTO.md` devuelve al menos 1;
  - `grep -nE 'Elige al menos un color|outUp|outDown|marcador="brotes"' docs/equipo/CONTEXTO.md` solo devuelve, como mucho, frases que digan que ya no existen;
  - la deuda de `changeOutbreaks` y `MAX_OUTBREAKS` está anotada.
- [ ] Build, lint y tests pasan: `for f in logica.js mapa.js sw.js; do node --check $f; done` y `node --test` terminan con código 0. No hay errores en consola durante las pruebas.
