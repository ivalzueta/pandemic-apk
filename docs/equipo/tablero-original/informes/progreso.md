# Progreso: tablero-original

- Rama: feat/tablero-original (repo local, sin remoto).
- Fase actual: 3 (construir).
- Aprobación (a): concedida por el usuario («Ok») para la spec y los 11 tickets.
- Simplificador: el usuario eligió «Sí, solo este ticket» en el 01 (se vuelve a preguntar en cada ticket). En el 01 no cambió nada.
- Atribución de commits: `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.

## Tickets

| # | Estado | Notas |
|---|---|---|
| 01 | hecho | revisor APROBADO, verificador PASA |
| 02 | en curso | |
| 03-11 | pendiente | |

## Mejoras no bloqueantes

- 01: index.html destructura `EVENTS` y `N_CITIES` de Logica sin usarlos.
- 01: `fresh` en index.html es solo un delegado; conviene un comentario que explique que se mantiene para la receta de consola.
- 01: `ACT.set`, `toggleEv`, `deal` y `resetPl` siguen mutando `S` directamente (fuera del alcance del ticket).
- 01: en test/logica.test.js, `S0bottom` es poco descriptivo; falta probar la no mutación de `drawInfection`/`removeFromGame` con carta ausente.
