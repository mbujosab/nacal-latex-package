/*
 * nacal-mathjax.js: macros del paquete de LaTeX «nacal» para MathJax 3 y 4.
 * https://mbujosab.github.io/nacal-latex-package/
 *
 * FICHERO GENERADO a partir de nacal.sty (__VERSION__) con mathjax/genera.mjs.
 * No editarlo a mano: los cambios se pierden al regenerarlo.
 *
 * Uso: cargarlo en la cabecera de la página, ANTES del <script> que carga
 * MathJax (da igual que vaya antes o después de la configuración
 * «window.MathJax = {...}» de la página):
 *
 *   <script src="https://mbujosab.github.io/nacal-latex-package/nacal-mathjax.js"></script>
 *
 * Licencia: LPPL 1.3, la del paquete.
 */
(function (global) {
  'use strict';

  var VERSION = '__VERSION__';

  // nombre: [firma, cuerpo]. La firma es la de xparse, un elemento por
  // argumento: 's' (asterisco), 'o' (opcional), 'O...' (opcional con valor
  // por defecto), 'm' (obligatorio). El cuerpo es el de nacal.sty.
  var DEFS = __DATOS__;

  // Cambio de caja (\nacal@min y \nacal@may del paquete): nombre: función.
  var CAJA = {
    nacalmin: function (s) { return s.toLowerCase(); },
    nacalmay: function (s) { return s.toUpperCase(); }
  };

  var NOVALOR = '-NoValue-'; // la marca de xparse para un opcional ausente

  // Grupo entre llaves que empieza (tras blancos) en la posición p.
  function grupo(s, p) {
    while (/\s/.test(s.charAt(p))) p++;
    if (s.charAt(p) !== '{') throw new Error('nacal-mathjax: falta { en «' + s + '»');
    var nivel = 0, i = p;
    for (; i < s.length; i++) {
      var c = s.charAt(i);
      if (c === '\\') i++;
      else if (c === '{') nivel++;
      else if (c === '}' && --nivel === 0) break;
    }
    return [s.slice(p + 1, i), i + 1];
  }

  // Resuelve \IfBooleanTF e \IfNoValueTF según los argumentos recibidos.
  function condiciones(s, args) {
    var re = /\\If(Boolean|NoValue)TF\s*(?:\{\s*#(\d)\s*\}|#(\d))/g;
    var sal = '', i = 0, m;
    while ((re.lastIndex = i, m = re.exec(s))) {
      var v = args[+(m[2] || m[3])];
      var si = grupo(s, re.lastIndex), no = grupo(s, si[1]);
      var cierto = m[1] === 'Boolean' ? v === true : v === undefined;
      sal += s.slice(i, m.index) + condiciones(cierto ? si[0] : no[0], args);
      i = no[1];
    }
    return sal + s.slice(i);
  }

  // Fin del grupo {...} o [...] que empieza en p (posición tras el cierre).
  // Como en xparse, un [...] puede llevar otros corchetes emparejados dentro.
  // Si no se cierra, devuelve -1.
  function cierre(s, p) {
    var nivel = 0, corchetes = 0, i = p, abre = s.charAt(p);
    for (; i < s.length; i++) {
      var c = s.charAt(i);
      if (c === '\\') i++;
      else if (c === '{') nivel++;
      else if (c === '}') { if (--nivel === 0 && abre === '{') return i + 1; }
      else if (c === '[' && nivel === 0) corchetes++;
      else if (c === ']' && nivel === 0) { if (--corchetes === 0 && abre === '[') return i + 1; }
    }
    return -1;
  }

  // Argumento opcional: su contenido, o undefined si no lo hay. No se usa
  // GetBrackets de MathJax porque no empareja los corchetes interiores
  // (\TrC[\SOEg[1][p]]{A}); si no hay cierre, que dé él su error.
  function opcional(parser, cs) {
    if (parser.GetNext() !== '[') return undefined;
    var fin = cierre(parser.string, parser.i);
    if (fin < 0) return parser.GetBrackets(cs);
    var v = parser.string.slice(parser.i + 1, fin - 1);
    parser.i = fin;
    return v;
  }

  // Cambia la caja de las letras, sin tocar los nombres de los comandos ni
  // los argumentos de otras macros de nacal (cada una decide la caja de
  // los suyos, como en el paquete desde la v2.5).
  function caja(f, s) {
    var sal = '', i = 0, salta = false, m;
    while (i < s.length) {
      var c = s.charAt(i);
      if (c === '\\') {
        m = /^\\([a-zA-Z]+|[^])/.exec(s.slice(i));
        sal += m[0]; i += m[0].length;
        salta = DEFS.hasOwnProperty(m[1]) || CAJA.hasOwnProperty(m[1]);
      } else if (salta && (c === '{' || c === '[')) {
        var fin = cierre(s, i);
        if (fin < 0) fin = s.length;
        sal += s.slice(i, fin); i = fin;
      } else if (salta && (c === '*' || /\s/.test(c))) {
        sal += c; i++;
      } else {
        salta = false;
        sal += f(c); i++;
      }
    }
    return sal;
  }

  // Devuelve el texto al analizador de MathJax para que siga con él.
  function devuelve(parser, texto) {
    var resto = parser.string.slice(parser.i);
    if (/\\[a-zA-Z]+$/.test(texto) && /^[a-zA-Z]/.test(resto)) texto += ' ';
    parser.string = texto + resto;
    parser.i = 0;
  }

  // El comando de MathJax que hace de todas las macros de nacal.
  function macro(parser, cs) {
    var nombre = cs.replace(/^\\/, '');
    if (CAJA[nombre]) {
      devuelve(parser, caja(CAJA[nombre], parser.GetArgument(cs)));
      return;
    }
    var def = DEFS[nombre], firma = def[0], args = [null];
    for (var k = 0; k < firma.length; k++) {
      var t = firma[k].charAt(0), v;
      if (t === 's') {
        v = parser.GetNext() === '*';
        if (v) parser.i++;
      } else if (t === 'm') {
        v = parser.GetArgument(cs);
      } else {
        v = opcional(parser, cs);
        // Como en xparse: un opcional que recibe la marca cuenta como ausente.
        if (v == null || v.trim() === NOVALOR) v = undefined;
        if (t === 'O' && v === undefined) v = firma[k].slice(1);
      }
      args.push(v);
    }
    // Tras un comando (\times#3) el argumento no debe pegarse a su nombre.
    var texto = condiciones(def[1], args).replace(/(\\[a-zA-Z]+)?#(\d)/g, function (_, antes, n) {
      var a = args[+n];
      a = a === undefined ? NOVALOR : String(a);
      return antes ? antes + (/^[a-zA-Z]/.test(a) ? ' ' : '') + a : a;
    });
    // Los índices vacíos (_{} y ^{}) que deja el paquete no se ven en LaTeX,
    // pero MathJax les reserva un hueco: se quitan.
    // Lo mismo con la negrita vacía (el exponente de \Vect sin opcional).
    texto = texto.replace(/\\boldsymbol\s*\{\s*\}/g, '');
    var previo;
    do {
      previo = texto;
      texto = texto.replace(/(^|[^\\])[_^]\s*\{\s*\}/g, '$1');
    } while (texto !== previo);
    devuelve(parser, texto);
  }

  // Da de alta el paquete «nacal» en el TeX de MathJax (al arrancar).
  function registra() {
    var tex = global.MathJax._.input.tex, mapa = {}, n;
    if (tex.TokenMap) {                       // MathJax 4
      for (n in DEFS) mapa[n] = macro;
      for (n in CAJA) mapa[n] = macro;
      new tex.TokenMap.CommandMap('nacal', mapa);
    } else {                                  // MathJax 3
      for (n in DEFS) mapa[n] = 'nacal';
      for (n in CAJA) mapa[n] = 'nacal';
      new tex.SymbolMap.CommandMap('nacal', mapa, { nacal: macro });
    }
    tex.Configuration.Configuration.create('nacal', { handler: { macro: ['nacal'] } });
  }

  // Añade a una configuración de MathJax lo necesario para cargar «nacal».
  var hechas = [];
  function prepara(cfg) {
    if (hechas.indexOf(cfg) >= 0) return cfg;
    hechas.push(cfg);
    var tex = cfg.tex = cfg.tex || {};
    if (Array.isArray(tex.packages)) tex.packages.push('nacal');
    else {
      tex.packages = tex.packages || {};
      tex.packages['[+]'] = (tex.packages['[+]'] || []).concat('nacal');
    }
    var startup = cfg.startup = cfg.startup || {};
    var antes = startup.ready;
    startup.ready = function () {
      registra();
      return antes ? antes.apply(this, arguments) : global.MathJax.startup.defaultReady();
    };
    return cfg;
  }

  var valor = global.MathJax;
  if (valor && valor.version) {
    if (global.console) {
      console.warn('nacal-mathjax.js debe cargarse antes que MathJax: las macros de nacal no están definidas.');
    }
    return;
  }
  valor = prepara(valor && typeof valor === 'object' ? valor : {});
  // La página puede asignar su configuración (window.MathJax = {...}) después
  // de cargar este fichero: se intercepta la asignación para completarla.
  // Cuando quien asigna es MathJax al arrancar (lleva «version»), no se toca.
  try {
    Object.defineProperty(global, 'MathJax', {
      configurable: true,
      enumerable: true,
      get: function () { return valor; },
      set: function (v) {
        valor = v && typeof v === 'object' && !v.version ? prepara(v) : v;
      }
    });
  } catch (e) {
    global.MathJax = valor;
  }
  global.nacalMathJax = { version: VERSION, macros: Object.keys(DEFS).sort() };
})(typeof window !== 'undefined' ? window : globalThis);
