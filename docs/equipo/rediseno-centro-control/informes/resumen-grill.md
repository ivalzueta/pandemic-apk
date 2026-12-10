# Resumen del grill-me: rediseño «centro de control»

## Idea
Rediseñar la interfaz de la PWA Pandemic Tracker con un aspecto más profesional: estilo «centro de control» (sala de crisis epidemiológica), oscuro, con identidad propia y sin arte del juego original. El diseño de referencia lo aprobó el usuario en Claude Design (lienzo «Pandemic Tracker · Centro de control», https://claude.ai/artifact/7PsjnVWMi1e3GsFQb1vyK8). Copia de sus fuentes en `docs/equipo/rediseno-centro-control/diseno/*.dc.html`: Main (Partida), Jugadores, Tablero y Mapa, a 390×844.

## Sistema visual (del diseño)
- Fondo #0B1217; paneles #111B22 (borde #1C2A33), #16232C, #0E161C (barra inferior); líneas #22323D.
- Texto #E8EEF1, secundario #93A4AE, apagado #4A5B66 (solo para cosas agotadas), #C5D1D7 en chips.
- Enfermedades: Azul #4C8DFF, Amarillo #F5C33B, Negro #B4BEC8, Rojo #FF4D5E (Eventos: se mantiene el verde actual #3DDC97).
- Peligro / acción principal: naranja #FF6B3D con texto #1A0A04; tonos de peligro #FF8A66, #6B2F1E, #1E1310. Riesgo/probabilidad: ámbar #FFB23E. Seleccionado/foco: cian #5CC8FF. Bien/hecho: verde #3DDC97.
- Tipografía: Barlow Condensed (600/700) para números grandes, botones y cabeceras de montón; IBM Plex Mono 500 para etiquetas pequeñas en mayúsculas con espaciado; IBM Plex Sans (400/500/600) para el texto.
- Radios: tarjetas 14–18 px, botones 12–14 px, chips en píldora. Objetivos táctiles ≥ 44 px. Iconos SVG de trazo, nunca emoji.
- Cabecera: marca naranja 38 px con icono de virus, «PANDEMIC» + «Control de mazos», botón Deshacer 44 px.
- Barra inferior: 4 pestañas (Partida, Jugadores, Tablero, Mapa) con icono y etiqueta mono; la activa en cian con una barrita arriba.

## Decisiones
1. **Fuentes guardadas en la app**: descargar los .woff2 de Barlow Condensed (600, 700), IBM Plex Mono (500) e IBM Plex Sans (400, 500, 600), subconjunto latino, a una carpeta del repo (p. ej. `fonts/`), con `@font-face` y `font-display: swap`, y añadirlas al caché del service worker para que funcionen sin conexión. El usuario da permiso para esta descarga (desde Google Fonts). Incluir el archivo de licencia OFL de cada familia.
2. **Novedades que se implementan (las cuatro)**:
   - Partida: chips con la configuración (n.º de jugadores, dificultad con n.º de epidemias, modo) y marca «En curso» cuando hay partida; KPIs epidemias como «N/M», cartas de infección y cartas de jugador.
   - Jugadores (en partida): panel grande de riesgo «Epidemia en este turno» con %, barra, frase explicativa (p. ej. «Robas 2 de las 8 cartas que quedan en el montón 3.»), y dos datos: cartas en el mazo y «turnos de margen» (el dato de turnos que ya calcula la app). Montones con estado (agotado / actual resaltado en cian / pendiente) y leyenda. Nota informativa sobre el botón Epidemia.
   - Tablero: lista del mazo de infección con **todos** los montones; el de arriba resaltado (borde cian, cabecera «ARRIBA · N CARTAS», barra de porcentaje por ciudad); los intermedios con su porcentaje; «Mazo completo» al final. Ritmo de infección como pista de 7 casillas con la actual en naranja.
   - Mapa: cada ciudad marcada según dónde esté su carta (arriba del mazo, en el mazo, en el descarte), con leyenda, y la lista «Próximas infecciones» con las ciudades del montón de arriba y su porcentaje.
3. **Mapa**: se mantiene la geometría actual de `mapa.js` (continentes y rutas) pintada con el estilo nuevo; NO se usa la cuadrícula de puntos del lienzo.
4. **Resto de la interfaz** (hojas como «¿Qué carta salió?», modales, confirmaciones, preparación de partida en Jugadores, vista apaisada): mismo estilo nuevo, sin cambiar lo que hacen.
5. **Rama y PR nuevos**: `feat/rediseno-centro-control`, que sale de `feat/mapa-por-colores`. El PR 3 no se toca.

## Restricciones
- Sin cambios de lógica ni de reglas: probabilidades y estado de la partida no cambian; lo nuevo es presentación e información derivada de datos que ya existen.
- Se conservan todos los ganchos de prueba (`data-*`) y comportamientos documentados en `docs/equipo/CONTEXTO.md` (filtros de un color, sticky del Tablero, marcadores del mapa, apaisado, etc.), salvo que el ticket diga lo contrario.
- Sin contador de brotes (sigue eliminado).
- Funciona sin conexión; subir `CACHE` del service worker.
- Accesibilidad: contraste ≥ 4.5:1 en texto, botones reales, aria-label en botones de solo icono.
- Sin arte del juego original.

## Seams de prueba
- Lógica pura nueva (si hace falta: estado de cada ciudad arriba/mazo/descarte, frase del riesgo, turnos de margen) en `logica.js` con tests `node --test`.
- Interfaz: el verificador comprueba cada pantalla a 375×812, 390×844 y apaisado bajo, contra el diseño; fuentes cargadas sin conexión (`document.fonts.check`); ganchos existentes intactos; prueba de humo.

## Fuera de alcance
- Cambios de lógica o reglas.
- (No excluidos expresamente pero no pedidos: iconos de instalación de la app y animaciones nuevas. No se trabajan salvo que haga falta para la coherencia.)
