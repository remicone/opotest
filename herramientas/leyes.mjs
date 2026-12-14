// Detecta la ley y el artículo en que se basa una pregunta (mirando la explicación y el enunciado)
// para el botón «📖 Ver en el BOE», que abre el texto consolidado en ese artículo: boe.es/buscar/act.php?id=<id>#a<art>
// Los id están comprobados uno a uno contra el título en boe.es (2026-12-09).
export const LEYES = {
  CE: { id: 'BOE-A-1978-31229', n: 'Constitución Española', r: /\bCE\b|Constituci[oó]n( Española)?\b(?! (y|del Estatuto))/ },
  EAA: { id: 'BOE-A-2007-8444', n: 'Estatuto de Autonomía de Aragón', r: /\bEAA\b|Estatuto de Autonom[ií]a|Estatuto de Arag[oó]n|LO 5\/2007|Orgánica 5\/2007/i },
  LPAC: { id: 'BOE-A-2015-10565', n: 'Ley 39/2015 (LPAC)', r: /\bLPAC(AP)?\b|Ley 39\/2015|39\/2015/ },
  LRJSP: { id: 'BOE-A-2015-10566', n: 'Ley 40/2015 (LRJSP)', r: /\bLRJSP\b|Ley 40\/2015|40\/2015/ },
  EBEP: { id: 'BOE-A-2015-11719', n: 'TREBEP (RDLeg 5/2015)', r: /\bT?R?EBEP\b|Legislativo 5\/2015|RDL(eg)? 5\/2015|Estatuto B[aá]sico del Empleado/i },
  LPRL: { id: 'BOE-A-1995-24292', n: 'Ley 31/1995 (Prevención de Riesgos Laborales)', r: /\bLPRL\b|Ley 31\/1995|31\/1995/ },
  LBRL: { id: 'BOE-A-1985-5392', n: 'Ley 7/1985 (Bases de Régimen Local)', r: /\bLBRL\b|Ley 7\/1985|7\/1985/ },
  TRRL: { id: 'BOE-A-1986-9865', n: 'RDLeg 781/1986 (TR Régimen Local)', r: /\bTRRL\b|781\/1986/ },
  TRLRHL: { id: 'BOE-A-2004-4214', n: 'TR Ley de Haciendas Locales (RDLeg 2/2004)', r: /\bTRLRHL\b|\bLRHL\b|Legislativo 2\/2004|RDL(eg)? 2\/2004|Haciendas Locales/i },
  LOIG: { id: 'BOE-A-2007-6115', n: 'LO 3/2007 (Igualdad)', r: /\bLOIEMH\b|\bLOI\b|(LO|Orgánica) 3\/2007|Ley de Igualdad/ },
  LOVG: { id: 'BOE-A-2004-21760', n: 'LO 1/2004 (Violencia de género)', r: /(LO|Orgánica) 1\/2004/ },
  LTBG: { id: 'BOE-A-2013-12887', n: 'Ley 19/2013 (Transparencia)', r: /\bLTAIBG\b|\bLTBG\b|Ley 19\/2013|19\/2013/ },
  LOPDGDD: { id: 'BOE-A-2018-16673', n: 'LO 3/2018 (Protección de datos)', r: /\bLOPDGDD\b|(LO|Orgánica) 3\/2018/ },
  LCSP: { id: 'BOE-A-2017-12902', n: 'Ley 9/2017 (Contratos del Sector Público)', r: /\bLCSP\b|Ley 9\/2017/ },
  LG: { id: 'BOE-A-1997-25336', n: 'Ley 50/1997 (del Gobierno)', r: /Ley 50\/1997|Ley del Gobierno/ },
  REBT: { id: 'BOE-A-2002-18099', n: 'Reglamento electrotécnico para baja tensión (RD 842/2002)', r: /\bREBT\b|ITC-BT|842\/2002/ },
  RITE: { id: 'BOE-A-2007-15820', n: 'Reglamento de Instalaciones Térmicas (RITE)', r: /\bRITE\b|1027\/2007/ },
  RIPCI: { id: 'BOE-A-2017-6606', n: 'Reglamento de instalaciones de protección contra incendios (RIPCI)', r: /\bRIPCI\b|513\/2017/ },
  RDSEN: { id: 'BOE-A-1997-8668', n: 'RD 485/1997 (Señalización de seguridad)', r: /485\/1997/ },
  RDLT: { id: 'BOE-A-1997-8669', n: 'RD 486/1997 (Lugares de trabajo)', r: /486\/1997/ },
  CTE: { id: 'BOE-A-2006-5515', n: 'Código Técnico de la Edificación (RD 314/2006)', r: /\bCTE\b|C[oó]digo T[eé]cnico de la Edificaci[oó]n|314\/2006/ },
  LJCA: { id: 'BOE-A-1998-16718', n: 'Ley 29/1998 (Jurisdicción Contencioso-administrativa)', r: /\bLJCA\b|29\/1998/ },
  LINC: { id: 'BOE-A-1985-151', n: 'Ley 53/1984 (Incompatibilidades)', r: /53\/1984/ },
  LPAP: { id: 'BOE-A-2003-20254', n: 'Ley 33/2003 (Patrimonio de las AA. PP.)', r: /\bLPAP\b|33\/2003/ },
  LGP: { id: 'BOE-A-2003-21614', n: 'Ley 47/2003 (General Presupuestaria)', r: /\bLGP\b|47\/2003/ },
  RDSPE: { id: 'BOE-A-2021-5032', n: 'RD 203/2021 (Sector público por medios electrónicos)', r: /203\/202[13]/ },
  RGI: { id: 'BOE-A-1995-8729', n: 'RD 364/1995 (Ingreso y provisión de puestos)', r: /364\/1995/ },
  RRFL: { id: 'BOE-A-1986-10798', n: 'RD 861/1986 (Retribuciones de funcionarios locales)', r: /861\/1986/ },
  RSFL: { id: 'BOE-A-1991-15126', n: 'RD 896/1991 (Selección de funcionarios locales)', r: /896\/1991/ },
  LMRFP: { id: 'BOE-A-1984-17387', n: 'Ley 30/1984 (Reforma de la Función Pública)', r: /30\/1984/ },
  LTAR: { id: 'BOE-A-2015-5332', n: 'Ley 8/2015 (Transparencia de Aragón)', r: /Ley 8\/2015/ },
  LIAR: { id: 'BOE-A-2018-11932', n: 'Ley 7/2018 (Igualdad en Aragón)', r: /Ley 7\/2018/ },
  LSPA: { id: 'BOE-A-2021-12701', n: 'Ley 5/2021 (Sector Público Autonómico de Aragón)', r: /Ley 5\/2021/ },
};
// leyes sin artículos numerados que sirvan de ancla (el artículo se queda sin ancla, se abre la norma)
const SIN_ANCLA = new Set(['CTE', 'RITE', 'RIPCI']);
const POR_TEMA = { 'Procedimiento administrativo': 'LPAC', 'Constitución': 'CE', 'Estatuto de Aragón': 'EAA', 'Empleado público (EBEP)': 'EBEP', 'Régimen jurídico (Ley 40/2015)': 'LRJSP', 'Transparencia': 'LTBG' };
const ART = /\b(?:art(?:ículo|s?\.)?|arts\.?)\s*(\d{1,3})(?:\s*(bis|ter))?\b/gi;

