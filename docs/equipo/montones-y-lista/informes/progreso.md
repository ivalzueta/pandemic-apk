# Progreso: montones-y-lista

- Fase actual: 3. Aprobación (a) dada por el usuario («Sí, apruebo», 2026-12-08). Ticket 02 en curso.
- Rama: feat/montones-y-lista, creada desde feat/tablero-original (f4b36f4).
- Simplificador: «Sí, en todos los tickets» (respuesta del usuario en el ticket 01).
- Modelo y esfuerzo: los decide el jefe de proyecto por encargo.

| Ticket | Estado | Notas |
|---|---|---|
| 01 Lista de infección | hecho | simplificador sin cambios; revisor APROBADO; verificador PASA |
| 02 Registrar desde la lista | en curso | |
| 03 Modo de juego | pendiente | |
| 04 Montones en grande | pendiente | |
| 05 Cartas que quedan | pendiente | |
| 06 Robar eligiendo carta | pendiente | |
| 07 Diseño adaptable | pendiente | |
| 08 Cierre | pendiente | |
| 09 Prueba en tablet | pendiente | |

## Mejoras no bloqueantes

- 01 (revisor): `viewBoard` llama a `resumenEstratos` y a `listaInfeccion` y las empareja por índice (`resumen[j]`); hay dos `resumenEstratos` y dos `nextProb` por render. Mejor que `listaInfeccion` devuelva también `cartas` y `porColor` y quitar el emparejamiento. `listaInfeccion` depende del orden interno de `resumenEstratos` (`groups[length-1-j]`). `m` y `e` nombran el mismo montón. CONTEXTO dice «va por `pandemic-v13`» (lo actualiza el jefe de proyecto al cierre).
- 01 (verificador): a 375x812 la página mide 2313 px de alto con la lista completa; ningún nombre se corta (el nombre tiene 99 px). La plantilla de `viewBoard` es larga (simplificador: extraer `filaCarta` y `seccionMonton` si crece).

## Riesgos

- Entre 04 y 06, en Apuntando, Robar avanza sin pedir carta (estado intermedio aceptado).
- `normalize` pasa a tocar `pl`: proteger el caso de `pl` ausente.
