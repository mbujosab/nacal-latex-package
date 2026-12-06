// Prueba nacal-mathjax.js con MathJax de verdad (en node, sin navegador).
//
//   node mathjax/prueba.mjs [carpeta con node_modules/mathjax] [salida.html]
//
// Compone las fórmulas de ejemplos.txt y una llamada a cada macro definida,
// en todas sus variantes (con y sin asterisco, con y sin opcional). Cualquier
// error de MathJax (macro sin definir, argumento que falta) hace fallar la
// prueba. Si se da un fichero de salida, escribe una página con las fórmulas.

import { readFileSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const aqui = dirname(fileURLToPath(import.meta.url));
const donde = resolve(process.argv[2] || aqui);
const require = createRequire(join(donde, 'x.js'));

// Como en una página: primero nuestro fichero, luego la configuración de la
// página (asignación que nuestro fichero intercepta), luego MathJax.
(0, eval)(readFileSync(join(aqui, '..', 'nacal-mathjax.js'), 'utf8'));
globalThis.MathJax = {
  loader: { load: ['input/tex', 'output/svg'] },
  tex: {
    packages: { '[-]': ['noundefined'] },
    formatError: (jax, err) => { throw err; },
  },
  svg: { fontCache: 'none' },
};
const mj = require('mathjax');
const MathJax = await mj.init(globalThis.MathJax.config || globalThis.MathJax);

const ejemplos = readFileSync(join(aqui, 'ejemplos.txt'), 'utf8')
  .split('\n').filter(l => l.trim() && !l.startsWith('#'));

// Una llamada por variante de cada macro.
const defs = (0, eval)('(' + readFileSync(join(aqui, '..', 'nacal-mathjax.js'), 'utf8')
  .match(/var DEFS = (\{[^]*?\n  \});/)[1] + ')');
const sinteticas = [];
for (const [nombre, [firma]] of Object.entries(defs)) {
  let variantes = ['\\' + nombre];
  firma.forEach((f, k) => {
    const letra = 'abcdef'[k];
    if (f === 's') variantes = variantes.flatMap(v => [v, v + '*']);
    else if (f === 'm') variantes = variantes.map(v => v + (nombre === 'leftidx' && k !== 1 ? `{_${letra}}` : `{${letra}}`));
    else variantes = variantes.flatMap(v => [v, v + `[${letra}]`]);
  });
  sinteticas.push(...variantes);
}

// Las mismas fórmulas con las macros ya sustituidas por expande.py (lo que
// harán los Notebooks con nacal-mathjax.json): deben componerse igual.
const todas = [...ejemplos, ...sinteticas];
const expandidas = execFileSync('python3', [join(aqui, 'expande.py')],
  { input: todas.join('\n') + '\n', encoding: 'utf8' }).split('\n');
const nombres = new RegExp('\\\\(' + [...Object.keys(defs), 'nacalmin', 'nacalmay'].join('|') + ')(?![a-zA-Z])');
const sinFuente = s => s.replace(/ data-latex[a-z-]*="[^"]*"/g, '');
const compone = async tex => sinFuente(MathJax.startup.adaptor.innerHTML(
  await MathJax.tex2svgPromise(tex, { display: true })));

let fallos = 0;
const filas = [];
for (const [k, tex] of todas.entries()) {
  try {
    const svg = await compone(tex);
    if (nombres.test(expandidas[k])) throw new Error('expande.py deja macros: ' + expandidas[k]);
    if (await compone(expandidas[k]) !== svg) throw new Error('expande.py compone otra cosa: ' + expandidas[k]);
    // (MathJax 4 copia el TeX de origen en atributos data-latex: no cuentan)
    if (/NoValue|merror/.test(svg)) throw new Error('sale la marca -NoValue- o un error');
    filas.push([tex, svg]);
  } catch (e) {
    fallos++;
    console.log(`FALLA  ${tex}\n       ${e.message}`);
  }
}
// Con --eng (opción eng del paquete): debe componerse sin errores y solo
// puede cambiar lo que el JSON tiene en inglés.
const json = JSON.parse(readFileSync(join(aqui, '..', 'nacal-mathjax.json'), 'utf8'));
const enIngles = execFileSync('python3', [join(aqui, 'expande.py'), '--eng'],
  { input: todas.join('\n') + '\n', encoding: 'utf8' }).split('\n');
let distintas = 0;
for (const [k, tex] of todas.entries()) {
  if (enIngles[k] === expandidas[k]) continue;
  distintas++;
  try {
    if (/NoValue|merror/.test(await compone(enIngles[k]))) throw new Error('sale la marca -NoValue- o un error');
  } catch (e) {
    fallos++;
    console.log(`FALLA (--eng)  ${tex}\n       ${e.message}`);
  }
}
console.log(`--eng: ${distintas} fórmulas distintas del español (macros en inglés: ${Object.keys(json.eng).join(' ')})`);
console.log(`MathJax ${MathJax.version}: ${ejemplos.length} ejemplos y ${sinteticas.length} ` +
  `llamadas a las ${Object.keys(defs).length} macros, también con expande.py; fallos: ${fallos}`);
if (process.argv[3]) {
  writeFileSync(process.argv[3], '<!doctype html><meta charset="utf-8"><table>' +
    filas.slice(0, ejemplos.length).map(([t, s], i) =>
      `<tr><td>${i + 1}</td><td>${s}</td><td><code>${t.replace(/</g, '&lt;')}</code></td></tr>`).join('\n') +
    '</table>');
}
process.exit(fallos ? 1 : 0);
