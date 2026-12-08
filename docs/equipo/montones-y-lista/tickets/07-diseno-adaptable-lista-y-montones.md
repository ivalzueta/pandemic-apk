# 07: Diseño adaptable de la lista de infección y de la pestaña Jugadores

**Qué construir:** la lista de infección del Tablero y la pestaña Jugadores (preparación con modo, montones, línea de probabilidad, lista de pendientes y hoja de elegir carta) se leen y se tocan bien en móvil vertical (375x812), móvil apaisado (812x375) y tableta (1024x768). En tableta la lista aprovecha el ancho con varias cartas por línea y textos más grandes. Sin solapes, sin nombres cortados y sin desplazamiento horizontal. Al girar no se pierde el estado ni lo elegido.

**Bloqueado por:** 02 (Registrar desde la lista), 06 (Robar eligiendo la carta).

**Estado:** ready-for-agent

## Notas

- Solo CSS y ajustes de estructura; sin lógica nueva. Mismo tema oscuro, tipografía condensada del sistema, iconos propios y símbolos de enfermedad. Sin emojis ni recursos de red.
- En apaisado el Tablero ya pone los marcadores a la derecha del mapa (ticket 10 de la feature anterior); la lista va debajo de ambos y no debe romper esa disposición.
- Un nombre largo de referencia para comprobar cortes: «San Petersburgo», «Johannesburgo», «Subsidio del gobierno».
- Subir `CACHE` en `sw.js` una versión.

## Criterios de aceptación

- [ ] En los tres tamaños (375x812, 812x375, 1024x768), en Tablero y en Jugadores (preparación y partida, en los dos modos) y con la hoja de elegir carta abierta: `document.documentElement.scrollWidth <= innerWidth` devuelve `true`, y ningún texto ni botón aparece cortado o encima de otro al desplazar hasta el final (el último elemento queda por encima del dock y de la barra de pestañas).
- [ ] En los tres tamaños, ningún nombre de la lista de infección, de la lista de pendientes ni de la hoja está truncado: para cada elemento de nombre, `scrollWidth <= clientWidth` (comprobado con las 48 ciudades y los 5 eventos a la vista).
- [ ] En los tres tamaños, el tamaño de letra calculado del nombre en las filas de la lista de infección es de al menos 15 px, y a 1024x768 de al menos 16 px.
- [ ] A 1024x768, la lista de infección muestra al menos 3 cartas por línea en el «Fondo» (hay al menos 3 filas `[data-carta]` con el mismo `getBoundingClientRect().top`) y ocupa al menos el 90 % del ancho del área de contenido.
- [ ] En los tres tamaños, todos los botones interactivos nuevos miden al menos 44x44 px de área táctil: filas `[data-carta]`, botones `[data-a="modo"]`, «Robar», «Epidemia» y cartas `[data-elegir]` de la hoja : en consola, con la hoja abierta y luego cerrada, `[...document.querySelectorAll('#app button, #dock button, nav button, header button, #sheet button')].filter(b=>b.offsetParent).every(b=>{const r=b.getBoundingClientRect();return r.width>=44&&r.height>=44})` devuelve `true`.
- [ ] A 812x375, Tablero al cargar sin desplazar: el mapa completo sigue a la izquierda y los marcadores a su derecha, igual que antes de esta feature; la lista empieza por debajo.
- [ ] A 812x375, Jugadores en partida: los 5 montones se ven enteros en una línea con su número legible y la línea de probabilidad visible sin desplazar o con un solo desplazamiento.
- [ ] Giro: a 375x812, elegir «Apuntando», empezar, apuntar 2 cartas, volver a Tablero y registrar 2 ciudades desde la lista; cambiar a 812x375 y luego a 1024x768: en cada paso el modo, los montones, la lista de pendientes, la lista de infección, el descarte y `H.length` son los mismos, y un toque en una fila del montón superior la registra.
- [ ] Giro con la hoja de elegir carta abierta: sigue abierta y usable tras girar; cancelar no cambia nada.
- [ ] `sw.js` tiene `CACHE` una versión por encima del valor previo al ticket y `FILES` sin cambios.
- [ ] Build, lint y tests pasan: `for f in logica.js mapa.js sw.js; do node --check $f; done` y `node --test` terminan con código 0; sin errores en consola durante las pruebas.
