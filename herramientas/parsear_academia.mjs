// Lee los tests de academia de Vero (PDF con capa de texto, sin plantilla) → fuente/veroacad/<clave>.json con {titulo, preg:[{n,p,o}]}
// Uso: node herramientas/parsear_academia.mjs "<carpeta con PDF>"
import fs from 'fs'; import path from 'path'; import { execFileSync } from 'child_process';
const DIR = process.argv[2], OUT = path.resolve(import.meta.dirname, '../fuente/veroacad');
const clave = f => f.replace(/ PREGUNTAS\.pdf$/, '').replace(/^TEST /, '')
  .replace('ESTATUTO DE AUTONOMÍA DE ARAGÓN', 'eaa').replace('INTRODUCCIÓN A LA CONSTITUCIÓN Y ORDENAMIENTO JURÍDICO', 'ce-intro')
  .replace('TÍTULO PRELIMINAR', 'tp').replace(/TÍTULO /, 't').replace(/[()]/g, '').trim().toLowerCase().replace(/\s+/g, '-');
for (const f of fs.readdirSync(DIR).filter(f => f.endsWith('.pdf'))) {
  const txt = execFileSync('pdftotext', ['-enc', 'UTF-8', path.join(DIR, f), '-'], { encoding: 'utf8' }).replace(/[\u200b\u00a0]/g, ' ');
  const titulo = f.replace(/ PREGUNTAS\.pdf$/, '');
  const lineas = txt.split(/\r?\n/).map(l => l.replace(/\s+/g, ' ').trim())
    .flatMap(l => l.replace(/ ([a-e])\. /g, '\n$1. ').replace(/ (\d{1,2})\. (?=[A-ZÁÉÍÓÚ¿«])/g, '\n$1. ').split('\n').map(x => x.trim())).filter(l => l && !/^©/.test(l) && !/oposicionesactur/i.test(l) && l !== titulo && !/^\f/.test(l) && l.replace(/\f/g, '').trim() !== titulo && !/^\d+$/.test(l));
  const preg = []; let cur = null, opt = null;
  for (let l of lineas) {
    l = l.replace(/\f/g, '').trim(); if (!l || l === titulo) continue;
    let m;
    if ((m = l.match(/^(\d{1,2})\.\s*(.*)$/)) && (!cur || +m[1] === preg.length + 1)) { cur = { n: m[1], p: m[2], o: [] }; preg.push(cur); opt = null; continue; }
    if (cur && (m = l.match(/^([a-e])\.\s*(.*)$/)) && m[1] === 'abcde'[cur.o.length]) { cur.o.push(m[2]); opt = true; continue; }
    if (!cur) continue;
    if (opt) cur.o[cur.o.length - 1] += ' ' + l; else cur.p += ' ' + l;
  }
  const k = clave(f);
  fs.writeFileSync(path.join(OUT, k + '.json'), JSON.stringify({ titulo, archivo: f, preg }, null, 1));
  const malas = preg.filter(q => q.o.length < 3 || q.o.length > 4).map(q => q.n);
  console.log(k.padEnd(14), preg.length, 'preg', malas.length ? 'RARAS: ' + malas : '');
}
