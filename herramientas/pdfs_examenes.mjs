// Recorta el PDF original de cada examen oficial (solo las páginas de preguntas, sin plantillas) a web/pdf/<ex>.pdf.
// Mapa en fuente/pdfs.json. Si el recorte pesa más de 3 MB (escaneos), rehace las páginas como JPEG a ~150 ppp.
// Uso: node herramientas/pdfs_examenes.mjs [ex ...]     (sin argumentos: todos)
import fs from 'node:fs'; import path from 'node:path'; import { createRequire } from 'node:module';
const RAIZ = path.resolve(import.meta.dirname, '..'), D2026 = path.resolve(RAIZ, '..'), BIB = path.join(D2026, '.biblioteca');
const req = createRequire(path.join(BIB, 'package.json'));
const { PDFDocument } = req('pdf-lib');
const { createCanvas } = req('@napi-rs/canvas');
const pdfjs = await import('file:///' + path.join(BIB, 'node_modules/pdfjs-dist/legacy/build/pdf.mjs').replace(/\\/g, '/'));
const mapa = JSON.parse(fs.readFileSync(path.join(RAIZ, 'fuente/pdfs.json'), 'utf8'));
const SAL = path.join(RAIZ, 'web/pdf'); fs.mkdirSync(SAL, { recursive: true });
const MAX = 3 * 1024 * 1024, ANCHO = 1240;
// los nombres de JORGE vienen de un zip con tildes descompuestas (NFD): se busca cada tramo de la ruta sin mirar la forma
function ruta(rel) {
  let p = D2026;
  for (const seg of rel.split('/')) {
    const ok = fs.readdirSync(p).find(n => n.normalize('NFC') === seg.normalize('NFC'));
    if (!ok) throw new Error('No encuentro ' + seg + ' en ' + p);
    p = path.join(p, ok);
  }
  return p;
}
const paginas = (p, n) => !p || p === 'all' ? [...Array(n).keys()] : p.split(',').flatMap(r => { const [a, b = a] = r.split('-').map(Number); return Array.from({ length: b - a + 1 }, (_, i) => a - 1 + i); });
const solo = process.argv.slice(2);
let total = 0;
for (const [ex, m] of Object.entries(mapa)) {
  if (ex === '_' || !m.f || (solo.length && !solo.includes(ex))) continue;
  const datos = fs.readFileSync(ruta(m.f));
  const src = await PDFDocument.load(datos, { ignoreEncryption: true });
  const ps = paginas(m.p, src.getPageCount());
  let out = await PDFDocument.create();
  (await out.copyPages(src, ps)).forEach(pg => out.addPage(pg));
  let bytes = await out.save(), modo = 'copia';
  if (bytes.length > MAX) { // escaneo pesado: rasterizar a JPEG
    const doc = await pdfjs.getDocument({ data: new Uint8Array(datos), verbosity: 0, isEvalSupported: false }).promise;
    out = await PDFDocument.create();
    for (const i of ps) {
      const pg = await doc.getPage(i + 1), v1 = pg.getViewport({ scale: 1 }), vp = pg.getViewport({ scale: ANCHO / v1.width });
      const c = createCanvas(Math.ceil(vp.width), Math.ceil(vp.height)), ctx = c.getContext('2d');
      ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height);
      await pg.render({ canvasContext: ctx, viewport: vp }).promise;
      const img = await out.embedJpg(c.toBuffer('image/jpeg', 62));
      out.addPage([v1.width, v1.height]).drawImage(img, { x: 0, y: 0, width: v1.width, height: v1.height });
    }
    bytes = await out.save(); modo = 'jpeg';
  }
  out.setTitle(ex);
  fs.writeFileSync(path.join(SAL, ex + '.pdf'), bytes); total += bytes.length;
  console.log(ex.padEnd(36), String(ps.length).padStart(3), 'págs', (bytes.length / 1048576).toFixed(2).padStart(6), 'MB', modo);
}
console.log('Total', (total / 1048576).toFixed(1), 'MB');
