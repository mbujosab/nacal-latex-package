// Genera ../nacal-mathjax.js y ../nacal-mathjax.json a partir de ../nacal.sty.
//
//   node mathjax/genera.mjs          (o: make mathjax)
//
// Lee de nacal.sty la firma y el cuerpo de las macros de macros.txt y de
// todas las macros del paquete de las que dependen, y los mete en
// plantilla.js. Así las definiciones para MathJax son las del paquete y no
// se desfasan. Lo único escrito a mano son los AJUSTES de abajo: las pocas
// macros cuyo cuerpo usa cosas de TeX que MathJax no tiene.

import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const aqui = dirname(fileURLToPath(import.meta.url));
const raiz = join(aqui, '..');

// nombre: [firma de xparse, cuerpo]. Sustituyen a lo que diga nacal.sty.
const AJUSTES = {
  // En el paquete compone antes el argumento en una caja (por las familias
  // matemáticas); el resultado visible es este.
  RidxE: ['mmm', '{{#1}_{#2}^{#3}}'],
  // Del paquete leftidx, que MathJax no tiene.
  leftidx: ['mmm', '{\\vphantom{#2}}#1#2#3'],
  // \vv es del paquete esvect, que MathJax no tiene; \vec es lo más parecido
  // en letras sueltas (decidido por Marcos el 19/12/2026).
  vect: ['om', '\\IfNoValueTF{#1} {\\vec{\\nacalmin{#2}}} {\\vec{\\nacalmin{#2}}_{#1}}'],
  // En el paquete se dibuja con picture y \mathpalette; dos «+» superpuestos
  // se parecen (decidido por Marcos el 19/12/2026).
  concat: ['', '\\mathbin{+\\mkern-10mu+}'],
  // En el paquete el subíndice empieza con \! (compensa el hueco que LaTeX
  // deja tras la τ); MathJax no deja ese hueco y el índice se montaría.
  OEg: ['O{}O{}', '\\RidxE{\\TrEl}{#1}{#2}'],
  dOEgE: ['mm', '\\RidxE{\\TrEl}{#1}{#2}'],
  // En el paquete el subíndice es _{\scriptstyle{#2}}: sin opcional no queda
  // _{} y no se quitaría (MathJax deja un hueco). Un subíndice ya va en ese
  // tamaño, así que \scriptstyle sobra.
  norma: ['sO{}m', '\\IfBooleanTF#1 {{\\left\\lVert{#3}\\right\\rVert}_{#2}} {{\\lVert{#3}\\rVert}_{#2}}'],
};
// Comandos internos (con @, que MathJax no admite en un nombre) y el nombre
// con el que los define plantilla.js.
const INTERNOS = { 'nacal@min': 'nacalmin', 'nacal@may': 'nacalmay' };

// Grupo entre llaves que empieza (tras blancos) en p: [contenido, fin].
function grupo(s, p) {
  while (/\s/.test(s[p])) p++;
  if (s[p] !== '{') return null;
  let nivel = 0, i = p;
  for (; i < s.length; i++) {
    if (s[i] === '\\') i++;
    else if (s[i] === '{') nivel++;
    else if (s[i] === '}' && --nivel === 0) break;
  }
  return [s.slice(p + 1, i), i + 1];
}

// Quita \comando{...} dejando el contenido, y \xspace.
function limpia(cuerpo) {
  let s = cuerpo, p;
  while ((p = s.indexOf('\\ensuremath')) >= 0) {
    const g = grupo(s, p + '\\ensuremath'.length);
    if (!g) throw new Error('\\ensuremath sin argumento en: ' + cuerpo);
    s = s.slice(0, p) + ' ' + g[0] + ' ' + s.slice(g[1]);
  }
  s = s.replace(/\\xspace(?![a-zA-Z])/g, '');
  // \nacal@min{\Macro}{texto}: el primer argumento (quién llama, para los
  // avisos de avisacaja) no hace falta en MathJax y se quita.
  for (const [de, a] of Object.entries(INTERNOS)) {
    while ((p = s.indexOf('\\' + de)) >= 0) {
      const g = grupo(s, p + de.length + 1);
      if (!g) throw new Error('\\' + de + ' sin argumento en: ' + cuerpo);
      s = s.slice(0, p) + '\\' + a + s.slice(g[1]);
    }
  }
  // La misma operación sin los avisos (\eleMM): \nacal@caja\lowercase
  // \MakeLowercase{m}{texto}.
  s = s.replace(/\\nacal@caja\s*\\lowercase\s*\\MakeLowercase\s*\{m\}/g, '\\nacalmin')
    .replace(/\\nacal@caja\s*\\uppercase\s*\\MakeUppercase\s*\{M\}/g, '\\nacalmay');
  return s.replace(/\s+/g, ' ').trim();
}

// Firma de xparse → lista: 's', 'o', 'm', 'O' + valor por defecto.
function firma(s) {
  const r = [];
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (/\s/.test(c)) continue;
    if (c === 's' || c === 'o' || c === 'm') r.push(c);
    else if (c === 'O') {
      const g = grupo(s, i + 1);
      r.push('O' + g[0]);
      i = g[1] - 1;
    } else throw new Error('firma de xparse no admitida: ' + s);
  }
  return r;
}

