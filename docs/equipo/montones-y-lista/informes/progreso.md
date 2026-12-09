# Progreso: montones-y-lista

- Fase actual: 3. Aprobación (a) dada por el usuario («Sí, apruebo», 2026-12-08). Tickets 01-09 hechos, más quitar curas y Chennai → Madrás (ruta corta). Fase 4: verificación final PASA (`informes/verificacion-final.md`). Aprobación (b): el usuario pidió «publica hasta ahora y luego seguimos»: repo **público** `pandemic-apk` en GitHub con GitHub Pages para instalar la app, commits reescritos con el correo noreply de GitHub. La ampliación (spec 93-130, tickets 10-12) queda fuera de esta entrega, pendiente de aprobación (a).
- Rama: feat/montones-y-lista, creada desde feat/tablero-original (f4b36f4).
- Simplificador: «Sí, en todos los tickets» (respuesta del usuario en el ticket 01).
- Modelo y esfuerzo: los decide el jefe de proyecto por encargo.

| Ticket | Estado | Notas |
|---|---|---|
| 01 Lista de infección | hecho | simplificador sin cambios; revisor APROBADO; verificador PASA |
| 02 Registrar desde la lista | hecho | 1 vuelta de corrección (ancla del scroll por índice `data-g`, no por nombre); revisor APROBADO; verificador PASA |
| 03 Modo de juego | hecho | simplificador sin cambios; revisor APROBADO; verificador PASA |
| 04 Montones en grande | hecho | simplificador quitó `.tile.seen`; revisor APROBADO; verificador PASA |
| 05 Cartas que quedan | hecho | simplificador unificó helpers; revisor APROBADO; verificador PASA |
| 06 Robar eligiendo carta | hecho | simplificador renombró variable; revisor APROBADO; verificador PASA |
| 07 Diseño adaptable | hecho | solo CSS; simplificador sin cambios; revisor APROBADO; verificador PASA |
| 08 Cierre | hecho | sin código: CONTEXTO actualizado por el jefe; verificador PASA (sin conexión, partidas A y B, humo en 3 tamaños) |
| 09 Prueba en tablet | hecho | jefe con adb y CDP sobre v21; capturas en el scratchpad |

## Mejoras no bloqueantes

- 01 (revisor): `viewBoard` llama a `resumenEstratos` y a `listaInfeccion` y las empareja por índice (`resumen[j]`); hay dos `resumenEstratos` y dos `nextProb` por render. Mejor que `listaInfeccion` devuelva también `cartas` y `porColor` y quitar el emparejamiento. `listaInfeccion` depende del orden interno de `resumenEstratos` (`groups[length-1-j]`). `m` y `e` nombran el mismo montón. CONTEXTO dice «va por `pandemic-v13`» (lo actualiza el jefe de proyecto al cierre).
- 01 (verificador): a 375x812 la página mide 2313 px de alto con la lista completa; ningún nombre se corta (el nombre tiene 99 px). La plantilla de `viewBoard` es larga (simplificador: extraer `filaCarta` y `seccionMonton` si crece).

