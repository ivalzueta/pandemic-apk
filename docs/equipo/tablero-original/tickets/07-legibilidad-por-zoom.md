# 07: Nombres y porcentajes al acercar, y áreas táctiles de 44 px

**Qué construir:** el mapa se lee según el zoom. A 1x cada ciudad muestra solo color y símbolo, anillo de probabilidad y estado. Al acercar aparecen su nombre en español y su porcentaje de probabilidad para el próximo turno. Con zoom, cada ciudad tiene un área táctil efectiva de al menos 44x44 px en pantalla, para no tocar la vecina por error.

**Bloqueado por:** 06 (Zoom y desplazamiento del mapa).

**Estado:** ready-for-agent

## Notas

- Umbral de aparición de etiquetas: a partir de 2x (decisión técnica; la spec solo dice «al acercar»).
- El tamaño de texto y de símbolo en pantalla debe mantenerse legible al acercar (contraescalar etiquetas para que no crezcan 4 veces).
- El área táctil puede ser un círculo transparente mayor que el dibujo; en zonas densas (Europa, sudeste asiático) a 1x puede quedar por debajo de 44 px, la spec solo lo exige con zoom.
- Porcentaje con el mismo redondeo que hoy (`Math.round(p*100)+'%'`). Ciudades en descarte o eliminadas no muestran porcentaje.

## Criterios de aceptación

- [ ] A 375x812 y zoom 1x: ninguna ciudad muestra nombre ni porcentaje (no hay texto visible dentro del mapa).
- [ ] A zoom 2x o más: cada ciudad visible en el encuadre muestra su nombre en español tal como en el catálogo (por ejemplo «Ho Chi Minh», «São Paulo», «Sídney») y, si está en el mazo, su porcentaje.
- [ ] Desde estado limpio, a 2x, Madrid muestra «4%»; tras registrar 3 ciudades y una epidemia, cada una de las 4 ciudades del montón superior, desplazando el mapa hasta ella, muestra «50%» y una ciudad del fondo no muestra porcentaje o muestra «0%».
- [ ] Al volver a 1x (doble toque a 4x o botón «Ver todo») las etiquetas desaparecen.
- [ ] A 2x, en consola, para cada elemento `[data-city]` visible el área táctil mide al menos 44 px de ancho y de alto en pantalla: `[...document.querySelectorAll('[data-city]')].map(e=>e.getBoundingClientRect()).every(r=>r.width>=44&&r.height>=44)` devuelve `true`. El elemento `[data-city]` incluye el área táctil (es el que recibe el toque).
- [ ] A 4x sobre Europa, tocar París registra París y no Londres ni Essen; tocar Essen registra Essen.
- [ ] A 4x sobre el sudeste asiático, tocar Hong Kong registra Hong Kong y no Taipéi ni Manila.
- [ ] Las etiquetas no tapan el símbolo de enfermedad ni el anillo de su propia ciudad.
- [ ] Build, lint y tests pasan: `node --check` de cada `.js` y `node --test` terminan con código 0; sin errores en consola.
