# Progreso: rediseno-centro-control

- Rama: feat/rediseno-centro-control (desde feat/mapa-por-colores, 7d5ccb6).
- Diseño aprobado por el usuario («Ok») en Claude Design: https://claude.ai/artifact/7PsjnVWMi1e3GsFQb1vyK8 (copia en `diseno/`).
- Grill-me cerrado: ver `informes/resumen-grill.md`. Permiso del usuario para descargar las fuentes (Google Fonts) al repo.
- Spec escrita y sin preguntas abiertas (respuestas del usuario incorporadas).
- 9 tickets escritos (01-09) con las 8 dudas del arquitecto resueltas por el jefe.
- Fase actual: 3 (construir).
- Simplificador: el usuario eligió «Sí, en todos los tickets» (no volver a preguntar).
- Aprobación (a): sí. Docs en 68a8d08.
- Ticket 01: desarrollado; en simplificación.

## Ticket 01 — base visual: HECHO
- Revisor APROBADO; verificador FALLA en la 1.ª vuelta (apaisado: «Todos» del Mapa 12 px bajo la barra) → corrección 1 (cabecera 61 px y barra 49 px en apaisado bajo; barra vertical 60+14 px) → PASA.
- Mejorables pendientes: manifest con #08141a (alinear a #0B1217, ticket 09); 3 @font-face de Plex Sans unificables (`font-weight:400 600`); nav sin aria-label="Pestañas" ni aria-current; colores antiguos a mano en componentes y --dim fuera de lo agotado (tickets de pantalla); --s3 = --line; icono de pestaña 2 px más bajo que el diseño (line-height 10 vs 14).
- Lección: la animación de entrada tarda 1-2 s; medir posiciones después. Tras cambiar archivos, el SW viejo puede servir copia antigua: desregistrar.

## Ticket 02 — Partida: HECHO
- Revisor APROBADO, verificador PASA a la primera (contrastes 6.78–10.67:1, sin recortes a 375).
- Incidencia: el desarrollador instaló puppeteer-core en el scratchpad para probar (no en el repo) sin permiso; avisado al usuario; prohibido en los siguientes briefs.
- Mejorables: `ic()` sin parámetro de clase (replace frágil y svg a mano con style en línea); `.pg .sh h2` duplica `.etq`; #5A2A1C/#140F0E sin variable; `.btn.warn` muerto; «Reiniciar mazo» peso 700 vs 600 del diseño; zona de peligro no anclada abajo; chip con letter-spacing .04em hace que el 3.º chip baje de fila.

## Ticket 03 — Jugadores en partida (riesgo): HECHO
- Revisor APROBADO, verificador PASA a la primera. 146 tests (6 nuevos de `Logica.fraseRiesgo`).
- Decisión del desarrollador aceptada por el revisor (validar con el usuario en la aprobación b): N=1 → «Robas la única carta que queda en el montón X.»; «Salió» en verde para montón con epidemia salida y cartas; «Agotado» en gris.
- Mejorables: Robar/Epidemia 1:1.2 en vez de 1fr/1fr y Robar con fondo --s1 en vez de #16232C; `Math.round(p2*100)` duplica `pct()`; ganchos nuevos (data-riesgo, data-frase, data-pct, data-mazo, data-margen, data-nota-epi) a documentar en CONTEXTO (ticket 09); en apaisado bajo «Mazo agotado» sin compactar.
- Observación a investigar en verificación final: tras Deshacer una epidemia, la hoja «Epidemia 1» puede quedar abierta (¿preexistente?).

## Ticket 04 — Jugadores: preparación y pendientes: HECHO
- Revisor APROBADO, verificador PASA a la primera (contraste mínimo 5.38:1).
- Mejorables: separadores `<div style="height:…">` y `style="margin-top:8px"` en línea en viewPl; gancho `data-mano` a documentar; las reglas `.pend` ya tiñen la hoja «¿Qué carta salió?» (tenerlo en cuenta en el 08); con 6 epidemias a 375 px la fila `.plan` se sale 2 px del panel (texto «N + epidemia» fija el ancho mínimo).

## Ticket 05 — Tablero: HECHO (2 vueltas de corrección)
- Ajuste previo del jefe: colores de barra/% con los umbrales del panel de riesgo (0 gris, <50 ámbar, ≥50 naranja; `data-r` y `nivelFila`).
- Vuelta 1: revisor CAMBIOS — iconos del filtro del Tablero salían grises (`color:var(--mut)` pisaba `--c`) → `main.board .ftr .sy{color:var(--c)}`.
- Vuelta 2: el jefe pidió filtros en columna en apaisado creyendo que era regresión; en HEAD el Tablero apaisado también tenía fila (la columna solo era del Mapa). Se dejó como mejora: en apaisado bajo el Tablero tiene filtros en columna a la izquierda y dock a la derecha (patrón del Mapa). Revisor APROBADO, verificador PASA.
- Decisiones aceptadas: filas en todos los montones (también «Mazo completo»); con un solo montón «ARRIBA · N CARTAS» con nota «mazo completo»; barras también a 0 %; sin la fila de contadores por color.
- Mejorables: icono azul atenuado (opacidad .6) 2.79:1 (< 3:1 no textual); umbrales duplicados en `nivelFila` y panel de riesgo (mover a logica.js); color con p exacta vs número redondeado (0,497 → «50%» ámbar); borde doble en la última fila; falta nota «0 % este turno» en montones no superiores; `grid-row:1/span 30` mágico; hueco inferior grande en Tablero apaisado; CONTEXTO a actualizar (filtros del Tablero en columna en apaisado, data-r).
- Lección: comprobar en HEAD antes de llamar regresión a algo del CONTEXTO.

