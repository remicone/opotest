// node herramientas/cortar_paginas.mjs <txt> <desde> <hasta> <salida-id> <clave-id>
// Copia a fuente/<salida-id>.txt las páginas indicadas de un volcado con «=== página N ===» y la clave del catálogo.
import fs from 'fs'; import path from 'path';
const R = path.resolve(import.meta.dirname, '..');
const [txt, a, b, out, clave] = process.argv.slice(2);
const partes = fs.readFileSync(txt, 'utf8').split(/(?==== página \d+ ===)/);
const sel = partes.filter(p => { const m = p.match(/=== página (\d+) ===/); return m && +m[1] >= +a && +m[1] <= +b; });
fs.writeFileSync(path.join(R, 'fuente', out + '.txt'), sel.join(''));
fs.copyFileSync(path.join(R, 'fuente', clave + '.clave.json'), path.join(R, 'fuente', out + '.clave.json'));
console.log(out, sel.length, 'páginas');
