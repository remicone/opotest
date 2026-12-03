// Junta los exámenes pasados a limpio (limpio/*.json) en web/datos/banco.json, que es lo que lee la app.
// Uso: node herramientas/construir_banco.mjs
import fs from 'fs'; import path from 'path';
const RAIZ = path.resolve(import.meta.dirname, '..');
const LIMPIO = path.join(RAIZ, 'limpio');
const SALIDA = path.join(RAIZ, 'web', 'datos', 'banco.json');

// Perfiles y oposiciones. Para añadir las de Vero: nueva oposición aquí y sus exámenes en limpio/ con "op" = su código.
const perfiles = [
  { id: 'adrian', nombre: 'Adrián', emoji: '🔧', ops: ['ITI', 'OM', 'TAI'] },
  { id: 'vero', nombre: 'Vero', emoji: '🌸', ops: [] },
];
const oposiciones = {
  ITI: { nombre: 'Ingeniero Técnico Industrial', corto: 'Ing. Téc. Industrial', color: '#2563eb' },
  OM: { nombre: 'Oficial de Mantenimiento General', corto: 'Oficial Mantenimiento', color: '#d97706' },
  TAI: { nombre: 'Técnico Auxiliar Informático', corto: 'Téc. Aux. Informático', color: '#7c3aed' },
};

const examenes = [], preguntas = [];
for (const f of fs.readdirSync(LIMPIO).filter(f => f.endsWith('.json')).sort()) {
  const d = JSON.parse(fs.readFileSync(path.join(LIMPIO, f), 'utf8'));
  const exId = String(d.ex);
  if (!oposiciones[d.op]) throw new Error(`${f}: oposición desconocida ${d.op}`);
  const ids = new Set();
  for (const q of d.preg) {
    const id = `${exId}-${q.n}`;
    if (ids.has(id)) throw new Error(`${f}: pregunta repetida ${q.n}`);
    ids.add(id);
    if (!(q.c >= 0 && q.c < q.o.length)) throw new Error(`${f}: respuesta fuera de rango en ${q.n}`);
    preguntas.push({ id, ex: exId, op: d.op, n: q.n, t: q.t, p: q.p, o: q.o, c: q.c, e: q.e, ...(q.aviso ? { aviso: q.aviso } : {}), of: q.nueva ? 0 : 1 });
  }
  examenes.push({ id: exId, op: d.op, titulo: d.titulo, fecha: d.fecha, plantilla: d.plantilla, nota: d.nota || '', n: d.preg.length });
}
fs.mkdirSync(path.dirname(SALIDA), { recursive: true });
fs.writeFileSync(SALIDA, JSON.stringify({ version: new Date().toISOString().slice(0, 16), perfiles, oposiciones, examenes, preguntas }));
const porOp = {}; for (const q of preguntas) porOp[q.op] = (porOp[q.op] || 0) + 1;
console.log('Banco:', preguntas.length, 'preguntas,', examenes.length, 'exámenes', porOp);
