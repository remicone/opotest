// Prepara un examen del INAP (troceado con parsear_inap.mjs) para montar_iaap.mjs: separa las dos partes,
// numera las reservas a continuación (parte 1: 61-65; parte 2: 51-55) y lee la plantilla definitiva de dos columnas.
// Uso: node herramientas/preparar_inap.mjs <troceado.json> <plantilla.txt> <carpeta_salida>
import fs from 'fs'; import path from 'path';
const [, , fj, fk, dir] = process.argv;
const P = JSON.parse(fs.readFileSync(fj, 'utf8'));
const lin = fs.readFileSync(fk, 'utf8').split('\n').map(l => l.trim()).filter(Boolean);
const K1 = {}, K2 = {}; let fase = 0; // 0: pares de columnas; 1: tras la 1ª cabecera de reserva; 2: tras la 2ª
for (const l of lin) {
  if (/^Preguntas de reserva/i.test(l)) { fase++; continue; }
  const pares = [...l.matchAll(/(\d{1,2}) \. ([a-dA-D]|Anulada)\b/g)].map(m => [+m[1], m[2].length > 1 ? null : m[2].toUpperCase()]);
  if (!pares.length) continue;
  if (pares.length === 2) { K1[pares[0][0]] = pares[0][1]; K2[pares[1][0]] = pares[1][1]; continue; }
  const [n, c] = pares[0];
  if (n > 50) K1[n] = c; else if (fase === 0 && n > 50) K1[n] = c;
  else if (fase === 1) K2[50 + n] = c; else if (fase >= 2) K1[60 + n] = c;
}
for (const [parte, K, ult] of [[1, K1, 60], [2, K2, 50]]) {
  const Q = P.filter(q => q.parte === parte).map(q => ({ n: String(q.res ? ult + +q.n : +q.n), p: q.p, o: q.o }));
  const Kok = Object.fromEntries(Object.entries(K).filter(([, v]) => v));
  const anul = Object.entries(K).filter(([, v]) => !v).map(([k]) => k);
  fs.writeFileSync(path.join(dir, `p${parte}.json`), JSON.stringify(Q));
  fs.writeFileSync(path.join(dir, `k${parte}.json`), JSON.stringify(Kok));
  console.log('parte', parte, 'preguntas', Q.length, 'claves', Object.keys(Kok).length, 'anuladas', anul.join(','));
}
