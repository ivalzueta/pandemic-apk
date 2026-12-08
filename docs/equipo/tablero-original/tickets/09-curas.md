# 09: Marcadores de cura de las cuatro enfermedades

**Qué construir:** el Tablero muestra las cuatro enfermedades con su estado de cura y un selector directo de tres estados por enfermedad: sin cura, curada, erradicada. Cada marcador lleva el símbolo propio de la enfermedad (el mismo del mapa) y cada estado se distingue por forma además de por color. Cada cambio es un paso de deshacer y se guarda; las partidas antiguas cargan sin ninguna cura. Cuando un cambio de cura deja las cuatro curadas o erradicadas aparece una hoja de victoria descartable, simétrica a la de derrota. Nueva partida las reinicia; Reiniciar mazo de jugadores no.

**Bloqueado por:** 08 (Pista de tasa y contador de brotes), porque comparte la zona de marcadores y amplía su `normalize`.

**Estado:** ready-for-agent

## Notas

- Estado: se añade el estado de cura de B, Y, K, R (por ejemplo `S.board.cures = {B:'none',Y:'none',K:'none',R:'none'}` con valores `none`, `cured`, `eradicated`). `normalize` rellena las que falten con `none`.
- Lógica nueva en `logica.js`, con tests: fijar el estado de cura de una enfermedad (cualquier estado a cualquier otro, directamente) y una consulta «todas curadas». Elegir el estado que ya tiene no cambia nada y la interfaz no añade paso de deshacer.
- Decisión de producto: para la consulta «todas curadas», una enfermedad erradicada cuenta como curada. El aviso de victoria es una **hoja** descartable, simétrica a la hoja de derrota del ticket 08 (mismo componente de hoja modal, título «Victoria»). Se muestra cada vez que un cambio de cura hecho por el usuario pasa de «no todas» a «las 4 curadas o erradicadas». Deshacer nunca la muestra. Cambiar entre curada y erradicada cuando ya están las 4 no la muestra (no hay paso de «no todas» a «todas»).
- Selector: tres botones segmentados por enfermedad (o control equivalente con los tres estados visibles a la vez), cada uno de al menos 44x44 px y con `aria-pressed` o `aria-checked` para el estado activo. Formas distintas por estado (por ejemplo, contorno vacío / relleno / relleno tachado o con aro).
- Textos en español: «Sin cura», «Curada», «Erradicada».

## Criterios de aceptación

- [ ] `node --test` cubre: estado inicial `none` en las cuatro; pasar de `none` a `eradicated` directamente; de `eradicated` a `none`; fijar el mismo estado no cambia el estado; «todas curadas» es falso con tres curadas y verdadero con cuatro en `cured`/`eradicated` mezclados; `normalize` de un estado sin curas devuelve las cuatro en `none` y conserva brotes, `inf` y `pl`.
- [ ] A 375x812, en Tablero se ven cuatro marcadores de cura, uno por enfermedad, cada uno con el color y el mismo símbolo que esa enfermedad tiene en el mapa.
- [ ] Para la enfermedad azul, tocar «Erradicada» con un solo toque la deja erradicada (sin pasar por curada); `H.length` aumenta en 1; pulsar deshacer la devuelve a «Sin cura».
- [ ] Tocar el estado que ya está activo no cambia `H.length`.
- [ ] Los tres estados se distinguen en escala de grises: en DevTools, Rendering → «Emulate vision deficiencies» → «Achromatopsia», los tres estados de un marcador y los cuatro símbolos de enfermedad siguen siendo distinguibles.
- [ ] Curar las cuatro enfermedades (mezclando curada y erradicada) abre una hoja con el título «Victoria» que se cierra con un botón; tras cerrarla los marcadores siguen editables.
- [ ] Pasar una a «Sin cura» (no sale la hoja) y volver a curarla: la hoja de victoria sale otra vez.
- [ ] Con las 4 curadas, pasar una de «Curada» a «Erradicada»: no sale la hoja.
- [ ] Con las 4 curadas, pasar una a «Sin cura» y pulsar deshacer: vuelven a estar las 4 curadas y **no** sale la hoja.
- [ ] Con azul curada y negro erradicada, recargar la página: se conservan.
- [ ] Cargar la partida de la versión anterior (fragmento de las Notas del ticket 03) y recargar: las cuatro en «Sin cura», brotes 0, resto de la partida intacto.
- [ ] Partida → «Reiniciar mazo de jugadores» conserva las curas. Partida → «Nueva partida» las deja las cuatro en «Sin cura».
- [ ] Build, lint y tests pasan: `node --check` de cada `.js` y `node --test` terminan con código 0; sin errores en consola.
