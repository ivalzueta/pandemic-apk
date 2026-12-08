# 08: Marcadores del tablero: pista de tasa de infección y contador de brotes

**Qué construir:** junto al mapa, el Tablero muestra la pista de tasa de infección como en el tablero (siete casillas 2, 2, 2, 3, 3, 4, 4, posición derivada de las epidemias, casillas superadas distintas de las que quedan, saturación en la última) y un contador de brotes de 0 a 8 con botones para subir y bajar. Al llegar a 8 brotes aparece una hoja de aviso de derrota descartable. Cada cambio de brotes es un paso de deshacer, se guarda, y las partidas antiguas cargan con 0 brotes. Nueva partida pone los brotes a 0; Reiniciar mazo de jugadores no los toca.

**Bloqueado por:** 03 (Pestaña Tablero con el mapa).

**Estado:** ready-for-agent

## Notas

- Estado: se añade un campo nuevo al estado guardado (por ejemplo `S.board.outbreaks`, entero 0-8). La tasa **no** se guarda: se deriva de `S.inf.epi`. Clave `pandemic-tracker-v1` sin cambios.
- Lógica nueva en `logica.js`, con tests:
  - Cambiar brotes con un delta (+1/-1) acotado a 0..8, devolviendo el estado nuevo y si el cambio **ha llegado** a 8 (pasó de 7 a 8). Pedir +1 estando en 8 o -1 estando en 0 devuelve el mismo valor y la interfaz no añade paso de deshacer.
  - Índice de casilla de tasa derivado de las epidemias, saturado en la última (6).
  - `normalize(estado)`: rellena los campos nuevos que falten con sus valores iniciales sin tocar el resto. Se aplica en `load()` y al restaurar una instantánea en `undo()`.
- La pista de tasa reemplaza a la tira de tasa actual del Tablero (no se duplica).
- Arte propio en SVG. Controles de al menos 44x44 px.
- Decisión de producto: la hoja de derrota solo se muestra al pulsar «subir» y llegar a 8. Deshacer nunca la muestra, aunque el contador vuelva a 8.

## Criterios de aceptación

- [ ] `node --test` cubre: subir desde 0 da 1; bajar desde 0 se queda en 0; subir desde 8 se queda en 8; subir de 7 a 8 indica «ha llegado a 8»; bajar de 8 a 7 y volver a subir lo indica otra vez; subir de 8 (se queda en 8) no lo indica; índice de tasa para 0..8 epidemias es 0,1,2,3,4,5,6,6,6; `normalize` de un estado sin el campo nuevo devuelve brotes 0 y conserva `inf` y `pl` idénticos; `normalize` de un estado con 5 brotes los conserva.
- [ ] A 375x812, en Tablero se ven la pista con siete casillas con los números 2, 2, 2, 3, 3, 4, 4 y el contador de brotes, sin desplazar la página más allá del mapa.
- [ ] Desde estado limpio la primera casilla está marcada como actual. Tras 1 epidemia la actual es la segunda y la primera aparece como superada (aspecto distinto de las que quedan). Tras 7 epidemias (en consola `S.inf.epi=7;save();render()`) la actual es la última y las seis anteriores superadas; con `S.inf.epi=9` sigue en la última, sin errores.
- [ ] Lanzar una epidemia por el flujo normal mueve la pista una casilla; pulsar deshacer la devuelve a la anterior.
- [ ] Pulsar «subir» brotes 3 veces muestra 3 y `H.length` aumenta en 3; pulsar deshacer muestra 2.
- [ ] Con 0 brotes, el botón «bajar» está deshabilitado o no hace nada y `H.length` no varía. Con 8, «subir» igual.
- [ ] Subir de 7 a 8 abre una hoja con el título «Derrota» y un texto que menciona los 8 brotes, que se cierra con un botón; tras cerrarla el contador sigue en 8 y se puede bajar a 7. Volver a subir a 8 muestra la hoja otra vez.
- [ ] Con la hoja de derrota abierta y cerrada, deshacer devuelve el contador a 7.
- [ ] Con 8 brotes, bajar a 7 y pulsar deshacer: el contador vuelve a 8 y **no** se muestra la hoja de derrota.
- [ ] Con 4 brotes, recargar la página: el contador muestra 4.
- [ ] Cargar la partida de la versión anterior (fragmento de las Notas del ticket 03) y recargar: el contador muestra 0, la pista marca la segunda casilla (1 epidemia) y el resto de la partida está intacto.
- [ ] En consola, `H.push(JSON.stringify({inf:S.inf,pl:S.pl}));save();render()` y pulsar deshacer: el contador muestra 0 y no hay errores (instantánea antigua sin el campo).
- [ ] Partida → «Reiniciar mazo de jugadores» con 4 brotes: siguen 4. Partida → «Nueva partida»: brotes 0 y pista en la primera casilla.
- [ ] Build, lint y tests pasan: `node --check` de cada `.js` y `node --test` terminan con código 0; sin errores en consola.
