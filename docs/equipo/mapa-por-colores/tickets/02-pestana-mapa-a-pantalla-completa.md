# 02: Pestaña Mapa con el mapa a pantalla completa, marcadores y dock

**Qué construir:** una cuarta pestaña, «Mapa», al final de la barra inferior. Muestra el mapa de siempre (mismo aspecto, las 48 ciudades) llenando el alto y el ancho disponibles entre la cabecera y el dock, también en el móvil en vertical, con el mundo entero encuadrado para ese tamaño. Encima del mapa van la tasa (arriba a la derecha, solo lectura) y los brotes (abajo a la izquierda, con − y +), los mismos marcadores que hoy en el Tablero. Abajo, el mismo dock de Epidemia; Deshacer sigue en la cabecera. Tocar una ciudad la apunta como hoy; doble toque, arrastre y pellizco funcionan; «Ver todo» vuelve al encuadre del mundo. Al girar, el mapa se vuelve a encuadrar. La app sigue arrancando en Tablero, y el Tablero no cambia todavía (sigue con su mapa hasta el ticket 04).

Historias 1-5, 8, 9, 36-39, 41-47, 49-62. El filtro de colores llega en el 03 y el diseño apaisado fino en el 05.

**Bloqueado por:** 01 (Encuadre para una vista de cualquier proporción).

**Estado:** done

## Notas

- **Pestañas:** `nav#tabs` tiene hoy tres `button[data-a="tab"]` con `data-v` = `board`, `pl`, `game`. Se añade un cuarto, `data-v="mapa"`, texto «Mapa». Tablero ya usa el icono `#i-map`: la pestaña Mapa necesita un icono propio nuevo en el sprite (p. ej. `#i-globo`, trazo como los demás, sin emojis). `render()` elige la vista con `tab==='board' ? viewBoard() : ...` y pone la clase de `#app` y del dock: añadir `viewMapa()` y la clase `mapa`. `ACT.tab` no guarda la pestaña (`load()` ignora `tab`): no cambiar eso.
- **Reutilizar, no duplicar:** `boardMap(P, marc)` ya pinta el mapa con `mapBase` cacheado y las ciudades; `marcadores(ri, ob, epi, MX)` pinta tasa y brotes. `viewMapa()` debe llamarlas igual que `viewBoard()`. Las acciones `draw`, `outUp`, `outDown`, `epi`, `undo` ya existen: no hay acciones nuevas de juego.
- **Tamaño:** hoy `.map>svg{width:100%;height:auto}` con `viewBox 0 0 1000 500` fija la proporción 2:1. En la pestaña Mapa el contenedor `.map` toma su alto del CSS (p. ej. `height: calc(100dvh - cabecera - dock - nav - safe-area)` o un `main.mapa` en columna flexible) y el `svg` ocupa el 100 % de ancho y alto con `viewBox="0 0 ${VISTA.w} ${VISTA.h}"`. `main` tiene un `padding-bottom` de `var(--nav) + 120px` pensado para listas: en Mapa no debe haber desplazamiento de página. El fondo del contenedor (`#061c33`) es ya casi el del borde del océano (`.sea-c #061b32`): las franjas de océano que queden al «contener» el mundo deben verse continuas.
- **Vista y encuadre base:** dos globales nuevas junto a `VIEW`, accesibles desde la consola: `VISTA` (de `Mapa.vistaDe(map.clientWidth, map.clientHeight)`) y `BASE` (encuadre al que vuelve «Ver todo»; en este ticket, `Mapa.encuadreMundo(VISTA)`). Se recalculan al entrar en la pestaña y en `onResize`, y en esos dos momentos `VIEW = BASE` (historia 8). En el Tablero (mientras tenga mapa) `VISTA` es `{w:1000,h:500}` y `BASE` es `ENCUADRE_INICIAL`: así el mismo código sirve para ambos. Ojo con la medida circular: en el Tablero el alto del `svg` sale del `viewBox`; no medirlo para fijar el `viewBox`.
- **Gestos:** el gestor atiende `pointerdown` sobre `.map>svg` (hijo directo): sirve tal cual. Hay que pasar `VISTA` donde hoy se usa `Mapa.H` o la vista implícita: `toMapUnits` (convierte `y` con `Mapa.H / r.height`: debe usar `VISTA.h`), `desplazar`, `pellizcar`, `dobleToque` (con `BASE`), `onResize` (`limitarEncuadre(VIEW, VISTA)`) y `ACT.fitMap` (hoy `setView(Mapa.ENCUADRE_INICIAL)`: debe ir a `BASE`). Los gestos siguen llamando a `setView`, nunca a `render()`; `render()` tras apuntar una carta no debe reiniciar `VIEW`.
- **«Ver todo»:** hoy aparece con `VIEW.k > 1` (`fitBtn` y `paintView`). Con el mapa a pantalla completa `BASE.k` puede ser menor que 1 (apaisado) y, tras el 03, mayor. Regla nueva: aparece cuando `VIEW` difiere de `BASE` (con tolerancia de 1e-6), es decir, tras acercar o desplazar. Se pinta un fotograma después del `setView`.
- **Marcadores:** su CSS escala con `cqw` (`.map{container-type:inline-size}`), pensado para 2:1. A 375x812 el ancho es el mismo que hoy, así que valen sin cambios; el ajuste por alto (apaisado, tableta) es del ticket 05. Siguen dentro de `.map` y fuera de su `svg`.
- **Dock:** en `render()`, hoy `tab==='board'` pone el botón Epidemia y la clase `board` en `#dock` (que en apaisado lo limita a la columna derecha del Tablero). En Mapa va el mismo botón, sin esa clase.
- **Toque:** el aviso tras apuntar sale desde `#toast` (`bottom: nav + 96px`), que puede quedar sobre el mapa unos segundos: es aceptable.
- Subir `CACHE` a `pandemic-v27`.

