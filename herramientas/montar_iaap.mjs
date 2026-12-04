// Monta un examen del IAAP (Gobierno de Aragón) a partir del JSON troceado y de la clave.
// Uso: node herramientas/montar_iaap.mjs <preguntas.json> <clave.json> <meta.json> <salida.json>
// meta: {ex, op, titulo, fecha, plantilla, nota, anuladas:[n], reservas:{"101":"73",...}, aviso:{n:texto}, e:{n:texto}, sup:{}, s:{n:"1"}}
import fs from 'fs';
const [, , fp, fk, fm, fs_] = process.argv;
const P = JSON.parse(fs.readFileSync(fp, 'utf8')), K = JSON.parse(fs.readFileSync(fk, 'utf8')), M = JSON.parse(fs.readFileSync(fm, 'utf8'));
const TEMAS = [
  [/Ofimática|Windows|Word|Excel|correo electrónico|malware|ordenador|POP e IMAP|PowerPoint|Outlook|disco duro/i, 'Ofimática'],
  [/Unión Europea|Comisión Europea|Consejo Europeo|Parlamento Europeo|Tratado de Funcionamiento/i, 'Unión Europea'],
  [/Estatuto de Autonomía de Aragón|Cortes de Aragón|Presidente de Aragón/i, 'Estatuto de Aragón'],
  [/Ley 5\/2021|Sector Público Autonómico/i, 'Organización de la Administración de Aragón'],
  [/Convenio Colectivo|Acuerdo sobre condiciones de trabajo/i, 'Personal laboral y condiciones de trabajo (Aragón)'],
  [/Función Pública de (la Comunidad Autónoma de )?Aragón|Ordenación de la Función Pública/i, 'Función pública de Aragón'],
  [/Estatuto Básico|TREBEP|funcionari/i, 'Empleado público (EBEP)'],
  [/Ley 39\/2015|Procedimiento Administrativo|recurso de reposición|recurso de alzada|recurso extraordinario/i, 'Procedimiento administrativo'],
  [/Ley 40\/2015|Régimen Jurídico del Sector Público/i, 'Régimen jurídico (Ley 40/2015)'],
  [/Ley 31\/1995|Prevención de Riesgos/i, 'Prevención de riesgos'],
  [/Protección de Datos|3\/2018|Reglamento \(UE\) 2016\/679/i, 'Protección de datos'],
  [/igualdad|mujeres|género/i, 'Igualdad y violencia de género'],
  [/Transparencia/i, 'Transparencia'],
  [/Calidad de los Servicios|quejas|atención a la ciudadanía|atención al ciudadano/i, 'Atención al ciudadano'],
  [/Archivos?/i, 'Archivo'],
  [/\bCE\b|Constitución/i, 'Constitución'],
];
const tema = q => (TEMAS.find(([re]) => re.test(q.p + ' ' + q.o.join(' '))) || [, M.tOtros || 'Otros'])[1];
const preg = [];
for (const q of P) {
  const n = q.n; if ((M.anuladas || []).includes(n)) continue;
  const esRes = +n > (M.ultima || 100);
  if (esRes && !(M.reservas || {})[n] && !M.todasReservas) continue;
  const c = 'ABCD'.indexOf(K[n]); if (c < 0) { console.log('sin clave', n); continue; }
  const sust = (M.reservas || {})[n]; const nr = esRes && M.resBase ? String(+n - M.resBase) : n;
  const p = (esRes ? (sust ? `(Reserva ${nr}, sustituyó a la ${sust}, anulada) ` : `(Reserva ${nr}) `) : '') + q.p.replace(/\s*PREGUNTAS DE RESERVA\s*$/i, '');
  const o = q.o.map(x => x.replace(/\s*PREGUNTAS DE RESERVA\s*$/i, '').replace(/[.]$/, ''));
  const norma = /artículo|Ley|Real Decreto|Constitución|CE|Estatuto|Reglamento|Decreto|Convenio|TREBEP/.test(q.p);
  const incorrecta = /INCORRECTA|NO (es|será|se|reúnen|figura|corresponde|está|se corresponde)|cuál.*NO/i.test(q.p);
  const e = (M.e || {})[n] || (incorrecta ? `Respuesta de la plantilla oficial: la ${'abcd'[c]}), ${norma ? "que es la que NO se ajusta a la norma citada; las demás opciones sí la recogen." : "que es la incorrecta; las demás opciones son válidas."}` : `Respuesta de la plantilla oficial: «${o[c]}». ${norma ? "Es lo que establece la norma citada en el enunciado." : ""}`.trim());
  preg.push({ n: esRes ? 'R' + nr : n, t: (M.t || {})[n] || tema(q), p, o, c, e, ...((M.aviso || {})[n] ? { aviso: M.aviso[n] } : {}), ...((M.s || {})[n] ? { s: M.s[n] } : {}) });
}
const { ex, op, titulo, fecha, plantilla, nota, sup } = M;
fs.writeFileSync(fs_, JSON.stringify({ ex, op, titulo, fecha, plantilla, nota, ...(sup ? { sup } : {}), preg }).replace(/\},\{"n"/g, '},\n{"n"'));
console.log(preg.length, 'preguntas;', Object.entries(preg.reduce((a, q) => (a[q.t] = (a[q.t] || 0) + 1, a), {})).map(x => x.join(':')).join(', '));
