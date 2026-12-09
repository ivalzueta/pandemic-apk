# 07: Mapa: lista «Próximas infecciones»

**What to build:** Bajo el mapa, la lista «Próximas infecciones» con las ciudades que pueden salir en el próximo robo (p > 0: el montón superior y, si tiene menos cartas que la tasa, también el siguiente; enmienda aprobada por el usuario) y su porcentaje (de `Logica.listaInfeccion`), ordenadas por porcentaje descendente y luego por nombre, como máximo 8 filas y, si hay más, una línea «y N más»; respetando el filtro de color del Mapa; vacía con filtro: «Ninguna ciudad de este color arriba del mazo». Referencia: `diseno/Mapa.dc.html`.

**Blocked by:** 06 (misma vista `viewMapa` en `index.html`)

**Status:** done

- [x] Sin filtro, las filas son las primeras 8 de todas las cartas de `Logica.listaInfeccion(S.inf)` con `p > 0` (de cualquier montón) ordenadas por `p` descendente y luego por nombre (`localeCompare` en español), con sus porcentajes, en ese orden.
- [x] Con la partida recién empezada (montón superior = mazo completo, 48 cartas) se ven 8 filas y la línea «y 40 más»; con 8 o menos ciudades no aparece la línea «y N más».
- [x] Con filtro Rojo, solo aparecen las rojas con `p > 0`; si no hay, se ve «Ninguna ciudad de este color arriba del mazo».
- [x] Añadir la lista no rompe el encuadre: snippets de ciudades tapadas y fuera del mapa dan `[]` a 375×812 y apaisado bajo.
- [x] Caso cruce (montón superior con menos cartas que la tasa, p. ej. 1 carta y tasa 2): la lista incluye también las ciudades del montón siguiente con su `p`; con filtro de color cuenta las de ese color de ambos montones. Cubierto con tests en `logica.js`.
- [x] Contraste ≥ 4.5:1; `node --test` pasa; prueba de humo correcta.
