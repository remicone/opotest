// Junta los exámenes pasados a limpio (limpio/*.json) en web/datos/banco.json, que es lo que lee la app.
// Uso: node herramientas/construir_banco.mjs
import fs from 'fs'; import path from 'path'; import { LEYES, detectar } from './leyes.mjs';
const RAIZ = path.resolve(import.meta.dirname, '..');
const LIMPIO = path.join(RAIZ, 'limpio');
const SALIDA = path.join(RAIZ, 'web', 'datos', 'banco.json');

// Perfiles y oposiciones. Para añadir las de Vero: nueva oposición aquí y sus exámenes en limpio/ con "op" = su código.
const perfiles = [
  // comun: bloques de preguntas que salen en todas las oposiciones del perfil (sin duplicarlas)
  { id: 'adrian', nombre: 'Adrián', emoji: '🔧', ops: ['ITI', 'OM', 'TAI'], comun: ['COMUN'] },
  { id: 'vero', nombre: 'Vero', emoji: '🌸', ops: ['AUX'], comun: ['COMUN'] },
];
const oposiciones = {
  COMUN: { nombre: 'Parte común (Ayto. Zaragoza)', corto: 'Parte común', color: '#0891b2' },
  ITI: { nombre: 'Ingeniero Técnico Industrial', corto: 'Ing. Téc. Industrial', color: '#2563eb' },
  OM: { nombre: 'Oficial de Mantenimiento General', corto: 'Oficial Mantenimiento', color: '#d97706' },
  TAI: { nombre: 'Técnico Auxiliar Informático', corto: 'Téc. Aux. Informático', color: '#7c3aed' },
  AUX: { nombre: 'Auxiliar Administrativo', corto: 'Aux. Administrativo', color: '#db2777' },
};

