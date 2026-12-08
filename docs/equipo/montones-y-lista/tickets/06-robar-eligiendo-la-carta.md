# 06: Robar en modo Apuntando eligiendo la carta que salió

**Qué construir:** en modo «Apuntando», pulsar «Robar» abre una hoja «¿Qué carta salió?» con las cartas que aún pueden salir, agrupadas igual que la lista de pendientes (por color y eventos aparte). Al tocar una, el montón actual baja en uno, la carta sale de la lista de pendientes y aparece un aviso con «Deshacer». Cancelar (botón, tocar fuera o Escape) no roba nada. No hay forma de robar en este modo sin indicar la carta. Deshacer devuelve la carta a la lista y el montón recupera su cuenta. En «Sin apuntar» Robar sigue siendo un solo toque sin hoja. Epidemia no pide carta de jugador en ningún modo.

**Bloqueado por:** 05 (Cartas que quedan en modo Apuntando).

**Estado:** ready-for-agent

## Notas

- La hoja reutiliza el componente de grupos del ticket 05, con una acción por carta (`data-elegir="<id>"`). Cada carta de la hoja mide al menos 44 px de alto.
- Al elegir: un único `commit` con `drawPlayer(S, id)`; es un paso de Deshacer. La comprobación de carta repetida (ya en `dealt` o `drawn`) y de mazo agotado que hacía `pcard` se conserva en la nueva acción.
- `ACT.pdraw()` en «Apuntando» solo abre la hoja; nunca cambia `S` por sí mismo.
- Si no quedan cartas pendientes pero el montón no está agotado (mano inicial marcada de más), la hoja dice «No quedan cartas por apuntar» y solo ofrece Cancelar.
- Subir `CACHE` en `sw.js` una versión.

## Criterios de aceptación

- [ ] A 375x812, partida nueva con «Apuntando» (4 jugadores, 5 epidemias, eventos, sin mano inicial) empezada: pulsar «Robar» abre la hoja con el título «¿Qué carta salió?», los grupos Azul, Amarillo, Negro, Rojo y Eventos aparte, y 53 cartas `[data-elegir]`; `H.length` no ha cambiado.
- [ ] Todas las cartas de la hoja miden al menos 44 px de alto: `[...document.querySelectorAll('[data-elegir]')].every(b=>b.getBoundingClientRect().height>=44)` devuelve `true`.
- [ ] Tocar Madrid en la hoja: la hoja se cierra, el montón actual pasa de «10» a «9», el total a «49 cartas», el grupo Azul de pendientes pasa de «12» a «11», Madrid no está en la lista de pendientes, aparece un aviso con «Deshacer» y `H.length` sube en 1.
- [ ] Pulsar «Robar» de nuevo: Madrid no aparece en la hoja.
- [ ] Cancelar la hoja de tres formas (botón Cancelar, toque fuera de la hoja, tecla Escape): en las tres, el montón, la lista de pendientes y `H.length` no cambian.
- [ ] No se puede robar sin carta: `const s=JSON.stringify(S); ACT.pdraw(); JSON.stringify(S)===s` devuelve `true` (solo se abre la hoja), y la hoja no tiene ningún botón que robe sin elegir carta.
- [ ] Deshacer (desde el aviso o la cabecera) tras robar Madrid: Madrid vuelve a la lista de pendientes en su sitio, el montón vuelve a «10» y el grupo Azul a «12».
- [ ] Pulsar «Epidemia» en modo «Apuntando»: se abre la hoja de epidemia de siempre (elegir la carta del fondo de infección), no la de elegir carta de jugador; al completarla, el montón actual marca la epidemia como `salida` y la lista de pendientes no cambia.
- [ ] Partida en «Sin apuntar»: pulsar «Robar» no abre ninguna hoja y baja el montón en uno.
- [ ] Con el mazo de jugadores agotado, «Robar» está desactivado en los dos modos.
- [ ] Cargar la partida B del ticket 03 y recargar: «Robar» abre la hoja sin Nueva York, Bogotá ni Población resiliente; elegir una carta funciona y se puede deshacer.
- [ ] Recargar la página tras apuntar 2 cartas: los montones, la lista de pendientes y el modo se conservan.
- [ ] `sw.js` tiene `CACHE` una versión por encima del valor previo al ticket y `FILES` sin cambios.
- [ ] Build, lint y tests pasan: `for f in logica.js mapa.js sw.js; do node --check $f; done` y `node --test` terminan con código 0; sin errores en consola durante las pruebas.
