# 05: Estado de los mazos resumido bajo el mapa

**Qué construir:** bajo el mapa, el Tablero muestra el estado de los mazos: la tira de descarte (más reciente primero, con recuento de cartas y eliminadas, y eliminación por Población resiliente como hoy) y los estratos del mazo de infección **resumidos**: nombre, número de cartas y desglose por color, con el montón superior destacado, el total de cartas del mazo y un aviso claro de mazo vacío. Desaparecen la lista de fichas de ciudad por estratos y el filtro por color: el registro se hace solo en el mapa.

**Bloqueado por:** 04 (Registrar cartas tocando la ciudad en el mapa).

**Estado:** ready-for-agent

## Notas

- Lógica nueva en `logica.js`, con tests: un resumen de estratos que devuelva, del montón superior al fondo, `{ nombre, cartas, porColor:{B,Y,K,R}, superior }`. Nombres: «Mazo completo» si solo hay un estrato; si hay más, «Montón superior» (el último), «Fondo» (el primero) e «Intermedio» los demás.
- Las fichas (`.tile`) siguen existiendo para la pestaña Jugadores y la hoja de epidemia: no borrar su estilo ni su componente.
- La hoja de epidemia (elegir la carta del fondo) no cambia.

## Criterios de aceptación

- [ ] `node --test` cubre el resumen: en `fresh()` devuelve un solo estrato «Mazo completo» con 48 cartas y 12 por color; tras robar 3 y una epidemia devuelve «Montón superior» con 4 cartas y «Fondo» con 44 (en ese orden), y la suma de `porColor` de cada estrato es igual a `cartas`; tras dos epidemias con robos intermedios aparece al menos un «Intermedio».
- [ ] A 375x812, en Tablero no hay ninguna ficha de ciudad bajo el mapa: `document.querySelectorAll('#app .tile').length` devuelve 0 y no existe el filtro por color (`document.querySelectorAll('[data-a="flt"]').length` devuelve 0).
- [ ] Desde estado limpio, el bloque de mazo muestra «Mazo completo · 48» con 12 de cada color y el total «48 cartas».
- [ ] Tras registrar 3 ciudades y una epidemia: se ven «Montón superior» con 4 cartas (destacado visualmente, distinto del resto) y «Fondo» con 44, cada uno con su desglose por color y sin nombres de ciudades; el total dice 48.
- [ ] La tira de descarte lista las cartas con la más reciente a la izquierda y la cabecera dice «N cartas» y, si hay, «· M eliminada(s)».
- [ ] Tocar una carta de la tira pide confirmación «¿Eliminar <Ciudad> del juego (Población resiliente)?»; al aceptar sale de la tira, sube el contador de eliminadas y el mapa la marca como eliminada.
- [ ] Con un mazo vacío (en consola: `S.inf.groups=[];save();render()`), se ve el texto «El mazo está vacío» y el total «0 cartas»; no hay errores en consola.
- [ ] El botón Epidemia sigue en el dock del Tablero y su flujo completo funciona (elegir carta del fondo, ver el resumen con ciudad infectada, nueva tasa y cartas barajadas).
- [ ] Build, lint y tests pasan: `node --check` de cada `.js` y `node --test` terminan con código 0.
