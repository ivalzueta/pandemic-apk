# Progreso: tablero-original

- Rama: feat/tablero-original (repo local, sin remoto).
- Fase actual: 3 (construir).
- Aprobación (a): concedida por el usuario («Ok») para la spec y los 11 tickets.
- Simplificador: el usuario eligió «Sí, solo este ticket» en el 01 (se vuelve a preguntar en cada ticket). En el 01 no cambió nada. En el 02: «No, solo este ticket».
- Atribución de commits: `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.

## Tickets

| # | Estado | Notas |
|---|---|---|
| 01 | hecho | revisor APROBADO, verificador PASA |
| 02 | hecho | sin simplificador; revisor APROBADO, verificador PASA; 93 conexiones contrastadas con pandemic.graphml |
| 03 | en curso | |
| 04-11 | pendiente | |

## Mejoras no bloqueantes

- 01: index.html destructura `EVENTS` y `N_CITIES` de Logica sin usarlos.
- 01: `fresh` en index.html es solo un delegado; conviene un comentario que explique que se mantiene para la receta de consola.
- 01: `ACT.set`, `toggleEv`, `deal` y `resetPl` siguen mutando `S` directamente (fuera del alcance del ticket).
- 01: en test/logica.test.js, `S0bottom` es poco descriptivo; falta probar la no mutación de `drawInfection`/`removeFromGame` con carta ausente.
- 02: `CITIES`/`LINKS` de mapa.js se exportan mutables (un `Object.freeze` sería barato); `neighbors()` recorre las 93 conexiones en cada llamada; `RAW_LINKS` mezcla dos formas.

## Riesgos a vigilar

- 02 → 03/06/07: las posiciones son geográficas reales y hay 29 pares de ciudades a menos de 29 unidades (Nueva York–Washington 9.7, Londres–París 10.1, Osaka–Tokio 12). A 1x se solapan y a 4x pueden no llegar a 44 px. Si los criterios de 03/07 fallan por esto, se pueden estilizar las posiciones en mapa.js (el ticket 02 lo permite) sin romper sus tests. También queda un tercio del alto del lienzo sin ciudades (y entre 84 y 346 de 500).
