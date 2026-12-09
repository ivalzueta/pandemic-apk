# 10: Tasa y brotes sobre el mapa, sin panel de marcadores

**Qué construir:** en el Tablero, la tasa de infección pasa a una fila arriba a la derecha del mapa (7 casillas, la actual destacada, las anteriores tachadas, la etiqueta pequeña «n epidemias» junto a la fila, solo lectura) y los brotes a una columna abajo a la izquierda (0 a 8, con el botón + encima y el − debajo, estado de máximo a 8, nombre accesible «n de 8 brotes» y contador que se anuncia). Los marcadores van fijos al marco del mapa: no se mueven ni se repintan al acercar o desplazar, y los toques, arrastres y pellizcos que empiezan sobre ellos no registran ciudades ni mueven el mapa. «Ver todo» sigue visible y sin tapar ni ser tapado. Desaparece el panel de marcadores bajo el mapa; la nota de infección inicial, el descarte y la lista de infección suben. La lógica, el aviso de Derrota, el Deshacer y el estado guardado no cambian.

Historias 101-122, 125, 126 y 129 de la ampliación. Va antes que el aspecto del mapa porque es el cambio con más riesgo (cuántas ciudades tapan los marcadores) y la spec pide comprobarlo pronto.

**Bloqueado por:** Ninguno (puede empezar ya).

**Estado:** ready-for-agent

## Notas

- Los marcadores van dentro del contenedor `.map` pero **fuera del `<svg>`** (igual que «Ver todo»). Así el gestor de gestos, que solo atiende a `pointerdown` cuyo destino está dentro de `.map svg`, ya los ignora, y el `click` delegado los trata como botones normales. El contenedor de los marcadores no debe capturar toques en la zona libre del mapa (solo los propios marcadores).
- `paintView`/`setView` no tocan los marcadores: se pintan en `render()` como hoy el panel. Sin cambios en `logica.js` (`rateIndex`, `changeOutbreaks`, `MAX_OUTBREAKS`) ni en `S`, ni en la clave de `localStorage`.
- «Ver todo» está hoy arriba a la derecha, donde irá la fila de tasa: hay que moverlo a otra esquina o recolocarlo para que no se solapen.
- Geometría útil (mapa de 1000x500 unidades): no hay ciudades con x < 150 ni con y < 80; las más cercanas a las esquinas son San Francisco (156,141) y Tokio (895,147). A 375x812 el mapa mide unos 347x173 px: la columna con dos botones de 44 px y 9 casillas va justa de alto; las casillas pueden ser pequeñas porque no son táctiles.
- Ganchos para pruebas: `[data-marcador="tasa"]` (contiene `ol.rate` con 7 `li`, la actual con `aria-current="step"` y las anteriores con clase `past`) y `[data-marcador="brotes"]` (con un elemento `role="img"` y `aria-label="<n> de 8 brotes"`, un contador `aria-live="polite"`, y los botones `[data-a="outUp"]` y `[data-a="outDown"]`). Se mantienen las acciones `outUp` y `outDown`.
- Si se añade una función para calcular tamaño o posición de los marcadores, va en `mapa.js` con tests para 375x812, 812x375, 1024x768 y 1200x1920. Si se resuelve solo con CSS, no hace falta.
- Mismo tema oscuro, tipografía condensada e iconos del sprite. Sin emojis, sin imágenes, sin red, en español.
- Subir `CACHE` en `sw.js` de `pandemic-v22` a `pandemic-v23`.

### Snippets para el verificador

Limpiar: `S=fresh();H=[];save();render()`.

