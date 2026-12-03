// node texto_pdf.mjs <pdf> [salida.txt]  -> texto de un PDF con capa de texto, por líneas
import fs from 'fs'; import path from 'path'; import { createRequire } from 'module';
const req = createRequire(path.resolve(import.meta.dirname, '../../.biblioteca/x.js'));
import { pathToFileURL } from 'url'; const pdfjs = await import(pathToFileURL(req.resolve('pdfjs-dist/legacy/build/pdf.mjs')).href);
const pdf = await pdfjs.getDocument({ data: new Uint8Array(fs.readFileSync(process.argv[2])), verbosity: 0 }).promise;
const out = [];
for (let n = 1; n <= pdf.numPages; n++) {
  const tc = await (await pdf.getPage(n)).getTextContent();
  const rows = new Map();
  for (const it of tc.items) { const y = Math.round(it.transform[5] / 3); if (!rows.has(y)) rows.set(y, []); rows.get(y).push([it.transform[4], it.str]); }
  out.push(`=== página ${n} ===`, ...[...rows.entries()].sort((a, b) => b[0] - a[0]).map(([, r]) => r.sort((a, b) => a[0] - b[0]).map(x => x[1]).join(' ').replace(/\s+/g, ' ').trim()).filter(Boolean));
}
if (process.argv[3]) fs.writeFileSync(process.argv[3], out.join('\n')); else console.log(out.join('\n'));
