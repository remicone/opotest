# Tests de academia de Vero (D:\Vero\TEST oposiciones) — estado 2026-12-09

42 tests de «Oposiciones Actur» (830 preguntas) PUBLICADOS (cache opotest-v28), todos CON PLANTILLA.
- Vero dejó los PDF «… RESPUESTAS.pdf»: la opción correcta va en NEGRITA (fuente Montserrat-Bold).
- Extraer: `node herramientas/plantilla_academia.mjs "D:/Vero/TEST oposiciones" [filtro]` → fuente/veroacad/<clave>.json con {preg:[{n,p,o,c}]}.
  Texto con `pdftotext -raw` (el modo normal desordenaba opciones justificadas); negrita con pdf.js (de ../.biblioteca). Avisa con REVISAR si una pregunta no tiene exactamente una negrita.
- Explicaciones: `<clave>.resp.txt` (`n|letra|explicación[|aviso]`), escritas por Claude con el BOE para los 22 primeros. Las 435 letras de Claude coincidieron TODAS con la plantilla.
  Los 20 tests nuevos (LPAC II-3, III-4, IV-3/8/9/10/11, V-1..4, TREBEP 1-5,7,9-11) solo llevan «Respuesta según la plantilla… Base: art. X». Pendiente opcional: escribir sus .resp.txt.
- Montar: `node herramientas/montar_academia.mjs` (manda la plantilla; avisa si Claude dijo otra letra) → construir_banco → subir CACHE en sw.js → publicar.
- Los PREGUNTAS.pdf (sin plantilla) y parsear_academia.mjs ya no hacen falta.
- Selector «¿De qué oposición me examino?» en la portada (Todas/ITI/OM/TAI + casilla parte común). Adrián NO quiere fechas ni cuenta atrás.
- El repo es público: los tests de la academia se ven en GitHub (Adrián lo sabe).
