# Contexto del proyecto: Pandemic Tracker

PWA de un solo archivo (`index.html` con CSS y JS en línea) para seguir los mazos del juego de mesa Pandemic (juego base). Sin build, sin dependencias, sin package.json. En español.

## Comandos

- **Instalar / build / lint / typecheck:** no hay. El proyecto es HTML+JS estático.
- **Tests:** `node --test` desde la raíz (Node v26, sin dependencias). Tests en `test/*.test.js`; `logica.js` y `mapa.js` son scripts clásicos con `module.exports` en Node y `globalThis.Logica` / `globalThis.Mapa` en el navegador.
- **Comprobación de sintaxis:** `for f in logica.js mapa.js sw.js; do node --check $f; done`.
- **Vista previa:** `python3 -m http.server 48123` en la raíz del repo y abrir `http://localhost:48123`. En el panel de navegador de Claude: configuración `pandemic` de `.claude/launch.json` (puerto 48123). El puerto 8765 está ocupado por otro proceso de la máquina: no usarlo.
- **Prueba de humo:** abrir la página, registrar cartas de infección, lanzar una epidemia, deshacer.

## Ajenos autorizados

- `.claude/` (configuración local del entorno; está en `.gitignore`).

## Fallos conocidos preexistentes

- Ninguno registrado.

## Cómo probar la interfaz

- Probar a tamaño móvil (375x812): es una app para el teléfono.
- El estado se guarda en `localStorage` con la clave `pandemic-tracker-v1` (`{S, H, tab}`). Para empezar limpio desde la consola: `S=fresh();H=[];save();render()`. **No** recargar la página desde un script en mitad de una prueba.
- Desde el ticket 03 la pestaña principal es `board` (Tablero) y la app ya no guarda la pestaña: siempre arranca en Tablero. Cada ciudad del mapa es un `[data-city="<id>"]`.
- Funciones globales útiles en la consola: `ACT.draw(id)`, `ACT.epiPick(id)`, `ACT.start()`, `ACT.pdraw()`, `ACT.undo()`.
- El service worker (`sw.js`) va primero a la red (con `cache:'no-cache'`), así que los cambios se ven al recargar. Si se cambian archivos cacheados, subir la versión de `CACHE` (va por `pandemic-v13`).
- Si la app sale en blanco con `Logica.X is not a function` tras actualizar, es la mezcla de versiones de un SW antiguo (v9–v12): recargar una vez más, o desregistrar el SW y borrar `caches` desde la consola.
- En el mapa, un toque simple registra ~300 ms después (espera de doble toque); el `click` global ignora clics con `detail>0` dentro del svg. En pruebas, esperar más de 400 ms o usar `ACT.draw(id)`.
- Sin conexión en el panel: `preview_stop` del servidor y recargar (el SW sirve desde caché); luego volver a arrancarlo.
- Los `confirm` (Población resiliente, ciudad fuera del superior, Nueva partida) se fuerzan con `window.confirm=()=>true`.

## Patrones del código

- Lógica pura en `logica.js` (reglas, `normalize`, brotes, curas, tasa) y datos y geometría del mapa en `mapa.js` (ciudades, conexiones, encuadre, toque más cercano). Todo lo nuevo que sea cálculo va ahí con su test; `index.html` solo pinta y conecta eventos.
- El encuadre del mapa (`VIEW`) vive fuera de `S`; los gestos llaman a `setView`, nunca a `render()`.
- Estado global `S` con `inf` (grupos del mazo de infección: `groups[0]` = fondo, el último = montón superior; `discard`, `removed`, `epi`) `pl` (configuración y montones de jugadores) y `board` (`outbreaks` 0–8, `cures` B/Y/K/R con `none|cured|eradicated`). `normalize` se aplica en `load()` y `undo()`. Historial de deshacer `H` con instantáneas JSON (`commit(fn)`).
- IDs de carta: 0-47 ciudades ordenadas por color (B, Y, K, R) y nombre; 48-52 eventos.
- Interfaz con cadenas de plantilla y delegación de eventos con `data-a` → `ACT[nombre]`.
- Estilo: fondo verde petróleo, tipografía condensada del sistema, iconos SVG propios en un sprite `<symbol>`. Sin emojis como iconos. Sin assets del juego original (derechos de autor).

## Lecciones

- **Caché del SW y del navegador:** con `python -m http.server` (sin `Cache-Control`) el navegador servía copias viejas y mezclaba `index.html` nuevo con `logica.js` viejo. Se resolvió con `cache:'reload'` en la precaché y `cache:'no-cache'` en el fetch (ticket 11). En pruebas, comprobar `caches.keys()` y el controlador antes de dar por buena una carga.
- **Gestos:** un dedo perdido (sin `pointerup`) bloqueaba todos los toques; hacen falta `resetGesture` en `visibilitychange`/`blur`, purga de punteros antiguos y vaciar el toque pendiente antes de cualquier otra acción (ticket 06).
- **Al girar la pantalla** hay que repintar el encuadre (escala de etiquetas y áreas táctiles), no solo el layout CSS (ticket 10).
- **El clasificador de permisos** bloqueó una vez el commit de `eq-release`; se resolvió preguntando al usuario y commiteando desde la sesión principal.
- `load()` solo sanea `board`: una partida manipulada con `S` incompleto deja la app en blanco (mejora pendiente).
