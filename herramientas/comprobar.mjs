// Comprobar contra la norma y escribir el «por qué no» de cada opción, ficha a ficha.
//   node herramientas/comprobar.mjs ver <ficha> [parte] [todas]  → preguntas por artículo, con sus opciones en el orden en que se ven en la app (* = redactada por Claude; ✓ = la correcta). Solo las que faltan, salvo «todas»
//   node herramientas/comprobar.mjs aplicar <ficha> <notas.txt>  → una línea por pregunta:  id|ancla (o -)|norma con que se comprobó (o -)|a: por qué no|c: por qué no|e: explicación mejor (opcional). La quinta opción, si la hay, es la E mayúscula
//   node herramientas/comprobar.mjs estado                       → qué falta en cada ficha
import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const R = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), B = JSON.parse(fs.readFileSync(path.join(R, 'web/datos/banco.json'), 'utf8'));
const [, , cmd, ficha, x, y] = process.argv, leer = p => fs.existsSync(p) ? JSON.parse(fs.readFileSync(p, 'utf8')) : {};
const todo = d => Object.assign({}, ...fs.readdirSync(path.join(R, 'fuente', d)).filter(f => f.endsWith('.json')).map(f => leer(path.join(R, 'fuente', d, f))));
const PQ = todo('porque'), VF = todo('verificadas'), gen = q => !q.of && !q.ac, falta = q => !(PQ[q.id] && PQ[q.id].x) || (gen(q) && !VF[q.id]);
const guardar = (p, o) => fs.writeFileSync(p, '{\n' + Object.entries(o).map(([k, v]) => `${JSON.stringify(k)}: ${JSON.stringify(v)}`).join(',\n') + '\n}\n');
if (cmd === 'estado') {
  const t = {}; for (const q of B.preguntas) { const r = t[B.teoria[q.t] || '(sin ficha)'] ||= { n: 0, pq: 0, gen: 0, vf: 0 }; r.n++; if (PQ[q.id]?.x) r.pq++; if (gen(q)) { r.gen++; if (VF[q.id]) r.vf++; } }
  for (const [k, r] of Object.entries(t)) console.log(`${k}: ${r.n} preguntas · «por qué no» ${r.pq} · de Claude comprobadas ${r.vf}/${r.gen}`);
} else if (cmd === 'ver') {
  const key = q => { const [l, a = ''] = (q.bo || 'zz').split(':'); return [l, parseInt(a) || 0, a]; };
  const qs = B.preguntas.filter(q => B.teoria[q.t] === ficha && (y || falta(q))).sort((p, q) => { const a = key(p), c = key(q); return a[0].localeCompare(c[0]) || a[1] - c[1] || a[2].localeCompare(c[2]) || p.id.localeCompare(q.id, 'es', { numeric: true }); });
  const P = [[]]; let n = 0, u = '';
  for (const q of qs) {
    const h = q.bo || 'sin ley', s = (h !== u ? `## ${h}\n` : '') + `${q.id}${gen(q) ? '*' : ''}${q.ta ? ` {${q.ta}}` : ''} ${q.p.replace(/\s+/g, ' ')}\n` + q.o.map((o, i) => `  ${'abcdE'[i]}${i === q.c ? '✓' : ')'} ${o}`).join('\n') + (gen(q) && q.e ? `\n  ‹${q.e}›` : '') + (q.aviso ? `\n  ⚠ ${q.aviso}` : ''); u = h;
    const z = Buffer.byteLength(s) + 1; if (n + z > 28000) { P.push([]); n = 0; } P.at(-1).push(s); n += z;
  }
  const k = +x || 1; console.log(`parte ${k} de ${P.length} · ${qs.length} preguntas`); console.log((P[k - 1] || []).join('\n'));
} else if (cmd === 'aplicar') {
  const fp = path.join(R, 'fuente/porque', ficha + '.json'), fv = path.join(R, 'fuente/verificadas', ficha + '.json'), p = leer(fp), v = leer(fv); let mal = 0, ok = 0, nv = 0; const vistas = new Set();
  const md = fs.readFileSync(path.join(R, 'fuente/teoria', ficha + '.md'), 'utf8');
  for (const l of fs.readFileSync(x, 'utf8').split(/\r?\n/)) {
    if (!l.trim() || l.startsWith('#')) continue;
    const [id, a, nor, ...rs] = l.split('|').map(s => s.trim()), q = B.preguntas.find(q => q.id === id), err = m => { console.log('✗', id, m); mal++; };
    if (!q) { err('no existe'); continue; } if (B.teoria[q.t] !== ficha) { err('es de otra ficha'); continue; } if (vistas.has(id)) { err('repetida'); continue; } vistas.add(id);
    if (a !== '-' && !md.includes(`{#${a}}`)) { err('ancla que no existe: ' + a); continue; }
    const xs = q.o.map((_, i) => i === q.c ? null : ''), o = { ...p[id] }; let e, malo = false;
    for (const r of rs) { const m = r.match(/^([abcdeE]): ([\s\S]+)$/); if (!m) { err('no entiendo «' + r.slice(0, 40) + '»'); malo = true; continue; } if (m[1] === 'e') { e = m[2]; continue; } const i = 'abcdE'.indexOf(m[1]); if (i >= q.o.length || i === q.c) { err(`la ${m[1]}) ${i === q.c ? 'es la correcta' : 'no existe'}`); malo = true; continue; } xs[i] = m[2]; }
    if (xs.some(r => r === '')) { err('falta el motivo de ' + xs.map((r, i) => r === '' ? 'abcdE'[i] : '').join('')); continue; } if (malo) continue;
    if (a !== '-') o.a = a; o.x = xs; if (e) o.e = e; p[id] = o; ok++;
    if (gen(q)) { if (nor && nor !== '-') { v[id] = nor; nv++; } else console.log('  sin comprobar:', id); }
  }
  guardar(fp, p); if (Object.keys(v).length) guardar(fv, v); console.log(`guardadas ${ok} · comprobadas ${nv} · errores ${mal}`);
}
