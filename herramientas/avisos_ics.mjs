// Genera web/avisos/aviso-HH.ics: un evento diario (con alarma) a cada hora de 07 a 23, para el Calendario del iPhone.
// Uso: node herramientas/avisos_ics.mjs
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIR = path.join(RAIZ, 'web', 'avisos');
fs.mkdirSync(DIR, { recursive: true });
const URL_APP = 'https://remicone.github.io/opotest/';
for (let h = 7; h <= 23; h++) {
  const HH = String(h).padStart(2, '0'), fin = h === 23 ? '235900' : `${HH}2000`;
  const ics = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Opotest//ES', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH',
    'BEGIN:VTIMEZONE', 'TZID:Europe/Madrid',
    'BEGIN:STANDARD', 'DTSTART:19701025T030000', 'RRULE:FREQ=YEARLY;BYMONTH=10;BYDAY=-1SU', 'TZOFFSETFROM:+0200', 'TZOFFSETTO:+0100', 'END:STANDARD',
    'BEGIN:DAYLIGHT', 'DTSTART:19700329T020000', 'RRULE:FREQ=YEARLY;BYMONTH=3;BYDAY=-1SU', 'TZOFFSETFROM:+0100', 'TZOFFSETTO:+0200', 'END:DAYLIGHT',
    'END:VTIMEZONE',
    'BEGIN:VEVENT', 'UID:opotest-recordatorio-diario', 'DTSTAMP:20261213T120000Z',
    `DTSTART;TZID=Europe/Madrid:20261214T${HH}0000`, `DTEND;TZID=Europe/Madrid:20261214T${fin}`, 'RRULE:FREQ=DAILY',
    'SUMMARY:📝 Examen del día (Opotest)',
    `DESCRIPTION:20 preguntas. Abre Opotest: ${URL_APP}`, `URL:${URL_APP}`,
    'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:Toca hacer el examen del día en Opotest', 'TRIGGER:PT0M', 'END:VALARM',
    'END:VEVENT', 'END:VCALENDAR', ''].join('\r\n');
  fs.writeFileSync(path.join(DIR, `aviso-${HH}.ics`), ics);
}
console.log('Avisos generados en web/avisos/ (07 a 23 h)');
