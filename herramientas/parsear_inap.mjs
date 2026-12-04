// Trocea un cuestionario del INAP (Cuerpo General Auxiliar del Estado) con capa de texto.
// Formato: "PRIMERA PARTE" / "SEGUNDA PARTE", preguntas "N ." y opciones "a)".."d)", "Preguntas de reserva" en cada parte.
// Uso: node herramientas/parsear_inap.mjs <txt> <salida.json>
// Salida: [{parte:1|2, res:bool, n, p, o:[4], extra?}] (extra = texto que había tras la última opción, p. ej. una tabla)
import fs from 'fs';
const [, , ent, sal] = process.argv;
const lineas = fs.readFileSync(ent, 'utf8').split('\n')
  .filter(l => !/^=== página|^Página \d+ de \d+|^20\d\d - AUX/.test(l.trim()))
  .map(l => l.replace(/\s*Página \d+ de \d+.*$/, ''));
const out = []; let parte = 0, res = false, cur = null, opt = -1;
const cierra = () => { if (cur) out.push(cur); cur = null; opt = -1; };
for (const raw of lineas) {
  const l = raw.trim(); if (!l) continue;
  if (/^PRIMERA PARTE$/i.test(l)) { cierra(); parte = 1; res = false; continue; }
  if (/^SEGUNDA PARTE$/i.test(l)) { cierra(); parte = 2; res = false; continue; }
  if (/^Preguntas de reserva$/i.test(l)) { cierra(); res = true; continue; }
  const q = l.match(res ? /^(\d(?: ?\d)?) ?\.? (.*)$/ : /^(\d(?: ?\d)?) ?\. ?(.*)$/);
  if (q && (!cur || opt >= 3)) { cierra(); cur = { parte, res, n: q[1].replace(' ', ''), p: q[2], o: [] }; continue; }
  const o = l.match(/^([a-d]) ?\) ?(.*)$/);
  if (cur && o && 'abcd'.indexOf(o[1]) === opt + 1) { opt++; cur.o.push(o[2]); continue; }
  if (!cur) continue;
  if (opt === -1) cur.p += ' ' + l;
  else if (opt === 3 && /^[A-ZÁÉÍÓÚ ]{6,}$/.test(l)) { cur.extra = (cur.extra ? cur.extra + '\n' : '') + l; opt = 4; }
  else if (opt === 4) cur.extra += '\n' + l;
  else cur.o[opt] += ' ' + l;
}
cierra();
// Palabras partidas por el PDF ("Haciend a", "cu á l"): se unen si juntas forman una palabra que aparece en el documento.
const todo = lineas.join(' ');
const frec = {}; for (const w of todo.match(/[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+/g) || []) frec[w] = (frec[w] || 0) + 1;
const SUELTAS = new Set(['a', 'e', 'o', 'y', 'u']);
const esPal = w => SUELTAS.has(w) || (w.length > 1 && (frec[w] || 0) >= 2);
const junta = s => {
  const tk = s.split(' ');
  for (let i = 0; i < tk.length; i++) {
    const w = tk[i]; if (!/^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+$/.test(w) || esPal(w)) continue;
    const sig = (tk[i + 1] || '').match(/^([A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+)(.*)$/);
    if (sig && esPal(w + sig[1])) { tk.splice(i, 2, w + sig[1] + sig[2]); i--; continue; }
    const ant = tk[i - 1];
    if (ant && /^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+$/.test(ant) && esPal(ant + w)) { tk.splice(i - 1, 2, ant + w); i -= 2; }
  }
  return tk.join(' ');
};
const limpia = s => junta(s.replace(/\s+/g, ' ').trim()).replace(/ ([,.;:)?])/g, '$1').replace(/¿ /g, '¿').replace(/\b([A-ZÁÉÍÓÚ]) ([a-záéíóúñ]{2,})/g, '$1$2').trim();
for (const q of out) { q.p = limpia(q.p); q.o = q.o.map(limpia); }
fs.writeFileSync(sal, JSON.stringify(out, null, 0).replace(/\},\{/g, '},\n{'));
const cuenta = k => out.filter(k).length;
console.log('parte1', cuenta(q => q.parte === 1 && !q.res), 'res1', cuenta(q => q.parte === 1 && q.res), 'parte2', cuenta(q => q.parte === 2 && !q.res), 'res2', cuenta(q => q.parte === 2 && q.res), 'mal', out.filter(q => q.o.length !== 4).map(q => q.parte + '-' + q.n).join(','));
