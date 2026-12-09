# 07: Mapa: lista «Próximas infecciones»

**What to build:** Bajo el mapa, la lista «Próximas infecciones» con las ciudades del montón superior y su porcentaje (de `Logica.listaInfeccion`), ordenadas por porcentaje descendente y luego por nombre, como máximo 8 filas y, si hay más, una línea «y N más»; respetando el filtro de color del Mapa; vacía con filtro: «Ninguna ciudad de este color arriba del mazo». Referencia: `diseno/Mapa.dc.html`.

**Blocked by:** 06 (misma vista `viewMapa` en `index.html`)

**Status:** ready-for-agent

- [ ] Sin filtro, las filas son las primeras 8 de `Logica.listaInfeccion(S.inf)[0].cartas` ordenadas por `p` descendente y luego por nombre (`localeCompare` en español), con sus porcentajes, en ese orden.
- [ ] Con la partida recién empezada (montón superior = mazo completo, 48 cartas) se ven 8 filas y la línea «y 40 más»; con 8 o menos ciudades no aparece la línea «y N más».
- [ ] Con filtro Rojo, solo aparecen las rojas del montón superior; si no hay, se ve «Ninguna ciudad de este color arriba del mazo».
- [ ] Añadir la lista no rompe el encuadre: snippets de ciudades tapadas y fuera del mapa dan `[]` a 375×812 y apaisado bajo.
- [ ] Contraste ≥ 4.5:1; `node --test` pasa; prueba de humo correcta.
