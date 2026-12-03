// Vuelca, para cada examen con plantilla, el texto OCR de sus preguntas y su clave (solo lectura de .biblioteca).
import fs from 'fs'; import path from 'path'; import vm from 'vm';
const BIB = path.resolve(import.meta.dirname, '../../.biblioteca');
const OUT = path.resolve(import.meta.dirname, '../fuente');
const sb = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(BIB, 'examenes.js'), 'utf8'), sb);
const E = sb.window.EXAMENES;
const AUTO = JSON.parse(fs.readFileSync(path.join(BIB, 'claves_auto.json'), 'utf8'));
const MANUAL = JSON.parse(fs.readFileSync(path.join(BIB, 'claves_manual.json'), 'utf8'));
const cacheFile = (rel, n) => path.join(BIB, 'ocr_cache', rel.replace(/[\/:*?"<>|]/g, '_') + '__p' + n + '.json');
const indice = [];
for (const k of AUTO) {
  const e = E.find(x => x.preg && x.preg[0] + '|' + x.preg[1] + '|' + x.ej === k.key);
  const man = MANUAL[k.i] || {};
  if (!e || man.omitir) continue;
  const clave = man.reemplazar ? {} : { ...((k.leido || {}).main || {}) };
  if (!man.reemplazar) for (const [r, v] of Object.entries((k.leido || {}).reserva || {})) clave['R' + r] = v;
  Object.assign(clave, man.clave || {});
  for (const [q, v] of Object.entries(man.clave2 || {})) clave['2-' + q] = v;
  const lines = [];
  for (let n = 1; n < 200; n++) {
    const cf = cacheFile(e.preg[0], n); if (!fs.existsSync(cf)) { if (n > 1) break; else continue; }
    const c = JSON.parse(fs.readFileSync(cf, 'utf8'));
    const L = new Map();
    for (const w of c.words) { const id = w.line.y0 + '_' + w.line.x0; if (!L.has(id)) L.set(id, { y: w.line.y0, x: w.line.x0, t: [] }); L.get(id).t.push(w.t); }
    lines.push(`=== página ${n} ===`, ...[...L.values()].sort((a, b) => a.y - b.y || a.x - b.x).map(l => l.t.join(' ')));
  }
  const id = String(k.i).padStart(2, '0');
  fs.writeFileSync(path.join(OUT, id + '.txt'), lines.join('\n'));
  fs.writeFileSync(path.join(OUT, id + '.clave.json'), JSON.stringify({ i: k.i, g: e.g, titulo: e.titulo, fecha: e.fecha, ej: e.ej, tipo: k.tipo, conv: e.conv, clave }, null, 1));
  indice.push({ i: k.i, g: e.g, nivel: e.nivel, titulo: e.titulo, fecha: e.fecha, ej: e.ej, tipo: k.tipo, n: Object.keys(clave).filter(q => !q.startsWith('R')).length, lineas: lines.length });
}
fs.writeFileSync(path.join(OUT, 'indice.json'), JSON.stringify(indice, null, 1));
for (const x of indice) console.log(String(x.i).padStart(2), x.g.padEnd(4), (x.nivel||'').padEnd(5), x.tipo, String(x.n).padStart(3), x.lineas, x.fecha, x.titulo.slice(0, 45), '|', x.ej);
