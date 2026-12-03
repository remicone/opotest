// Monta un examen oficial a partir del borrador troceado (borrador/NN.json) y las notas (borrador/NN.notas.json).
// Las notas tienen: { meta: {ex, op, titulo, fecha, plantilla, nota}, temas: {"1-10": "Tema", ...}, e: {"n": "explicación"}, aviso: {"n": "..."} }
// Las preguntas sin respuesta en la plantilla (anuladas) se descartan. Uso: node herramientas/montar.mjs NN
import fs from 'fs'; import path from 'path';
const R = path.resolve(import.meta.dirname, '..'), id = process.argv[2];
const B = JSON.parse(fs.readFileSync(path.join(R, 'borrador', id + '.json'), 'utf8'));
const N = JSON.parse(fs.readFileSync(path.join(R, 'borrador', id + '.notas.json'), 'utf8'));
const limpiar = s => s
  .replace(/\s*\|\s*/g, ' ').replace(/\s—\s/g, ' ').replace(/([a-záéíóúñ])- ([a-záéíóúñ])/g, '$1$2')
  .replace(/\bEnel\b/g, 'En el').replace(/\bQuetiene\b/g, 'Que tiene').replace(/\bUntitulo\b/g, 'Un título').replace(/\bNoes\b/g, 'No es').replace(/\bnoes\b/g, 'no es')
  .replace(/\bAla\b/g, 'A la').replace(/\bAtensiones\b/g, 'A tensiones').replace(/desag[úi]e/g, 'desagüe').replace(/témica/g, 'térmica')
  .replace(/^[-–—.,:;|]+\s*/, '').replace(/\s*[\]|]+\s*$/, '').replace(/dm[*?³]?\s*[íi]s\b/g, 'dm³/s').replace(/\bdm[*?]?\s*[íi]?\/s/g, 'dm³/s').replace(/\bdm[*?](?=\W)/g, 'dm³').replace(/kg\/[ce]m[”?*"]?(?=\W|$)/g, 'kg/cm²').replace(/(\d)\s?em\b/g, '$1 cm')
  .replace(/\bjomada\b/g, 'jornada').replace(/\bNoes\b/g, 'No es').replace(/T[íi]tulo (Il|\|)$/, (m, x) => x === 'Il' ? 'Título II' : 'Título I').replace(/\s[-—.:;!,]+$/g, '').replace(/\s[A-Z]$/, '')
  .replace(/\b(m|mm)[?*”"]/g, '$1²').replace(/\bmr\./g, 'm².').replace(/dBa\b/g, 'dBA').replace(/IPXO/g, 'IPX0')
  .replace(/Anexo (lll|\[II|ill)/g, 'Anexo III').replace(/anexo \|/g, 'anexo I').replace(/\s+([.,:;])/g, '$1').replace(/\s{2,}/g, ' ').replace(/\s+e$/, '').trim();
const temaDe = n => { const k = Object.keys(N.temas).find(r => { if (r === n) return true; const [a, b] = r.split('-'); const x = parseInt(String(n).replace('R', '')), ra = String(a).startsWith('R'); if (ra !== String(n).startsWith('R')) return false; return x >= parseInt(a.replace('R', '')) && x <= parseInt((b || a).replace('R', '')); }); return k ? N.temas[k] : 'General'; };
const preg = [], vistos = new Set();
for (const q of B) {
  if (vistos.has(q.n)) continue; vistos.add(q.n);
  if (q.c === null || q.c === undefined || q.c < 0) continue;
  if (!N.e[q.n]) throw new Error('Falta explicación de la ' + q.n);
  const o = (N.o && N.o[q.n]) || q.o.map(limpiar), p = (N.p && N.p[q.n]) || limpiar(q.p);
  if (o.length < 3 || !(q.c < o.length)) throw new Error('Opciones raras en la ' + q.n);
  preg.push({ n: q.n, t: temaDe(q.n), p, o, c: q.c, e: N.e[q.n], ...(N.aviso && N.aviso[q.n] ? { aviso: N.aviso[q.n] } : {}), ...(N.img && N.img[q.n] ? { img: N.img[q.n] } : {}) });
}
const out = { ...N.meta, preg };
fs.writeFileSync(path.join(R, 'limpio', N.meta.ex + '.json'), JSON.stringify(out, null, 0).replace('"preg":[', '\n"preg":[\n').replace(/\},\{"n"/g, '},\n{"n"'));
console.log(N.meta.ex, preg.length, 'preguntas');
