# 02: Datos del mapa: posiciones de las 48 ciudades y conexiones del tablero

**Qué construir:** el módulo de datos del mapa, sin interfaz todavía: la posición de cada ciudad del juego base en coordenadas del mapa y la lista de conexiones del tablero original, con las del Pacífico marcadas como envolventes. Queda verificado con `node --test` y listo para que el ticket 03 lo dibuje.

**Bloqueado por:** 01 (Extraer la lógica del juego a un módulo puro con tests), porque los nombres e IDs de ciudad salen de su catálogo.

**Estado:** ready-for-agent

## Decisión de forma

- **Archivo `mapa.js` en la raíz, mismo patrón que `logica.js`** (script clásico; `module.exports` en Node, `globalThis.Mapa` en el navegador). Se carga en `index.html` antes del script en línea.
- Sistema de coordenadas fijo del mapa (por ejemplo, un `viewBox` de 1000x500 de proyección equirectangular aproximada). El ancho y alto se exportan junto a los datos para que los tests y el dibujo usen los mismos límites.
- Cada ciudad se identifica por su **nombre exacto del catálogo de `logica.js`** (o por su ID); no se duplica el color: se toma del catálogo.
- Cada conexión se declara **una sola vez** (`[a, b]` o `{a, b, wrap:true}`). El módulo ofrece una consulta de vecinos que la devuelve en ambos sentidos.
- Las conexiones son información de reglas del juego base. Lista de referencia (93 conexiones; las 3 marcadas con `*` son envolventes del Pacífico). El desarrollador debe contrastarla con el reglamento del juego base y avisar si encuentra una discrepancia:

```
Azul:  San Francisco–Tokio*, San Francisco–Manila*, San Francisco–Los Ángeles, San Francisco–Chicago,
       Chicago–Los Ángeles, Chicago–México, Chicago–Atlanta, Chicago–Montreal, Montreal–Nueva York,
       Montreal–Washington, Nueva York–Washington, Nueva York–Londres, Nueva York–Madrid,
       Washington–Atlanta, Washington–Miami, Atlanta–Miami, Londres–Madrid, Londres–París,
       Londres–Essen, Madrid–París, Madrid–Argel, Madrid–São Paulo, París–Argel, París–Milán,
       París–Essen, Essen–Milán, Essen–San Petersburgo, Milán–Estambul, San Petersburgo–Estambul,
       San Petersburgo–Moscú
Amarillo: Los Ángeles–México, Los Ángeles–Sídney*, México–Miami, México–Bogotá, México–Lima,
       Miami–Bogotá, Bogotá–Lima, Bogotá–Buenos Aires, Bogotá–São Paulo, Lima–Santiago,
       Buenos Aires–São Paulo, São Paulo–Lagos, Lagos–Kinsasa, Lagos–Jartum, Kinsasa–Jartum,
       Kinsasa–Johannesburgo, Johannesburgo–Jartum, Jartum–El Cairo
Negro: Argel–Estambul, Argel–El Cairo, El Cairo–Estambul, El Cairo–Bagdad, El Cairo–Riad,
       Estambul–Moscú, Estambul–Bagdad, Moscú–Teherán, Bagdad–Riad, Bagdad–Karachi, Bagdad–Teherán,
       Riad–Karachi, Teherán–Karachi, Teherán–Delhi, Karachi–Bombay, Karachi–Delhi, Bombay–Delhi,
       Bombay–Chennai, Delhi–Chennai, Delhi–Calcuta, Chennai–Calcuta, Chennai–Bangkok,
       Chennai–Yakarta, Calcuta–Bangkok, Calcuta–Hong Kong
Rojo:  Bangkok–Yakarta, Bangkok–Ho Chi Minh, Bangkok–Hong Kong, Yakarta–Ho Chi Minh, Yakarta–Sídney,
       Ho Chi Minh–Hong Kong, Ho Chi Minh–Manila, Hong Kong–Manila, Hong Kong–Taipéi,
       Hong Kong–Shanghái, Shanghái–Pekín, Shanghái–Seúl, Shanghái–Tokio, Shanghái–Taipéi,
       Pekín–Seúl, Seúl–Tokio, Tokio–Osaka, Osaka–Taipéi, Taipéi–Manila, Manila–Sídney
```

## Criterios de aceptación

- [ ] `node --check mapa.js` termina con código 0.
- [ ] `node --test` desde la raíz termina con código 0 y `fail 0`, e incluye tests de `mapa.js` que comprueban:
  - [ ] Hay exactamente 48 ciudades en el mapa y sus nombres son únicos.
  - [ ] El conjunto de ciudades del mapa coincide exactamente con las 48 ciudades (no eventos) del catálogo de `logica.js`.
  - [ ] Cada posición cae dentro de los límites del mapa (0 ≤ x ≤ ancho, 0 ≤ y ≤ alto).
  - [ ] No hay conexiones a ciudades inexistentes, ni de una ciudad consigo misma, ni duplicadas (A–B y B–A cuentan como la misma).
  - [ ] Simetría: para toda ciudad A y todo vecino B de A, A está entre los vecinos de B.
  - [ ] Cada ciudad tiene al menos una conexión.
  - [ ] Hay 93 conexiones y exactamente 3 envolventes: San Francisco–Tokio, San Francisco–Manila, Los Ángeles–Sídney.
  - [ ] Muestras de vecinos: Santiago solo tiene a Lima; Estambul tiene 6 vecinos; Hong Kong tiene 6 vecinos.
- [ ] Las posiciones son geográficamente coherentes: un test comprueba que todas las ciudades azules y amarillas de América tienen x menor que Londres y que Sídney tiene la y mayor (más al sur) de las ciudades rojas.
- [ ] `sw.js`: `FILES` incluye `'mapa.js'` y `CACHE` vale `'pandemic-v4'`.
- [ ] `index.html` carga `mapa.js` y al abrir `http://localhost:48123` a 375x812 la consola no muestra errores y la app funciona como tras el ticket 01 (registrar una carta y deshacer).
- [ ] Build, lint y tests pasan: `node --check` de cada `.js` y `node --test` terminan con código 0.
