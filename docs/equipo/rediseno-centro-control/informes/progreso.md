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