Toque sintético (dedo) sobre un elemento:
```js
const tap=(el,id=7)=>{const r=el.getBoundingClientRect(),o={bubbles:true,pointerId:id,pointerType:'touch',clientX:r.x+r.width/2,clientY:r.y+r.height/2};el.dispatchEvent(new PointerEvent('pointerdown',o));window.dispatchEvent(new PointerEvent('pointerup',o));};
```
Arrastre sintético desde un elemento:
```js
const drag=(el,dx,dy)=>{const r=el.getBoundingClientRect(),x=r.x+r.width/2,y=r.y+r.height/2,o=(X,Y)=>({bubbles:true,pointerId:8,pointerType:'touch',clientX:X,clientY:Y});el.dispatchEvent(new PointerEvent('pointerdown',o(x,y)));window.dispatchEvent(new PointerEvent('pointermove',o(x+dx,y+dy)));window.dispatchEvent(new PointerEvent('pointerup',o(x+dx,y+dy)));};
```
Ciudades tapadas a 1x (centro del área táctil dentro de algún marcador):
```js
const ms=[...document.querySelectorAll('#app .map [data-marcador], #app .map .fit')].map(e=>e.getBoundingClientRect());
[...document.querySelectorAll('#app .map [data-city] .hit')].filter(h=>{const r=h.getBoundingClientRect(),x=r.x+r.width/2,y=r.y+r.height/2;return ms.some(m=>x>=m.left&&x<=m.right&&y>=m.top&&y<=m.bottom)}).map(h=>CITIES[+h.closest('[data-city]').dataset.city].name)
```

## Criterios de aceptación

Funcionamiento (a 375x812 salvo que se diga otra cosa):

