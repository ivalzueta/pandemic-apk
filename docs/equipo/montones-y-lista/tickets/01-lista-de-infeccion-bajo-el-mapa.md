# 01: Lista de infección bajo el mapa, por montones y con probabilidad

**Qué construir:** bajo el mapa, el bloque «Mazo de infección» deja de ser solo un resumen y lista todas las cartas que siguen en el mazo, agrupadas por montones de arriba abajo, empezando por el montón superior. Cada montón conserva su cabecera actual (nombre, número de cartas, desglose por color y el montón superior destacado) y debajo muestra sus cartas. Cada carta enseña el nombre de la ciudad, su color y el símbolo de su enfermedad, y su probabilidad de salir en el próximo robo con el mismo criterio de tres niveles que el mapa (alta, media, baja) más nula (0%). Las cartas del descarte y las eliminadas no salen en la lista; siguen en la tira de descarte. La lista se recalcula al registrar, lanzar una epidemia y deshacer. En este ticket la lista solo se lee: tocar una fila no hace nada todavía (llega en el ticket 02).

**Bloqueado por:** Ninguno (puede empezar ya).

**Estado:** ready-for-agent

## Notas

- Lógica nueva en `logica.js`, con tests: una función de lista de infección que, a partir de `inf`, devuelva los montones del superior al fondo, con los mismos nombres y el mismo orden que `resumenEstratos`, y por cada carta su ID, su color y su probabilidad. La probabilidad sale de `nextProb` (0 si la carta no está en su resultado); no se duplican reglas. Forma propuesta:

  ```js
  listaInfeccion(inf) // → [{ nombre, superior, cartas: [{ id, col, p }] }, ...]  (superior primero)
  ```

- Orden dentro de un montón: color (azul, amarillo, negro, rojo) y luego nombre. Como los IDs 0-47 ya están ordenados así, basta con ordenar por ID.
- Se **fusiona** el resumen de estratos con la lista: una sola sección por montón (cabecera actual + filas), no dos bloques. Se conserva `data-stratum` en cada sección y el estilo destacado del superior.
- El nivel de cada fila usa la misma función `probLevel` del mapa y se expone en `data-level` (`hi`, `mid`, `low`, `none`), igual que en las ciudades del mapa. El porcentaje usa el mismo formato que el resto de la app (`pct`, p. ej. «4%»).
- Ganchos para pruebas: contenedor `[data-lista="infeccion"]`; cada fila `[data-carta="<id>"]`.
- Con un montón de fondo de 44 cartas la lista es larga en móvil: valorar varias filas por línea desde ya. El ajuste fino de apaisado y tableta llega en el ticket 07.
- Subir `CACHE` en `sw.js` una versión (va por `pandemic-v13`).

## Criterios de aceptación

- [ ] `node --test` cubre la lista de infección: en `fresh()` devuelve un solo montón «Mazo completo» con 48 cartas, IDs 0..47 en orden y `p` = 2/48 en todas; tras robar 3 ciudades y una epidemia con una carta del fondo devuelve «Montón superior» (4 cartas, `p` = 0.5) y después «Fondo» (44 cartas, `p` = 0), en ese orden; tras robar 2 de esas 4, las 2 restantes tienen `p` = 1 (tope en 1); ninguna carta del descarte ni eliminada aparece; cada carta aparece una sola vez y la suma de cartas es igual al total del mazo; para toda carta `p` coincide con `nextProb` (o 0 si no está); dentro de cada montón los IDs van en orden creciente; con el mazo vacío devuelve `[]`; no muta la entrada.
- [ ] A 375x812, desde `S=fresh();H=[];save();render()`: `document.querySelectorAll('[data-lista="infeccion"] [data-carta]').length` devuelve 48; cada fila muestra el nombre de la ciudad, el símbolo de su enfermedad (un `use` con `href="#d-<color>"`) y el texto «4%».
- [ ] La lista está debajo del mapa: el `top` de `[data-lista="infeccion"]` es mayor que el `bottom` de `.map`.
- [ ] Registrar Atlanta, Chicago y Essen con `ACT.draw(0)`, `ACT.draw(1)`, `ACT.draw(2)` y lanzar Epidemia eligiendo una ciudad del fondo: la primera sección es «Montón superior · 4», destacada, con esas 4 cartas al «50%»; la siguiente es «Fondo · 44» con todas sus cartas al «0%» y aspecto distinto (nula). Ninguna de las 4 está en la tira de descarte.
- [ ] En ese estado, para cada fila, `data-level` es igual al `data-level` de `[data-city="<mismo id>"]` del mapa (en consola: `[...document.querySelectorAll('[data-carta]')].every(f=>f.dataset.level===document.querySelector('[data-city="'+f.dataset.carta+'"]').dataset.level)` devuelve `true`). Lo mismo en estado limpio (todas `low`).
- [ ] Registrar 2 de las 4 del montón superior: las 2 restantes muestran «100%» con el nivel alto; la cabecera dice «Montón superior · 2».
- [ ] Pulsar Deshacer: la lista vuelve a mostrar 4 cartas al «50%» en el montón superior, sin recargar.
- [ ] Dentro del «Fondo», el orden de las filas es azules, amarillas, negras y rojas, y dentro de cada color por nombre (los `data-carta` van en orden creciente).
- [ ] Cada cabecera de montón conserva el nombre, el número de cartas y el desglose por color; la suma de cartas de las cabeceras es igual al total «N cartas» del título del bloque.
- [ ] Con el mazo vacío (`S.inf.groups=[];save();render()`) se ve «El mazo está vacío», no hay filas `[data-carta]` y no hay errores en consola.
- [ ] El mapa, la pista de tasa, los brotes, las curas y la tira de descarte siguen igual: `document.querySelectorAll('[data-city]').length` devuelve 48 y tocar una carta de la tira pide la confirmación de Población resiliente.
- [ ] `sw.js` tiene `CACHE` una versión por encima del valor previo al ticket y `FILES` sin cambios.
- [ ] Build, lint y tests pasan: `for f in logica.js mapa.js sw.js; do node --check $f; done` y `node --test` terminan con código 0; sin errores en consola durante las pruebas.
