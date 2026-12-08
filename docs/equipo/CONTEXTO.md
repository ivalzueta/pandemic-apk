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
- El service worker (`sw.js`) va primero a la red, así que los cambios se ven al recargar. Si se cambian archivos cacheados, subir la versión de `CACHE`.

## Patrones del código

- Estado global `S` con `inf` (grupos del mazo de infección: `groups[0]` = fondo, el último = montón superior; `discard`, `removed`, `epi`) y `pl` (configuración y montones de jugadores). Historial de deshacer `H` con instantáneas JSON (`commit(fn)`).
- IDs de carta: 0-47 ciudades ordenadas por color (B, Y, K, R) y nombre; 48-52 eventos.
- Interfaz con cadenas de plantilla y delegación de eventos con `data-a` → `ACT[nombre]`.
- Estilo: fondo verde petróleo, tipografía condensada del sistema, iconos SVG propios en un sprite `<symbol>`. Sin emojis como iconos. Sin assets del juego original (derechos de autor).

## Lecciones

- (vacío)
