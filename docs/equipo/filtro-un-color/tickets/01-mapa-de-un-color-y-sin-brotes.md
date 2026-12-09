# 01: Mapa con filtro de un solo color, fila de filtros común y sin contador de brotes

**Qué construir:** en la pestaña Mapa, la fila de botones (Azul, Amarillo, Negro, Rojo y «Todos») pasa a ser de selección única. Tocar un color muestra solo ese color y encuadra el mapa sobre él. Tocar otro color lo sustituye. Tocar el color activo o «Todos» vuelve a verlo todo. Desaparecen la selección múltiple y el aviso «Elige al menos un color». Al entrar en la pestaña siempre está «Todos». La fila sale de un componente común con **ámbito**: el mismo pintado y la misma regla de selección servirán para los filtros del Tablero (ticket 02) y de la hoja (ticket 03).

En el mismo ticket se quita el contador de brotes de toda la app: el marcador con − y + del Mapa (abajo a la izquierda), el de la franja del Tablero, el aviso «Derrota», sus estilos (también la fila de brotes del apaisado bajo) y la reserva de sitio para los brotes en el encuadre del Mapa. La franja se queda solo con la tasa, y el Mapa solo con el marcador de la tasa. `S.board.outbreaks` sigue en el estado guardado sin mostrarse ni cambiarse. Las partidas antiguas cargan igual.

Historias 1-20, 46 (Mapa), 47-49 (Mapa), 50 (Mapa), 51 (Mapa), 52-62, 64, 65, 69.

**Bloqueado por:** ninguno (se puede empezar ya).

**Estado:** done

## Notas

- **Regla de selección como función pura** en `logica.js`, con test. Por ejemplo, `Logica.siguienteFiltro(actual, pulsado)` devuelve `'todos'` si `pulsado` es `'todos'` o es igual a `actual`, y `pulsado` en otro caso. Los valores son `'B'|'Y'|'K'|'R'|'E'|'todos'`. Las tres filas usarán esta función.
- **Estado de vista:** hay un valor por ámbito, fuera de `S`, por ejemplo `FILTROS = { mapa:'todos', infeccion:'todos', hoja:'todos' }`. No pasa por `commit()` ni por `save()`. En este ticket solo se usa `mapa`. El `Set` `FILTRO` actual se sustituye o se deriva de `FILTROS.mapa`: un color da un conjunto de un elemento y «todos» los cuatro. Así `encuadreCiudades`, `ciudadesVisibles()`, `linksD` y las etiquetas (`porcentajesVisibles()`) no cambian de lógica. Hoy `render()` reinicia `FILTRO` cuando `entra`; ese reinicio pasa a ser por ámbito: `mapa` al entrar en la pestaña Mapa (y `infeccion` al entrar en Tablero, en el ticket 02).
- **Componente común:** una sola función de plantilla pinta todas las filas, por ejemplo `filaFiltros(ambito, opciones, activo)`. Pinta un contenedor `[data-filtros="<ámbito>"]` con `role="group"` y botones `button[data-a="filtro"][data-ambito="<ámbito>"][data-v="<valor>"]` con `aria-pressed`. Los colores llevan `aria-label` (`COLORS[k].n`) y su `use[href="#d-<k>"]`; «todos» lleva el texto «Todos». Se conservan las clases `.filtros` y `.ftr` y su CSS (también la columna del apaisado bajo, que va con `main.mapa .filtros`). Para elegir la opción, `ACT.filtro(id, v, el)` lee el ámbito en `el.dataset.ambito`, aplica `siguienteFiltro` y repinta lo que toque: en `mapa`, `reenc = true; render()`. El foco tras repintar se busca con el ámbito en el selector (habrá varias filas en el DOM a la vez cuando la hoja esté abierta sobre el Tablero).
- **Brotes, qué se borra:** `ACT.outUp` y `ACT.outDown`, el modal «Derrota», la parte de brotes de `marcadores()` y `franja()` (y sus parámetros `ob` y `MX`), el CSS `.mk-brotes*` y `.fr-brotes`/`.pips`/`.cnt` de la franja, el bloque de brotes del apaisado bajo y la parte de brotes de `reservaMapa` (ya no hay reserva a la izquierda ni fila de brotes abajo; abajo queda solo `FIT_PX` de «Ver todo»). Se actualizan los comentarios que citan los brotes.
- **Brotes, qué se queda:** `S.board.outbreaks` en `fresh`/`normalize`, y `changeOutbreaks` y `MAX_OUTBREAKS` en `logica.js` con sus tests. No se toca nada de eso.
- **Encuadre:** al quitar la reserva de brotes, `BASE` cambia. Hay que anotar en el ticket `BASE.k` de cada color en los tres tamaños. No se pide que crezca respecto a mapa-por-colores: el doble paso de etiquetas de `encuadreSeleccion` puede bajarlo al pasar de k = 2.
- Subir `CACHE` a `pandemic-v31`.

