# Tests de academia de Vero (D:\Vero\TEST oposiciones) — estado 2026-12-08

22 PDF de «Oposiciones Actur» SIN plantilla → respuestas de Claude contrastadas con el BOE.
- Texto: `node herramientas/parsear_academia.mjs "D:/Vero/TEST oposiciones"` → `<clave>.json` (quitar restos «TEST … (TÍTULO X)» pegados en enunciados/opciones al montar).
- Respuestas: `<clave>.resp.txt`, una línea por pregunta: `n|letra|explicación[|aviso]`.
- HECHOS (9): eaa-tp-1, eaa-tp-2, eaa-tii-1, eaa-tii-2, eaa-tv-1, eaa-tv-2, ce-intro, lpac-ti-1, lpac-ti-2.
- FALTAN (13): lpac-tii-1,2,4,5,6 · lpac-tiii-1,3 · lpac-tiv-1,2,4,5,6,7. Son preguntas muy literales: comprobar cada una con el texto consolidado de la Ley 39/2015 (BOE-A-2015-10565).
- Después: script montar → limpio/acad-*.json (op AUX, generada:true, nobarajar:true, etiqueta «Academia · respuesta de Claude»), construir_banco, subir CACHE en sw.js, publicar.
- Hecho 2026-12-09: selector «¿De qué oposición me examino?» en la portada (Todas/ITI/OM/TAI + casilla parte común, S.comun). Adrián NO quiere fechas ni cuenta atrás.
- Ojo: el repo es público → los tests de la academia quedarían visibles en GitHub. Avisar a Adrián.
