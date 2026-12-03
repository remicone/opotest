// Genera los iconos de la app (web/icono-*.png)
import path from 'path'; import fs from 'fs'; import { createRequire } from 'module';
const req = createRequire(path.resolve(import.meta.dirname, '../../.biblioteca/x.js'));
const { createCanvas } = req('@napi-rs/canvas');
for (const s of [180, 192, 512]) {
  const c = createCanvas(s, s), g = c.getContext('2d');
  const gr = g.createLinearGradient(0, 0, s, s); gr.addColorStop(0, '#4f46e5'); gr.addColorStop(1, '#7c3aed');
  g.fillStyle = gr; g.fillRect(0, 0, s, s);
  // hoja de test
  const u = s / 100; g.fillStyle = '#ffffff'; g.beginPath(); g.roundRect(26 * u, 20 * u, 48 * u, 60 * u, 7 * u); g.fill();
  g.fillStyle = '#c7d2fe'; for (let i = 0; i < 3; i++) { g.beginPath(); g.roundRect(34 * u, (32 + i * 14) * u, 9 * u, 9 * u, 2 * u); g.fill(); g.beginPath(); g.roundRect(47 * u, (35 + i * 14) * u, 19 * u, 3.4 * u, 1.7 * u); g.fill(); }
  // tic verde
  g.strokeStyle = '#16a34a'; g.lineWidth = 3.4 * u; g.lineCap = 'round'; g.lineJoin = 'round';
  g.beginPath(); g.moveTo(35.5 * u, 50.5 * u); g.lineTo(38.3 * u, 53.5 * u); g.lineTo(42.5 * u, 47.5 * u); g.stroke();
  // estrella
  g.fillStyle = '#fbbf24'; g.beginPath(); const cx = 72 * u, cy = 74 * u, R = 13 * u;
  for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? R * .45 : R; g.lineTo(cx + r * Math.cos(a), cy + r * Math.sin(a)); } g.closePath(); g.fill();
  fs.writeFileSync(path.resolve(import.meta.dirname, `../web/icono-${s}.png`), c.toBuffer('image/png'));
}
console.log('iconos ok');
