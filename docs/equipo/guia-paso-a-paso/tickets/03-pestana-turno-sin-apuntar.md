# 03: Pestaña Turno: arranque, partida antigua y turno completo en Sin apuntar

**What to build:** La pestaña **Turno**, primera de la barra (icono SVG de trazo en el sprite, sin emoji, y etiqueta «Turno»), donde la app arranca siempre y adonde lleva «Nueva partida» (con la confirmación de siempre). La pestaña solo pinta `Logica.pasoGuia(S)` y conecta eventos: cada respuesta va por `commit(() => { S = Logica.aplicarGuia(S, r) })`, así que el botón Deshacer de la cabecera la anula y la guía vuelve a la pregunta anterior. Un solo paso con una sola pregunta a la vez. Las otras cuatro pestañas no cambian.

En este ticket la guía cubre, con estilo «centro de control»:
- **Partida antigua:** «¿Cómo se llaman los jugadores?» con un campo por jugador guardado (etiqueta «Jugador 1», «Jugador 2»…) y «Confirmar»; luego «¿A quién le toca?» con un botón por nombre.
- **Cabecera del turno:** «Turno de <nombre>» con el nombre en grande, la fase (Robar / Infectar) y cuántas cartas de infección tocan este turno.
- **Robo en Sin apuntar:** «Carta k de 2 · ¿Es epidemia?» con «Sí» y «No» (≥ 44 px y separados).
- **Epidemia guiada:** paso 1 «Sube la tasa de infección a X» con la tasa antigua y la nueva y «Hecho»; paso 2 «Roba la carta del fondo del mazo de infección: ¿qué ciudad?», recordando los 3 cubos, con la lista de ciudades del fondo y filtro de color; paso 3 «Baraja el descarte y ponlo encima» con «Hecho».
- **Infección:** «Infecta N ciudades» con contador «k de N», lista de `Logica.listaGuiaInfeccion` (probables arriba con su porcentaje, el resto debajo y separado) y filtro de un color con la plantilla `filaFiltros` en un ámbito nuevo de vista `FILTROS.turno` (fuera de `S`), que vuelve a «Todos» al empezar cada infección y al entrar en el paso 2 de la epidemia, y se conserva entre las cartas de una misma infección. Una ciudad que no está en el montón superior pide el mismo `confirm` que hoy en el Tablero.
- **Mazo agotado:** paso final «Mazo agotado», sin más turnos.
- La preparación de una partida nueva llega en el ticket 05: hasta entonces, con `fase:'preparacion'` la pestaña puede mostrar solo un título provisional con su gancho.

Los nombres escritos por el usuario se pintan escapados (nunca como HTML).

**Ganchos de prueba** (spec, «Ganchos de prueba»; se conservan todos los existentes):
- Pestaña: `#tabs button[data-a="tab"][data-v="turno"]`, primera de `#tabs`.
- Contenedor del paso: `#app [data-guia]` con `data-fase="preparacion|antigua|robo|epidemia|infeccion|fin"`, `data-paso="<paso de pasoGuia>"`, `data-jugador="<índice>"` cuando hay turno y `data-epi-paso="1|2|3"` en la epidemia.
- `[data-turno-de]` (texto: el nombre), `[data-progreso]` con `data-k` y `data-n`, `[data-tasa-turno]` (cartas de infección del turno), `[data-tasa-antes]` y `[data-tasa-nueva]` en el paso 1.
- Respuestas: `button[data-a="guia"][data-resp="si|no|hecho|confirmar"]`; ciudad: `button[data-a="guia"][data-resp="ciudad"][data-id="<id>"]`; quién empieza: `[data-resp="empieza"][data-v="<índice>"]`; campos de nombre `input[data-nombre="<índice>"]` con su `<label>`.
- Lista de ciudades: `[data-lista="guia-ciudades"]` con `[data-grupo="probables"]` y `[data-grupo="resto"]`; filtro `[data-filtros="turno"]` con `[data-a="filtro"][data-ambito="turno"]`.

**Blocked by:** 01

**Status:** ready-for-agent

