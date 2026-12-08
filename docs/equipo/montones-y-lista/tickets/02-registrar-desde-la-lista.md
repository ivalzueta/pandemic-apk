# 02: Registrar una carta de infección tocándola en la lista

**Qué construir:** tocar una carta de la lista de infección la registra exactamente igual que tocarla en el mapa: si está en el montón superior se registra directamente; si está más abajo pide la misma confirmación; aparece el mismo aviso con «Deshacer»; el aviso de infección inicial (carta n de 9) sigue contando. Registrar desde la lista no mueve ni cambia el zoom del mapa, y la lista no da saltos bajo el dedo al cambiar de tamaño.

**Bloqueado por:** 01 (Lista de infección bajo el mapa).

**Estado:** ready-for-agent

## Notas

- Cada fila es un botón con `data-a="draw" data-id="<id>"`, de modo que la delegación de eventos invoca el mismo `ACT.draw` que el mapa. Nada de lógica copiada: el aviso, el Deshacer, la confirmación fuera del superior y el bloqueo en descarte o eliminada (sin `commit`, sin paso en `H`) son los del mapa.
- La lista no contiene cartas en descarte ni eliminadas, así que el bloqueo solo se alcanza por el mapa o la consola; se verifica que la acción compartida lo sigue haciendo.
- Fila con al menos 44 px de alto.
- Estabilidad: `render()` reescribe `#app`; tras registrar desde la lista, la cabecera del montón tocado no debe moverse en pantalla aunque cambie lo que hay encima (p. ej. desaparece el aviso de infección inicial tras la carta 9 o la tira de descarte deja de estar vacía). Una forma: medir la posición del montón antes de pintar y compensar `scrollY` después.
- El encuadre del mapa (`VIEW`) no se toca: no se llama a `setView` desde este flujo.
- Subir `CACHE` en `sw.js` una versión.

## Criterios de aceptación

- [ ] A 375x812, desde `S=fresh();H=[];save();render()`: desplazar hasta la lista y tocar la fila de Atlanta: se registra sin confirmación, aparece el aviso «Atlanta al descarte» con botón «Deshacer», Atlanta sale de la lista (47 filas), aparece en la tira de descarte, su ciudad en el mapa queda como descarte y `H.length` vale 1.
- [ ] Pulsar «Deshacer» en el aviso: Atlanta vuelve a la lista, a su posición por color y nombre, y `H.length` vale 0.
- [ ] Tras tocar 1 fila, el aviso de preparación dice «Infección inicial · carta 2 de 9» y «coloca 3 cubos»; tras tocar 6, «carta 7 de 9» y «coloca 1 cubo».
- [ ] Con 3 cartas registradas y una epidemia, tocar una fila del «Fondo» abre la confirmación «… no debería salir todavía (no está en el montón superior). ¿Registrarla igualmente?»; al cancelar no cambia nada y `H.length` no varía; al aceptar se registra y aparece el aviso con «Deshacer».
- [ ] Tocar una fila del montón superior en ese estado la registra sin confirmación.
- [ ] La acción es la misma que la del mapa: con una carta en el descarte, `const n=H.length; ACT.draw(<id>)` muestra «<Ciudad> ya está en el descarte» y `H.length===n`; con una eliminada muestra «<Ciudad> está eliminada del juego» y `H.length===n`.
- [ ] Acercar el mapa a 2x y desplazarlo; guardar `const v=JSON.stringify(VIEW)`; tocar una fila de la lista: `JSON.stringify(VIEW)===v` devuelve `true` y el mapa se ve igual.
- [ ] Estabilidad: desde estado limpio, desplazar hasta la lista y tocar 9 filas seguidas del montón superior, midiendo antes y después de cada toque `document.querySelector('[data-stratum]').getBoundingClientRect().top`: la diferencia es como mucho 2 px en cada toque, también en el noveno (cuando desaparece el aviso de infección inicial) y en el primero (cuando la tira de descarte deja de estar vacía).
- [ ] Todas las filas miden al menos 44 px de alto: `[...document.querySelectorAll('[data-carta]')].every(f=>f.getBoundingClientRect().height>=44)` devuelve `true`.
- [ ] Con teclado: tabular hasta una fila y pulsar Intro la registra igual.
- [ ] `sw.js` tiene `CACHE` una versión por encima del valor previo al ticket y `FILES` sin cambios.
- [ ] Build, lint y tests pasan: `for f in logica.js mapa.js sw.js; do node --check $f; done` y `node --test` terminan con código 0; sin errores en consola durante las pruebas.
