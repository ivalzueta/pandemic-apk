# 01: Base visual: tokens, fuentes locales, cabecera y barra de pestañas

**What to build:** La app pasa a fondo oscuro «centro de control» en todas las pantallas a la vez: variables CSS con la paleta (apagado de lo agotado = #7A8C96), tipografía y radios de la spec (Decisiones de implementación, «Sistema visual» y «Tipografía»), fuentes Barlow Condensed (600/700), IBM Plex Mono (500) e IBM Plex Sans (400/500/600) descargadas de Google Fonts (autorizado por el usuario) en subconjunto latino woff2 a una carpeta propia del repo, con `@font-face` y `font-display: swap`, y el archivo de licencia OFL de cada familia. Las fuentes entran en la precaché del service worker y se sube `CACHE` (de `pandemic-v34` a `pandemic-v35`). Cabecera nueva (marca naranja de 38 px con icono de virus, «PANDEMIC», «Control de mazos», botón Deshacer de 44 px con nombre accesible) y barra inferior de 4 pestañas (Partida, Jugadores, Tablero, Mapa) con icono de trazo (reutilizando los símbolos del sprite existente; si falta alguno, se dibuja con trazo en el sprite; nunca emoji) y etiqueta, la activa en cian con barrita superior. Estilos base compartidos (paneles, botones primario naranja / secundario, chips en píldora, etiquetas mono en mayúsculas, `.num` condensado) listos para que los tickets de pantalla solo los apliquen. No cambia ninguna lógica, orden de pestañas ni arranque en Partida. Referencia: cabecera y barra de `diseno/Main.dc.html`.

**Blocked by:** None (can start immediately)

**Status:** ready-for-agent

- [ ] `node --test` pasa y `for f in logica.js mapa.js sw.js; do node --check $f; done` no da errores.
- [ ] `sw.js` tiene `CACHE = 'pandemic-v35'` y su lista de precaché incluye cada woff2 añadido; en el navegador, `(await caches.open('pandemic-v35')).keys()` lista las fuentes.
- [ ] Existe un archivo de licencia OFL por familia (3) junto a las fuentes; ningún `<link>` ni `@import` apunta a `fonts.googleapis.com` / `fonts.gstatic.com` (`grep -rn "googleapis\|gstatic" index.html sw.js` vacío).
- [ ] Con el servidor parado y la página recargada (sin red), `await document.fonts.ready; [...document.fonts].filter(f=>f.status==='loaded').map(f=>f.family+' '+f.weight)` incluye Barlow Condensed 600/700, IBM Plex Mono 500 e IBM Plex Sans 400/500/600.
- [ ] `getComputedStyle(document.body).backgroundColor` es `rgb(11, 18, 23)` (#0B1217).
- [ ] Cabecera: marca de 38×38 px naranja con icono de virus, textos «PANDEMIC» y «Control de mazos»; el botón Deshacer mide ≥ 44×44 px y tiene `aria-label` (o texto) «Deshacer»; `ACT.undo` sigue funcionando desde él.
- [ ] Barra inferior con 4 pestañas en orden Partida, Jugadores, Tablero, Mapa, cada una con icono SVG y etiqueta, ≥ 44 px de alto; la activa tiene color cian (#5CC8FF) y barrita superior; las demás, texto secundario. Al recargar, la activa es Partida.
- [ ] A 390×844, cabecera y barra coinciden visualmente con las de `diseno/Main.dc.html` (comparación lado a lado).
- [ ] Contraste ≥ 4.5:1 de los textos de cabecera y pestañas (inactivas incluidas) sobre su fondo.
- [ ] Todos los ganchos `data-*` del CONTEXTO siguen presentes (`[data-franja]`, `[data-marcador="tasa"]`, `[data-filtros]`, `[data-lista]`, `[data-pile]`…) y la prueba de humo (registrar infección, epidemia, deshacer) funciona.
- [ ] Ningún emoji en la interfaz; build (no hay), lint (no hay) y tests pasan.
