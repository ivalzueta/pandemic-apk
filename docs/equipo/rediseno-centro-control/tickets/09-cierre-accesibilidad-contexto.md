# 09: Cierre: auditoría de contraste y 44 px, compatibilidad y CONTEXTO

**What to build:** Repaso final de toda la app: contraste, tamaños táctiles, nombres accesibles, partidas guardadas antiguas y actualización de `docs/equipo/CONTEXTO.md` (estilo nuevo, fuentes locales, `CACHE` vigente, ganchos nuevos como la frase de riesgo o las marcas de ciudad). Sube `CACHE` otra vez si algún ticket añadió archivos cacheados tras el 01.

**Blocked by:** 02, 03, 04, 05, 06, 07, 08

**Status:** ready-for-agent

- [ ] Snippet en consola que recorre los botones visibles de las 4 pestañas y la hoja devuelve `[]` para los de alto o ancho < 44 px.
- [ ] Todos los botones sin texto visible tienen `aria-label` (consulta `[...document.querySelectorAll('button')].filter(b=>!b.textContent.trim()&&!b.getAttribute('aria-label'))` da `[]`).
- [ ] Contraste ≥ 4.5:1 de todos los textos, sin excepciones (incluido lo agotado en #7A8C96 sobre #0B1217 y #0E161C), medido con la herramienta del navegador o un script; `grep -n "4A5B66" index.html` no da resultados.
- [ ] Partidas A y B del CONTEXTO cargan y se juegan tras la actualización; los números (probabilidades, montones) son idénticos a los de `main` con el mismo estado.
- [ ] Sin conexión, la app carga con las fuentes (comprobación de `document.fonts` del ticket 01).
- [ ] `CONTEXTO.md` actualizado; `node --test` y `node --check` pasan; prueba de humo correcta.
