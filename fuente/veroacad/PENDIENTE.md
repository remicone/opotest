# Tests de academia de Vero (D:\Vero\TEST oposiciones) — estado 2026-12-09

22 PDF de «Oposiciones Actur» SIN plantilla → respuestas de Claude contrastadas con el BOE. TODOS HECHOS Y PUBLICADOS (435 preguntas, cache opotest-v27).
- Texto: `node herramientas/parsear_academia.mjs "D:/Vero/TEST oposiciones"` → `<clave>.json`. OJO: si se vuelve a parsear se pierden dos arreglos a mano de opciones con palabras desordenadas (lpac-tiv-6 p4 a/c, lpac-tiii-3 p18 b).
- Respuestas: `<clave>.resp.txt`, una línea por pregunta: `n|letra|explicación[|aviso]`.
- Montar: `node herramientas/montar_academia.mjs` → limpio/acad-*.json; luego construir_banco, subir CACHE en sw.js, publicar.
- Pantalla «🏫 Tests de academia» en la portada (solo perfiles con AUX, o sea Vero).
- Selector «¿De qué oposición me examino?» en la portada (Todas/ITI/OM/TAI + casilla parte común, S.comun). Adrián NO quiere fechas ni cuenta atrás.
- El repo es público: los tests de la academia se ven en GitHub (Adrián lo sabe y dijo que se subieran).
- Si Vero deja más PDF: añadir clave en parsear_academia.mjs, escribir su .resp.txt y montar.
