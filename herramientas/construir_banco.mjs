// Junta los exámenes pasados a limpio (limpio/*.json) en web/datos/banco.json, que es lo que lee la app.
// Uso: node herramientas/construir_banco.mjs
import fs from 'fs'; import path from 'path';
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
    preguntas.push({ id, ex: exId, op: d.op, n: q.n, t: q.t, p: q.p, ...(q.cod ? { cod: q.cod } : {}), o: q.o, c: q.c, e: q.e, ...(q.aviso ? { aviso: q.aviso } : {}), ...(q.s ? { s: `${exId}-s${q.s}` } : {}), ...(q.img ? { img: existeImg(q.img) } : {}), of: (d.generada || d.academia || q.nueva) ? 0 : 1, ...(d.academia ? { ac: 1 } : {}) });
  }
  // los bloques generados no son exámenes: no salen en «Simulacro oficial»
  if (!d.generada) examenes.push({ id: exId, op: d.op, titulo: d.titulo, fecha: d.fecha, plantilla: d.plantilla, nota: d.nota || '', n: d.preg.length, ...(d.academia ? { acad: 1, bloque: d.bloque } : {}) });
}
fs.mkdirSync(path.dirname(SALIDA), { recursive: true });
fs.writeFileSync(SALIDA, JSON.stringify({ version: new Date().toISOString().slice(0, 16), perfiles, oposiciones, examenes, supuestos, preguntas }));
const porOp = {}; for (const q of preguntas) porOp[q.op] = (porOp[q.op] || 0) + 1;
const letras = {}; for (const q of preguntas.filter(q => !q.of)) letras['abcd'[q.c]] = (letras['abcd'[q.c]] || 0) + 1;
console.log('Banco:', preguntas.length, 'preguntas (', preguntas.filter(q => q.of).length, 'oficiales ),', examenes.length, 'exámenes,', Object.keys(supuestos).length, 'supuestos', porOp, '· letra correcta en nuevas:', letras);