function enTexto(s) {
  if (!s) return null;
  const leyes = Object.entries(LEYES).filter(([, l]) => l.r.test(s)).map(([k]) => k);
  for (const m of s.matchAll(ART)) {
    const tras = s.slice(m.index, m.index + m[0].length + 70);
    const cerca = Object.keys(LEYES).map(k => [k, tras.search(LEYES[k].r)]).filter(x => x[1] >= 0).sort((a, b) => a[1] - b[1])[0]; // la ley nombrada justo detrás del artículo
    const k = (cerca && cerca[0]) || (leyes.length === 1 ? leyes[0] : null);
    if (k) return { ley: k, art: SIN_ANCLA.has(k) ? null : m[1] + (m[2] ? m[2].toLowerCase() : '') };
  }
  return leyes.length === 1 ? { ley: leyes[0], art: null } : null;
}
export function detectar(q) {
  const r = enTexto(q.e) || enTexto(q.p);
  if (r) return r;
  // si la explicación cita «art. N» sin decir de qué ley, la del tema
  const k = POR_TEMA[q.t];
  if (k) { const m = [...(q.e + ' ' + q.p).matchAll(ART)][0]; return { ley: k, art: m ? m[1] + (m[2] ? m[2].toLowerCase() : '') : null }; }
  return null;
}
