# 03: Pestaña Tablero con el mapa del mundo dibujado

**Qué construir:** la pestaña Infección pasa a llamarse **Tablero** y muestra arriba un mapa del mundo en SVG propio: fondo, siluetas simplificadas de los continentes, las 48 ciudades en su posición con el color y el símbolo de su enfermedad, y las conexiones del tablero, con las del Pacífico saliendo por un borde y entrando por el otro. La app arranca siempre en Tablero, también con partidas guardadas en la versión anterior con cualquier pestaña. En este ticket el mapa solo se ve (no se toca); el contenido actual de la pestaña (tasa, aviso de infección inicial, descarte, mazo por estratos) sigue debajo, sin cambios, para que la app siga siendo usable.

**Bloqueado por:** 02 (Datos del mapa).

**Estado:** ready-for-agent

## Notas

- Arte 100 % propio, en SVG en línea (o en el sprite `<symbol>` existente). Sin imágenes, fuentes ni recursos externos. Nada copiado del tablero original: solo su estructura (mapa central con ciudades y rutas).
- Un **símbolo propio por enfermedad** (B, Y, K, R) en el sprite, distinto en forma entre sí; se reutilizará en las curas (ticket 09).
- La conexión envolvente se dibuja como dos tramos: desde cada ciudad hasta el borde más cercano del mapa en la dirección del Pacífico.
- `load()` ignora el valor `tab` guardado; `save()` puede seguir escribiendo `tab` o dejar de hacerlo, pero la clave `pandemic-tracker-v1` no cambia.
- Partida guardada de la versión anterior para las pruebas (pegar en consola y recargar a mano):

```js
const all=[...Array(48).keys()];
localStorage.setItem('pandemic-tracker-v1', JSON.stringify({S:{inf:{groups:[all.slice(5),[0,1,2]],discard:[3],removed:[4],epi:1},pl:{players:4,epis:5,events:true,dealt:[],drawn:[],piles:null}},H:[],tab:'pl'}));
```

## Criterios de aceptación

- [ ] A 375x812, la barra inferior muestra tres pestañas: «Tablero», «Jugadores», «Partida». No existe ninguna con el texto «Infección».
- [ ] A 375x812, en Tablero se ve el mapa completo (sin recortes horizontales) por encima del resto del contenido, con siluetas de continentes reconocibles (América, Europa, África, Asia, Oceanía).
- [ ] Cada ciudad del mapa es un elemento con el atributo `data-city="<ID de carta>"`. En consola, `document.querySelectorAll('[data-city]').length` devuelve 48 y `new Set([...document.querySelectorAll('[data-city]')].map(e=>e.dataset.city)).size` devuelve 48. (Los tickets siguientes usan este atributo para las pruebas.)
- [ ] Cada ciudad del mapa muestra el color de su enfermedad y su símbolo; los cuatro símbolos son de forma distinta entre sí (comprobable con zoom del navegador o captura ampliada).
- [ ] Las conexiones visibles coinciden con `mapa.js`: comprobar visualmente Madrid–São Paulo, Argel–El Cairo, Hong Kong–Manila y que Santiago solo se une a Lima.
- [ ] San Francisco–Tokio, San Francisco–Manila y Los Ángeles–Sídney se dibujan como dos tramos que salen por los bordes izquierdo y derecho del mapa; ninguna línea cruza el mapa de lado a lado.
- [ ] Con la pestaña Partida activa, recargar la página: la app abre en Tablero.
- [ ] Cargar la partida de la versión anterior de las Notas (con `tab:'pl'`) y recargar: abre en Tablero, la tasa marca 1 epidemia, el descarte muestra 1 carta y «1 eliminada», y el montón superior lista 3 ciudades. La consola no muestra errores.
- [ ] El flujo actual sigue funcionando bajo el mapa: registrar una carta desde las fichas, lanzar una epidemia con el botón Epidemia del dock y deshacer con el botón de la cabecera.
- [ ] En la pestaña de red de DevTools, al recargar no hay peticiones a dominios distintos de `localhost:48123`.
- [ ] `grep -nE "https?://" index.html` solo devuelve el `xmlns` de SVG (si lo hay); ninguna URL a recursos externos.
- [ ] Build, lint y tests pasan: `node --check` de cada `.js` y `node --test` terminan con código 0.
