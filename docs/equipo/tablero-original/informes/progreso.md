# Progreso: tablero-original

- Rama: feat/tablero-original (repo local, sin remoto).
- Fase actual: 5. Aprobación (b) dada por el usuario («Approve as is», 2026-12-08). Sin remoto: la rama queda lista y el cuerpo del PR en PR.md. Feature terminada.
- Aprobación (a): concedida por el usuario («Ok») para la spec y los 11 tickets.
- Simplificador: el usuario eligió «Sí, solo este ticket» en el 01 (se vuelve a preguntar en cada ticket). En el 01 no cambió nada. En el 02: «No, solo este ticket». En el 03: «Sí, solo este ticket» (cambios menores). Desde el 04: «Sí, en todos los tickets» (no volver a preguntar).
- Atribución de commits: `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.

## Tickets

| # | Estado | Notas |
|---|---|---|
| 01 | hecho | revisor APROBADO, verificador PASA |
| 02 | hecho | sin simplificador; revisor APROBADO, verificador PASA; 93 conexiones contrastadas con pandemic.graphml |
| 03 | hecho | simplificado; revisor APROBADO, verificador PASA |
| 04 | hecho | simplificado; revisor APROBADO, verificador PASA |
| 05 | hecho | simplificado; revisor APROBADO, verificador PASA |
| 06 | hecho | simplificador sin cambios; 1 vuelta de corrección (punteros huérfanos y toque pendiente antes de otra acción); revisor APROBADO, verificador PASA (pellizco solo simulado; fluidez sin CPU 4x) |
| 07 | hecho | simplificado (mínimo); revisor APROBADO, verificador PASA (9/9; área táctil ≥46 px a 2x-4x) |
| 08 | hecho | simplificado; revisor APROBADO, verificador PASA (14/14) |
| 09 | hecho | simplificado; revisor APROBADO, verificador PASA (13/13; escala de grises con filtro CSS, no con la emulación de DevTools) |
| 10 | hecho | simplificador sin cambios; revisor APROBADO, verificador PASA (11/11) |
| 11 | hecho | sin simplificador (cambio de pocas líneas en sw.js); revisor APROBADO, seguridad SEGURO, verificador PASA (7/7; criterio 22 en PR.md) |

## Mejoras no bloqueantes

- 01: index.html destructura `EVENTS` y `N_CITIES` de Logica sin usarlos.
- 01: `fresh` en index.html es solo un delegado; conviene un comentario que explique que se mantiene para la receta de consola.
- 01: `ACT.set`, `toggleEv`, `deal` y `resetPl` siguen mutando `S` directamente (fuera del alcance del ticket).
- 01: en test/logica.test.js, `S0bottom` es poco descriptivo; falta probar la no mutación de `drawInfection`/`removeFromGame` con carta ausente.
- 02: `CITIES`/`LINKS` de mapa.js se exportan mutables (un `Object.freeze` sería barato); `neighbors()` recorre las 93 conexiones en cada llamada; `RAW_LINKS` mezcla dos formas.
- 03: `ACT.tab` sigue llamando a `save()` aunque ya no se guarda `tab`; el path `LAND` necesita un comentario sobre su origen (trazado propio simplificado) para la revisión de arte del 11; mapa.js mezcla datos con presentación (NUDGE, segments).
- 03: `boardMap()` reconstruye el mapa de posiciones por nombre que `segments()` ya tiene en `POS`.
- 04: `probLevel` repite los umbrales de `tile()` (puede resolverse al quitar las fichas en el 05); `pos` se recalcula en cada render; los `<g>` de ciudad no son enfocables por teclado (fuera de alcance).
- 05: en logica.js el comentario de `resumenEstratos` quedó encima de `nombreEstrato`; `resumenEstratos` (castellano) frente al resto de exports en inglés; `porColor` daría NaN si un evento (48-52) entrara en `groups` por estado corrupto; clase `.vacio` en castellano entre clases en inglés; `tile()` conserva umbrales de probabilidad que ya solo usa nadie en Tablero (duplica `probLevel`). Se quitaron los subtítulos de los estratos («salen primero», «de aquí sale la epidemia»); el destacado del superior tiene contraste moderado.
- 06: el doble toque lleva el punto tocado al centro de la vista (lectura literal del ticket), no lo deja bajo el dedo. Nombres `G`/`p` poco claros y mezcla de idiomas (`VIEW`/`setView` frente a `encuadre`). El segundo toque del doble toque no tiene límite de duración. Con tres dedos el pellizco puede saltar. Ctrl+rueda o pellizco de trackpad en escritorio siguen haciendo zoom de página (fuera de alcance).
- 06 (corrección): el listener `lostpointercapture` no se dispara nunca (no hay `setPointerCapture`); un ratón huérfano arrastra sin botón hasta el siguiente `pointerdown` (comprobar `e.buttons===0`). `resetGesture` descarta el toque pendiente al ocultar la app (decisión consciente, convendría comentarla). La purga de 5 s puede convertir en arrastre un pellizco con el primer dedo quieto más de 5 s (subir a ~30 s). Un clic de teclado en el mapa dentro de los 300 ms de un toque se registra antes que ese toque. Falta prueba en dispositivo táctil real (pellizco, `visibilitychange` real, pulsación larga en Android).
- 07: radio del anillo duplicado (`RING` en index.html y `R_ANILLO` en mapa.js; `--hs` depende de que coincidan); píxeles por unidad calculados de dos formas (`clientWidth` y `getBoundingClientRect`); comentario «44 px» frente a `TACTIL_PX=46` (margen por redondeo, sin explicar); tests de `ciudadMasCercana` solo en centros exactos (falta toque desplazado hacia la vecina); `applyView` reescribe `--u`/`--hs` en cada frame aunque no cambien; `ciudadMasCercana` devuelve nombre y se traduce con `ID_BY_NAME`. A 2x las etiquetas de Europa se solapan y algunas cuestan de leer (a 4x casi no). La caja del texto roza el anillo 1 px a 2x (la tinta no). «Ver todo» no respondió una vez de tres en la herramienta (no reproducible).
- 08: los botones − y + escriben el `<svg>` a mano en vez de `ic('minus')`/`ic('plus')` (pierden `aria-hidden`); `outUp`/`outDown` repiten el bloque de comparar y `commit`; `normalize` pone a 0 valores no enteros (p. ej. "4"); `reachedEight` también da true con delta +2 desde 6 (la interfaz solo usa ±1); la plantilla de `viewBoard` es larga. Los 8 círculos de brotes miden unos 10 px de diámetro (legibles pero pequeños).
- 09: `cureRow` repite a mano `['none','cured','eradicated']` (existe `Logica.CURE_STATES`) y `CURE_LABEL` repite las claves; regla CSS muerta `.curas .lb span{margin:0}`; `ACT.cure` no valida `k`/`v` (un valor inválido desde consola añadiría un paso de deshacer vacío); `allCured` clona el estado vía `normalize` en cada consulta. El «Sin cura» del negro en gris tiene poco contraste (distinguible por forma). «Reiniciar mazo de jugadores» lleva a la pestaña Jugadores (comportamiento previo).
- 10 (decisión de diseño para la aprobación b): a 812x375, al cargar, solo se ve la franja superior de la cura azul; amarillo queda bajo el dock de Epidemia, negro bajo la barra de pestañas y rojo fuera de la ventana. Hay que desplazar para pulsarlas. El criterio 22 solo exige que estén en la columna derecha (cumple); la columna mide ~370 px frente a ~160 libres, así que ni compactando cabrían con el dock delante. Opciones futuras: mover Epidemia, compactar curas (2x2 o sin texto) o curas en otra zona.
- 10: a 1024x768 los marcadores van a todo el ancho bajo el mapa (pista de 7 pastillas de ~94 px, franja estirada) y hay que desplazar ~420 px para ver las curas. En apaisado, al final del desplazamiento el mapa deja de ser fijo y pasa bajo la cabecera. El fallback `vh` de `--mapw` no tiene efecto (gana siempre la declaración `dvh`); `--hdr:60px` y el `26px` de `--mapw` son números mágicos (en iPhone con muesca la columna queda en ~287 px); con barra de scroll clásica la columna mide 309 px en vez de 320. Pendiente en móvil real: saltos de `dvh` al ocultarse la barra del navegador.
- 11: la respuesta reconstruida con `new Response(r.body, …)` aporta poco (lo que devuelve `respondWith` no entra en la caché HTTP) y lanza `RangeError` con respuestas opacas u `opaqueredirect` (p. ej. un hosting que redirija `/index.html`); bastaría devolver `r` o protegerla con `if (r.type!=='basic') return r`. El SW guarda en caché respuestas de error (404/500) y podría sustituir una copia buena (ya pasaba antes; guardar solo si `r.ok && r.type==='basic'`). No filtra otros orígenes (hoy no hay ninguno). El `put` no tiene `.catch` ni va en `e.waitUntil`. La carga en blanco única al venir de un SW v9-v12 se cerraría recargando en `controllerchange`. A 1024x768 el dock de Epidemia tapa la fila de brotes y parte de las curas al cargar (contenido desplazable).
- 04 (verificador): el toque en Epidemia registró una vez Essen en vez de Atlanta, no reproducible (probable clic durante la animación de la hoja). La consola muestra «Blocked call to navigator.vibrate» en la vista previa (ruido, no fallo).

## Riesgos a vigilar

- 02 → 03/06/07: las posiciones son geográficas reales y hay 29 pares de ciudades a menos de 29 unidades (Nueva York–Washington 9.7, Londres–París 10.1, Osaka–Tokio 12). A 1x se solapan y a 4x pueden no llegar a 44 px. Si los criterios de 03/07 fallan por esto, se pueden estilizar las posiciones en mapa.js (el ticket 02 lo permite) sin romper sus tests. También queda un tercio del alto del lienzo sin ciudades (y entre 84 y 346 de 500).
- 03 → 06/07: el desarrollador desplazó 32 ciudades (máx. 13 unidades) y ya no se solapan a 375 px, pero a 4x los centros quedan a ~37 px: el 06/07 necesitará un área táctil mayor que el marcador para llegar a 44 px.
- 04 → 06/07: medido a 375x812, el área de toque (.hit) es de 11 px, hay 40 pares de ciudades que se solapan y la distancia mínima entre centros es 9,1 px; en el solape gana la ciudad dibujada después. A 1x las marcas de descarte y aspa son apenas distinguibles a simple vista. `ACT.draw` tarda 1–3 ms. `render()` regenera el SVG con innerHTML, así que el estado de zoom del 06 debe vivir fuera del DOM.
- 07 → 10: no hay listener de `resize`/`orientationchange`; tras rotar, `--u` (tamaño de etiquetas) y `--hs` (área táctil) quedan desfasados hasta el siguiente render o gesto. El 10 debe llamar al repintado de la vista en `resize`. La historia 86 («en cualquier tamaño … al menos 44 px») choca con la nota del 07 que excluye 1x.
- 08 → 11: en la vista previa, con `pandemic-v10` ya cacheado, la primera carga sirvió un `logica.js` antiguo junto a un index.html nuevo y la app quedó en blanco («Logica.rateIndex is not a function»). Se resolvió desregistrando el SW y vaciando cachés. El 11 (offline) debe comprobar que una instalación con la versión anterior se actualiza sin mezclar archivos de versiones distintas (caché HTTP y SW). Se repitió en la verificación del 09 (v10 → v11): es sistemático, no casual.