- [ ] `document.querySelector('.marc')===null` y en el Tablero no aparece el texto «Curas» ni ningún control de curas; `S.board.cures` sigue existiendo en el estado.
- [ ] El primer elemento tras `.map` dentro de `#app` es la nota de infección inicial (partida limpia) o el título «Descarte» (con `S.inf.epi>0`); la lista `[data-lista="infeccion"]` sigue presente.
- [ ] `[data-marcador="tasa"]` y `[data-marcador="brotes"]` están dentro de `#app .map` y no dentro de su `svg` (`el.closest('.map svg')===null`). Con el mapa a 1x: el centro de la tasa está en la mitad superior derecha del rectángulo del mapa y el de los brotes en la mitad inferior izquierda.
- [ ] Tasa: hay 7 `li` con los valores 2,2,2,3,3,4,4. Desde partida limpia, con 0, 1 y 3 epidemias (`ACT.epiPick(id)` con una ciudad del fondo) y tras `ACT.undo()`: el índice del `li[aria-current="step"]` es `Logica.rateIndex(S.inf.epi)`, el número de `li.past` es ese mismo índice, y la etiqueta junto a la fila dice «0 epidemias», «1 epidemia», «3 epidemias».
- [ ] Tasa de solo lectura: `document.querySelectorAll('[data-marcador="tasa"] button, [data-marcador="tasa"] [data-a]').length===0`; un clic sobre la casilla actual no cambia `H.length` ni `S`.
- [ ] Brotes: desde 0, `[data-a="outDown"]` está `disabled`; 8 clics en `[data-a="outUp"]` dejan `S.board.outbreaks===8`, `H.length===8`, `[data-a="outUp"]` `disabled`, el marcador con su estado de máximo (clase `max`) y el `aria-label` «8 de 8 brotes»; en cada paso el `aria-label` y el contador `aria-live` muestran el valor.
- [ ] **Derrota (no se rompe):** el octavo clic en + abre `#modal.show` con el título «Derrota»; «Cerrar» lo cierra; un clic en − deja 7 brotes y el aviso no reaparece.
- [ ] **Deshacer de brotes (no se rompe):** tras subir 2 brotes, `ACT.undo()` deja 1 y `H.length` baja en 1.
- [ ] Tocar una casilla de la columna de brotes (clic en su centro) no cambia el valor ni `H.length`.
- [ ] Toques sobre marcadores: `tap()` sobre cada casilla de tasa, sobre la columna de brotes y sobre los botones + y − (con `pointerType:'touch'`), esperando 400 ms: ninguna ciudad pasa al descarte y `VIEW` no cambia (los botones sí cambian los brotes cuando el toque llega como clic real).
- [ ] Gestos sobre marcadores: a 1x y a 4x (`setView(Mapa.pellizcar(VIEW,{x:500,y:250},{x:500,y:250},4))`), `drag()` de 80 px empezando en cada marcador deja `JSON.stringify(VIEW)` igual y `H.length` igual; dos `pointerdown` con distinto `pointerId` sobre un marcador seguidos de `pointermove` separando los puntos no cambian `VIEW.k`.
- [ ] Fijos al zoom: los `getBoundingClientRect()` de los dos marcadores son iguales (±1 px) a 1x, a 4x y tras `setView(Mapa.desplazar(VIEW,-120,-60))`; un `MutationObserver` (subtree, attributes, childList, characterData) sobre ambos marcadores registra 0 mutaciones durante esos `setView`.
- [ ] «Ver todo» a 2x y 4x: visible, dentro del rectángulo del mapa y sin intersección con ninguno de los dos marcadores; un clic en él vuelve a `VIEW.k===1`.
- [ ] Áreas táctiles: `[data-a="outUp"]`, `[data-a="outDown"]` y «Ver todo» miden al menos 44x44 px en 375x812, 812x375 y 1024x768 (con `getBoundingClientRect()`).
- [ ] Marcadores dentro del mapa en 375x812, 812x375 y 1024x768: los rectángulos de ambos están contenidos en el del `.map` y no se cortan entre sí.
- [ ] Ciudades tapadas a 1x: se anota en el ticket la salida del snippet en 375x812, 812x375 y 1024x768. Objetivo: lista vacía en los tres. **Si en algún tamaño sale alguna ciudad, se avisa al jefe de proyecto antes de empezar el ticket 11** (la spec reabre la decisión del apaisado).
- [ ] **Toques en el mapa (no se rompe):** desde partida limpia a 1x, `tap()` sobre `[data-city="0"] .hit` y espera de 400 ms: la ciudad 0 está en `S.inf.discard` y `H.length` sube en 1. Dos `tap()` seguidos (sin espera) sobre `[data-city="10"] .hit` dejan `VIEW.k===2` y no registran nada.
- [ ] **Lista de infección (no se rompe):** un clic en una fila `[data-carta]` la registra (pasa al descarte, sale el aviso con «Deshacer»).
- [ ] **Persistencia y partidas guardadas (no se rompe):** con 3 brotes, recargar: la columna muestra 3. La partida A de `docs/equipo/CONTEXTO.md` cargada y recargada muestra 2 brotes y la tasa en la segunda casilla con «1 epidemia». «Nueva partida» (con `window.confirm=()=>true`) deja 0 brotes y la tasa en la primera casilla.
- [ ] Giro sin perder valores: con 3 brotes y 2 epidemias a 375x812, cambiar a 812x375 y a 1024x768: en cada paso los marcadores muestran 3 brotes y la tercera casilla actual, siguen dentro del mapa y `H.length` no cambia.
- [ ] Sin recursos de red: `grep -nE "https?://" index.html logica.js mapa.js sw.js manifest.webmanifest` solo devuelve URLs de espacio de nombres (`http://www.w3.org/...`); al recargar, la pestaña Network solo muestra peticiones a `localhost:48123`.
- [ ] Sin arte del juego original: `git diff --name-only --diff-filter=A c3e8abc` no lista ningún archivo nuevo de imagen ni fuente (`png`, `jpg`, `jpeg`, `webp`, `gif`, `svg`, `woff*`, `ttf`); `document.querySelectorAll('#app .map image, #app .map foreignObject').length===0`; `git diff c3e8abc -- index.html | grep -i "^+.*pandemi"` no devuelve nada.
- [ ] `sw.js` tiene `CACHE = 'pandemic-v23'` y `FILES` sin cambios (`git diff c3e8abc -- sw.js` solo cambia la línea de `CACHE`).
- [ ] Build, lint y tests pasan: `for f in logica.js mapa.js sw.js; do node --check $f; done` y `node --test` terminan con código 0; sin errores en consola durante las pruebas.
