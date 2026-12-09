// Saca la plantilla de los tests de academia de Vero con respuestas («… RESPUESTAS.pdf»):
// la opción correcta viene en NEGRITA. Escribe fuente/veroacad/<clave>.json con {titulo, archivo, preg:[{n,p,o,c}]}
// (texto con pdftotext, como parsear_academia; letra correcta con pdf.js mirando la fuente de cada opción).
// Uso: node herramientas/plantilla_academia.mjs "<carpeta con PDF>"
import fs from 'fs'; import path from 'path'; import { execFileSync } from 'child_process';
import { createRequire } from 'module'; import { pathToFileURL } from 'url';
const req = createRequire(path.resolve(import.meta.dirname, '../../.biblioteca/x.js'));
const pdfjs = await import(pathToFileURL(req.resolve('pdfjs-dist/legacy/build/pdf.mjs')).href);
const DIR = process.argv[2], OUT = path.resolve(import.meta.dirname, '../fuente/veroacad');
export const clave = f => f.replace(/ (PREGUNTAS|RESPUESTAS)\.pdf$/, '').replace(/^TEST /, '')
  .replace('ESTATUTO DE AUTONOMÍA DE ARAGÓN', 'eaa').replace('INTRODUCCIÓN A LA CONSTITUCIÓN Y ORDENAMIENTO JURÍDICO', 'ce-intro')
  .replace('TÍTULO PRELIMINAR', 'tp').replace(/TÍTULO /, 't').replace(/[()]/g, '').trim().toLowerCase().replace(/\s+/g, '-');
const Z = s => s.replace(/[\u200b\u00a0]/g, ' ');

function textoPreguntas(file, titulo) {
  const txt = Z(execFileSync('pdftotext', ['-enc', 'UTF-8', '-raw', file, '-'], { encoding: 'utf8' }));
  const lineas = txt.split(/\r?\n/).map(l => l.replace(/\s+/g, ' ').trim())
    .flatMap(l => l.replace(/ ([a-e])\. /g, '\n$1. ').replace(/ (\d{1,2})\. ?(?=[A-ZÁÉÍÓÚ¿«])/g, '\n$1. ').split('\n').map(x => x.trim()))
    .filter(l => l && !/^©/.test(l) && !/oposicionesactur/i.test(l) && !/^\d+$/.test(l) && !/^TEST [A-ZÁÉÍÓÚÑ ]+(\([^)]*\))?( \d+)?$/.test(l.replace(/\f/g, '').trim()));
  const preg = []; let cur = null, opt = null;
  for (let l of lineas) {
    l = l.replace(/\f/g, '').trim(); if (!l) continue;
    let m;
    if ((m = l.match(/^(\d{1,2})\.\s*(.*)$/)) && +m[1] === preg.length + 1) { cur = { n: m[1], p: m[2], o: [] }; preg.push(cur); opt = null; continue; }
    if (cur && (m = l.match(/^([a-e])\.\s*(.*)$/)) && m[1] === 'abcde'[cur.o.length]) { cur.o.push(m[2]); opt = true; continue; }
    if (!cur) continue;
    if (opt) cur.o[cur.o.length - 1] += ' ' + l; else cur.p += ' ' + l;
  }
  return preg;
}

async function negritas(file) {
  const pdf = await pdfjs.getDocument({ data: new Uint8Array(fs.readFileSync(file)), verbosity: 0 }).promise;
  const res = {}; let q = 0, esperada = 0;
  for (let n = 1; n <= pdf.numPages; n++) {
    const page = await pdf.getPage(n); const tc = await page.getTextContent(); await page.getOperatorList();
    const bold = {}; for (const it of tc.items) if (!(it.fontName in bold)) { let nm = ''; try { nm = page.commonObjs.get(it.fontName).name || '' } catch { } bold[it.fontName] = /bold|black|heavy|semibold|demi/i.test(nm); }
    // juntamos los trozos en palabras, conservando la fuente del primer trozo de cada palabra
    const toks = []; let acc = '', f = null;
    const push = () => { if (acc.trim()) toks.push([acc.trim(), f]); acc = ''; f = null; };
    for (const it of tc.items) { const s = Z(it.str); for (const ch of s) { if (/\s/.test(ch)) push(); else { if (!acc) f = it.fontName; acc += ch; } } if (it.hasEOL) push(); }
    push();
    for (let i = 0; i < toks.length; i++) {
      const [t, fn] = toks[i]; let m;
      if ((m = t.match(/^(\d{1,2})\.(?!\d)(.*)$/)) && +m[1] === q + 1 && /^[A-ZÁÉÍÓÚ¿«]/.test(m[2] || toks[i + 1]?.[0] || '')) { q++; esperada = 0; continue; }
      if (q && (m = t.match(/^([a-e])\.$/)) && 'abcde'.indexOf(m[1]) === esperada) {
        esperada++;
        const sig = toks[i + 1]?.[1];
        if (bold[fn] || bold[sig]) (res[q] ||= []).push('abcde'.indexOf(m[1]));
      }
    }
  }
  return res;
}

const solo = process.argv[3] ? new RegExp(process.argv[3], 'i') : null;
for (const f of fs.readdirSync(DIR).filter(f => / RESPUESTAS\.pdf$/.test(f) && (!solo || solo.test(f))).sort()) {
  const file = path.join(DIR, f), titulo = f.replace(/ RESPUESTAS\.pdf$/, '');
  const preg = textoPreguntas(file, titulo), neg = await negritas(file);
  const avisos = [];
  for (const q of preg) {
    const b = neg[+q.n] || [];
    if (b.length === 1) q.c = b[0]; else avisos.push(`${q.n}:${b.length ? b.map(i => 'abcde'[i]).join('') : 'ninguna'}`);
    if (q.o.length < 3 || q.o.length > 4) avisos.push(`${q.n}:${q.o.length}opc`);
  }
  const k = clave(f);
  fs.writeFileSync(path.join(OUT, k + '.json'), JSON.stringify({ titulo, archivo: f, preg }, null, 1));
  console.log(k.padEnd(14), String(preg.length).padStart(2), 'preg', preg.map(q => q.c >= 0 ? 'abcd'[q.c] : '?').join(''), avisos.length ? ' REVISAR ' + avisos.join(' ') : '');
}