### Snippets para el verificador

```js
const fb=(amb,v)=>document.querySelector(`[data-a="filtro"][data-ambito="${amb}"][data-v="${v}"]`);
const f=(amb,v)=>fb(amb,v).click();
const activos=amb=>[...document.querySelectorAll(`[data-a="filtro"][data-ambito="${amb}"][aria-pressed="true"]`)].map(b=>b.dataset.v).join();
const vis=()=>[...document.querySelectorAll('#app .map [data-city]')].map(e=>CITIES[+e.dataset.city]);
const cols=()=>[...new Set(vis().map(c=>c.col))].sort().join('');
const t44=sel=>[...document.querySelectorAll(sel)].every(b=>{const r=b.getBoundingClientRect();return r.width>=44&&r.height>=44});
```

Para las ciudades tapadas, las ciudades fuera del mapa y `tapEn()`, usar los snippets de `docs/equipo/CONTEXTO.md`. El de tapadas ya solo encuentra la tasa y «Ver todo».

## Criterios de aceptación

En 375x812, 812x375 y 1024x768, salvo que se diga otra cosa. Partida limpia: `S=fresh();H=[];save();render()`.

Lógica:

- [x] `siguienteFiltro` (o como se llame) está en `logica.js` con tests en `node --test`. Los tests cubren cuatro casos: desde `'todos'`, pulsar `'B'` da `'B'`; desde `'B'`, pulsar `'R'` da `'R'`; desde `'B'`, pulsar `'B'` da `'todos'`; desde `'K'`, pulsar `'todos'` da `'todos'`. También cubren el valor `'E'`: desde `'E'`, pulsar `'E'` da `'todos'`.

Fila del Mapa:

- [x] `#app [data-filtros="mapa"]` está fuera de `.map`. Tiene 5 botones `[data-a="filtro"][data-ambito="mapa"]` con `data-v` B, Y, K, R y todos, en ese orden. Los de color tienen `aria-label` «Azul», «Amarillo», «Negro», «Rojo» y su `use[href="#d-<k>"]`. El de «todos» tiene el texto «Todos».
- [x] Una sola plantilla: `grep -c 'data-filtros=' index.html` devuelve 1.
- [x] Los 5 botones miden al menos 44x44 px (`t44('[data-ambito="mapa"]')`) y no hay desplazamiento horizontal (`document.documentElement.scrollWidth <= innerWidth`). Se distinguen sin color: entre el activo y otro inactivo cambia al menos una propiedad calculada que no es de color (`border-width`, `opacity`, `box-shadow`, `font-weight`, `outline` o la presencia de una marca).
- [x] Al entrar en Mapa, `activos('mapa')==='todos'` y `vis().length===48`.
- [x] Un color a la vez: `f('mapa','B')` da `activos('mapa')==='B'` y `cols()==='B'`. Después, `f('mapa','R')` da `'R'` y `cols()==='R'` (no se suma). `f('mapa','R')` otra vez da `'todos'` y 48 ciudades. Desde Negro, `f('mapa','todos')` da `'todos'` y 48 ciudades. En todo momento hay exactamente un botón con `aria-pressed="true"`.
- [x] Sin aviso: tras pulsar el color activo no aparece `#toast.show`. `grep -c "Elige al menos un color" index.html` devuelve 0.
- [x] Etiquetas: con «Todos» no se ve ningún nombre ni porcentaje a 1x, 2x ni 4x. Con un color, el porcentaje de cada ciudad viva se ve en `BASE` y a cualquier zoom, y el nombre solo con `VIEW.k ≥ 2`.
- [x] Solo se pintan y se tocan las del color: con Azul hay 12 `[data-city]`, todas azules, y `document.querySelectorAll('#app .map [data-city][data-a="draw"]')` solo contiene azules. Con Negro, para cada ciudad azul y roja cuyo punto `tapEn(nombre)` cae dentro del mapa, tocar y esperar 400 ms no mete ninguna carta que no sea negra en `S.inf.discard`.
- [x] Apuntar sigue igual: con Azul, `tapEn('Londres')` y una espera de 400 ms registran Londres en el descarte con el aviso y «Deshacer». El filtro sigue en `'B'` tras el repintado. El doble toque acerca sin registrar.
- [x] Encuadre: para cada color y para «Todos», tras el clic y un fotograma se cumple `JSON.stringify(VIEW)===JSON.stringify(BASE)`, y `BASE` es válido (`JSON.stringify(Mapa.limitarEncuadre(BASE,VISTA))===JSON.stringify(BASE)`). Los snippets de ciudades tapadas y de ciudades fuera del mapa dan `[]`. Se anota en el ticket `BASE.k` de cada caso en cada tamaño.
- [x] A 375x812, con cada color, `VIEW.k` es mayor que el k de `Mapa.encuadreMundo(VISTA)` y no pasa de `Mapa.ZOOM_ENCUADRE`.
- [x] «Ver todo» vuelve a la selección: con Negro, un doble toque en una ciudad y un clic en «Ver todo» dejan `VIEW` igual a `BASE` de Negro, no al mundo.
- [x] Solo vista: después de 10 cambios de filtro, `H.length`, `JSON.stringify(S)` y `localStorage.getItem('pandemic-tracker-v1')` no cambian.
- [x] Reinicio: con Rojo, ir a Tablero y volver a Mapa deja `activos('mapa')==='todos'`. Lo mismo tras recargar la página e ir a Mapa.
- [x] Se conserva al repintar: con Rojo en Mapa, `ACT.draw(<id rojo del montón superior>)` y luego Epidemia (desde el dock, eligiendo una del fondo, y «Seguir») dejan `activos('mapa')==='R'`. `ACT.undo()` también lo deja en `'R'`.
- [x] Giro: con Negro y el mapa a 2x, pasar de 375x812 a 812x375, a 1024x768 y volver a 375x812. En cada paso sigue `activos('mapa')==='K'`, `VIEW` es igual a `BASE` y válido para `VISTA`, y `H.length` no cambia.