### Snippets para el verificador

Limpiar: `S=fresh();H=[];save();render()`. Ir a Mapa: `document.querySelector('#tabs [data-v="mapa"]').click()`.

Toque y arrastre sintéticos (del ticket 10 de montones-y-lista):
```js
const tap=(el,id=7)=>{const r=el.getBoundingClientRect(),o={bubbles:true,pointerId:id,pointerType:'touch',clientX:r.x+r.width/2,clientY:r.y+r.height/2};el.dispatchEvent(new PointerEvent('pointerdown',o));window.dispatchEvent(new PointerEvent('pointerup',o));};
const drag=(el,dx,dy)=>{const r=el.getBoundingClientRect(),x=r.x+r.width/2,y=r.y+r.height/2,o=(X,Y)=>({bubbles:true,pointerId:8,pointerType:'touch',clientX:X,clientY:Y});el.dispatchEvent(new PointerEvent('pointerdown',o(x,y)));window.dispatchEvent(new PointerEvent('pointermove',o(x+dx,y+dy)));window.dispatchEvent(new PointerEvent('pointerup',o(x+dx,y+dy)));};
```
Ciudades fuera del mapa (debe dar `[]`):
```js
const m=document.querySelector('#app .map').getBoundingClientRect();
[...document.querySelectorAll('#app .map [data-city] .hit')].filter(h=>{const r=h.getBoundingClientRect(),x=r.x+r.width/2,y=r.y+r.height/2;return x<m.left||x>m.right||y<m.top||y>m.bottom}).map(h=>CITIES[+h.closest('[data-city]').dataset.city].name)
```
Ciudades tapadas por marcadores o «Ver todo»: el snippet de `docs/equipo/CONTEXTO.md` (debe dar `[]`).

## Criterios de aceptación

Pestaña (en 375x812 salvo que se diga otra cosa):

- [x] `#tabs` tiene 4 botones en este orden de `data-v`: `board`, `pl`, `game`, `mapa`; el cuarto dice «Mapa» y su `use` apunta a un símbolo del sprite distinto del de los otros tres.
- [x] Al cargar la página (también con una partida guardada que tenga `tab:'mapa'` en `localStorage`) la pestaña activa es Tablero (`#tabs [data-v="board"].on`).
- [x] En Mapa: `#app` tiene la clase `mapa`, hay exactamente un `#app .map` con 48 `[data-city]`, `[data-marcador="tasa"]` y `[data-marcador="brotes"]` están dentro de `.map` y fuera de su `svg`, y `#dock [data-a="epi"]` existe.
- [x] Llena la pantalla: `document.documentElement.scrollHeight <= innerHeight`; el rectángulo de `.map` empieza bajo la cabecera, acaba encima de `#dock .in` (sin solaparse) y mide al menos 520 px de alto y `innerWidth − 32` de ancho. A 1024x768 mide al menos 480 px de alto.
- [x] Encuadre del mundo: al entrar, `JSON.stringify(VIEW)===JSON.stringify(Mapa.encuadreMundo(VISTA))`, `VISTA.w===1000` y `Math.abs(VISTA.h/1000 - map.clientHeight/map.clientWidth) < 0.01`; el snippet de ciudades fuera del mapa da `[]` y el de ciudades tapadas da `[]`. No hay «Ver todo».
- [x] Mismo aspecto: `#app .map .sea`, `.land`, `.links` y 48 `.glow` existen como en el Tablero; los anillos y marcas de estado son los mismos (`[data-state]` y `[data-level]` de cada ciudad coinciden con los del Tablero para la misma partida).

