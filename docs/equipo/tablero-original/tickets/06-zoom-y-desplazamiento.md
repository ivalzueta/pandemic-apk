# 06: Zoom y desplazamiento del mapa

**Qué construir:** el mapa se acerca con pellizco y con doble toque entre 1x y 4x, se desplaza arrastrando cuando está acercado y nunca deja el mapa fuera de la vista. Arrastrar, pellizcar o hacer doble toque no registran ninguna carta: solo un toque simple y deliberado sobre una ciudad lo hace. Ningún gesto sobre el mapa hace zoom ni desplaza la página del navegador. Con zoom mayor que 1x aparece un botón «Ver todo» que vuelve al encuadre inicial.

**Bloqueado por:** 04 (Registrar cartas tocando la ciudad en el mapa).

**Estado:** ready-for-agent

## Notas

- Implementación con Pointer Events y una transformación (`transform` de un grupo SVG o `viewBox`), sin librerías. `touch-action: none` en el contenedor del mapa; en Safari iOS, cancelar `gesturestart`.
- El estado de zoom es solo de vista: no se guarda en `S` ni genera pasos de deshacer.
- Distinción toque/gesto: un toque cuenta como registro solo si el puntero se movió menos de un umbral pequeño (unos 8-10 px), hubo un solo puntero y no llega un segundo toque dentro de la ventana de doble toque (unos 300 ms).
- Decisión de producto: cada doble toque acerca x2 centrado en el punto tocado; a 4x, otro doble toque vuelve a 1x. Con zoom mayor que 1x se muestra un botón «Ver todo» que vuelve a 1x; a 1x no se muestra.
- Los criterios de pellizco se comprueban en un dispositivo táctil real o con emulación táctil de DevTools (Chrome: modo dispositivo; pellizco con Mayús + arrastre).

## Criterios de aceptación

- [ ] A 375x812 con emulación táctil, pellizco hacia fuera sobre el mapa lo acerca; seguir pellizcando no pasa de 4x (el mapa deja de crecer).
- [ ] Pellizco hacia dentro no baja de 1x: el mapa completo sigue visible y no se hace más pequeño que su contenedor.
- [ ] Doble toque en una zona vacía del mapa acerca x2 centrado en ese punto; repetir hasta 4x y un doble toque más vuelve a 1x.
- [ ] Doble toque sobre una ciudad hace zoom y **no** registra la carta: `H.length` no varía y no aparece aviso.
- [ ] Con zoom > 1, arrastrar mueve el mapa; al intentar arrastrar más allá de un borde, el mapa se detiene en ese borde (no aparece espacio vacío fuera del mapa dentro de su contenedor).
- [ ] Arrastrar empezando sobre una ciudad no la registra: `H.length` no varía.
- [ ] Un toque simple sobre una ciudad del montón superior, con zoom 1x y con zoom 2x, la registra (aviso «<Ciudad> al descarte»).
- [ ] Ningún gesto sobre el mapa cambia el zoom de la página ni hace scroll de la página: `window.visualViewport.scale` sigue en 1 y `window.scrollY` no cambia durante un pellizco o un arrastre sobre el mapa.
- [ ] A 1x no hay ningún botón «Ver todo». Con zoom > 1 aparece el botón «Ver todo» (al menos 44x44 px); al pulsarlo el mapa vuelve a 1x completo y el botón desaparece.
- [ ] Cambiar a la pestaña Jugadores y volver no deja el mapa en un estado roto (se muestra a 1x o en el último encuadre, completo dentro de su contenedor).
- [ ] Fluidez: en DevTools, panel Rendimiento, grabar 5 s de arrastre y pellizco con CPU limitada a 4x: no aparecen tareas largas (> 50 ms) atribuibles al manejador de gestos, y el gesto no provoca `render()` completo de la vista (comprobable poniendo un `console.count` temporal o un punto de interrupción en `render`).
- [ ] Build, lint y tests pasan: `node --check` de cada `.js` y `node --test` terminan con código 0; sin errores en consola.
