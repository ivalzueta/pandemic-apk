# 11: Funcionamiento sin conexión y revisión de derechos del arte

**Qué construir:** cierre de la feature. La app instalada o abierta sin conexión carga y funciona entera (mapa, registro, marcadores, epidemia, deshacer) desde la caché del service worker, sin pedir ningún recurso de red. Se revisa todo el arte nuevo (fondo, siluetas de continentes, símbolos de enfermedad, iconos, marcadores) para confirmar que es propio y no reproduce ilustraciones, tipografías ni logotipos del juego original, y se corrige lo que no cumpla. La prueba de humo completa pasa en los tres tamaños.

**Bloqueado por:** 10 (Diseño adaptable).

**Estado:** ready-for-agent

## Notas

- La revisión de arte queda registrada como una lista breve en la descripción del PR (pieza de arte → origen: «dibujado por el equipo» / «forma geométrica genérica»), no como archivo nuevo en el repo.
- Si algún archivo cacheado cambia en este ticket, subir `CACHE` otra vez.

## Criterios de aceptación

- [ ] `sw.js`: `FILES` contiene `'./'`, `'index.html'`, `'logica.js'`, `'mapa.js'`, `'manifest.webmanifest'`, `'icon-192.png'`, `'icon-512.png'`, y cada uno existe en la raíz del repo.
- [ ] `grep -nE "https?://" index.html logica.js mapa.js sw.js manifest.webmanifest` solo devuelve URLs de espacio de nombres (`http://www.w3.org/2000/svg` o similares), ninguna a recursos descargables. No hay `@import`, `@font-face` con `url(`, `<img` ni `<link rel="stylesheet"`.
- [ ] Sin conexión, a 375x812: cargar `http://localhost:48123` una vez con conexión, en DevTools → Application → Service Workers comprobar que el SW está activo, marcar «Offline» en Network y recargar: la app carga en Tablero con el mapa de 48 ciudades, y se puede registrar una ciudad, subir brotes, curar una enfermedad, lanzar una epidemia y deshacer, sin errores en consola.
- [ ] Con conexión, Network al recargar muestra solo peticiones a `localhost:48123`.
- [ ] Prueba de humo completa en 375x812, 812x375 y 1024x768 desde `S=fresh();H=[];save();render()`: registrar 3 ciudades tocando el mapa, lanzar Epidemia eligiendo una del fondo (la hoja indica «coloca 3 cubos» y el resumen muestra ciudad infectada, nueva tasa y cartas barajadas), comprobar que el mapa muestra 4 ciudades de nivel medio y la pista avanzó, deshacer y comprobar que mapa y pista vuelven atrás.
- [ ] La partida de la versión anterior (fragmento de las Notas del ticket 03) carga completa en Tablero, con 0 brotes y sin curas.
- [ ] La descripción del PR incluye la lista de revisión de arte con todas las piezas nuevas, y ninguna marcada como copiada o derivada del juego original; el título de la app y los textos no usan la tipografía ni el logotipo del juego.
- [ ] Build, lint y tests pasan: `node --check` de cada `.js` y `node --test` terminan con código 0.