- 01 (verificador, mediciones): render con 48 filas 2,7 ms y `ACT.draw` 3 ms a 375x812. Nombre al 0% con contraste ~4,7:1 (bien) y el «0%» ~2,7:1 (bajo, intencional para «nula»).
- 02 (revisor y verificador): tras pulsar Intro en una fila el foco cae a `body` (se pierde la tabulación); la fila no anuncia el color (`aria-label`). Con la página en el scroll máximo, un toque que acorta el documento no se puede compensar (el montón se mueve hasta ~144 px; inevitable con `scrollBy`). `ancla.a` no se usa; la línea del selector de ancla es densa. Toque pendiente del mapa que vacía el superior en la misma ventana: sin compensación (sin salto erróneo).
- 03 (revisor): dos `MODOS` con forma distinta (ids en logica.js, objetos en index.html); la etiqueta usa `MODOS.find(...).n` y rompería el render con un modo inválido en memoria (mejor `resolveModo`); el `.seg.modo` no tiene `role="group"`. Deshacer justo después de cambiar el modo devuelve el modo anterior (igual que jugadores y epidemias; esperado).
- 04 (revisor y verificador): la leyenda «epidemia ya salió / aún oculta» repite lo que ya dice cada montón; `aria-label` dice «1 cartas» en singular; `.gauge .tot` y `.gauge .gf` duplican regla; con mazo agotado el total sale «0 CARTAS» en mayúsculas (hereda de `.gh`); con 6 epidemias a 375 «MONTÓN n» se parte en dos líneas (sin recorte).
- 05 (revisor y verificador): `cartasPendientes` lanza si `dealt`/`drawn` son número u objeto (igual que el código previo; `normalize` no los sanea); la lista de solo lectura usa `<button disabled>` (el lector la anuncia como botones no disponibles; las cabeceras `.sect` no etiquetan su `section`); falta un test que fije el orden de eventos del catálogo [48..52]; las fichas de solo lectura apenas se distinguen de botones activos (sin atenuación); la lista alarga la página a 375x812 hasta 2243 px.
- 06 (revisor y verificador): un doble toque rápido en una carta de la hoja apunta solo una, pero el segundo toque cae en Robar y **reabre la hoja**; el «+» (`::after`) probablemente entra en el nombre accesible (no comprobado con lector); `openModal` no mueve el foco ni pone `aria-labelledby` (todas las hojas, preexistente); `ACT.elegir` no valida id ni modo (solo alcanzable por consola); con mazo agotado `elegir` sale en silencio (inalcanzable); la tecla atrás de Android sale de la app con una hoja abierta (preexistente); `o.a`/`o.dato`/`o.lista` podrían ser un solo parámetro; `#sheet` conserva el contenido viejo oculto.
- 07 (revisor y verificador): la lista de infección va en 1 columna en móvil (letra mínima de 15 px): Tablero a 375x812 mide 3513 px de alto (a 1024x768, 2082); probar 2 columnas con `overflow-wrap:normal` si molesta. `.gauge p{margin:0!important}` solo para ganar al `style` en línea de «Mazo agotado» (mejor una clase). A 812x375 la leyenda de montones se solapa 3 px con el dock sin desplazar. A 1024x768 el mapa ocupa casi toda la primera pantalla y el dock tapa «Brotes» sin desplazar; Jugadores queda en una columna de 640 px con mucho margen. A 812x375 `.curas`/`.cseg`/«Erradicada» tienen `scrollWidth>clientWidth` (preexistente probable, no medido contra la base).
- 08 (verificador): el criterio de `sw.js` cita `main` con v13, pero esta rama sale de `feat/tablero-original` (sin fusionar); `main` tiene v2 y otro `FILES`. Contra la base real, `git diff feat/tablero-original -- sw.js` solo cambia `CACHE` v13 → v20.
- **Cambio pedido durante el ticket 09** («no hace falta que salga la parte de las curas», 2026-12-08): ruta corta con eq-becario. Se quita del Tablero el bloque de curas, su CSS, `cureRow`, `ACT.cure` y el aviso de victoria por curas; `board.cures` sigue en `logica.js` y en `normalize` para las partidas guardadas. CACHE v21. Revisado el diff por el jefe; 85 tests pasan.
- 09 (jefe, tablet 1200x1920 con la app instalada, v21): lista con 3 cartas por línea en vertical y 5 en apaisado, legible; toque real en una fila registra solo esa carta con aviso; tras 3 cartas + Epidemia «Montón superior · 4» al 50 % igual que el mapa; Sin apuntar roba sin hoja; Apuntando abre la hoja, elegir con el dedo apunta, Deshacer la devuelve; partida B antigua carga en Apuntando sin sus 3 cartas en pendientes; girar no pierde estado (en esta tablet girar **recarga la página** y vuelve a Tablero); sin conexión (servidor parado) abre desde caché, registra y roba. La partida real del usuario se respaldó y se restauró al final. El usuario usaba la tablet a la vez (reinicios y recargas ajenos a la prueba).
- **Peticiones nuevas del usuario durante el 09:** «el mapa utiliza el adjunto» (imagen del tablero original: no se puede usar, es arte con derechos) y «tanto la tasa como los brotes que salgan en el mapa». Pendiente de decidir alcance.

## Riesgos

- **Para el ticket 07:** a 812x375 el dock tapa los montones con la página arriba (montones de 220 a 388, dock desde 249); con scroll se ven, pero la cabecera fija tapa la parte alta y no se ven montones y línea de riesgo a la vez.

