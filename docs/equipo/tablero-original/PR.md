# feat(tablero): pantalla Tablero con mapa y marcadores como en el juego de mesa

> Borrador. No hay remoto configurado: esta es la descripción del PR para cuando se publique la rama `feat/tablero-original`.

## Qué cambia

La app abre en una pestaña **Tablero** que reproduce el formato del tablero físico con arte propio:

- **Mapa del mundo** con las 48 ciudades y sus 93 conexiones. Tocar una ciudad registra su carta de infección; cada ciudad muestra su estado (mazo, descarte, eliminada) y un anillo con su probabilidad de salir.
- **Zoom** de 1x a 4x con pellizco y doble toque, desplazamiento arrastrando y botón «Ver todo». Desde 2x se ven nombres y porcentajes, y cada ciudad tiene un área táctil de al menos 44 px; el toque registra la ciudad más cercana.
- **Marcadores**: pista de tasa de infección (2, 2, 2, 3, 3, 4, 4), contador de brotes 0-8 con hoja de derrota, y curas de las cuatro enfermedades (sin cura / curada / erradicada) con hoja de victoria.
- **Estado de los mazos** bajo el mapa: tira de descarte (con Población resiliente) y estratos resumidos.
- **Diseño adaptable**: móvil vertical, móvil apaisado (mapa a la izquierda, marcadores a la derecha) y tableta. La PWA ya no fuerza la orientación vertical.
- **Sin conexión**: la app carga entera desde el service worker, que ahora revalida cada archivo para no mezclar versiones tras una actualización.
- Las reglas del juego viven en `logica.js` y `mapa.js`, con tests (`node --test`). Las partidas guardadas antes cargan con 0 brotes y sin curas.

## Cómo se ha probado

- `node --test`: 65 tests, 0 fallos. `node --check` de cada `.js`.
- Cada ticket pasó revisión de código y verificación en navegador (375x812, 812x375 y 1024x768) con evidencias en `docs/equipo/tablero-original/informes/`.

## Limitaciones conocidas

- Quien tenga instalada una versión intermedia de esta rama (caché v9 a v12) puede ver una carga en blanco al actualizar; la siguiente recarga lo arregla. Desde `main` (v2) no ocurre.
- En móvil apaisado (812x375) solo se ve la primera cura al cargar; las demás requieren desplazar la columna derecha.
- Pellizco, `visibilitychange` real y pulsación larga en Android no se han probado en un dispositivo táctil físico.

## Revisión de arte

Ninguna pieza está copiada ni derivada de ilustraciones, tipografías o logotipos del juego original.

| Pieza | Origen |
|---|---|
| Fondo / mar y retícula del mapa | forma geométrica genérica |
| Siluetas de continentes (`LAND`) | dibujado por el equipo (simplificado) |
| Lagos | dibujado por el equipo |
| Conexiones entre ciudades | forma geométrica genérica (líneas rectas) |
| Símbolos de enfermedad (gota, triángulo, rombo, estrella) | forma geométrica genérica |
| Iconos de la interfaz (`i-*`) | dibujado por el equipo |
| Marcadores de ciudad y anillos de probabilidad | forma geométrica genérica |
| Pista de tasa, brotes y marcadores de cura | forma geométrica genérica |
| Iconos de la PWA (`icon-192.png`, `icon-512.png`) | dibujado por el equipo (virus estilizado) |
| Tipografía | fuentes del sistema, sin archivos de fuente |
| Título: cabecera «PANDEMIC / CONTROL DE MAZOS», manifest «Pandemic · Control de mazos» | texto en fuente del sistema, sin logotipo |

🤖 Generated with [Claude Code](https://claude.com/claude-code)
