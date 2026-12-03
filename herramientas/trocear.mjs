// Trocea el texto de un examen (fuente/NN.txt) en preguntas y opciones, y aplica la clave (fuente/NN.clave.json).
// Uso: node herramientas/trocear.mjs NN  -> borrador/NN.json (sin tema ni explicación) + resumen por pantalla
import fs from 'fs'; import path from 'path';
const R = path.resolve(import.meta.dirname, '..'), id = process.argv[2];
// arreglos puntuales de números de pregunta mal leídos por el OCR
const PARCHES = {
  '02': [[/^Lo Según el art\. 127/m, '14.- Según el art. 127'], [/^1\. De conformidad con el art\. 37/m, '11.- De conformidad con el art. 37']],
  '05': [[/^33= Se acurdo/m, '33.- De acuerdo'], [/^A3-- /m, '43.- ']],
};
const RUIDOSO = new Set(['11', '12']);
let txt = fs.readFileSync(path.join(R, 'fuente', id + '.txt'), 'utf8');
for (const [a, b] of PARCHES[id] || []) txt = txt.replace(a, b);
const clave = JSON.parse(fs.readFileSync(path.join(R, 'fuente', id + '.clave.json'), 'utf8'));
const lineas = txt.split(/\r?\n/).filter(l => !/^=== página/.test(l) && !/^\s*\d{1,2}\s*$/.test(l) && !/^PRIMERA PRUEBA|^SEGUNDA PRUEBA|^Página \d/i.test(l.trim()));
const preg = []; let q = null, op = null, reserva = false;
for (let l of lineas) {
  if (RUIDOSO.has(id)) {
    // escaneos con mucho ruido: quitar basura al principio, letras de opción mal leídas y basura final tras el punto
    l = l.replace(/^[\s\-—–.:;*!¡“”"'>_|,=+~^]+/, '').replace(/^\d\s+(?=\d{1,3}\s*[.-])/, '').replace(/^[€e]\)/, 'c)').replace(/^8\)/, 'a)').replace(/^[(]?([abc])[).]\s*[.)]?/, '$1) ');
    l = l.replace(/([.:?;])(\s+(?:[^\sA-Za-zÁÉÍÓÚáéíóúñÑ0-9]+|[A-Za-zÁÉÍÓÚ]{1,4}|\d{1,2}|0000\d+))+\s*$/, '$1');
  }
  l = l.replace(/\s+/g, ' ').trim().replace(/^Ls (Según)/, '4.- $1').replace(/^Cc\)/, 'c)').replace(/^[|!:]\s+(?=[a-d]\))/, '').replace(/^dy\)/, 'd)'); if (!l) continue;
  if (/PREGUNTAS DE RESERVA|^RESERVA/i.test(l)) { reserva = true; continue; }
  let m = l.match(/^[^\w(]{0,4}\s*(?:[a-zA-Z|]{1,2}\s+)?(R?\d{1,3})\s*(?:\.\s*[-–]+|\.(?=\s+[A-ZÁÉÍÓÚ¿¡])|[-–]+)\s*(.*)$/);
  if (m && !/^[a-d]\)/i.test(l) && (!q || q.o.length >= 2)) {
    let n = m[1]; if (reserva && !n.startsWith('R')) n = 'R' + n;
    q = { n, p: m[2], o: [] }; preg.push(q); op = null; continue;
  }
  m = l.match(/^[(]?([a-dA-D])[c]?\)\s*(.*)$/) || l.match(/^C([a-d])\)\s*(.*)$/) || (/^€\)/.test(l) ? [0, 'c', l.slice(2).trim()] : null);
  if (q && m) { q.o.push(m[2]); op = q.o.length - 1; continue; }
  if (!q) continue;
  if (op === null) q.p += ' ' + l; else q.o[op] += ' ' + l;
}
const out = preg.map(q => ({ ...q, c: clave.clave[q.n] ? 'ABCD'.indexOf(clave.clave[q.n]) : null }));
fs.writeFileSync(path.join(R, 'borrador', id + '.json'), JSON.stringify(out, null, 1));
for (const q of out) console.log(`${q.n}[${q.o.length}]${q.c === null ? '(ANULADA?)' : 'abcd'[q.c]} ${q.p}\n  ` + q.o.map((o, i) => 'abcd'[i] + ') ' + o).join('\n  '));
console.log('claves:', Object.keys(clave.clave).length, 'preguntas:', out.length);