- **Para el ticket 05:** con un historial antiguo, Deshacer hasta una instantánea sin modo y con `piles` puede cambiar el modo en mitad de la partida (p. ej. partida B a «Sin apuntar»). Arreglo propuesto (heredar el modo actual al restaurar una instantánea sin modo que ya tenga `piles`, historia 34) fuera de los criterios de los tickets: se propone al usuario como corrección en la aprobación (b), no se añade al brief del 05.

- Para el ticket 07: a 812x375 las columnas miden 138,5 px y el nombre 80 px; «Johannesburgo» se parte a mitad de palabra (última letra en otra línea, por `overflow-wrap:anywhere`) y «San Petersburgo» en dos líneas. No se recorta (fila de 44 px), pero se ve mal.

- Entre 04 y 06, en Apuntando, Robar avanza sin pedir carta (estado intermedio aceptado).
- `normalize` pasa a tocar `pl`: proteger el caso de `pl` ausente.

## Ampliación: mapa y marcadores (tickets 10-12)

- 2026-12-09: aprobación (a) del usuario («Sí»). Antes de guardar, la base de los criterios pasa de `ddeb6fa` (hash anterior a la reescritura del correo) a `c3e8abc`, y las versiones de `CACHE` suben un paso (10: v23, 11: v24, 12: v25), porque el cambio a Madrás ya usó la v22.
- La app publicada en GitHub Pages sale de `feat/montones-y-lista`: hacer push de esta rama actualiza la app de los usuarios. Solo con la aprobación (b).
- Ticket 10: hecho. Simplificador sin cambios; revisor APROBADO; verificador PASA (todos los criterios, ciudades tapadas [] en los 3 tamaños, contraste casilla actual 6,75:1).
  - Cambio necesario fuera del ticket: `.map svg` → `.map>svg` en CSS y en `pointerdown` (los svg internos de los marcadores arrancaban el gesto del mapa).
  - Mejoras pendientes: comentario de «Diseño adaptable» desfasado (líneas ~298-301); unificar `.map svg`/`.map>svg` en los `click`; contador `aria-live` recreado en cada render (como antes); la casilla actual de tasa perdió el subrayado; columna de 8 casillas + contador (la nota del ticket hablaba de 9); contraste bajo del «/8» (3,54:1), casillas futuras (3,21:1) y tachadas (2,72:1): revisar en el ticket 11 con el fondo nuevo.
- Ticket 11: hecho. Simplificador sin cambios. Revisor CAMBIOS (1 bloqueante) y verificador FALLA en el mismo criterio: el stop `.sea-a` (#124a78) tenía L 27,1 % (> 25 %). Corrección 1: #11446e (L 24,9 %, contraste tierra 1,80:1); comprobado por el jefe de proyecto con cálculo y `node --test` (87 pass). El resto de criterios PASA (48 ciudades tocadas una a una registran su ciudad pese a los halos solapados; partida A; Derrota; Deshacer).
  - Mejoras pendientes: a 2x-4x, el halo de una ciudad vecina posterior en el DOM apaga etiquetas cercanas (Londres, Essen, Bangkok, Shanghái; contraste efectivo estimado 3,1-3,7:1); el brillo del océano casi no se aprecia a 4x; comentario de `HALF, RING, GLOW` desfasado; explicar en un comentario por qué los `stop-color` van por clase y no con `currentColor`. Fluidez a 4x NO VERIFICABLE en el navegador del panel: medir en la tablet (ticket 12).
- Ticket 12: código hecho. Simplificador sin cambios; revisor APROBADO; verificador PASA (todos los criterios del verificador, prueba de humo en 3 tamaños, partidas A y B, sin conexión). Marcadores escalados con `container-type:inline-size` en `.map` y `clamp()` en `cqw` con valores de reserva; CACHE v25.
  - Mejoras pendientes: en tableta se perdieron el `border-radius:7px` de las casillas de tasa y el relleno vertical de `.mk-tasa`; el hueco entre las 8 casillas de brotes es de 0,9 px en móvil (se distinguen, pero casi se tocan); la tasa ocupa el 57,6 % del ancho a 375x812 (límite 60 %) y los brotes el 80,9 % del alto (límite 85 %).
  - Pendiente: prueba en la tablet (jefe de proyecto con adb). La tablet no estaba conectada.
