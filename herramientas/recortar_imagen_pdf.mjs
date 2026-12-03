// node rotar.mjs <pdf relativo a 2026> <pág> <salida.jpg> [ancho] [grados: 90|-90|0] [recorte x0,y0,x1,y1 en fracción]
import { createCanvas } from '@napi-rs/canvas';
import * as pdfjs from 'pdfjs-dist/legacy/build/pdf.mjs';
import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '..');
const [rel, pag, out, ancho = '1800', grados = '0', rec = '0,0,1,1'] = process.argv.slice(2);
const pdf = await pdfjs.getDocument({ data: new Uint8Array(fs.readFileSync(path.join(root, rel))), verbosity: 0, isEvalSupported: false, standardFontDataUrl: path.join(here, 'node_modules', 'pdfjs-dist', 'standard_fonts') + path.sep }).promise;
const page = await pdf.getPage(+pag); const v1 = page.getViewport({ scale: 1 }); const vp = page.getViewport({ scale: +ancho / v1.width });
const c = createCanvas(Math.ceil(vp.width), Math.ceil(vp.height)); const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height);
await page.render({ canvasContext: x, viewport: vp }).promise;
const [a, b, cc, d] = rec.split(',').map(Number); const sx = a * c.width, sy = b * c.height, sw = (cc - a) * c.width, sh = (d - b) * c.height;
const g = +grados, rot = Math.abs(g) === 90; const o = createCanvas(Math.round(rot ? sh : sw), Math.round(rot ? sw : sh)); const y = o.getContext('2d');
y.fillStyle = '#fff'; y.fillRect(0, 0, o.width, o.height); y.translate(o.width / 2, o.height / 2); y.rotate(g * Math.PI / 180);
y.drawImage(c, sx, sy, sw, sh, -sw / 2, -sh / 2, sw, sh);
fs.writeFileSync(out, await o.encode('jpeg', 82)); console.log('ok', out, o.width + 'x' + o.height);
