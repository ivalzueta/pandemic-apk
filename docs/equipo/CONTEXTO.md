# Contexto del proyecto: Pandemic Tracker

PWA de un solo archivo (`index.html` con CSS y JS en línea) para seguir los mazos del juego de mesa Pandemic (juego base). Sin build, sin dependencias, sin package.json. En español.

## Comandos

- **Instalar / build / lint / typecheck:** no hay. El proyecto es HTML+JS estático.
- **Tests:** `node --test` desde la raíz (Node v26, sin dependencias). Tests en `test/*.test.js` (194); `logica.js` y `mapa.js` son scripts clásicos con `module.exports` en Node y `globalThis.Logica` / `globalThis.Mapa` en el navegador.
- **Comprobación de sintaxis:** `for f in logica.js mapa.js sw.js; do node --check $f; done`.
- **Vista previa:** `python3 -m http.server 48123` en la raíz del repo y abrir `http://localhost:48123`. En el panel de navegador de Claude: configuración `pandemic` de `.claude/launch.json` (puerto 48123). El puerto 8765 está ocupado por otro proceso de la máquina: no usarlo.
- **Prueba de humo:** abrir la página, registrar cartas de infección, lanzar una epidemia, deshacer.

## Ajenos autorizados

- `.claude/` (configuración local del entorno; está en `.gitignore`).

## Fallos conocidos preexistentes

- Con el modal de Epidemia abierto, `ACT.undo()` baja `epi` pero deja el modal con el texto viejo (al dedo no se alcanza: el modal tapa Deshacer). Visto en rediseno-centro-control; no es de esa rama.
- `ACT.remove(id)` sobre una carta que no está en el descarte muestra el `confirm` y deja un paso de Deshacer sin cambios (solo alcanzable desde la consola: la interfaz solo ofrece eliminar en la tira del descarte). Que no la elimine es correcto: `Logica.removeFromGame` solo retira cartas del descarte (Población resiliente).

## Cómo probar la interfaz

