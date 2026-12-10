# Verificación final: rediseño «centro de control»

Rama `feat/rediseno-centro-control`, base `7d5ccb6`, HEAD `1822964`. Verificador en modo final (eq-verificador, sonnet). **Veredicto: PASA.**

## Comandos

| Comando | Resultado |
|---|---|
| `node --test` | 155/155 |
| `node --check logica.js mapa.js sw.js` | OK |
| Build, lint, typecheck | No existen en el proyecto |
| `git diff 7d5ccb6..HEAD -- logica.js` | Solo añade `proximasInfecciones` y `fraseRiesgo`; ninguna función existente cambia |
| `git diff 7d5ccb6..HEAD -- sw.js` | `CACHE` v34 → v35 y 4 fuentes en la lista |

## Criterios

Las 80 historias de la spec pasan, con evidencia en 375×812, 375×667, 390×844, 812×375 y 1024×768, con giro de pantalla y con las partidas guardadas A y B.

- **Auditoría automática:** recorre las 11 vistas en cada tamaño.
  - Contraste mínimo de texto: 4,71 (todo ≥ 4,5).
  - 0 botones por debajo de 44 px.
  - 0 botones sin nombre accesible.
  - Sin desbordamiento horizontal.
- **Sin conexión:** se cargan las 4 fuentes locales desde el service worker.
- **Partidas A y B:** dan los mismos números que con la base de la rama.
- **Prueba de humo completa:**
  - Preparar.
  - 3 epidemias con cambio de tasa.
  - Deshacer.
  - Eliminar una carta del descarte.
  - Robar una carta fuera del montón superior, con confirmación.
  - Nueva partida.

## Ajenos

Ninguno. El fallo conocido del CONTEXTO (Deshacer con el modal de Epidemia abierto) es anterior a esta rama: está igual en `7d5ccb6`. Con el dedo no se puede provocar.

## No verificable

- La tablet real del usuario (Xiaomi): solo se emuló a 1024×768.
- Toques con el dedo: se usaron `.click()` y `ACT.*` por CDP.
- El aspecto del `confirm` nativo: es un diálogo del navegador.

## Para validar con el usuario

1. **Frase con N=1:** «Robas la única carta que queda en el montón X.», al 100 %. A 375 px el título «Epidemia en este turno» ocupa dos líneas, y el texto dice «1 cartas» en vez de «1 carta».
2. **Etiquetas de los montones:**
   - «Salió»: píldora verde en el montón actual.
   - «Agotado»: píldora gris y panel apagado.
   - Un montón cuya epidemia ya salió pasa a «Agotado» cuando se vacía.

## Observaciones (no bloquean)

- **Tablero en apaisado bajo:** al llegar al final de la página, la columna de filtros sube y queda tapada en parte por la cabecera (−46 px).
- **Concordancia en el resultado de epidemia:** dice «1 carta barajada forman…», y en Jugadores aparece «1 cartas en el mazo».
- **Marcador de tasa:** con 0 epidemias muestra la casilla «2» (2 cartas por turno). Es correcto, aunque puede confundir.
- **Tablet a 1024×768, pestaña Mapa:** queda mucho espacio libre bajo «Próximas infecciones».
- **Mejorables de los tickets:** están en `progreso.md`.
  - Umbrales duplicados.
  - El color `#1B3240` sin token propio.
  - Iconos azul y rojo atenuados a ~2,7:1.
  - CSS sin uso.
  - Comentarios desfasados.

## Vueltas de corrección

| Ticket | Vueltas | Motivo |
|---|---|---|
| 01 | 1 | Desbordamiento en apaisado |
| 05 | 2 | Color de los iconos del filtro; filtros en columna en apaisado (mejora, no regresión) |
| 07 | 1 | Caso cruce: el usuario decidió incluir el montón siguiente |
| 08 | 1 | El aviso tapaba el dock de Jugadores; se había perdido el atenuado de los filtros |
| 02, 03, 04, 06, 09 | 0 | — |

Ningún encargo necesitó subir de modelo. eq-arquitecto se subió a esfuerzo medio en la fase 2.
