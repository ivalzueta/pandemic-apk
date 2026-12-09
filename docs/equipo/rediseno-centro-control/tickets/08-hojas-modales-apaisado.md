# 08: Hojas, modales, confirmaciones, avisos y apaisado bajo con el estilo nuevo

**What to build:** La hoja «¿Qué carta salió?», el modal de epidemia, los avisos (toast con Deshacer) y las confirmaciones (Población resiliente, ciudad fuera del superior, Nueva partida) adoptan el estilo nuevo sin cambiar lógica ni mensajes. La vista apaisada baja (`orientation:landscape` y `max-height:540px`) mantiene filtros a la izquierda y dock a la derecha con la estética nueva en las cuatro pestañas.

**Blocked by:** 01, 03, 05, 06 (repasa el apaisado de esas pantallas; mismo bloque CSS de `index.html`)

**Status:** ready-for-agent

- [ ] En Apuntando, Robar abre la hoja con `[data-filtros="hoja"]` (con `E`) entre la cabecera y `[data-lista="elegir"]`; vacíos «No quedan cartas de este color», «No quedan eventos» y «No quedan cartas por apuntar» como antes; `ACT.elegir(id)` funciona.
- [ ] Con la animación terminada, todos los botones de la hoja y del modal miden ≥ 44 px.
- [ ] Las confirmaciones siguen saltando (forzables con `window.confirm=()=>true`) en los mismos casos.
- [ ] En apaisado bajo (p. ej. 844×390) en Tablero y Mapa: filtros en columna a la izquierda, dock (Epidemia) a la derecha; `pegada()` y snippets del mapa siguen dando los resultados esperados; al girar se repinta el encuadre.
- [ ] Contraste ≥ 4.5:1 en hoja, modal y toast; botones de solo icono con nombre accesible.
- [ ] `node --test` pasa; prueba de humo correcta.
