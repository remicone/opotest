// Monta los tests de academia de Vero: fuente/veroacad/<clave>.json (preguntas) + <clave>.resp.txt (respuestas de Claude)
// → limpio/acad-<clave>.json. Solo monta los que tienen todas sus respuestas.
// Formato de .resp.txt: una línea por pregunta  n|letra|explicación[|aviso]
// Uso: node herramientas/montar_academia.mjs
import fs from 'fs'; import path from 'path';
const RAIZ = path.resolve(import.meta.dirname, '..');
const DIR = path.join(RAIZ, 'fuente', 'veroacad'), LIMPIO = path.join(RAIZ, 'limpio');
const TEMA = { eaa: 'Estatuto de Aragón', ce: 'Constitución', lpac: 'Procedimiento administrativo' };
const BLOQUE = { eaa: 'Estatuto de Autonomía de Aragón', ce: 'Constitución y ordenamiento jurídico', lpac: 'Ley 39/2015 (LPAC)' };
// quita la cabecera de página «TEST … (TÍTULO X) [n]» que a veces se pega al texto
const limpiar = t => t.replace(/\s*TEST [A-ZÁÉÍÓÚÑ ]+(\([^)]*\))?( \d)?(?=\s|$)/g, '').replace(/\s+/g, ' ').trim();
let total = 0;
for (const f of fs.readdirSync(DIR).filter(f => f.endsWith('.resp.txt')).sort()) {
  const k = f.replace('.resp.txt', ''), fam = k.split('-')[0];
  const src = JSON.parse(fs.readFileSync(path.join(DIR, k + '.json'), 'utf8'));
  const resp = {};
  for (const l of fs.readFileSync(path.join(DIR, f), 'utf8').split(/\r?\n/).filter(l => l.trim())) {
    const [n, letra, e, aviso] = l.split('|');
    resp[n.trim()] = { c: 'abcd'.indexOf(letra.trim()), e: e.trim(), ...(aviso ? { aviso: aviso.trim() } : {}) };
  }
  const falta = src.preg.filter(q => !resp[q.n]).map(q => q.n);
  if (falta.length) { console.log(`${k}: faltan respuestas (${falta.join(',')}) → no se monta`); continue; }
  const preg = src.preg.map(q => {
    const r = resp[q.n], o = q.o.map(limpiar);
    if (!(r.c >= 0 && r.c < o.length)) throw new Error(`${k} ${q.n}: letra fuera de rango`);
    return { n: q.n, t: TEMA[fam], p: limpiar(q.p), o, c: r.c, e: r.e, ...(r.aviso ? { aviso: r.aviso } : {}) };
  });
  const titulo = src.titulo.replace(/^TEST /, '').replace(/ESTATUTO DE AUTONOMÍA DE ARAGÓN/, 'Estatuto de Aragón')
    .replace('INTRODUCCIÓN A LA CONSTITUCIÓN Y ORDENAMIENTO JURÍDICO', 'Introducción a la Constitución y ordenamiento jurídico')
    .replace('TÍTULO PRELIMINAR', 'Título Preliminar').replace(/TÍTULO/, 'Título').replace(/\) (\d+)$/, ') · test $1');
  fs.writeFileSync(path.join(LIMPIO, `acad-${k}.json`), JSON.stringify({
    ex: `acad-${k}`, op: 'AUX', academia: true, bloque: BLOQUE[fam], titulo, fecha: '2026-12-09',
    plantilla: 'sin plantilla (respuestas de Claude)', nota: 'Test de academia', preg }, null, 1));
  total += preg.length; console.log(`${k}: ${preg.length} preguntas`);
}
console.log('Total montadas:', total);
