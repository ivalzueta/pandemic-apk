# 04: Registrar cartas de infección tocando la ciudad en el mapa, con probabilidad y estado

**Qué construir:** el jugador registra la carta de infección que acaba de robar tocando su ciudad en el mapa. Cada ciudad muestra un anillo con su nivel de probabilidad de salir en el próximo turno y su estado (en el mazo, en el descarte, eliminada). Tocar una ciudad del montón superior la registra directamente; si no está en el montón superior pide confirmación; si está en el descarte o eliminada, solo avisa. Tras registrar aparece el aviso con «Deshacer» y todo el mapa se recalcula. Tras una epidemia el mapa muestra las nuevas probabilidades.

**Bloqueado por:** 03 (Pestaña Tablero con el mapa).

**Estado:** ready-for-agent

## Notas

- Lógica nueva en `logica.js`, con tests: una consulta de estado de una ciudad que devuelva uno de `top` (en el montón superior), `deck` (en el mazo pero no arriba), `discard`, `removed`. La interfaz decide con ella qué hacer al tocar, sin reglas propias.
- Niveles de probabilidad: se conserva el criterio actual. Alta ≥ 66 %, media ≥ 34 %, baja > 0 y < 34 %, nula = la ciudad no puede salir en el próximo turno (no está en los estratos que alcanzan la tasa). En este ticket el porcentaje numérico no se muestra en el mapa (llega con el zoom en el ticket 07).
- Descarte y eliminada se distinguen por forma, no solo por color (por ejemplo, ciudad atenuada con marca de descarte frente a ciudad tachada con aspa).
- Los toques en ciudades en descarte o eliminadas **no** llaman a `commit` (no añaden paso a `H`).
- El aviso de infección inicial (carta n de 9, 3/2/1 cubos) y la hoja de epidemia («coloca 3 cubos») no cambian.
- En este ticket las fichas de ciudad de la lista por estratos pueden seguir en pantalla; se quitan en el ticket 05.

## Criterios de aceptación

- [ ] `node --test` cubre la consulta de estado: en `fresh()` todas las ciudades son `top`; tras robar el ID 0 es `discard`; tras eliminarlo es `removed`; tras robar 3 cartas y una epidemia, una ciudad que no estaba en el descarte es `deck`.
- [ ] A 375x812, con `S=fresh();H=[];save();render()`: tocar Atlanta en el mapa la registra sin confirmación, aparece el aviso «Atlanta al descarte» con botón «Deshacer», Atlanta queda marcada como descarte en el mapa y aparece en la tira de descarte. `H.length` vale 1.
- [ ] Pulsar «Deshacer» en ese aviso devuelve Atlanta al estado de mazo en el mapa y `H.length` vale 0.
- [ ] Desde estado limpio, todas las ciudades muestran el anillo de nivel bajo (2/48 ≈ 4 %).
- [ ] Desde estado limpio, tocar 3 ciudades y lanzar Epidemia eligiendo una del fondo: el mapa muestra exactamente 4 ciudades con anillo de nivel medio (50 %) y las otras 44 como nulas, sin recargar.
- [ ] A continuación, tocar 2 de esas 4 ciudades: las 2 restantes muestran el anillo de nivel alto (100 %).
- [ ] Tocar en ese momento una de las 44 ciudades nulas abre una confirmación con el texto «… no debería salir todavía (no está en el montón superior). ¿Registrarla igualmente?»; al cancelar no cambia nada y `H.length` no varía; al aceptar se registra.
- [ ] Tocar una ciudad en el descarte muestra el aviso «<Ciudad> ya está en el descarte» y `H.length` no varía.
- [ ] Eliminar una carta desde la tira de descarte (confirmando) y tocar esa ciudad en el mapa: muestra «<Ciudad> está eliminada del juego», `H.length` no varía, y su marca en el mapa es distinta de la de descarte.
- [ ] En partida recién empezada, tras tocar 1 ciudad el aviso dice «Infección inicial · carta 2 de 9» y «coloca 3 cubos»; tras tocar 6, «carta 7 de 9» y «coloca 1 cubo».
- [ ] Recargar la página tras registrar cartas: el mapa muestra los mismos estados.
- [ ] Build, lint y tests pasan: `node --check` de cada `.js` y `node --test` terminan con código 0; sin errores en consola durante las pruebas.
