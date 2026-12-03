# Opotest

App de tests para estudiar oposiciones (Ayto. de Zaragoza), pensada para el móvil.

- `web/` → la app (se publica tal cual en GitHub Pages).
- `limpio/` → exámenes pasados a limpio con su respuesta oficial y explicación (uno por archivo).
- `fuente/` → texto extraído de los PDF originales y claves, para pasar exámenes a limpio.
- `herramientas/construir_banco.mjs` → junta `limpio/*.json` en `web/datos/banco.json`.

Para publicar cambios: `node herramientas/construir_banco.mjs`, commit y `git subtree push --prefix web origin gh-pages`.