Apuntar y gestos:

- [x] Desde partida limpia, `tap()` sobre `[data-city="0"] .hit` y espera de 400 ms: la ciudad 0 está en `S.inf.discard`, `H.length` sube en 1, sale `#toast.show` con «Deshacer» y `VIEW` no ha cambiado.
- [x] Dos `tap()` seguidos sobre `[data-city="10"] .hit` dejan `VIEW.k` al doble del de `BASE` y no registran nada; aparece «Ver todo» (un fotograma después) y su clic deja `VIEW` igual a `BASE`.
- [x] A 2x, `tap()` sobre el `.hit` de Londres, París, Essen, Nueva York y Washington registra cada vez esa misma ciudad (deshacer entre una y otra).
- [x] `drag()` de 80 px sobre el mapa a 2x mueve `VIEW` y deja un encuadre válido (`JSON.stringify(Mapa.limitarEncuadre(VIEW,VISTA))===JSON.stringify(VIEW)`) y «Ver todo» está visible.
- [x] Sobre los marcadores: `tap()` y `drag()` de 80 px empezando en cada marcador no registran ciudad ni cambian `VIEW` (a la escala base y a 2x); los rectángulos de los marcadores no cambian (±1 px) al acercar y desplazar.
- [x] «Ver todo» a 2x y 4x: dentro de `.map`, sin intersección con ningún marcador, al menos 44x44 px.

Marcadores y dock (mismos datos que el Tablero):

- [x] Con 0, 1 y 3 epidemias (`ACT.epiPick(id)` con una ciudad del fondo): `li[aria-current="step"]` de la tasa en el índice `Logica.rateIndex(S.inf.epi)` y la etiqueta «0 epidemias», «1 epidemia», «3 epidemias»; la tasa no tiene `button` ni `[data-a]`.
- [x] Brotes: 8 clics en `[data-a="outUp"]` dejan `S.board.outbreaks===8`, clase `max`, `aria-label` «8 de 8 brotes» y abren `#modal.show` con «Derrota»; tras cerrar, un clic en − deja 7. `[data-a="outUp"]` y `[data-a="outDown"]` miden al menos 44x44 px.
- [x] Clic en `#dock [data-a="epi"]` abre la hoja de Epidemia; al elegir una ciudad del fondo la tasa del mapa avanza una casilla y la ciudad elegida aparece en el mapa como del montón superior (`data-state="top"`); `ACT.undo()` (o el botón de la cabecera) lo revierte.
- [x] Sincronía entre pestañas: lo apuntado desde Mapa aparece en el descarte y en la lista del Tablero al cambiar de pestaña, y lo apuntado desde una fila de la lista del Tablero aparece como descartado (`data-state="discard"`) en el Mapa; los brotes coinciden en ambas.
- [x] Giro: con el mapa a 2x, pasar de 375x812 a 812x375 y a 1024x768: en cada paso `VISTA` corresponde al nuevo tamaño, `VIEW` es igual a `Mapa.encuadreMundo(VISTA)`, `--u` de `.map` cambia respecto a 375x812 a 2x (corregido por el jefe de proyecto: `--hs` no puede cambiar, porque tras girar `VIEW = BASE` tiene k ≤ 1 y `radioTactil` solo crece desde k ≥ 2) y `H.length` no cambia. A 812x375 no hay desplazamiento horizontal y el mapa se ve (alto > 0); su diseño fino es del ticket 05.

No se rompe:

- [x] El Tablero sigue como en `19bd815`: su mapa 2:1 con marcadores, toque, doble toque y «Ver todo» (vuelve a `VIEW.k===1`) funcionan; Jugadores y Partida sin cambios.
- [x] Sin recursos de red ni arte del juego: `grep -nE "https?://" index.html logica.js mapa.js sw.js manifest.webmanifest` solo devuelve URLs de espacio de nombres; `git diff --name-only --diff-filter=A 19bd815` no lista imágenes ni fuentes; `git diff 19bd815 -- index.html | grep -iE "^\+.*(pandemi|<image|data:image)"` no devuelve nada.
- [x] `sw.js` tiene `CACHE = 'pandemic-v27'` y `FILES` sin cambios.
- [x] Build, lint y tests pasan: `for f in logica.js mapa.js sw.js; do node --check $f; done` y `node --test` terminan con código 0; sin errores en consola durante las pruebas.