- Probar a tamaño móvil (375x812): es una app para el teléfono.
- El estado se guarda en `localStorage` con la clave `pandemic-tracker-v1` (`{S, H, tab}`). Para empezar limpio desde la consola: `S=fresh();H=[];save();render()`. **No** recargar la página desde un script en mitad de una prueba.
- La app no guarda la pestaña. **Hay tres pestañas: Turno, Tablero y Mapa** (`turno`, `board`, `mapa`; la pestaña Mapa se quitó y se recuperó igual que estaba); la app siempre arranca en Turno y «Nueva partida» también lleva a Turno. Partida y Jugadores (`game`, `pl`) se eliminaron con su código (`viewGame`, `viewPl`, `viewMapa`, `cardGrid`, la hoja `pdraw`/`askPlayerCard`/`htmlHoja`, `FILTROS.hoja`). «Reiniciar mazo de jugadores» y «Nueva partida» están en el menú ⋮ de la cabecera (`#menuBtn`, `#menu`; cierra al tocar fuera, con Escape o al elegir). **Las notas de más abajo sobre Partida, Jugadores y la hoja son históricas; las del Mapa siguen vigentes.** Sin tope de ancho: `main`, `#dock .in` y `#sheet` ocupan toda la pantalla también en tablet. Paso «mano» de la guía: Confirmar va arriba, el filtro incluye `E` si hay eventos y con la mano llena las demás cartas llevan `aria-disabled` y no se pueden marcar.
- Funciones globales útiles en la consola: `ACT.draw(id)`, `ACT.epiPick(id)`, `ACT.start()`, `ACT.pdraw()`, `ACT.undo()`.
- El service worker (`sw.js`) va primero a la red (con `cache:'no-cache'`), así que los cambios se ven al recargar. Si se cambian archivos cacheados, subir la versión de `CACHE` (va por `pandemic-v36`). Lista cacheada: `./`, `index.html`, `logica.js`, `mapa.js`, `manifest.webmanifest`, los dos iconos y las 4 fuentes de `fonts/`. Cambiar el contenido de un archivo ya listado no obliga a subirla; añadir un archivo a la lista sí.
- Si la app sale en blanco con `Logica.X is not a function` tras actualizar, es la mezcla de versiones de un SW antiguo (v9–v12): recargar una vez más, o desregistrar el SW y borrar `caches` desde la consola.
- En el mapa, un toque simple registra ~300 ms después (espera de doble toque); el `click` global ignora clics con `detail>0` dentro del svg. En pruebas, esperar más de 400 ms o usar `ACT.draw(id)`.
- Sin conexión en el panel: `preview_stop` del servidor y recargar (el SW sirve desde caché); luego volver a arrancarlo.
- Los `confirm` (Población resiliente, ciudad fuera del superior, Nueva partida) se fuerzan con `window.confirm=()=>true`.
- **Modo de jugadores** (feature montones-y-lista): `S.pl.modo` vale `'sinApuntar'` (por defecto) o `'apuntando'`. Se elige en la preparación con `[data-a="modo"][data-v=...]` (`ACT.modo`, sin paso de Deshacer) y no cambia en partida salvo reiniciando el mazo. Una partida guardada sin modo toma `'apuntando'` si `pl.drawn` no está vacío. En partida se ve la etiqueta `.modotag`.
- **Ganchos para pruebas:**
  - Tablero: la lista de infección es `.deck[data-lista="infeccion"]`, con una `section[data-stratum][data-g]` por montón (`data-g` = índice desde el fondo) y filas `button[data-a="draw"][data-carta="<id>"][data-level]`.
  - Jugadores en partida: montones `[data-pile][data-estado="actual|hecho|pendiente"][data-epi="salida|oculta"]`; en Apuntando, la lista de pendientes `[data-lista="pendientes"]` con grupos `[data-grupo="B|Y|K|R|E"]` y cartas `[data-pend="<id>"]`.
  - Filtros de un color (filtro-un-color): una sola plantilla `filaFiltros(ambito, opciones, activo, etiqueta)` pinta `[data-filtros="mapa|infeccion|hoja"]` con botones `[data-a="filtro"][data-ambito="<ámbito>"][data-v="B|Y|K|R|E|todos"]` y `aria-pressed` (siempre exactamente uno pulsado). `E` (Eventos, icono `#i-cards`) solo existe en la hoja. Etiquetas del grupo: «Filtrar mapa por color», «Filtrar mazo por color», «Filtrar cartas por color». Regla en `Logica.siguienteFiltro(actual, pulsado)`: tocar el activo o «Todos» vuelve a `'todos'`. Ya no hay selección de varios colores ni aviso «Elige al menos un color» (eliminados).
  - Estado de vista `FILTROS = {mapa, infeccion, hoja, turno}` (fuera de `S`: no se guarda ni crea pasos de Deshacer; sustituye al antiguo `FILTRO`). Se reinicia a `'todos'`: `mapa` al entrar en la pestaña Mapa, `infeccion` al entrar en Tablero, `hoja` en `askPlayerCard()`. Se conserva al repintar por la partida y al girar. `ACT.filtro` repinta: `mapa` → `reenc=true; render()`; `infeccion` → `render()`; `hoja` → solo `#sheet.innerHTML = htmlHoja()`. Cada ámbito es independiente. `turno` (la guía) usa `filaFiltros('turno', …)` y vuelve a «Todos» en cada robo, cada infección nueva, el paso 2 de la epidemia, cada mano y cada carta de la infección inicial (clave `GUIA_CLAVE`); se conserva entre las cartas de una misma infección.
  - Mapa: `filtroMapa()` da el Set del color elegido (o los cuatro). `VISTA` (vista en unidades, `w` siempre 1000; `Mapa.vistaDe(anchoPx, altoPx)`), `BASE` (encuadre de la selección, recalculado solo al entrar, al cambiar el filtro o al cambiar mucho el tamaño) y `VIEW`. «Ver todo» aparece cuando `VIEW` difiere de `BASE` (`lejosDeBase()`) y vuelve a `BASE`. Solo se pintan y se pueden tocar las ciudades del filtro (`ciudadesVisibles()`). Etiquetas: `.lbl .nm` (nombre) y `.lbl .pc` (porcentaje); en `.map`, `zp` (porcentajes: al filtrar, a cualquier zoom; con «Todos», nunca) y `zn` (nombres: `VIEW.k ≥ 2`).
  - Tablero: la fila `[data-filtros="infeccion"]` va justo después de la franja y queda fija bajo la cabecera (`main.board .filtros{position:sticky;top:var(--hdr)}`, con `margin:0 -14px` para tapar la tira del descarte). Con filtro se omiten los montones sin cartas del color (`Logica.filtrarLista`, que conserva `g` y `p`); cabeceras, porcentajes, descarte y nota no se filtran. Lista vacía: «No quedan ciudades de este color en el mazo».
  - Hoja «¿Qué carta salió?» (`#sheet`): fila `[data-filtros="hoja"]` entre `.shd` y `[data-lista="elegir"]`; grupos `[data-grupo]`, cartas `[data-elegir]`. Vacíos: «No quedan cartas de este color», «No quedan eventos»; sin ninguna carta pendiente, «No quedan cartas por apuntar» sin fila. La lista de solo lectura de Jugadores no se filtra.
  - Sin brotes en la interfaz: no hay contador de brotes en ninguna pantalla ni aviso «Derrota» (eliminados en filtro-un-color, con `outUp`/`outDown` y el antiguo marcador de brotes). La franja del Tablero `[data-franja]` (primer hijo de `#app`) solo lleva `[data-marcador="tasa"]`.
  - Apaisado bajo (`orientation:landscape` y `max-height:540px`): filtros en columna a la izquierda, dock (Epidemia) en columna a la derecha (`--dockw`). Sin fila de brotes.
  - Marcador en la pestaña Mapa (dentro de `#app .map`, fuera del `svg`; escala con `cqmin`, `.map` es `container-type:size`): solo `[data-marcador="tasa"]` (arriba a la derecha, `ol.rate` con 7 `li`, la actual con `aria-current="step"`, las anteriores con `.past`; solo lectura). Cada ciudad lleva un halo `circle.glow` (`pointer-events:none`) con degradado `#gl-B|Y|K|R`; el océano usa `#sea-g`.
  - Snippets de filtros:
    ```js
    const activos=amb=>[...document.querySelectorAll(`[data-a="filtro"][data-ambito="${amb}"][aria-pressed="true"]`)].map(b=>b.dataset.v).join();
    const pegada=()=>{const h=document.querySelector('header').getBoundingClientRect(),fila=document.querySelector('[data-filtros="infeccion"]'),r=fila.getBoundingClientRect();return Math.abs(r.top-h.bottom)<=2&&[...fila.querySelectorAll('button')].every(b=>{const q=b.getBoundingClientRect();return b.contains(document.elementFromPoint(q.x+q.width/2,q.y+q.height/2))})};
    ```
  - Ciudades tapadas por los marcadores a 1x (debe dar `[]`):
    ```js
    const ms=[...document.querySelectorAll('#app .map [data-marcador], #app .map .fit')].map(e=>e.getBoundingClientRect());
    [...document.querySelectorAll('#app .map [data-city] .hit')].filter(h=>{const r=h.getBoundingClientRect(),x=r.x+r.width/2,y=r.y+r.height/2;return ms.some(m=>x>=m.left&&x<=m.right&&y>=m.top&&y<=m.bottom)}).map(h=>CITIES[+h.closest('[data-city]').dataset.city].name)
    ```
  - Ciudades visibles fuera del mapa (debe dar `[]`; comprobar también que `VIEW` es igual a `Mapa.limitarEncuadre(VIEW, VISTA)`):
    ```js
    const mr=document.querySelector('#app .map').getBoundingClientRect();
    [...document.querySelectorAll('#app .map [data-city] .hit')].filter(h=>{const r=h.getBoundingClientRect(),x=r.x+r.width/2,y=r.y+r.height/2;return x<mr.left||x>mr.right||y<mr.top||y>mr.bottom}).map(h=>CITIES[+h.closest('[data-city]').dataset.city].name)
    ```
  - «Ver todo» (`.fit`) aparece cuando `VIEW` difiere de `BASE` (`lejosDeBase()`; con un filtro `BASE.k` suele ser > 1 y no sale), pero tras un `setView` lo pinta `paintView` en el siguiente fotograma (rAF): esperar un fotograma antes de buscarlo.
  - Toque sintético en la posición de una ciudad (también oculta), a partir de `VIEW` y `VISTA`; esperar 400 ms antes de mirar el resultado:
    ```js
    const tapEn=(nombre)=>{const c=Mapa.CITIES.find(c=>c.name===nombre),svg=document.querySelector('#app .map>svg'),r=svg.getBoundingClientRect(),s=r.width/VISTA.w,o={bubbles:true,pointerId:9,pointerType:'touch',clientX:r.x+(VIEW.x+VIEW.k*c.x)*s,clientY:r.y+(VIEW.y+VIEW.k*c.y)*s};svg.dispatchEvent(new PointerEvent('pointerdown',o));window.dispatchEvent(new PointerEvent('pointerup',o));return o};
    ```
  - Hoja «¿Qué carta salió?» (Robar en Apuntando): `[data-lista="elegir"]` con cartas `[data-a="elegir"][data-elegir="<id>"]` (`ACT.elegir(id)`). Al cerrarse, `#sheet` conserva el contenido oculto: comprobar que el modal está abierto antes de contar `[data-elegir]`.
  - El snippet de áreas táctiles da `false` durante unos 0,4 s mientras entra la hoja: medir con la animación terminada.
