// Corrige textos de limpio/ sin cambiar el formato: node herramientas/retocar.mjs <retoques.txt>
// Cada retoque: «@ id-pregunta» y debajo pares de líneas «- texto que hay» / «+ texto que va» (tiene que aparecer una sola vez en esa pregunta).
import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const L = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'limpio');
const arch = {}; for (const f of fs.readdirSync(L).filter(f => f.endsWith('.json'))) { const t = fs.readFileSync(path.join(L, f), 'utf8'), m = t.match(/"ex"\s*:\s*"([^"]+)"/); arch[m ? m[1] : f.slice(0, -5)] = { f, t }; }
let id = null, de = null, ok = 0, mal = 0; const toc = new Set(); const j = s => JSON.stringify(s).slice(1, -1);
for (const l of fs.readFileSync(process.argv[2], 'utf8').split(/\r?\n/)) {
  if (l.startsWith('@ ')) { id = l.slice(2).trim(); continue; }
  if (l.startsWith('- ')) { de = l.slice(2); continue; }
  if (!l.startsWith('+')) continue;
  const a = l.slice(2), i = Object.keys(arch).filter(k => id.startsWith(k + '-')).sort((x, y) => y.length - x.length)[0];
  if (!i) { console.log('sin archivo', id); mal++; continue; }
  const n = id.slice(i.length + 1), A = arch[i], ls = A.t.split('\n'), k = ls.findIndex(x => new RegExp(`^(\\s*|.*"preg"\\s*:\\s*\\[\\s*)\\{\\s*"n"\\s*:\\s*"?${n}"?\\s*,`).test(x));
  if (k < 0) { console.log('no encuentro la línea de', id); mal++; continue; }
  const pd = [j(de), de].find(s => ls[k].split(s).length === 2); if (!pd) { console.log('no casa (o varias veces)', id, '«' + de.slice(0, 60) + '»'); mal++; continue; }
  ls[k] = ls[k].split(pd).join(pd === j(de) ? j(a) : a); A.t = ls.join('\n'); JSON.parse(A.t); toc.add(i); ok++;
}
for (const i of toc) fs.writeFileSync(path.join(L, arch[i].f), arch[i].t);
console.log(`retoques ${ok}, fallos ${mal}`);
