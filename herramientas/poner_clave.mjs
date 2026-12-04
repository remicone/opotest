// Fija el usuario y la contraseña de un perfil de Opotest.
// Uso: node herramientas/poner_clave.mjs <perfil> <usuario>      (perfil: adrian | vero)
// Pide la contraseña sin mostrarla y guarda en web/index.html solo su huella (PBKDF2-SHA256, 600 000 vueltas, sal aleatoria).
// Después hay que publicar la app para que el cambio llegue a los móviles.
import fs from 'fs'; import path from 'path'; import crypto from 'crypto';

const [perfil, usuario] = process.argv.slice(2);
if (!perfil || !usuario) { console.log('Uso: node herramientas/poner_clave.mjs <perfil> <usuario>'); process.exit(1); }
const HTML = path.resolve(import.meta.dirname, '..', 'web', 'index.html');

function pedir(texto) {
  return new Promise(res => {
    process.stdout.write(texto);
    const ent = process.stdin; let s = '';
    ent.setRawMode(true); ent.resume(); ent.setEncoding('utf8');
    const al = c => {
      for (const ch of c) {
        if (ch === '\r' || ch === '\n') { ent.setRawMode(false); ent.pause(); ent.off('data', al); process.stdout.write('\n'); return res(s); }
        if (ch === '\u0003') process.exit(1);
        if (ch === '\u007f' || ch === '\b') { if (s) { s = s.slice(0, -1); process.stdout.write('\b \b'); } continue; }
        s += ch; process.stdout.write('*');
      }
    };
    ent.on('data', al);
  });
}

const p1 = await pedir(`Contraseña para «${perfil}» (usuario «${usuario}»): `);
if (p1.length < 6) { console.log('Mínimo 6 caracteres. No se ha cambiado nada.'); process.exit(1); }
if (await pedir('Repítela: ') !== p1) { console.log('No coinciden. No se ha cambiado nada.'); process.exit(1); }

const sal = crypto.randomBytes(16).toString('hex'), it = 600000;
const h = crypto.pbkdf2Sync(p1, Buffer.from(sal, 'hex'), it, 32, 'sha256').toString('hex');
let html = fs.readFileSync(HTML, 'utf8');
const m = html.match(/const ACCESO = (\{.*?\}); \/\/ fin ACCESO/s);
if (!m) { console.log('No encuentro el bloque ACCESO en index.html.'); process.exit(1); }
const acc = JSON.parse(m[1]);
acc[perfil] = { u: usuario.trim().toLowerCase(), sal, it, h };
html = html.replace(m[0], `const ACCESO = ${JSON.stringify(acc)}; // fin ACCESO`);
fs.writeFileSync(HTML, html);
console.log(`Listo: «${perfil}» ya tiene usuario y contraseña fijos. Publica la app para que llegue a los móviles.`);
