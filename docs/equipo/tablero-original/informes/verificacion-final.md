# Verificación final: feat/tablero-original

- **Fecha:** 2026-12-08
- **Commit verificado:** 5440baf
- **Verificador:** eq-verificador, modo final. **VEREDICTO: PASA**
- **Seguridad:** eq-seguridad, modo final, sobre `2c3609b..5440baf`. **VEREDICTO: SEGURO** (0 bloqueantes)

## Comandos

| Comando | Resultado |
|---|---|
| `for f in logica.js mapa.js sw.js; do node --check $f; done` | OK |
| `node --test` | 65 pass, 0 fail |
| `manifest.webmanifest` como JSON | válido, sin `orientation` |
| `grep -nE "https?://" index.html logica.js mapa.js sw.js manifest.webmanifest` | 0 coincidencias |
| `<img`, `@font-face`, `@import`, hojas de estilo externas | 0 coincidencias |
| `sw.js` | `CACHE='pandemic-v13'`; `FILES` con los 7 archivos, todos existentes y presentes en la caché del navegador |

## Recorrido de extremo a extremo (375x812, 812x375, 1024x768)

Todo con clics reales salvo los `confirm` (forzados con `window.confirm`):

- **Registro desde el mapa.**
  - Registrar tocando ciudades, con su aviso y Deshacer.
  - «Ya está en el descarte» y «eliminada del juego» sin cambiar el historial.
  - Confirmación al tocar una ciudad fuera del montón superior.
  - «Infección inicial · carta n de 9».
- **Población resiliente** desde la tira de descarte.
- **Zoom.**
  - Doble toque 2x → 4x → 1x y «Ver todo».
  - Nombres y % desde 2x; áreas táctiles de 46 px a 4x, con París y Essen bien distinguidas.
  - Arrastre limitado al borde, sin registrar ninguna carta.
- **Epidemia completa:** «Coloca 3 cubos», 4 cartas barajadas, 4 ciudades de nivel medio y la pista avanza. Deshacer lo revierte.
- **Brotes y curas.**
  - Brotes 0–8 con la hoja Derrota, que vuelve a salir al subir de nuevo a 8 y nunca al deshacer.
  - Curas en sus tres estados, con la hoja Victoria al curar la cuarta.
- **Pestañas Jugadores y Partida.** Preparar, Robar, Reiniciar mazo y Nueva partida.
- **Persistencia y arranque.** Al recargar se conserva la partida y la app siempre arranca en Tablero.
- **Partida de la versión anterior:** carga completa, con 0 brotes y sin curas.
- **Diseño adaptable.**
  - Apaisado: mapa a la izquierda y marcadores a la derecha.
  - Tableta: mapa al 96 % del ancho.
  - Todos los botones de al menos 44 px y sin scroll horizontal.
  - Los giros de pantalla conservan el estado.
- **Sin conexión:** con el servidor parado, la app carga con las 48 ciudades y se puede registrar y deshacer.

## Criterios por ticket

| Ticket | Resultado |
|---|---|
| 01 Lógica pura | PASA |
| 02 Datos del mapa | PASA |
| 03 Pestaña Tablero | PASA |
| 04 Registrar en el mapa | PASA |
| 05 Estado de los mazos | PASA (salvo mazo vacío, NO VERIFICABLE) |
| 06 Zoom y desplazamiento | PASA (salvo pellizco y fluidez con CPU limitada, NO VERIFICABLES) |
| 07 Legibilidad por zoom | PASA |
| 08 Tasa y brotes | PASA |
| 09 Curas | PASA |
| 10 Diseño adaptable | PASA |
| 11 Sin conexión y arte | PASA; la lista de arte está en `PR.md` |

## FALLAS

Ninguna.

## AJENOS

Ninguno.

## NO VERIFICABLE

- **Pellizco con dos dedos** y **fluidez en un móvil real o con CPU limitada** (historia 80): el entorno de prueba no lo permite.
- **Mazo de infección vacío** (historia 46): no se forzó.
- **Instalación como PWA** en un móvil real y los saltos de `dvh` al ocultarse la barra del navegador.

## Seguridad

- **Sin bloqueantes.**
- **Sin superficie externa:** no hay dependencias, URLs externas, `eval` ni código ofuscado.
- **Saneado del estado guardado:** los valores nuevos del tablero (brotes y curas) pasan por `normalize`. Comprobado en el navegador: un `cures.B="<b>x</b>"` y un `outbreaks="9"` manipulados se muestran como «Sin cura» y 0 brotes, sin interpretar HTML.
- **Mejorables:**
  - `inf` y `pl` no se validan al cargar. Un localStorage manipulado podría inyectar texto en `epi` o bloquear la app con ids inexistentes. Ya pasaba antes de la rama y solo es explotable con acceso previo al origen.
  - `load()` no rellena las partes que falten. Comprobado: con `{"S":{}}` la app queda en blanco (`Cannot read properties of undefined (reading 'groups')`).
  - El service worker guarda en caché respuestas de error y de otros orígenes.
  - No hay Content-Security-Policy.

## Observaciones de diseño (no bloquean)

- **Apaisado (812x375):** al cargar solo se ve la cura azul; las demás requieren desplazar. Al final del desplazamiento el mapa pasa bajo la cabecera.
- **Tableta (1024x768):** el dock de Epidemia tapa la fila de brotes al cargar, y la pista y las curas quedan estiradas.
- **Brotes y avisos:** los 8 círculos de brotes son pequeños, y el aviso «… al descarte / Deshacer» queda por encima de la hoja de Epidemia.
- **Zoom a 4x:** el doble toque en el borde del Pacífico puede dejar un encuadre casi vacío. «Ver todo» lo arregla.
- **Actualización desde una versión intermedia:** quien venga de una versión con caché v9–v12 de esta rama puede ver una carga en blanco una vez; la siguiente recarga lo arregla.

El resto de mejoras no bloqueantes, ticket a ticket, está en `progreso.md`.