const examenes = [], preguntas = [], supuestos = {};
// «📄 Examen original»: PDF recortado (web/pdf/<ex>.pdf, lo hace herramientas/pdfs_examenes.mjs) o enlace oficial de zaragoza.es
const pdfs = {}, pdfMarcas = [];
for (const [ex, m] of Object.entries(JSON.parse(fs.readFileSync(path.join(RAIZ, 'fuente', 'pdfs.json'), 'utf8')))) {
  if (ex === '_') continue;
  if (m.marcas) pdfMarcas.push(ex);
  if (m.url) pdfs[ex] = m.url;
  else if (fs.existsSync(path.join(RAIZ, 'web', 'pdf', ex + '.pdf'))) pdfs[ex] = 'pdf/' + ex + '.pdf';
  else throw new Error('Falta web/pdf/' + ex + '.pdf: node herramientas/pdfs_examenes.mjs ' + ex);
}
// «📖 Ver en el BOE»: ley y artículo de la pregunta (bo: 'LPAC:53' o solo 'CTE'); se puede fijar a mano con "bo" en el JSON
const ley = q => { if (q.bo !== undefined) return q.bo ? { bo: q.bo } : {}; const r = detectar(q); return r ? { bo: r.art ? `${r.ley}:${r.art}` : r.ley } : {}; };
const existeImg = f => { if (!fs.existsSync(path.join(RAIZ, 'web', 'datos', f))) throw new Error('Falta la imagen web/datos/' + f); return f; };
// En las preguntas generadas se desordenan las opciones (siempre igual, según el id) para que la letra correcta no dé pistas,
// salvo si alguna opción o la explicación hace referencia a otras («las dos anteriores», «la b)»…).
const NO_BARAJAR = /anterior|ambas|todas|ninguna|las dos|[a-d]\) y [a-d]\)|respuestas/i;
function barajarFijo(q, semilla) {
  if (q.o.some(o => NO_BARAJAR.test(o)) || /\b[a-d]\)/.test(q.e)) return q;
  let h = 2166136261; for (const ch of semilla) h = Math.imul(h ^ ch.charCodeAt(0), 16777619) >>> 0;
  const idx = q.o.map((_, i) => i);
  for (let i = idx.length - 1; i > 0; i--) { h = Math.imul(h ^ (h >>> 15), 2246822507) >>> 0; const j = h % (i + 1); [idx[i], idx[j]] = [idx[j], idx[i]]; }
  return { ...q, o: idx.map(i => q.o[i]), c: idx.indexOf(q.c) };
}
for (const f of fs.readdirSync(LIMPIO).filter(f => f.endsWith('.json')).sort()) {
  const d = JSON.parse(fs.readFileSync(path.join(LIMPIO, f), 'utf8'));
  const exId = String(d.ex);
  if (!oposiciones[d.op]) throw new Error(`${f}: oposición desconocida ${d.op}`);
  const ids = new Set();
  // supuestos prácticos: enunciado común (y planos/esquemas) que comparten varias preguntas → "sup": { "1": { titulo, texto, img: [...] } } y en cada pregunta "s": "1"
  for (const [k, s] of Object.entries(d.sup || {})) supuestos[`${exId}-s${k}`] = { titulo: s.titulo, texto: s.texto || '', ...(s.cod ? { cod: s.cod } : {}), img: (s.img || []).map(existeImg), op: d.op, ex: d.generada ? null : exId, ...(d.generada ? { origen: d.titulo } : {}) };
  for (const q0 of d.preg) {
    const id = `${exId}-${q0.n}`;
    const q = d.generada && !d.nobarajar ? barajarFijo(q0, id) : q0;
    if (ids.has(id)) throw new Error(`${f}: pregunta repetida ${q.n}`);
    ids.add(id);
    if (!(q.c >= 0 && q.c < q.o.length)) throw new Error(`${f}: respuesta fuera de rango en ${q.n}`);
    if (q.s && !(d.sup || {})[q.s]) throw new Error(`${f}: la pregunta ${q.n} apunta al supuesto ${q.s}, que no existe`);
    preguntas.push({ id, ex: exId, op: d.op, n: q.n, t: q.t, p: q.p, ...(q.cod ? { cod: q.cod } : {}), o: q.o, c: q.c, e: q.e, ...(q.aviso ? { aviso: q.aviso } : {}), ...(q.s ? { s: `${exId}-s${q.s}` } : {}), ...(q.img ? { img: existeImg(q.img) } : {}), of: (d.generada || d.academia || q.nueva) ? 0 : 1, ...(d.academia ? { ac: 1 } : {}), ...ley(q) });
  }
  // los bloques generados no son exámenes: no salen en «Simulacro oficial»
  if (!d.generada) examenes.push({ id: exId, op: d.op, titulo: d.titulo, fecha: d.fecha, plantilla: d.plantilla, nota: d.nota || '', n: d.preg.length, ...(d.academia ? { acad: 1, bloque: d.bloque } : {}) });
}
fs.mkdirSync(path.dirname(SALIDA), { recursive: true });
// Fichas de teoría (fuente/teoria/*.md, escritas por Claude) → web/datos/teoria.json; en el banco solo el índice tema → ficha.
// Formato: cabecera «---\ntitulo: …\ntemas: Tema 1; Tema 2\n---», texto de entrada y secciones «## Título». Dentro: párrafos, «- » listas, «### », **negrita**, tablas | a | b |.
const TEORIA = path.join(RAIZ, 'fuente', 'teoria'), teoria = {}, fichas = [];
const temasBanco = new Set(preguntas.map(q => q.t));
for (const f of fs.existsSync(TEORIA) ? fs.readdirSync(TEORIA).filter(f => f.endsWith('.md')).sort() : []) {
  const txt = fs.readFileSync(path.join(TEORIA, f), 'utf8').replace(/\r/g, '');
  const m = txt.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/); if (!m) throw new Error(`${f}: falta la cabecera ---`);
  const cab = Object.fromEntries(m[1].split('\n').map(l => [l.split(':')[0].trim(), l.slice(l.indexOf(':') + 1).trim()]));
  const id = f.replace(/\.md$/, ''), partes = m[2].split(/^## /m);
  const temas = (cab.temas || '').split(';').map(t => t.trim()).filter(Boolean);
  for (const t of temas) { if (!temasBanco.has(t)) console.log(`  ⚠ teoría ${f}: el tema «${t}» no existe en el banco`); if (teoria[t]) throw new Error(`tema «${t}» en dos fichas`); teoria[t] = id; }
  fichas.push({ id, titulo: cab.titulo, intro: partes[0].trim(), secciones: partes.slice(1).map(p => { const i = p.indexOf('\n'); return { t: p.slice(0, i).trim(), md: p.slice(i + 1).trim() }; }) });
}