Sin brotes:

- [x] En Tablero, Jugadores, Partida y Mapa, en los tres tamaños: `document.querySelectorAll('[data-marcador="brotes"],[data-a="outUp"],[data-a="outDown"]').length===0`.
- [x] `grep -nE 'outUp|outDown|mk-brotes|fr-brotes|Derrota|marcador="brotes"' index.html` no devuelve nada, y `typeof ACT.outUp==='undefined'`.
- [x] Franja: `[data-franja] [data-marcador]` es solo uno, `[data-marcador="tasa"]`, con 7 casillas, la actual con `aria-current="step"`, y el texto «0 epidemias». Sus textos no se cortan (`scrollWidth <= clientWidth`) y no hay desplazamiento horizontal.
- [x] Mapa: `#app .map [data-marcador]` es solo `[data-marcador="tasa"]`. Está en el cuarto superior derecho del mapa (por su centro), dentro de él con al menos 4 px de margen, y no se corta con «Ver todo» a 2x ni a 4x.
- [x] Reserva: si `reservaMapa` sigue existiendo, `reservaMapa(document.querySelector('#app .map')).izquierda===0` con cada color en los tres tamaños.
- [x] Apaisado 812x375: el mapa mide al menos 200 px de alto y no se solapa con `[data-filtros="mapa"]`, `#dock .in`, la cabecera ni `#tabs`. Sin desplazamiento (`scrollWidth <= innerWidth` y `scrollHeight <= innerHeight`).
- [x] Partida A de `docs/equipo/CONTEXTO.md` (2 brotes guardados), cargada y recargada: abre en Tablero sin errores en consola, con la franja en la segunda casilla y «1 epidemia», y sin brotes en ninguna pestaña. Después de `ACT.draw(0)` y `ACT.undo()`, `S.board.outbreaks===2` y `JSON.parse(localStorage.getItem('pandemic-tracker-v1')).S.board.outbreaks===2`. La partida B carga sin errores.

No se rompe:

- [x] La lógica de brotes se queda: `git diff f23dd2b -- logica.js | grep -E '^-.*(outbreaks|changeOutbreaks|MAX_OUTBREAKS)'` no devuelve nada, y los tests de brotes siguen en `test/logica.test.js` y pasan.
- [x] Epidemia y Deshacer desde el Mapa siguen funcionando: la tasa avanza, y el Tablero y el Mapa coinciden.
- [x] `sw.js` tiene `CACHE = 'pandemic-v31'` y `FILES` no cambia. Sin recursos de red: `grep -nE "https?://" index.html logica.js mapa.js sw.js` solo devuelve URLs de espacio de nombres. Ningún emoji en `index.html`.
- [x] Build, lint y tests pasan: `for f in logica.js mapa.js sw.js; do node --check $f; done` y `node --test` terminan con código 0. No hay errores en consola durante las pruebas.

## Medidas (verificador)

`BASE.k` (375x812 / 812x375 / 1024x768): Azul 1,647 / 1,929 / 2,084 · Amarillo 1,773 / 1,139 / 1,844 · Negro 3 / 1,648 / 2,582 · Rojo 3 / 1,039 / 1,682 · Todos 1 / 0,857 / 1.