- **Guía paso a paso** (feature guia-paso-a-paso, pestaña Turno):
  - Estado `S.guia = {nombres, turno, pl0, inf0, epiPaso, prep}` y contador `S.inf.robadas` (monotónico, sube en `drawInfection`). `fresh()` los incluye y `normalize()` los rellena en partidas antiguas.
  - Lógica pura en `logica.js` (tests en `test/guia.test.js` y `test/guia-preparacion.test.js`): `Logica.pasoGuia(S)` devuelve el paso actual (`fase`: `preparacion` | `antigua` | `robo` | `epidemia` | `infeccion` | `fin`, con `paso`, `jugador`, `nombre`, `k`, `n`, `tasa`, `epiPaso`…); `Logica.aplicarGuia(S, respuesta)` devuelve el estado siguiente (respuesta inválida → estado igual, sin paso de Deshacer); `Logica.listaGuiaInfeccion(inf, sel)` da `{probables, resto}`.
  - El paso se **deriva del estado**: robos e infecciones del turno salen de los montones y de `S.inf.robadas` frente a las marcas `pl0`/`inf0` del inicio del turno. Lo apuntado en Jugadores o en el Tablero cuenta para la guía y Deshacer funciona por las instantáneas de siempre.
  - Partida guardada con montones y sin guía → fase `antigua` (pide nombres y a quién le toca). Sin montones → preparación; si ya hay infección apuntada no la repite (con menos de 9 pide las que faltan).
  - «Mazo agotado» sale cuando toca robar y no quedan cartas (también a mitad de turno). Si el mazo se vacía con la carta 2, aún se infecta. Para probarlo **no** llenar los montones de golpe (cuenta como robado en el turno): dejar 1 carta y robarla.
  - Ganchos: `#app [data-guia]` con `data-fase`, `data-paso`, `data-jugador`, `data-epi-paso`; `[data-turno-de]`, `[data-fase-turno]`, `[data-progreso][data-k][data-n]`, `[data-tasa-turno]`, `[data-tasa-antes]`, `[data-tasa-nueva]`; respuestas `button[data-a="guia"][data-resp="si|no|hecho|confirmar|empieza|ciudad|carta|epidemia|epidemias|modo|eventos|jugadores|mano"]` (con `data-v` o `data-id`); `input[data-nombre]`; listas `[data-lista="guia-ciudades"]` (grupos `probables`, `resto` o `fondo`) y `[data-lista="guia-cartas"]` (grupos de color); preparación: `[data-res]`, `[data-marcadas]`, `[data-cubos]`, `[data-plan-monton]`; filtro `[data-filtros="turno"]`.
  - Estado de vista de la guía (fuera de `S`): `GUIA_NJ` (nº de campos de nombre), `GUIA_NOM` (texto escrito), `GUIA_SEL` (cartas marcadas de la mano), `GUIA_CLAVE`/`GUIA_PASO` (reinicio de filtro y scroll). Se reinician en «Nueva partida».