// ---- Dónde lo dice la teoría: cada línea de contenido de una ficha (viñeta, fila de tabla, párrafo) tiene un ancla.
// Las que escribe Claude a mano van al final de la línea: «- Texto … {#nombre}». Al resto se les pone una automática «{#_s3_7}».
const ANCLA = /\s*\{#([\w-]+)\}\s*$/;
const anclas = {}; // ficha → ancla → { s: título de la sección, t: la línea en markdown }
for (const f of fichas) {
  anclas[f.id] = {};
  f.secciones.forEach((s, si) => {
    let n = 0, cab = null; const ls = s.md.split('\n');
    s.md = ls.map((l, li) => {
      const t = l.trim(); if (!t || /^###? /.test(t) || /^\|[\s:|-]+\|$/.test(t)) return l;
      if (/^\|[\s:|-]+\|$/.test((ls[li + 1] || '').trim())) { cab = t + '\n' + ls[li + 1].trim(); return l; } // cabecera de tabla (la sigue la línea |---|)
      n++; const m = t.match(ANCLA), a = m ? m[1] : `_s${si}_${n}`;
      if (anclas[f.id][a]) throw new Error(`teoría ${f.id}: ancla repetida {#${a}}`);
      // lo que se cita en la pregunta: la fila con la cabecera de su tabla; la viñeta con sus subviñetas («  - »)
      let txt = t.replace(ANCLA, '');
      if (/^\|/.test(t) && cab) txt = cab + '\n' + txt;
      else if (/^[-•] /.test(t)) for (let k = li + 1; k < ls.length && /^\s{2,}[-•] /.test(ls[k]); k++) txt += '\n  ' + ls[k].trim().replace(ANCLA, '');
      anclas[f.id][a] = { s: s.t, t: txt };
      return m ? l : l.replace(/\s*$/, ` {#${a}}`);
    }).join('\n');
  });
}
// ---- «Por qué no las otras» y ancla exacta, escritos a mano: fuente/porque/<ficha>.json → { id: { a: ancla, x: [motivo por opción, null en la correcta], e?: explicación mejor } }
// x va en el orden en que la app muestra las opciones (después de barajar las generadas).
const PORQUE = path.join(RAIZ, 'fuente', 'porque'), porque = {};
for (const f of fs.existsSync(PORQUE) ? fs.readdirSync(PORQUE).filter(f => f.endsWith('.json')) : []) Object.assign(porque, JSON.parse(fs.readFileSync(path.join(PORQUE, f), 'utf8')));
// Solo el punto exacto (sin «por qué no»), señalado a mano en bloque con herramientas/anclar.mjs: fuente/anclas/<ficha>.json → { id: ancla }
const DANCLAS = path.join(RAIZ, 'fuente', 'anclas');
for (const f of fs.existsSync(DANCLAS) ? fs.readdirSync(DANCLAS).filter(f => f.endsWith('.json')) : [])
  for (const [id, a] of Object.entries(JSON.parse(fs.readFileSync(path.join(DANCLAS, f), 'utf8')))) (porque[id] ||= {}).a ||= a;
// Ancla automática solo si la línea contiene de verdad la respuesta: las palabras propias de la opción correcta (las que no están ya en el enunciado),
// con todos sus números. Si no hay ninguna línea así, la pregunta se queda sin «está aquí» (mejor nada que mandar a un sitio equivocado).
const VACIAS = new Set('para como sobre entre desde hasta cuando donde segun según este esta estos estas todo todos toda todas cada otro otra otros otras unos unas debe deben sera será seran serán puede pueden tiene tienen solo sólo mismo misma mismos mismas siempre nunca ningun ninguna ninguno caso casos forma manera parte mediante respuesta respuestas correcta correctas anterior anteriores dicho dicha'.split(' '));
const tokens = s => new Set((s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/(\d)\.(\d{3})/g, '$1$2').match(/[a-zñ]{4,}|\d+(?:,\d+)?/g) || []).filter(w => !VACIAS.has(w)));
let nCur = 0, nAuto = 0; const sinAncla = {};
for (const q of preguntas) {
  const fid = teoria[q.t], pq = porque[q.id];
  if (pq) {
    if (pq.x) {
      if (pq.x.length !== q.o.length) throw new Error(`porque ${q.id}: ${pq.x.length} motivos para ${q.o.length} opciones`);
      if (pq.x.findIndex(v => v === null) !== q.c || pq.x.filter(v => v === null).length !== 1) throw new Error(`porque ${q.id}: el null no está en la opción correcta (${'abcd'[q.c]})`);
      q.x = pq.x;
    }
    if (pq.e) q.e = pq.e;
    if (pq.a) { if (!fid || !anclas[fid][pq.a]) throw new Error(`porque ${q.id}: el ancla {#${pq.a}} no existe en la ficha ${fid}`); q.ta = pq.a; nCur++; continue; }
  }
  if (!fid) continue;
  const ok = q.o[q.c];
  if (/anterior|todas|ninguna|ambas|las dos|correctas|[a-d]\) y [a-d]\)/i.test(ok)) { sinAncla[fid] = (sinAncla[fid] || 0) + 1; continue; }
  const enun = tokens(q.p), K = [...tokens(ok)].filter(w => !enun.has(w)), nums = K.filter(w => /\d/.test(w));
  let mejor = null, best = 0;
  if (K.length) for (const [a, l] of Object.entries(anclas[fid])) {
    const lw = tokens(l.t); if (nums.some(w => !lw.has(w))) continue;
    const dentro = K.filter(w => lw.has(w)).length; if (dentro < Math.min(2, K.length) || dentro / K.length < 0.6) continue;
    // y además tiene que tratar del mismo asunto que el enunciado (si la respuesta es un número o una palabra suelta, con más motivo)
    const tema = [...enun].filter(w => !/\d/.test(w) && lw.has(w)).length; if (tema < (K.filter(w => !/\d/.test(w)).length >= 2 ? 1 : 2)) continue;
    const sc = dentro / K.length + tema / 100;
    if (sc > best) { best = sc; mejor = a; }
  }
  if (mejor) { q.ta = mejor; q.tauto = 1; nAuto++; } else sinAncla[fid] = (sinAncla[fid] || 0) + 1;
}
for (const id of Object.keys(porque)) if (!preguntas.some(q => q.id === id)) console.log(`  ⚠ porque: la pregunta ${id} no existe`);
// Preguntas redactadas por Claude ya comprobadas contra la norma: fuente/verificadas/*.json = { id: "norma y artículo con que se comprobó" }
const VERIF = path.join(RAIZ, 'fuente', 'verificadas'), verif = {};
for (const f of fs.existsSync(VERIF) ? fs.readdirSync(VERIF).filter(f => f.endsWith('.json')) : []) Object.assign(verif, JSON.parse(fs.readFileSync(path.join(VERIF, f), 'utf8')));
for (const [id, fu] of Object.entries(verif)) {
  const q = preguntas.find(x => x.id === id);
  if (!q) throw new Error(`verificadas: la pregunta ${id} no existe`);
  if (!fu || typeof fu !== 'string') throw new Error(`verificadas: ${id} sin fuente`);
  q.vf = fu;
}
const nGen = preguntas.filter(q => !q.of && !q.ac).length;
console.log(`Redactadas por Claude: ${nGen} · verificadas contra la norma: ${preguntas.filter(q => !q.of && !q.ac && q.vf).length}`);
fs.writeFileSync(path.join(RAIZ, 'web', 'datos', 'teoria.json'), JSON.stringify({ fichas }));
// Glosario de siglas: { SIGLA: "significado" | { d, re } } → [[sigla, significado, re?]]
const siglas = Object.entries(JSON.parse(fs.readFileSync(path.join(RAIZ, 'fuente', 'siglas.json'), 'utf8')))
  .filter(([k, v]) => !k.startsWith('_') && v)
  .map(([k, v]) => { const d = typeof v === 'string' ? v : v.d; const re = typeof v === 'string' ? '' : v.re; if (re) new RegExp(re); return re ? [k, d, re] : [k, d]; });
