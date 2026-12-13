# Revisión de las preguntas redactadas por Claude (gen-*)

Adrián (13-12-2026): «no puede haber ni una pregunta mal». Las oficiales y las de academia no se tocan (su respuesta es la de la plantilla). Las que redactó Claude (`limpio/gen-*.json`, unas 1.600) se comprueban una por una contra la norma.

## Cómo se revisa cada pregunta
1. Leer enunciado, las opciones y la explicación `e`.
2. Buscar el texto oficial **vigente**: BOE consolidado, CTE, RITE, REBT y sus ITC, RIPCI, ordenanzas de Zaragoza (zaragoza.es), BOA… No basta con la memoria ni con academias o blogs.
3. Comprobar que:
   - la opción marcada (`c`) es correcta;
   - **ninguna otra** opción es también correcta o discutible;
   - el enunciado no es ambiguo;
   - la explicación es exacta (cifras, artículo y número de la norma).
4. Según el resultado:
   - **Bien**: añadirla a `fuente/verificadas/<bloque>.json` como `"gen-iti-4-13": "CTE DB-SI 3, apdo. 4, tabla 4.1"`, con la fuente concreta (norma, artículo o apartado).
   - **Mal o ambigua**: corregir la pregunta en `limpio/` (enunciado, opciones o `c`) y la `e`, y después verificarla. Si es una pregunta generada, sus opciones se barajan por id: `c` va en el orden de `limpio/`.
   - **No hay fuente oficial clara**: quitar la pregunta del bloque. Es mejor una pregunta menos que una dudosa.
5. Si la norma ha cambiado, la pregunta se actualiza a la versión vigente. No se deja con un aviso.

## Formato
`fuente/verificadas/<bloque>.json`: `{ "id": "fuente" }`. El build (`node herramientas/construir_banco.mjs`) falla si el id no existe. La app muestra «Nueva · comprobada con la norma» y «🔎 Comprobada con: …»; las demás salen como «Nueva · sin comprobar todavía».

## Fichas de teoría
Se revisan igual: cada dato de `fuente/teoria/<ficha>.md`, contra la norma. Ya está rehecha `incendios.md`; el orden de las demás está en `fuente/teoria/PENDIENTE.txt`.

## Problemas ya detectados (13-12-2026)
- Hay 14 preguntas generadas con la explicación muy pobre (solo «Art. N»): gen-aux-2-19, gen-aux-2-36, gen-aux-3-23, gen-aux-4-6, gen-aux-4-38, gen-aux-5-17, gen-aux-5-21, gen-aux-5-32, gen-comun-3-34, gen-comun-3-46, gen-comun-4-29, gen-comun-4-38, gen-comun-4-43, gen-comun-7-23.
- `estado-ue.md` cita la función pública de Aragón por el DL 1/1991 (Texto Refundido de la Ley de Ordenación de la Función Pública de Aragón). El nombre es correcto; falta comprobar si sigue vigente o si lo ha sustituido una ley aragonesa de función pública más reciente.