// --- Todas las \NewDocumentCommand de nacal.sty ---------------------------
const sty = readFileSync(join(raiz, 'nacal.sty'), 'utf8');
const sinComentarios = sty.replace(/(^|[^\\])%.*$/gm, '$1');
const version = (sty.match(/\\ProvidesPackage\{nacal\}\s*\[(\S+\s+v[\d.]+)/) || [])[1];
if (!version) throw new Error('no encuentro la versión en nacal.sty');

const paquete = {};
const re = /\\NewDocumentCommand\s*\{?\s*\\([a-zA-Z@]+)\s*\}?/g;
let m;
while ((m = re.exec(sinComentarios))) {
  const f = grupo(sinComentarios, re.lastIndex);
  const c = f && grupo(sinComentarios, f[1]);
  if (!c) throw new Error('no entiendo la definición de \\' + m[1]);
  paquete[m[1]] = [f[0], c[0]];
}
// Los operadores (\DeclareMathOperator{\rg}{rg}): sin argumentos.
const reOp = /\\DeclareMathOperator\s*(\*?)\s*\{\s*\\([a-zA-Z]+)\s*\}/g;
while ((m = reOp.exec(sinComentarios))) {
  const c = grupo(sinComentarios, reOp.lastIndex);
  if (!c) throw new Error('no entiendo la definición de \\' + m[2]);
  if (!paquete[m[2]]) paquete[m[2]] = ['', `\\operatorname${m[1]}{${c[0].trim()}}`];
}

// \eng{español}{inglés}: cada idioma se queda con lo suyo (opción eng).
function idioma(cuerpo, k) {
  let s = cuerpo, p;
  while ((p = s.search(/\\eng(?![a-zA-Z])/)) >= 0) {
    const es = grupo(s, p + 4), en = es && grupo(s, es[1]);
    if (!en) throw new Error('\\eng sin sus dos argumentos en: ' + cuerpo);
    s = s.slice(0, p) + (k === 'eng' ? en[0] : es[0]) + s.slice(en[1]);
  }
  return s;
}

// --- Las pedidas y aquello de lo que dependen ----------------------------
const pedidas = readFileSync(join(aqui, 'macros.txt'), 'utf8')
  .split('\n').map(l => l.trim()).filter(l => l && !l.startsWith('#'));

const defs = {};
const enCurso = new Set();
function incluye(nombre, quien) {
  if (defs[nombre]) return;
  if (enCurso.has(nombre)) throw new Error(`dependencia circular: \\${nombre} (desde \\${quien})`);
  const origen = AJUSTES[nombre] || paquete[nombre];
  if (!origen) throw new Error(`\\${nombre} no está definida en nacal.sty con \\NewDocumentCommand`);
  enCurso.add(nombre);
  const cuerpo = AJUSTES[nombre] ? origen[1] : limpia(origen[1]);
  // También las de los valores por defecto de la firma (\TrC: O{\SOEg}).
  for (const [, cs] of (origen[0] + ' ' + cuerpo).matchAll(/\\([a-zA-Z]+)/g)) {
    if (AJUSTES[cs] || paquete[cs]) incluye(cs, nombre);
  }
  if (/\\[a-zA-Z]*@/.test(cuerpo)) {
    throw new Error(`\\${nombre} usa un comando interno (con @) sin ajuste: ${cuerpo}`);
  }
  enCurso.delete(nombre);
  defs[nombre] = [firma(origen[0]), cuerpo];
}
for (const n of pedidas) incluye(n, 'macros.txt');

// --- Salida ---------------------------------------------------------------
const nombres = Object.keys(defs).sort();
// En inglés solo cambian las macros que llevan \eng.
const ingles = Object.fromEntries(nombres.filter(n => /\\eng(?![a-zA-Z])/.test(defs[n][1]))
  .map(n => [n, idioma(defs[n][1], 'eng')]));
for (const n of nombres) defs[n][1] = idioma(defs[n][1], 'esp');
const datos = '{\n' + nombres.map(n =>
  '    ' + JSON.stringify(n) + ': ' + JSON.stringify(defs[n])).join(',\n') + '\n  }';
const salida = readFileSync(join(aqui, 'plantilla.js'), 'utf8')
  .split('__VERSION__').join(version)
  .replace('__DATOS__', () => datos);
writeFileSync(join(raiz, 'nacal-mathjax.js'), salida);

// Las mismas definiciones como fichero de datos (para quien no puede cargar
// un <script>, como los Notebooks). Las reglas para aplicarlas están en
// LEEME.org y, programadas, en expande.py.
const json = {
  version,
  descripcion: 'Macros del paquete nacal para MathJax. Reglas: ' +
    'https://github.com/mbujosab/nacal-latex-package/blob/main/mathjax/LEEME.org',
  caja: { nacalmin: 'minusculas', nacalmay: 'mayusculas' },
  macros: Object.fromEntries(nombres.map(n => [n, { firma: defs[n][0], cuerpo: defs[n][1] }])),
  // Con la opción eng del paquete: cuerpos que sustituyen a los de «macros».
  eng: ingles,
};
writeFileSync(join(raiz, 'nacal-mathjax.json'), JSON.stringify(json, null, 1) + '\n');

const auxiliares = nombres.filter(n => !pedidas.includes(n));
console.log(`nacal-mathjax.js: ${nombres.length} macros de nacal ${version}`);
console.log(`  pedidas (${pedidas.length}): ${pedidas.join(' ')}`);
console.log(`  distintas en inglés (${Object.keys(ingles).length}): ${Object.keys(ingles).join(' ')}`);
console.log(`  de las que dependen (${auxiliares.length}): ${auxiliares.join(' ')}`);
