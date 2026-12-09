# 04: Tablero sin mapa, con franja de tasa y brotes

**Qué construir:** el Tablero deja de mostrar el mapa. Arriba aparece una franja con la tasa de infección (solo lectura: las 7 casillas, la actual destacada, las anteriores tachadas y el texto «n epidemias») y los brotes con sus botones − y + (nombre accesible «n de 8 brotes», contador que se anuncia, estado de máximo, Derrota a los 8). Debajo siguen, sin cambios, la nota de infección inicial, el descarte y la lista de infección completa, que gana el espacio del mapa. Los valores de la franja y los del Mapa son siempre los mismos. En apaisado, el Tablero deja de tener la columna del mapa y la lista ocupa el ancho.

Historias 63-72.

**Bloqueado por:** 02 (Pestaña Mapa a pantalla completa). No depende del 03, pero ambos tocan `index.html` y `CACHE`: no hacerlos a la vez. Si el 03 no está hecho al empezar, usar la siguiente versión de `CACHE` libre.

**Estado:** ready-for-agent

## Notas

- `viewBoard()` empieza hoy con `boardMap(P, marcadores(ri, ob, I.epi, MX))`. Se sustituye por la franja. `boardMap`, `marcadores` y el gestor de gestos siguen existiendo para la pestaña Mapa.
- **Franja:** elemento `[data-franja]`, primer hijo de `#app` en el Tablero. Dentro, para reutilizar ganchos y criterios, `[data-marcador="tasa"]` (con `ol.rate` de 7 `li`, `aria-current="step"`, `.past` y la etiqueta «n epidemias», sin botones) y `[data-marcador="brotes"]` (`role="img"` con `aria-label="<n> de 8 brotes"`, contador `aria-live="polite"`, `[data-a="outDown"]` y `[data-a="outUp"]`, clase `max` a 8). Puede ser una variante de `marcadores()` con otra disposición (brotes en horizontal: − contador +); el CSS actual de `.mk-*` es absoluto y relativo al mapa (`cqw`), así que la franja necesita su propio CSS. Acciones `outUp`/`outDown` sin cambios.
- **CSS que sobra en el Tablero:** en `@media (orientation:landscape) and (max-height:540px)`, `main.board` es una rejilla con el mapa en la columna 1 (`--mapw`, `main.board>.map{grid-column:1;...}`) y `#dock.board` se limita a la columna derecha. Sin mapa, el Tablero apaisado vuelve a una sola columna y el dock al ancho normal. `main.board{max-width:none}` existía para que el mapa aprovechara el ancho de la tableta: revisar si la lista lo sigue necesitando (la lista ya usa una cuadrícula a partir de 900 px).
- **Mapa solo en la pestaña Mapa:** tras este ticket, `#app .map` solo existe en Mapa. `paintView` ya sale si no hay `.map`. La rama de `VISTA`/`BASE` para el Tablero (2:1, `ENCUADRE_INICIAL`) deja de usarse: quitarla si queda muerta.
- El ancla de desplazamiento al registrar desde la lista (`data-g`, lección de montones-y-lista) no debe romperse: lo de encima ahora es la franja, de alto fijo.
- `docs/equipo/CONTEXTO.md` describe los marcadores «sobre el mapa» del Tablero: se actualiza en el ticket 05, no aquí.
- Subir `CACHE` a `pandemic-v29`.

## Criterios de aceptación

En 375x812, 812x375 y 1024x768, en el Tablero, salvo que se diga otra cosa:

- [ ] `document.querySelector('#app .map')===null` y `document.querySelector('#app svg [data-city]')===null`.
- [ ] `#app > [data-franja]` es el primer hijo de `#app`; le sigue la nota de infección inicial (partida limpia) o el título «Descarte» (con `S.inf.epi>0`), y `[data-lista="infeccion"]` sigue presente.
- [ ] Franja: mide como mucho 80 px de alto, está dentro del ancho (`scrollWidth <= clientWidth` en la franja y `document.documentElement.scrollWidth <= innerWidth`), y los textos de las casillas, la etiqueta «n epidemias» y el contador no están cortados (`scrollWidth <= clientWidth` en cada uno).
- [ ] Tasa: 7 `li` con 2,2,2,3,3,4,4. Desde partida limpia, con 0, 1 y 3 epidemias (`ACT.epiPick(id)` con una ciudad del fondo) y tras `ACT.undo()`: el índice de `li[aria-current="step"]` es `Logica.rateIndex(S.inf.epi)`, hay ese mismo número de `li.past`, y la etiqueta dice «0 epidemias», «1 epidemia», «3 epidemias». `document.querySelectorAll('[data-franja] [data-marcador="tasa"] button, [data-franja] [data-marcador="tasa"] [data-a]').length===0`.
- [ ] Brotes: desde 0, `[data-a="outDown"]` está `disabled`; 8 clics en `[data-a="outUp"]` dejan `S.board.outbreaks===8`, `H.length===8`, `outUp` `disabled`, clase `max` y `aria-label` «8 de 8 brotes»; en cada paso el `aria-label` y el contador `aria-live="polite"` muestran el valor. El octavo clic abre «Derrota»; tras cerrar, − deja 7 y el aviso no reaparece; `ACT.undo()` sube a 8 sin abrir el aviso.
- [ ] `[data-a="outUp"]` y `[data-a="outDown"]` miden al menos 44x44 px.
- [ ] Igual en ambas pestañas: con 3 brotes y 2 epidemias puestos desde la franja, la pestaña Mapa muestra 3 brotes y la tercera casilla actual; subir un brote desde el Mapa y volver al Tablero muestra 4.
- [ ] La lista no se filtra: con solo Rojo encendido en Mapa (si el ticket 03 está hecho), el Tablero muestra el mismo número de `[data-carta]` que con los cuatro.
- [ ] Más espacio para la lista: a 375x812, partida limpia, el `top` de `[data-lista="infeccion"]` está al menos 80 px más arriba (el mapa medía unos 174 px más 12 de margen) que en `19bd815` con la misma partida (se anotan ambos valores en el ticket).
- [ ] A 812x375: `getComputedStyle(document.querySelector('#app')).gridTemplateColumns` es `none` (o una sola columna); el dock no tiene la clase `board` con desplazamiento a la derecha (`#dock .in` empieza a menos de 40 px del borde izquierdo o está centrado como en Jugadores).

No se rompe:

- [ ] Registrar desde la lista: un clic en una fila `[data-carta]` la pasa al descarte, sale el aviso con «Deshacer», y la fila del montón anclado no salta (su `top` cambia menos de 2 px).
- [ ] Epidemia desde el dock del Tablero: la tasa de la franja avanza y la lista muestra «Montón superior»; Deshacer lo revierte.
- [ ] La pestaña Mapa sigue pasando los criterios del ticket 02 (y del 03 si está hecho), y Jugadores y Partida se ven y funcionan como en `19bd815`.
- [ ] Partida A de `docs/equipo/CONTEXTO.md` cargada y recargada: el Tablero muestra 2 brotes y la tasa en la segunda casilla con «1 epidemia».
- [ ] `sw.js` tiene `CACHE = 'pandemic-v29'` (o la siguiente libre) y `FILES` sin cambios; sin recursos de red ni arte del juego (comprobaciones del ticket 02).
- [ ] Build, lint y tests pasan: `for f in logica.js mapa.js sw.js; do node --check $f; done` y `node --test` terminan con código 0; sin errores en consola durante las pruebas.