- [ ] `node --test` pasa y `for f in logica.js mapa.js sw.js; do node --check $f; done` sin errores.
- [ ] Al cargar la página, la primera pestaña de `#tabs` es `[data-v="turno"]`, tiene `aria-current="page"` y un icono SVG; tras `ACT.tab(null,'board')` y recargar, vuelve a estar activa Turno. Con `window.confirm=()=>true`, `ACT.newGame()` deja la pestaña Turno activa y `[data-guia][data-fase="preparacion"]`.
- [ ] Con la partida antigua A del CONTEXTO cargada (y recargando a mano): `[data-guia][data-fase="antigua"][data-paso="nombres"]` muestra 4 `input[data-nombre]` etiquetados «Jugador 1»…«Jugador 4». Con «Ana», vacío, «Luis», «Eva» y `[data-resp="confirmar"]` → `data-paso="quienEmpieza"` con 4 botones, el segundo «Jugador 2». Tocar `[data-resp="empieza"][data-v="2"]` → `data-fase="robo"`, `data-jugador="2"`, `[data-turno-de]` = «Luis», `[data-progreso][data-k="1"][data-n="2"]`. `S.inf`, `S.pl` y `S.board` son iguales a los de antes del asistente.
- [ ] Con la partida antigua B, el asistente es el mismo y en Partida el chip sigue diciendo «Apuntando» (la partida no cambia).
- [ ] Turno en Sin apuntar: `[data-resp="no"]` dos veces → `data-fase="infeccion"`, `[data-progreso][data-n]` igual a `[data-tasa-turno]` y al KPI `[data-kpi="infeccion"]` de Partida; tocar N ciudades de `[data-grupo="probables"]` pasa a `data-fase="robo"` con `data-jugador` del siguiente en el orden (y del último al 0).
- [ ] Tras cada ciudad tocada, desaparece de `[data-lista="guia-ciudades"]`, aparece en el descarte del Tablero y los porcentajes de la lista coinciden con los de `[data-lista="infeccion"]` del Tablero.
- [ ] Filtro: con `[data-ambito="turno"][data-v="R"]` pulsado solo quedan filas rojas y exactamente un botón del ámbito tiene `aria-pressed="true"`; al empezar la infección siguiente, el pulsado es `data-v="todos"`.
- [ ] Una ciudad de `[data-grupo="resto"]` que no esté en el montón superior pide confirmación; con `window.confirm=()=>false` no se registra.
- [ ] Epidemia en la carta 1: `[data-resp="si"]` → `data-epi-paso="1"` con `[data-tasa-antes]` y `[data-tasa-nueva]` correctos; `hecho` → `data-epi-paso="2"` con solo ciudades del fondo del mazo; tocar una → `data-epi-paso="3"`; `hecho` → `data-fase="robo"` con `data-k="2"`. En Jugadores el montón actual queda `[data-epi="salida"]`; en el Tablero, la ciudad está en el montón superior.
- [ ] Epidemia en la carta 2: tras el paso 3 se pasa a `data-fase="infeccion"` con `data-n` = tasa nueva.
- [ ] Deshacer (`#undoBtn`): tras un `no`, vuelve `data-k` anterior; en `data-epi-paso="2"` y `"3"`, un Deshacer deja `S.inf.epi` en su valor previo a la epidemia y muestra el paso anterior; tras la última ciudad de la infección, un Deshacer devuelve `data-fase="infeccion"` y el `data-jugador` anterior.
- [ ] Con todos los montones agotados (p. ej. `S.pl.piles.forEach(p=>p.n=p.size); save(); render()`), `[data-guia][data-paso="mazoAgotado"]` sin botones de respuesta.
- [ ] Registros desde otras pestañas cuentan para el turno (decisión del usuario): en robo carta 1 de 2, `ACT.pdraw()` en Jugadores y volver a Turno → `[data-progreso][data-k="2"]`; en infección `k=1` de N, `ACT.draw(id)` en el Tablero y volver → `data-k="2"`, la ciudad ya no está en la lista y solo se piden las que faltan; si se registran desde el Tablero las N ciudades, Turno muestra el robo del siguiente jugador (`data-jugador` siguiente, `data-k="1"`); una epidemia lanzada desde el dock del Tablero en la carta 1 deja Turno en `data-k="2"` sin pasos de epidemia; tras agotar el mazo desde Jugadores, Turno muestra «Mazo agotado». Deshacer de un registro externo devuelve también la guía al paso anterior.
- [ ] Un nombre `<b>x</b>` se ve literal en `[data-turno-de]` (`document.querySelector('[data-turno-de] b')` es `null`).
- [ ] Botones de respuesta y filas de la lista ≥ 44 px de alto; «Sí» y «No» no se solapan y hay espacio entre ellos. Contraste de los textos de la guía ≥ 4.5:1.
- [ ] Prueba de humo de las otras pestañas (registrar infección, epidemia desde el dock, deshacer) correcta; todos los ganchos `data-*` del CONTEXTO siguen presentes.
- [ ] Build (no hay), lint (no hay) y tests pasan; ningún emoji en la interfaz.
