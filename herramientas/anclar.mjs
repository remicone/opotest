// Señalar a mano el punto exacto de la teoría de cada pregunta, ficha a ficha.
//   node herramientas/anclar.mjs ver <ficha> [desde] [hasta]   → lista numerada de preguntas (la numeración es fija: orden del banco)
//   node herramientas/anclar.mjs poner <ficha> <mapa.txt>       → mapa «ancla: 1 2 3»; escribe fuente/anclas/<ficha>.json { id: ancla }
//   node herramientas/anclar.mjs revisar <ficha>                → preguntas sin ancla y anclas cuya línea no contiene los números/palabras de la respuesta
//   node herramientas/anclar.mjs aplicar <ficha> <borrador.md>  → borrador con los números en la línea, «- Texto {#nombre 3 14}»: escribe la ficha limpia y fuente/anclas/<ficha>.json
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const B = JSON.parse(fs.readFileSync(path.join(RAIZ, 'web/datos/banco.json'), 'utf8'));
const [, , cmd, ficha, x, y] = process.argv;
const qs = B.preguntas.filter(q => B.teoria[q.t] === ficha).sort((a, b) => a.t.localeCompare(b.t) || a.id.localeCompare(b.id, 'es', { numeric: true }));
const SAL = path.join(RAIZ, 'fuente/anclas', ficha + '.json');
if (cmd === 'aplicar') {
  const out = {}, quien = {}, usados = new Set(); let err = 0;
  const limpio = fs.readFileSync(x, 'utf8').replace(/\r/g, '').split('\n').map((l, i) => l.replace(/\{#([\w-]+)((?: \d+)*)\}/, (_, a, ns) => {
    if (usados.has(a)) { console.log('ancla repetida', a, 'línea', i + 1); err++; } usados.add(a);
    for (const n of ns.trim().split(/\s+/).filter(Boolean)) { const q = qs[+n - 1]; if (!q) { console.log('número malo', n); err++; continue; } if (quien[n]) { console.log('pregunta repetida', n, quien[n], a); err++; } quien[n] = a; out[q.id] = a; }
    return `{#${a}}`; })).join('\n');
  if (err) { console.log('NO se ha escrito nada:', err, 'errores'); process.exit(1); }
  fs.writeFileSync(path.join(RAIZ, 'fuente/teoria', ficha + '.md'), limpio);
  fs.mkdirSync(path.dirname(SAL), { recursive: true });
  fs.writeFileSync(SAL, '{\n' + Object.entries(out).map(([k, v]) => `${JSON.stringify(k)}: ${JSON.stringify(v)}`).join(',\n') + '\n}\n');
  console.log(`señaladas ${Object.keys(out).length}/${qs.length}`);
}
const md = fs.readFileSync(path.join(RAIZ, 'fuente/teoria', ficha + '.md'), 'utf8').replace(/\r/g, '');
const cor = (s, n) => { s = s.replace(/\s+/g, ' ').trim(); return s.length > n ? s.slice(0, n) + '…' : s; };
const lineas = () => { const r = {}, ls = md.split('\n'); let cab = ''; ls.forEach((l, i) => { if (/^\|[\s:|-]+\|$/.test((ls[i + 1] || '').trim())) cab = l; const m = l.match(/\{#([\w-]+)\}\s*$/); if (!m) return; if (r[m[1]]) throw new Error('ancla repetida ' + m[1]); let t = l.slice(0, m.index); if (/^\|/.test(t)) t = cab + ' ' + t; for (let k = i + 1; k < ls.length && /^\s{2,}[-•] /.test(ls[k]) && /^[-•] /.test(l); k++) t += ' ' + ls[k]; r[m[1]] = t; }); return r; };
if (cmd === 'ver') {
  let tema = '';
  qs.forEach((q, i) => { const n = i + 1; if (n < (+x || 1) || n > (+y || 1e9)) return; if (q.t !== tema) console.log('== ' + (tema = q.t)); console.log(`${n}. ${cor(q.p, 230)} ➜ ${cor(q.o[q.c], 200)}${/anterior|todas|ninguna|ambas|correctas|\) y /i.test(q.o[q.c]) ? ' [' + q.o.map(o => cor(o, 90)).join(' / ') + ']' : ''} ‹${cor(q.e || '', 210)}›`); });
} else if (cmd === 'poner') {
  const L = lineas(), prev = fs.existsSync(SAL) ? JSON.parse(fs.readFileSync(SAL, 'utf8')) : {}, visto = {}; let mal = 0;
  for (const l of fs.readFileSync(x, 'utf8').split(/\r?\n/)) {
    if (!l.trim()) continue; const [a, r] = l.split(':').map(s => s.trim());
    if (!L[a]) { console.log('NO EXISTE el ancla', a); mal++; continue; }
    for (const n of r.split(/\s+/)) { const q = qs[+n - 1]; if (!q) { console.log('número malo', a, n); mal++; continue; } if (visto[n]) { console.log('repetida', n, visto[n], a); mal++; } visto[n] = a; prev[q.id] = a; }
  }
  fs.mkdirSync(path.dirname(SAL), { recursive: true });
  fs.writeFileSync(SAL, '{\n' + Object.entries(prev).map(([k, v]) => `${JSON.stringify(k)}: ${JSON.stringify(v)}`).join(',\n') + '\n}\n');
  console.log(`puestas ${Object.keys(visto).length}, errores ${mal}, total ${Object.keys(prev).length}/${qs.length}`);
}
if (cmd === 'revisar' || cmd === 'aplicar') {
  const L = lineas(), A = fs.existsSync(SAL) ? JSON.parse(fs.readFileSync(SAL, 'utf8')) : {};
  const lim = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ*]/g, '').replace(/(\d)\.(\d{3})/g, '$1$2').replace(/(\d),0+(?!\d)/g, '$1').replace(/(\d+,\d*[1-9])0+(?!\d)/g, '$1');
  const toks = s => new Set(lim(s).match(/[a-z]{4,}|\d+(?:,\d+)?/g) || []);
  const sin = []; let sosp = 0;
  qs.forEach((q, i) => { const a = A[q.id]; if (!a) { sin.push(i + 1); return; } if (!L[a]) { console.log(i + 1, 'ancla inexistente', a); return; }
    const lw = [...toks(L[a])], k = [...toks(q.o[q.c])], raiz = w => w.length > 5 ? w.slice(0, 5) : w, tiene = w => lw.some(v => /\d/.test(w) ? v === w : raiz(v) === raiz(w));
    const nums = k.filter(w => /\d/.test(w) && !tiene(w)), pal = k.filter(w => !/\d/.test(w)), den = pal.filter(tiene).length;
    if (/^\W*((todas|ambas|ninguna|las dos|los dos|son correctas|las respuestas|todos los|tanto la)\b)/i.test(q.o[q.c])) return;
    if (nums.length || (pal.length && !den)) { sosp++; console.log(`? ${i + 1} {${a}} «${cor(q.p, 90)}» ➜ ${cor(q.o[q.c], 90)} | línea: ${cor(L[a], 130)}`); } });
  console.log(`sin ancla: ${sin.length} ${sin.join(' ')}\nsospechosas: ${sosp} de ${qs.length}`);
}
