# 01: Extraer la lógica del juego a un módulo puro con tests

**Qué construir:** prefactorización sin cambio visible. Las reglas que hoy viven en el script en línea de `index.html` (catálogo de cartas, probabilidades por estratos, robo de carta de infección, eliminación del juego, epidemia, planificación de montones de jugadores, probabilidad de epidemia en las próximas k cartas, robo de jugador) pasan a un módulo sin DOM que la interfaz consume y que se prueba con `node --test`. El jugador no nota nada: la app se comporta igual que antes.

**Bloqueado por:** ninguno (puede empezar ya).

**Estado:** ready-for-agent

## Decisión de forma (justificación)

- **Archivo `logica.js` en la raíz, script clásico (no ES module)**, cargado desde `index.html` con `<script src="logica.js"></script>` antes del script en línea. Al final del archivo: si existe `module` (Node) se exporta con `module.exports`; si no, se publica en `globalThis.Logica`.
  - Por qué script clásico: el script en línea seguirá siendo clásico, así que `S`, `ACT`, `fresh`, `save`, `render` siguen siendo globales y la receta de consola de CONTEXTO.md (`S=fresh();H=[];save();render()`, `ACT.draw(id)`) sigue funcionando. Un ES module las ocultaría.
  - Por qué no `.mjs`: evita depender del tipo MIME que sirva `python3 -m http.server` y no exige `package.json`; Node 26 carga un `.js` sin `package.json` como CommonJS con `require`.
- **Tests en `test/*.test.js`** con `node:test` y `node:assert/strict`, cargando el módulo con `require('../logica.js')`. Se ejecutan con `node --test` desde la raíz (el patrón por defecto de Node encuentra `test/**/*.js`).
- **Interfaz del módulo: funciones que reciben un estado y devuelven un estado nuevo sin mutar el de entrada**, más consultas puras. La interfaz llama, por ejemplo, `commit(()=>{ S = Logica.drawInfection(S, id); })`. El formato del estado (`{inf:{groups,discard,removed,epi}, pl:{...}}`) no cambia.
- El catálogo de cartas (IDs 0-47 ciudades ordenadas por color B, Y, K, R y por nombre con `localeCompare('es')`, 48-52 eventos) vive en `logica.js`, porque los IDs son parte del estado guardado. No se cambia el orden ni los nombres.

Interfaz mínima esperada (nombres orientativos, el desarrollador puede ajustarlos si mantiene la idea):

```
CITIES, N_CITIES, RATE, HAND, EVENTS
fresh()                         -> estado inicial
infectionRate(epi)              -> 2,2,2,3,3,4,4 (satura en la última casilla)
nextProb(inf)                   -> { [id]: probabilidad en el próximo turno }
drawInfection(state, id)        -> estado
removeFromGame(state, id)       -> estado (del descarte a eliminadas)
epidemic(state, idFondo|-1)     -> estado (marca montón de jugadores, baraja descarte encima, epi+1)
planPiles(plConfig)             -> { total, cards[] }
startPlayerDeck(state)          -> estado
currentPile(pl), remainingPlayerCards(pl), probEpidemic(pl, k)
drawPlayer(state, cardId|null)  -> estado
```

## Criterios de aceptación

- [ ] `node --check logica.js` termina con código 0.
- [ ] `node --test` desde la raíz del repo termina con código 0 y reporta `fail 0` y al menos un test por cada función de la interfaz.
- [ ] Hay tests que comprueban, como mínimo:
  - [ ] `fresh()` tiene 48 cartas en un único estrato, descarte y eliminadas vacíos, `epi` 0.
  - [ ] `nextProb` en estado inicial da 2/48 a cada una de las 48 ciudades.
  - [ ] Tras robar 3 ciudades y lanzar una epidemia con una ciudad del fondo, el montón superior tiene 4 cartas, cada una con probabilidad 0,5, y el resto 0 (no aparecen o valen 0).
  - [ ] `infectionRate` devuelve 2,2,2,3,3,4,4 para 0..6 epidemias y 4 para 7, 8 y 20.
  - [ ] `planPiles` con 4 jugadores, 5 epidemias y eventos da `total` 45 y montones `[9,9,9,9,9]`; con 2 jugadores, 4 epidemias y eventos da `total` 45 y `[11,11,11,12]`.
  - [ ] `probEpidemic` devuelve 0 si la epidemia del montón actual ya salió y no se cruza de montón en k cartas, y 1 si quedan k o menos cartas en un montón con la epidemia oculta.
  - [ ] Invariante: tras cualquier secuencia de robos, eliminaciones y epidemias de los tests, cartas en estratos + descarte + eliminadas = 48, sin IDs repetidos.
  - [ ] Ninguna función de acción muta el estado que recibe (se compara el JSON de entrada antes y después).
- [ ] `index.html` no contiene ya las funciones de reglas duplicadas (`nextProb`, `drawInf`, `applyEpidemicInf`, `planPiles`, `probEpi`, `drawPlayer`, `doEpidemic`): `grep -nE "function (nextProb|drawInf|applyEpidemicInf|planPiles|probEpi|drawPlayer|doEpidemic)\b" index.html` no devuelve nada.
- [ ] `sw.js`: `FILES` incluye `'logica.js'` y `CACHE` vale `'pandemic-v3'`.
- [ ] Prueba de humo en navegador a 375x812 (`python3 -m http.server 48123`, abrir `http://localhost:48123`): con `S=fresh();H=[];save();render()` en consola, registrar 3 ciudades tocando sus fichas, lanzar Epidemia eligiendo una ciudad del fondo, comprobar que el montón superior muestra 4 ciudades al 50 %, pulsar deshacer y comprobar que vuelve al estado previo a la epidemia. La consola no muestra errores en todo el recorrido.
- [ ] Pestaña Jugadores: «Preparar mazo y empezar» con 4 jugadores y 5 epidemias crea 5 montones de 10 cartas (9 + epidemia); «Robar» descuenta 1 del primero.
- [ ] Build, lint y tests pasan: no hay build ni linter en el proyecto; `node --check` de cada `.js` y `node --test` terminan con código 0.
