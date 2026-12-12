# Progreso: guía paso a paso

- Rama: `feat/guia-paso-a-paso` (sale de `feat/rediseno-centro-control`, commit 1bf1180). PR propio apilado sobre el PR 4.
- Fase: 3 (construir). Aprobación (a) dada el 2026-12-12 («Sí, adelante»).
- Simplificador: «en todos los tickets» (elección del usuario en rediseno-centro-control; se mantiene).
- Decisiones posteriores a la spec: «Hecho» en el paso 1 de la epidemia; lo apuntado en otras pestañas cuenta para el turno; partida con infección y sin montones sigue la preparación sin repetir la infección.

## Tickets
| # | Estado |
|---|---|
| 01 | hecho (revisor APROBADO, verificador PASA 18/18; 177 tests) |
| 02 | hecho (revisor APROBADO, verificador PASA; 194 tests) |
| 03 | en curso |
| 04 | pendiente |
| 05 | pendiente |
| 06 | pendiente |

## Mejoras pendientes (no bloqueantes)
- T01 (revisor): faltan tests de «Mazo agotado» a mitad de turno (1 carta robada y mazo vacío) y de mazo vaciado con la carta 2 que aún infecta (el comportamiento ya es correcto).
- T01 (revisor): `aplicarGuia` con respuesta inválida devuelve `clone(state)` sin normalizar (las válidas sí normalizan).
- T02 (revisor): guarda `|| S.pl.piles` en la rama `modo` de `aplicarGuia` nunca se cumple (inofensiva, sin test que la ejercite).
- T02 (revisor): paso `mano` con `dealt` parcial no múltiplo de la mano (partida guardada rara) desalinea las manos.
- T02 (revisor): restos en test/guia-preparacion.test.js (`nombresR`, `sinEpi`, `config.fix`); la partida simulada usa solo 3 jugadores y pocos Deshacer en el robo.