- **Partidas de la versión anterior** (sin `pl.modo`) para probar compatibilidad: pegar en consola y recargar a mano. A no tiene cartas apuntadas y B tiene tres (7, 12 y 49).

```js
const all=[...Array(48).keys()];
const viejo=(drawn)=>({inf:{groups:[all.slice(5),[0,1,2]],discard:[3],removed:[4],epi:1},
  pl:{players:4,epis:5,events:true,dealt:[],drawn,piles:[{size:10,n:4,e:true},{size:10,n:0,e:false},{size:10,n:0,e:false},{size:10,n:0,e:false},{size:10,n:0,e:false}]},
  board:{outbreaks:2,cures:{B:'cured',Y:'none',K:'none',R:'none'}}});
localStorage.setItem('pandemic-tracker-v1', JSON.stringify({S:viejo([]),H:[JSON.stringify(viejo([]))]}));          // A
localStorage.setItem('pandemic-tracker-v1', JSON.stringify({S:viejo([7,12,49]),H:[JSON.stringify(viejo([7,12,49]))]})); // B
```

## Patrones del código

- Lógica pura en `logica.js` (reglas, `normalize`, brotes, curas, tasa) y datos y geometría del mapa en `mapa.js` (ciudades, conexiones, encuadre, toque más cercano). Todo lo nuevo que sea cálculo va ahí con su test; `index.html` solo pinta y conecta eventos.
- El encuadre del mapa (`VIEW`) vive fuera de `S`; los gestos llaman a `setView`, nunca a `render()`. Los filtros (`FILTROS`) son también estado de vista fuera de `S`.
- El encuadre se calcula para una vista de cualquier proporción: `Mapa.vistaDe`, `Mapa.limitarEncuadre(v, vista)`, `Mapa.encuadreMundo(vista)` y `Mapa.encuadreCiudades(nombres, vista, reserva, etiqueta)` (la reserva de marcadores y el tamaño de etiqueta se miden en el DOM y se pasan en unidades de vista). `onResize` reencuadra solo si cambia el ancho o el alto más de un 20 % (la barra de direcciones del móvil no pierde el zoom).
- Estado global `S` con `inf` (grupos del mazo de infección: `groups[0]` = fondo, el último = montón superior; `discard`, `removed`, `epi`) `pl` (configuración y montones de jugadores) y `board` (`outbreaks` 0–8, `cures` B/Y/K/R con `none|cured|eradicated`). `normalize` se aplica en `load()` y `undo()`. Historial de deshacer `H` con instantáneas JSON (`commit(fn)`).
- IDs de carta: 0-47 ciudades por color (B, Y, K, R) y nombre; 48-52 eventos. **Los ids no pueden cambiar** (las partidas guardadas los usan): al renombrar una ciudad, `claveId` en `logica.js` mantiene su posición (Madrás ordena como el antiguo «Chennai», id 28). Para mostrar en orden alfabético se usa `Logica.ordenVista`, no el id.
- Funciones de `logica.js` para las vistas nuevas: `listaInfeccion(inf)` (montones de arriba abajo con `%` de la próxima carta), `resolveModo(pl)`, `cartasPendientes(pl)` (cartas de jugador sin salir, descontando `dealt` y `drawn`), `siguienteFiltro(actual, pulsado)`, `filtrarLista(lista, sel)` (cada montón de `listaInfeccion` lleva `g`, índice desde el fondo) y `filtrarPendientes(P, sel)` (`{colores, eventos}`). Deuda: `S.board.outbreaks`, `changeOutbreaks` y `MAX_OUTBREAKS` siguen en el estado y la lógica (con sus tests) pero ya no se usan en la interfaz; las partidas guardadas conservan sus brotes. En `index.html`, `listaPendientes(pl,{a,dato,lista,filtro})` pinta la lista de solo lectura o la de la hoja.
- El marcador de la tasa vive dentro de `.map` pero fuera de su `svg`, y se pinta en `render()`, no en `paintView`/`setView`: no se mueven con el zoom. El gestor de gestos solo atiende `pointerdown` sobre `.map>svg` (hijo directo); con `.map svg` el `svg` interno del marcador arrancaría el gesto del mapa.
- Los `stop-color` de los degradados de halo van por clase CSS (`.gl-B`…), no con `currentColor`: un degradado toma el color de su sitio en `<defs>`, no el del elemento que lo usa.
- Interfaz con cadenas de plantilla y delegación de eventos con `data-a` → `ACT[nombre]`.
- Estilo «centro de control» (rediseno-centro-control): tokens `--ground #0B1217`, `--s1 #111B22`, `--s2 #16232C`, `--line #22323D`, `--line2`, `--nav-bg #0E161C`, `--tx #E8EEF1`, `--mut #93A4AE`, `--dim #7A8C96` (lo agotado, los recuentos `h2 em` del Tablero, el texto de descarte vacío y el anillo `r-discard`; pasa 4.5:1), `--chip #C5D1D7`, `--s3`, `--ok`, `--alarm-lt/-ln/-bg`, `--focus` (cian #5CC8FF), `--alarm #FF6B3D` (texto `--alarm-tx`), `--amber #FFB23E`; enfermedades B #4C8DFF, Y #F5C33B, K #B4BEC8, R #FF4D5E, E #3DDC97. Clases base `.panel-c`, `.btn-p`, `.btn-s`, `.chip`, `.etq`, `.num`. Mapa: océano #14252F→#0B1217, continentes #1B3240. Manifest y theme-color #0B1217. Iconos SVG propios en un sprite `<symbol>`. Sin emojis como iconos. Sin assets del juego original (derechos de autor). Contraste ≥ 4.5 en todo texto y botones ≥ 44 px (auditados en el ticket 09).
- Fuentes locales en `fonts/` (sin Google Fonts): `barlow-condensed-600/700.woff2` (`--f-disp`), `ibm-plex-mono-500.woff2` (`--f-mono`), `ibm-plex-sans.woff2` variable 400-600 (`--f-body`), con sus licencias OFL al lado. Comprobación sin red: `await document.fonts.ready; [...document.fonts].filter(f=>f.status==='loaded').map(f=>f.family+' '+f.weight)`.
- Alturas: `--hdr` 77 px en vertical y 61 en apaisado bajo; `--nav` 75 (pestaña 60 + 14) y 49 en apaisado bajo. En apaisado bajo, Tablero y Mapa ponen los filtros en columna a la izquierda y el dock (Epidemia) a la derecha; Jugadores mantiene el dock abajo. En apaisado bajo, el aviso (`#toast`) baja a `--nav + 10px` solo en Tablero y Mapa (en Jugadores queda por encima del dock).
- Ganchos del rediseño: Partida `[data-kpi="epidemias|infeccion|jugador"]` (infección = `rate()`, jugador = `remaining()`), `[data-chips]`, `[data-encurso]`. Jugadores `[data-riesgo]`, `[data-frase="cruce|salida|normal"]` (texto de `Logica.fraseRiesgo(pl)`), `[data-pct]`, `[data-mazo]`, `[data-margen]` (`floor(remaining()/2)`), `[data-nota-epi]`, `[data-mano]` (preparación). Tablero: filas `.fila[data-r="cero|am|or"]` por `nivelFila(p)` (0 gris, <50 % ámbar, ≥50 % naranja), pista de tasa `[data-marcador="tasa"]` de solo lectura. Mapa: anillo por estado `circle.ring.r-top|r-deck|r-discard` (aspa para eliminadas), leyenda `[data-marcador="leyenda"]` (`pointer-events:none`; `reservaMapa` reserva max(FIT_PX, alto de la leyenda)), lista `[data-lista="proximas"]` con `li[data-prox][data-r]` y `[data-mas]`, de `Logica.proximasInfecciones(inf, sel, max=8)` (todas las cartas con p > 0 de cualquier montón, por p desc y nombre; alto fijo `min(236px,34vh)`, o `22vh` en vertical con alto ≤ 700 px). Filtros: icono de los no pulsados a opacidad .6 cuando hay un color activo (Tablero, Mapa y hoja). Nav con `aria-label="Pestañas"` y `aria-current="page"`.
- Deuda del rediseño: umbrales 0/50 % duplicados en `nivelFila` y el panel de riesgo; `#1B3240` repetido (token); tres `@font-face` de Plex Sans unificables; `.btn.warn` y `.prox li[data-r=cero]` sin uso; iconos atenuados azul/rojo 2,6-2,8:1 (< 3:1 no textual).

## Lecciones

- **Caché del SW y del navegador:** con `python -m http.server` (sin `Cache-Control`) el navegador servía copias viejas y mezclaba `index.html` nuevo con `logica.js` viejo. Se resolvió con `cache:'reload'` en la precaché y `cache:'no-cache'` en el fetch (ticket 11). En pruebas, comprobar `caches.keys()` y el controlador antes de dar por buena una carga.
- **Gestos:** un dedo perdido (sin `pointerup`) bloqueaba todos los toques; hacen falta `resetGesture` en `visibilitychange`/`blur`, purga de punteros antiguos y vaciar el toque pendiente antes de cualquier otra acción (ticket 06).
- **Al girar la pantalla** hay que repintar el encuadre (escala de etiquetas y áreas táctiles), no solo el layout CSS (ticket 10).
- **El clasificador de permisos** bloqueó una vez el commit de `eq-release`; se resolvió preguntando al usuario y commiteando desde la sesión principal.
- **Scroll al registrar desde la lista:** al tocar una fila el repintado cambia la altura; la compensación se ancla al montón por su índice `data-g`, no por su nombre (hay varios «Intermedio») (montones-y-lista, ticket 02). Con filtro se ancla al montón pintado más cercano, y si el tocado desaparece los de encima bajan un índice: buscar `data-g − 1` (filtro-un-color, ticket 02). Con el scroll en el límite inferior queda un salto inevitable porque el documento encoge.
- **Briefs:** no añadir al encargo arreglos fuera de los criterios aunque parezcan obvios (p. ej. el de Deshacer con partidas antiguas sin modo): van a mejoras pendientes.
- **Tablet del usuario (Xiaomi, MIUI):** al girarla, la página de la app instalada se recarga y vuelve a la pestaña de inicio, Turno (el estado se conserva). Si el usuario usa la tablet a la vez que una prueba, aparecen cambios ajenos: respaldar antes su partida (`localStorage`) y restaurarla al final.
- **Criterios imposibles:** en mapa-por-colores dos criterios de encuadre (San Francisco–Sídney, zona libre en apaisado) y uno de giro (`--hs`) eran geométricamente imposibles; el jefe de proyecto los corrigió en el ticket. Antes de pasar un criterio numérico, comprobar que es alcanzable.
- **Etiquetas del mapa con zoom bajo se amontonan:** con un color que cruza continentes, en vertical los nombres a k < 2 no se leen; se decidió mostrar solo porcentajes al filtrar y nombres desde k ≥ 2.
- `load()` solo sanea `board`: una partida manipulada con `S` incompleto deja la app en blanco (mejora pendiente).
- **Antes de llamar regresión a algo del CONTEXTO, mirarlo en HEAD** (rediseno-centro-control, ticket 05: se pidió una columna de filtros en el Tablero apaisado que nunca había existido).
- **Pantallas bajas:** el reparto mapa/lista condiciona qué ciudades tapan los marcadores; pasar el snippet de tapadas también a 375×667 y 360×640.
- **`main` no tiene `logica.js`:** para comparar números con «main» usar la base de la rama.
- **Auditar sin instalar nada:** basta un Chrome headless con `--remote-debugging-port` y CDP desde Node (WebSocket nativo). Un test de contraste debe ignorar elementos con `opacity:0` (el toast oculto da falsos 1:1). La animación de entrada tarda 1-2 s: medir después.
- **`.pend` también tiñe la hoja «¿Qué carta salió?»:** al cambiar estilos de Jugadores, mirar la hoja.
- **Criterios con snippets de estado:** forzar el estado de golpe puede saltarse cómo lo interpreta la lógica derivada (guia-paso-a-paso, ticket 03: llenar los montones no daba «Mazo agotado»). Verificar por la vía real cuando el paso se deriva del estado.
- **Scripts de prueba que guardan capturas:** que escriban en el scratchpad, nunca en el repo (guia-paso-a-paso, ticket 05).
- **Estado guardado manipulado:** `normalize()` no acota `S.guia` (guia-paso-a-paso, revisión de seguridad); si se toca la guía, validar ahí `turno`, `epiPaso`, `pl0`, `inf0` y `nombres`.
