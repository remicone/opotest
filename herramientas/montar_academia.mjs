// Monta los tests de academia de Vero → limpio/acad-<clave>.json
//  · fuente/veroacad/<clave>.json: preguntas y, si viene del PDF «RESPUESTAS», la correcta (c) de la plantilla de la academia
//    (sale de herramientas/plantilla_academia.mjs, que lee la opción en negrita).
//  · fuente/veroacad/<clave>.resp.txt (opcional): explicaciones de Claude, una línea por pregunta  n|letra|explicación[|aviso]
//    Si un test no tiene plantilla, la letra de aquí es la que vale; si la tiene, manda la plantilla y se avisa si no coincide.
// Uso: node herramientas/montar_academia.mjs
import fs from 'fs'; import path from 'path';
const RAIZ = path.resolve(import.meta.dirname, '..');
const DIR = path.join(RAIZ, 'fuente', 'veroacad'), LIMPIO = path.join(RAIZ, 'limpio');
const TEMA = { eaa: 'Estatuto de Aragón', ce: 'Constitución', lpac: 'Procedimiento administrativo', trebep: 'Empleado público (EBEP)' };
const BLOQUE = { eaa: 'Estatuto de Autonomía de Aragón', ce: 'Constitución y ordenamiento jurídico', lpac: 'Ley 39/2015 (LPAC)', trebep: 'TREBEP (Empleado público)' };
const LEY = { eaa: 'del Estatuto de Autonomía de Aragón', ce: 'de la Constitución', lpac: 'de la LPAC', trebep: 'del TREBEP' };
// quita la cabecera de página «TEST … (TÍTULO X) [n]» que a veces se pega al texto
const limpiar = t => t.replace(/\s*TEST [A-ZÁÉÍÓÚÑ ]+(\([^)]*\))?( \d+)?(?=\s|$)/g, '').replace(/\s+/g, ' ').trim();
// explicación mínima cuando Claude aún no ha escrito la suya: el artículo que cita el enunciado
const base = (p, fam) => { const m = p.match(/\b(?:art(?:ículo|\.)?)\s*(\d+(?:\.\d+)?(?:\s*bis)?(?:\.[a-z]\))?)/i); return `Respuesta según la plantilla de la academia.${m ? ` Base: art. ${m[1]} ${LEY[fam]}.` : ''}`; };
for (const f of fs.readdirSync(LIMPIO).filter(f => f.startsWith('acad-'))) fs.unlinkSync(path.join(LIMPIO, f));
let total = 0, conPlantilla = 0;
for (const f of fs.readdirSync(DIR).filter(f => /^[a-z].*\.json$/.test(f)).sort()) {
  const k = f.replace('.json', ''), fam = k.split('-')[0];
  if (!TEMA[fam]) { console.log(`${k}: familia desconocida → no se monta`); continue; }
  const src = JSON.parse(fs.readFileSync(path.join(DIR, f), 'utf8'));
  const resp = {}, rf = path.join(DIR, k + '.resp.txt');
  if (fs.existsSync(rf)) for (const l of fs.readFileSync(rf, 'utf8').split(/\r?\n/).filter(l => l.trim())) {
    const [n, letra, e, aviso] = l.split('|');
    resp[n.trim()] = { c: 'abcd'.indexOf(letra.trim()), e: e.trim(), ...(aviso ? { aviso: aviso.trim() } : {}) };
  }
  const plantilla = src.preg.every(q => q.c >= 0);
  const falta = src.preg.filter(q => !(q.c >= 0) && !resp[q.n]).map(q => q.n);
  if (falta.length) { console.log(`${k}: sin respuesta (${falta.join(',')}) → no se monta`); continue; }
  const preg = src.preg.map(q => {
    const r = resp[q.n], o = q.o.map(limpiar), p = limpiar(q.p);
    const c = q.c >= 0 ? q.c : r.c;
    if (!(c >= 0 && c < o.length)) throw new Error(`${k} ${q.n}: letra fuera de rango`);
    if (r && q.c >= 0 && r.c !== q.c) console.log(`  ⚠ ${k} ${q.n}: Claude dijo ${'abcd'[r.c]}, la plantilla ${'abcd'[q.c]} → se queda la plantilla, sin la explicación de Claude`);
    const e = r && r.c === c ? r.e : base(p, fam);
    return { n: q.n, t: TEMA[fam], p, o, c, e, ...(r?.aviso && r.c === c ? { aviso: r.aviso } : {}) };
  });
  const titulo = src.titulo.replace(/^TEST /, '').replace(/ESTATUTO DE AUTONOMÍA DE ARAGÓN/, 'Estatuto de Aragón')
    .replace('INTRODUCCIÓN A LA CONSTITUCIÓN Y ORDENAMIENTO JURÍDICO', 'Introducción a la Constitución y ordenamiento jurídico')
    .replace('TÍTULO PRELIMINAR', 'Título Preliminar').replace(/TÍTULO/, 'Título').replace(/\) (\d+)$/, ') · test $1').replace(/^TREBEP (\d+)$/, 'TREBEP · test $1');
  fs.writeFileSync(path.join(LIMPIO, `acad-${k}.json`), JSON.stringify({
    ex: `acad-${k}`, op: 'AUX', academia: true, bloque: BLOQUE[fam], titulo, fecha: '2026-12-09',
    plantilla: plantilla ? 'plantilla de la academia' : 'sin plantilla (respuestas de Claude)', nota: plantilla ? 'Test de academia · con plantilla' : 'Test de academia · respuestas de Claude', preg }, null, 1));
  total += preg.length; conPlantilla += plantilla; console.log(`${k}: ${preg.length} preguntas${plantilla ? '' : ' (sin plantilla)'}`);
}
console.log('Total montadas:', total, '· tests con plantilla:', conPlantilla);
