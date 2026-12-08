# 10: Diseño adaptable: móvil vertical, móvil apaisado y tableta, sin bloqueo de orientación

**Qué construir:** el Tablero se reorganiza según el espacio. En móvil vertical, mapa a lo ancho con los marcadores debajo y después el estado de los mazos. En móvil apaisado (812x375), el mapa completo a 1x a la izquierda, sin desplazar, y los marcadores (tasa, brotes, curas) en una columna a la derecha. En tableta, el mapa aprovecha todo el ancho disponible. Sin solapes ni elementos cortados. Al girar el dispositivo no se pierde nada. La PWA instalada deja de forzar la orientación vertical. Las pestañas Jugadores y Partida siguen siendo usables en los tres tamaños.

**Bloqueado por:** 05 (Estado de los mazos), 07 (Nombres y porcentajes al acercar), 09 (Curas).

**Estado:** ready-for-agent

## Notas

- Solo CSS y ajustes de estructura; sin lógica nueva. El ancho máximo actual de `main` (640 px) no debe limitar el mapa del Tablero en tableta.
- Al cambiar el tamaño del contenedor del mapa (giro o redimensionado) el encuadre vuelve a uno válido (1x completo o el zoom actual reajustado dentro de los límites).
- Se elimina `"orientation": "portrait"` de `manifest.webmanifest`. Subir `CACHE` en `sw.js` (a `'pandemic-v5'` o la siguiente libre) porque cambia un archivo cacheado.
- Las pruebas se hacen con el modo dispositivo de DevTools en los tres tamaños indicados.

## Criterios de aceptación

- [ ] `manifest.webmanifest` no contiene la clave `orientation`: `grep -c orientation manifest.webmanifest` devuelve 0. `node -e "JSON.parse(require('fs').readFileSync('manifest.webmanifest','utf8'))"` termina con código 0.
- [ ] `sw.js` tiene un valor de `CACHE` distinto del anterior a este ticket.
- [ ] En los tres tamaños (375x812, 812x375, 1024x768) y en las tres pestañas: `document.documentElement.scrollWidth <= innerWidth` devuelve `true` (sin scroll horizontal) y ningún texto ni botón aparece cortado o encima de otro (inspección visual de la página completa, desplazando hasta el final; el último elemento queda por encima del dock y de la barra de pestañas).
- [ ] 375x812, Tablero, al cargar sin desplazar: el mapa completo, la pista de tasa, el contador de brotes y los cuatro marcadores de cura están enteros dentro de la ventana y no tapados por el dock.
- [ ] 812x375, Tablero, al cargar sin desplazar: el mapa completo a 1x está a la izquierda y se ve entero entre la cabecera y el dock/barra inferior (no hace falta desplazar para ver ninguna parte del mapa); a su derecha, en una columna, están la pista de tasa, el contador de brotes y los cuatro marcadores de cura (el borde izquierdo de esa columna queda a la derecha del borde derecho del mapa).
- [ ] 1024x768, Tablero: el mapa ocupa todo el ancho del área de contenido (su ancho es al menos el 90 % de `innerWidth`) o, si los marcadores están a su lado, mapa y marcadores juntos ocupan ese ancho; el mapa es más ancho que a 375x812.
- [ ] En los tres tamaños, todos los botones interactivos del Tablero (subir/bajar brotes, selectores de cura, Epidemia, deshacer, pestañas, cartas del descarte, «Ver todo») miden al menos 44x44 px: en consola, `[...document.querySelectorAll('#app button, #dock button, nav button, header button')].filter(b=>b.offsetParent).every(b=>{const r=b.getBoundingClientRect();return r.width>=44&&r.height>=44})` devuelve `true`. Lo mismo para el botón «Deshacer» del aviso tras registrar una carta (`#toast button`, medido mientras el aviso está visible). Hoy las cartas del descarte miden 40 px de alto y ese botón 36 px: deben crecer.
- [ ] Giro: en 375x812 registrar 2 ciudades, subir brotes a 2 y curar el rojo; cambiar la emulación a 812x375 y luego a 1024x768: en cada paso el mapa, los brotes, las curas, el descarte y `H.length` son los mismos, el mapa se ve completo y un toque en una ciudad del montón superior la registra.
- [ ] Giro con zoom: a 375x812 acercar a 3x y cambiar a 812x375: el mapa no queda fuera de su contenedor y se puede seguir arrastrando y volver a 1x.
- [ ] Jugadores y Partida en 812x375 y 1024x768: «Preparar mazo y empezar», «Robar» y el resumen de Partida funcionan y se ven completos.
- [ ] Build, lint y tests pasan: `node --check` de cada `.js` y `node --test` terminan con código 0; sin errores en consola.