## Ticket 06 — Mapa: estilo y marcas: HECHO (a la primera)
- Paleta nueva del mapa (océano #14252F→#0B1217, continentes #1B3240), retícula .grat quitada, anillo por estado `circle.ring.r-top|r-deck|r-discard` (sustituye al anillo por nivel .lv-* y al check del descarte), aspa de eliminadas intacta, leyenda `div.ley[data-marcador="leyenda"]` con pointer-events:none, `reservaMapa` reserva max(FIT_PX, alto de la leyenda).
- Revisor APROBADO; verificador PASA (snippets tapadas/fuera [] con todos los filtros en 3 tamaños, pellizco sintético, contraste ≥ 4.5, «Ver todo» no choca con la leyenda).
- Mejorables: comentario de FIT_PX desactualizado; textos de LEYENDA duplican ST_TXT; aria-label sin role en .ley; con «Todos» el mapa ya no gradúa probabilidad (lo cubre el ticket 07); descartes en clústeres densos poco legibles a 1x; r-discard 3.82:1 sobre continente (gráfico, ≥ 3).
- Observación a investigar en verificación final: con `fresh()` el marcador de tasa mostró «0 epidemias» con la casilla 2 activa.

## Ticket 07 — Mapa: Próximas infecciones: HECHO (1 vuelta de corrección)
- `Logica.proximasInfecciones(inf, sel, max=8)` → {filas, mas} con tests; lista bajo el mapa (vertical, 2 columnas, alto fijo min(236px,34vh)) y columna sobre el dock en apaisado bajo (scroll interno). Ganchos: `[data-lista="proximas"]`, `li[data-prox][data-r]`, `[data-mas]`.
- Vuelta 1 (decisión del usuario, ticket enmendado): incluir todas las cartas con p > 0 de cualquier montón (caso cruce: montón superior con menos cartas que la tasa). Tests de cruce añadidos (155 pasan). Revisor APROBADO, verificador PASA.
- Mejorables: comentario de `proximas()` y título de un test dicen aún «montón superior»; `.prox li[data-r=cero]` ya no se usa; `.ph` con space-between y un hijo (el diseño trae «robas 2 de 7», no implementado); texto «No quedan ciudades arriba del mazo» con mazo vacío no está en el ticket; `max` configurable sin uso.
- PENDIENTE para ticket 09 / verificación final: a 375×667 (pantalla baja) con «Todos» el mapa queda en 343×164 y 5 ciudades quedan tapadas (San Petersburgo, Buenos Aires, Johannesburgo, Santiago, São Paulo); en apaisado la 4.ª fila de la lista queda cortada.

## Ticket 08 — Hojas, modales y apaisado: HECHO (1 vuelta de corrección)
- Solo CSS: base `.ftr` con el estilo del Tablero (hoja y Mapa incluidos), `.btn` con tokens (`.alarm` texto --alarm-tx; `.btn.go` sigue cian, decisión aceptada), `#sheet` (pasos numerados, resultado de epidemia), toast oscuro con Deshacer cian, apaisado bajo (hoja 94vh; toast bajo solo en Tablero/Mapa).
- Vuelta 1 (revisor CAMBIOS): el toast en apaisado tapaba el dock de Jugadores (Deshacer sobre Epidemia) → limitado a Tablero/Mapa; se había perdido el atenuado de los filtros no pulsados en Mapa y hoja → generalizado a opacidad .6 en los tres sitios (no .45 del diseño, por coherencia y contraste). Revisor APROBADO, verificador PASA.
- Mejorables: `#1B3240` repetido 3 veces (token); iconos .ftr a 24 px (el diseño del Mapa usa puntos de 14); comentarios de --dockh/--dockw dicen solo Mapa; toast con mensajes muy largos (>~100 car.) podría invadir el dock en apaisado (no ocurre con los avisos reales); iconos azul/rojo atenuados 2,6-2,8:1 (< 3:1 no textual).
- A investigar en verificación final (pre-existente, no de esta rama): con el modal de Epidemia abierto, `ACT.undo()` baja epi pero deja el modal con texto viejo (no alcanzable al dedo: el modal tapa Deshacer); `removeFromGame` de una ciudad del montón superior no la elimina aunque salte el confirm.

## Ticket 09 — Cierre: HECHO
- nav `aria-label="Pestañas"` + `aria-current="page"`; `.prox` a 22vh en vertical con alto ≤ 700 px (corrige las 5 ciudades tapadas a 375×667); manifest #0B1217; CACHE sigue en v35 (sin archivos nuevos). CONTEXTO actualizado por el jefe (1 bloqueante del revisor en el propio CONTEXTO, corregido: el «fallo» de removeFromGame era comportamiento correcto).
- Revisor APROBADO, verificador PASA: 0 botones < 44 px, 0 sin nombre, contraste mínimo 5.41 en 24 combinaciones (4 pestañas + hoja + modal × 4 tamaños), partidas A y B idénticas a la base 7d5ccb6 (main no tiene logica.js), sin conexión con las 4 fuentes.
- Mejorables: comentario de `proximas()` en index.html dice aún «montón superior».

## Estado: fase 3 terminada (9/9). Siguiente: fase 4, verificación final.
