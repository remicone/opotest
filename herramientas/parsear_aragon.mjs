// Trocea un cuestionario del IAAP (Gobierno de Aragón) con capa de texto: preguntas "N. -" y opciones "A)".."D)".
// Uso: node herramientas/parsear_aragon.mjs <txt> <salida.json>
import fs from 'fs';
const [, , ent, sal] = process.argv;
let t = fs.readFileSync(ent, 'utf8').split('\n')
  .filter(l => !/^FIRMADO ELECTR|^=== página|^Página \d+ de \d+|^INSTITUTO ARAGON|^ADMINISTRACIÓN PÚBLICA$|^Entrada:/.test(l.trim()))
  .join('\n');
// Reparación de palabras partidas por el PDF ("acu erdo", "t rabajo"): se une un fragmento que no aparece
// como palabra en el documento con su vecino si juntos forman una palabra que sí aparece.
const frec = {}; for (const w of t.match(/[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+/g) || []) frec[w] = (frec[w] || 0) + 1;
const SUELTAS = new Set(['a', 'e', 'o', 'y', 'u', 'A', 'B', 'C', 'D', 'E', 'O', 'Y']);
const esPal = w => SUELTAS.has(w) || (w.length > 1 && (frec[w] || 0) >= 2);
const junta = s => {
  const tk = s.split(' ');
  for (let i = 0; i < tk.length; i++) {
    const w = tk[i]; if (!/^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+$/.test(w) || esPal(w)) continue;
    const sig = (tk[i + 1] || '').match(/^([A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+)(.*)$/);
    if (sig && (frec[w + sig[1]] || 0) >= 1 && esPal(w + sig[1])) { tk.splice(i, 2, w + sig[1] + sig[2]); i--; continue; }
    const ant = tk[i - 1];
    if (ant && /^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+$/.test(ant) && esPal(ant + w)) { tk.splice(i - 1, 2, ant + w); i -= 2; }
  }
  return tk.join(' ');
};
// Restos que la regla automática no ve (los dos trozos parecen palabras).
const FIX = [['r evisión', 'revisión'], ['vi cepresidentas', 'vicepresidentas'], ['prov incial', 'provincial'], ['territor io', 'territorio'], ['siste mas', 'sistemas'], ['fund amentos', 'fundamentos'], ['cue stión', 'cuestión'], ['emis ión', 'emisión'], ['estatut aria', 'estatutaria'], ['insta lación', 'instalación'], ['v acaciones', 'vacaciones'], ['Secretar ias', 'Secretarias'], ['ha n sido', 'han sido'], ['Cu entas', 'Cuentas'], ['abr ir', 'abrir'], ['a utorización', 'autorización'], ['habrá u n', 'habrá un'], ['N ormal', 'Normal'], ['est ablece', 'establece'], ['com pletos', 'completos'], ['genera n', 'generan'], ['asunt o', 'asunto'], ['Diput ación', 'Diputación'], ['Ini cio', 'Inicio'], ['“ orden alfabético ”', '“orden alfabético”']];
const arregla = s => FIX.reduce((a, [x, y]) => a.split(x).join(y), s);
const preg = [];
const re = /(?:^|\n)\s*(\d(?: ?\d){0,2})\s*\.?\s*[-–]\s*([\s\S]*?)(?=\n\s*\d(?: ?\d){0,2}\s*\.?\s*[-–]\s|$)/g;
let m;
const limpia = s => arregla(junta(s.replace(/\s+/g, ' ').trim())).replace(/ ([,.;:)])/g, '$1').replace(/\( /g, '(').replace(/\bC E\b/g, 'CE').trim();
while ((m = re.exec(t))) {
  const n = m[1].replace(/ /g, ""), cuerpo = m[2];
  const partes = cuerpo.split(/\n\s*([A-D])\s*\)\s*/);
  if (partes.length < 9) { console.log('?', n, partes.length); continue; }
  const p = limpia(partes[0]); const o = [];
  for (let i = 1; i < partes.length; i += 2) o.push(limpia(partes[i + 1]));
  preg.push({ n, p, o: o.slice(0, 4) });
}
fs.writeFileSync(sal, JSON.stringify(preg, null, 0).replace(/\},\{/g, '},\n{'));
console.log(preg.length, 'preguntas', preg.map(q => q.n).join(','));
