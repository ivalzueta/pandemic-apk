# 05: Preparación guiada en la pestaña Turno

**What to build:** Una partida nueva (arranque sin partida o tras «Nueva partida») se prepara entera desde Turno, con los pasos de la máquina del ticket 02, uno por pantalla y avanzando en cuanto se confirma cada uno:

1. **Jugadores:** selector 2 / 3 / 4 y un campo de nombre por jugador («Jugador 1», «Jugador 2»… como etiqueta), «Confirmar». Cambiar el número de jugadores solo cambia los campos (estado de vista, sin paso de Deshacer).
2. **Epidemias:** 4, 5 o 6 (con su dificultad, como en Jugadores).
3. **Modo:** Sin apuntar / Apuntando (con su descripción).
4. **Eventos:** ¿incluir las 5 cartas de evento? Sí / No.
5. **Resumen:** jugadores por nombre, epidemias, modo y eventos, con «Confirmar» para repartir.
6. **Mano inicial** de cada jugador, por su nombre («Mano de Ana · 3 cartas»): cartas por colores con filtro de un color (`B|Y|K|R|E|todos`, ámbito `turno`) y eventos aparte; se marcan exactamente las que tocan y «Confirmar» se activa con ese número; las de otras manos no aparecen. La selección en curso es estado de vista.
7. **Mazo de jugadores:** cuántos montones y cuántas cartas lleva cada uno (con su epidemia), indicando que los mayores van arriba; «Hecho» crea los montones.
8. **Infección inicial:** «Carta k de 9 · pon X cubos» con la lista de ciudades del mazo por nombre y filtro de color (ámbito `turno`, a «Todos» al empezar); una ciudad ya robada no aparece. Tras la novena, la guía abre el primer turno del primer jugador.

Cada respuesta es un paso de Deshacer. Los ganchos siguen los del ticket 03: `[data-guia][data-fase="preparacion"][data-paso="jugadores|epidemias|modo|eventos|resumen|mano|mazo|infeccionInicial"]`; respuestas `[data-a="guia"]` con `data-resp="epidemias|modo|eventos"` y `data-v`, `confirmar`, `hecho`, `ciudad`; selector de número `[data-a="guia"][data-resp="jugadores"][data-v="2|3|4"]`; cartas de la mano `[data-resp="mano"][data-id][aria-pressed]` en `[data-lista="guia-cartas"]`; montones `[data-plan-monton]` (uno por montón, texto con sus cartas); `[data-cubos]` (3, 2 o 1) y `[data-progreso][data-k][data-n="9"]`. La preparación de la pestaña Jugadores sigue funcionando como hoy.

**Blocked by:** 02, 03

**Status:** ready-for-agent

- [ ] `node --test` pasa y `node --check logica.js` sin errores.
- [ ] Con `S=fresh();H=[];save();render()` en Turno: `data-paso="jugadores"` con 4 `input[data-nombre]`; tras `[data-resp="jugadores"][data-v="3"]` hay 3, etiquetados «Jugador 1»…«Jugador 3».
- [ ] Recorrido completo (3 jugadores «Ana», «Bea», vacío; 6 epidemias; Apuntando; sin eventos): los pasos aparecen en el orden 1–8; el resumen muestra «Ana», «Bea», «Jugador 3», 6 epidemias, Apuntando y sin eventos; hay 3 pasos `mano` con los nombres en orden y «Confirmar» deshabilitado hasta marcar 3 cartas; no existe `[data-v="E"]` en el filtro de la mano.
- [ ] En la segunda mano no aparecen las cartas de la primera; tras las 3 manos, Jugadores (pestaña) muestra 9 cartas repartidas.
- [ ] Paso `mazo`: hay 6 `[data-plan-monton]` y sus cartas coinciden con «Montones resultantes» de la preparación de Jugadores para la misma configuración; tras «Hecho», Jugadores muestra 6 montones con el riesgo de epidemia y `[data-lista="pendientes"]` sin las 9 cartas repartidas.
- [ ] Infección inicial: `[data-cubos]` vale 3,3,3,2,2,2,1,1,1 en las cartas 1 a 9; cada ciudad tocada desaparece de la lista y sale en el descarte del Tablero; tras la novena, `data-fase="robo"`, `data-jugador="0"`, `[data-turno-de]` = «Ana».
- [ ] Partida guardada con infección apuntada y sin montones (p. ej. desde `fresh()` registrar 4 ciudades con `ACT.draw` en el Tablero y luego `S.guia` ausente: `delete S.guia; save()` y recargar): la preparación pide los pasos 1–7 y la infección inicial empieza en «Carta 5 de 9» con `[data-cubos]` = 2; tras 5 ciudades más, primer turno. Con 9 ya registradas, tras «Hecho» del mazo se va directo al primer turno y el descarte del Tablero no cambia.
- [ ] Durante la infección inicial, una ciudad registrada desde el Tablero cuenta: al volver a Turno, `[data-progreso][data-k]` ha subido 1.
- [ ] Mismo recorrido en Sin apuntar con 4 jugadores: cada mano pide 2 cartas (y, con 2 jugadores, 4) y el primer turno muestra «Sí / No».
- [ ] Deshacer: desde cada paso de la preparación (incluidas una mano y una carta de la infección inicial) `#undoBtn` devuelve el paso anterior con su pregunta y sus valores; tras el «Hecho» del mazo, Deshacer quita los montones.
- [ ] Con la pestaña Jugadores, el modo no se puede cambiar una vez creados los montones (regla vigente).
- [ ] Botones, campos, cartas y filas ≥ 44 px; contraste ≥ 4.5:1; textos en español y sin emojis.
- [ ] Build (no hay), lint (no hay) y tests pasan.