console.log(`Siglas en el glosario: ${siglas.length}`);
// Prácticos escritos (fuente/practicos/*.json, resueltos por Claude): preguntas de desarrollo con su solución, sin corrección automática
const DPRAC = path.join(RAIZ, "fuente", "practicos");
const practicos = fs.existsSync(DPRAC) ? fs.readdirSync(DPRAC).filter(f => f.endsWith(".json")).map(f => JSON.parse(fs.readFileSync(path.join(DPRAC, f), "utf8"))).sort((a, b) => b.fecha.localeCompare(a.fecha)) : [];
for (const p of practicos) if (!oposiciones[p.op]) throw new Error(`práctico ${p.id}: oposición ${p.op} desconocida`);
console.log(`Prácticos escritos: ${practicos.length} (${practicos.reduce((s, p) => s + p.casos.reduce((t, c) => t + c.q.length, 0), 0)} preguntas)`);
fs.writeFileSync(SALIDA, JSON.stringify({ version: new Date().toISOString().slice(0, 16), perfiles, oposiciones, examenes, pdfs, pdfMarcas, supuestos, practicos, preguntas, teoria, anclas, siglas, leyes: Object.fromEntries(Object.entries(LEYES).map(([k, l]) => [k, { id: l.id, n: l.n }])) }));
console.log(`Dónde lo dice la teoría: ${nCur} señaladas a mano, ${nAuto} automáticas (la línea contiene la respuesta), sin señalar por ficha:`, sinAncla);
console.log(`Por qué no las otras: ${preguntas.filter(q => q.x).length} preguntas`);
const porOp = {}; for (const q of preguntas) porOp[q.op] = (porOp[q.op] || 0) + 1;
const letras = {}; for (const q of preguntas.filter(q => !q.of)) letras['abcd'[q.c]] = (letras['abcd'[q.c]] || 0) + 1;
console.log('Teoría:', fichas.length, 'fichas para', Object.keys(teoria).length, 'temas ·', preguntas.filter(q => teoria[q.t]).length, 'preguntas con ficha ·', preguntas.filter(q => q.bo).length, 'con enlace al BOE');
console.log('Banco:', preguntas.length, 'preguntas (', preguntas.filter(q => q.of).length, 'oficiales ),', examenes.length, 'exámenes,', Object.keys(supuestos).length, 'supuestos', porOp, '· letra correcta en nuevas:', letras);
