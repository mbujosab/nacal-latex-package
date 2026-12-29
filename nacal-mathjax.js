/*
 * nacal-mathjax.js: macros del paquete de LaTeX «nacal» para MathJax 3 y 4.
 * https://mbujosab.github.io/nacal-latex-package/
 *
 * FICHERO GENERADO a partir de nacal.sty (2026/12/11 v2.6) con mathjax/genera.mjs.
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

  var VERSION = '2026/12/11 v2.6';

  // nombre: [firma, cuerpo]. La firma es la de xparse, un elemento por
  // argumento: 's' (asterisco), 'o' (opcional), 'O...' (opcional con valor
  // por defecto), 'm' (obligatorio). El cuerpo es el de nacal.sty.
  var DEFS = {
    "Cols": [["s","m"],"\\IfBooleanTF#1 {\\EspacioCol\\Parentesis*{#2}} {\\EspacioCol\\parentesis {#2}}"],
    "Dim": [["m","m","m"],"\\mathop{#1}\\limits_{\\scriptscriptstyle #2\\times#3}"],
    "Dimp": [["s","m","m","m"],"\\IfBooleanTF#1 {\\Dim{\\parentesis*{#2}}{#3}{#4}} {\\Dim{\\parentesis {#2}}{#3}{#4}}"],
    "EV": [["O","O","m"],"\\RidxE{\\mathcal{#3}}{\\scriptstyle{#1}}{#2}"],
    "EspacioCol": [[],"\\operatorname{\\EV{C}}"],
    "EspacioNul": [[],"\\operatorname{\\EV{N}}"],
    "Inv": [["m"],"\\RidxE{#1}{}{\\minus1}"],
    "InvMat": [["O","m"],"\\RidxE{\\Mat{#2}}{#1}{\\minus1}"],
    "InvMatT": [["s","o","m"],"\\IfBooleanTF#1 {\\InvP*{ \\MatT[#2]{#3} }} {\\Invp { \\MatT[#2]{#3} }}"],
    "InvMatp": [["s","o","m"],"\\IfBooleanTF#1 {\\Invp*{\\Mat[#2]{#3}}} {\\Invp {\\Mat[#2]{#3}}}"],
    "InvMatpE": [["s","O","m"],"\\IfBooleanTF#1 {\\RidxEpE*{\\Mat{#3}}{#2}{\\minus1}} {\\RidxEpE*{\\Mat{#3}}{#2}{\\minus1}}"],
    "InvP": [["s","m"],"\\IfBooleanTF#1 {\\Inv{{\\Parentesis*{#2}}}} {\\Inv{{\\Parentesis {#2}}}}"],
    "Invp": [["s","m"],"\\IfBooleanTF#1 {\\Inv{{\\parentesis*{#2}}}} {\\Inv{{\\parentesis {#2}}}}"],
    "LRidx": [["m","m","m"],"{\\LRidxE{#1}{#2}{#3}{}}"],
    "LRidxE": [["m","m","m","m"],"\\leftidx{_{#2}^{}}{{#1}}{_{#3}^{#4}}"],
    "Lidx": [["m","m"],"\\LidxE {#1}{#2}{}"],
    "LidxE": [["m","m","m"],"{\\leftidx{_{#2}^{}}{{#1}}{_{ }^{#3}}}"],
    "MN": [["O","m","O","m"],"\\Mat[#1]{#2}\\Mat[#3]{#4}"],
    "MV": [["O","m","O","m"],"\\Mat[#1]{#2}\\Vect[#3]{#4}"],
    "Mat": [["O","m"],"\\Ridx{\\boldsymbol{\\mathsf{\\nacalmay{#2}}}}{#1}"],
    "MatP": [["s","o","m"],"\\IfBooleanTF#1 {\\Parentesis*{\\IfNoValueTF{#2}{\\Mat{#3}}{\\Mat[#2]{#3}}}} {\\Parentesis {\\IfNoValueTF{#2}{\\Mat{#3}}{\\Mat[#2]{#3}}}}"],
    "MatT": [["O","m"],"\\RidxE{\\Mat{#2}}{#1}{\\T}"],
    "MatTp": [["s","o","m"],"\\IfBooleanTF#1 {\\Transp* {\\Mat[#2]{#3}}} {\\Transp {\\Mat[#2]{#3}}}"],
    "MatTpE": [["s","O","m"],"\\IfBooleanTF#1 {\\RidxEpE*{\\Mat{#3}}{#2}{\\T}} {\\RidxEpE*{\\Mat{#3}}{#2}{\\T}}"],
    "Matdim": [["o","m","m","m"],"\\Dim{\\Mat[#1]{#2}}{#3}{#4}"],
    "Matdimp": [["s","o","m","m","m"],"\\IfBooleanTF#1 {\\Dimp*{\\Mat[#2]{#3}}{#4}{#5}} {\\Dimp {\\Mat[#2]{#3}}{#4}{#5}}"],
    "Matp": [["s","o","m"],"\\IfBooleanTF#1 {\\parentesis*{\\IfNoValueTF{#2}{\\Mat{#3}}{\\Mat[#2]{#3}}}} {\\parentesis {\\IfNoValueTF{#2}{\\Mat{#3}}{\\Mat[#2]{#3}}}}"],
    "Nulls": [["s","m"],"\\IfBooleanTF#1 {\\EspacioNul\\Parentesis*{#2}} {\\EspacioNul\\parentesis {#2}}"],
    "Parentesis": [["s","m"],"\\IfBooleanTF#1 {\\left( #2 \\right)} { \\Big( #2 \\Big)}"],
    "R": [["O"],"{\\Rr}^{#1}"],
    "Ridx": [["m","m"],"\\RidxE {#1}{#2}{}"],
    "RidxE": [["m","m","m"],"{{#1}_{#2}^{#3}}"],
    "RidxEpE": [["s","m","m","m"],"\\IfBooleanTF#1 {\\parentesis*{\\RidxE{#2}{#3}{#4}}} {\\parentesis {\\RidxE{#2}{#3}{#4}}}"],
    "Rr": [[],"{\\mathbb{R}}"],
    "SEL": [["m","m","m"],"\\MV {#1}{#2}=\\Vect{#3}"],
    "SV": [["O","m"],"\\mathsf{\\nacalmay{#2}}_{#1}"],
    "Span": [["s","m"],"\\IfBooleanTF#1 {\\EV{L}\\Parentesis*{#2}} {\\EV{L}\\parentesis {#2}}"],
    "T": [[],"\\intercal"],
    "TInvMat": [["s","o","m"],"\\IfBooleanTF#1 {\\Trans{\\left.\\InvMatpE*[#2]{#3}\\!\\right.}} {\\Trans{ \\InvMatpE [#2]{#3}}}"],
    "Trans": [["s","m"],"\\IfBooleanTF#1 {\\RidxE{#2\\big.}{}{\\T} } {\\RidxE{#2}{}{\\T} }"],
    "TransP": [["s","m"],"\\IfBooleanTF#1 {\\Trans{{\\Parentesis*{#2}}}} {\\Trans{{\\Parentesis {#2}}}}"],
    "Transp": [["s","m"],"\\IfBooleanTF#1 {\\Trans{{\\parentesis*{#2}}}} {\\Trans{{\\parentesis {#2}}}}"],
    "VM": [["O","m","O","m"],"\\Vect[#1]{#2}\\Mat[#3]{#4}"],
    "Vect": [["O","O","m"],"\\RidxE{\\boldsymbol{\\nacalmin{#3}}}{#1}{\\boldsymbol{#2}}"],
    "VectC": [["o","m","m"],"\\IfNoValueTF{#1} {\\elemR {\\Mat {#2}}{#3}} {\\elemRp*{\\Mat[#1]{#2}}{#3}}"],
    "VectCP": [["s","o","m","m"],"\\IfBooleanTF#1 {\\elemRP*{\\Mat[#2]{#3}}{#4}} {\\elemRP {\\Mat[#2]{#3}}{#4}}"],
    "VectCPE": [["s","o","m","m"],"\\IfBooleanTF#1 {\\elemRPE*{\\IfNoValueTF{#2} {\\Mat {#3}} {\\MatP*[#2]{#3}}}{#4}} {\\elemRPE {\\IfNoValueTF{#2} {\\Mat {#3}} {\\MatP*[#2]{#3}}}{#4}}"],
    "VectCp": [["s","o","m","m"],"\\IfBooleanTF#1 {\\elemRp*{\\Mat[#2]{#3}}{#4}} {\\elemRp {\\Mat[#2]{#3}}{#4}}"],
    "VectCpE": [["s","o","m","m"],"\\IfBooleanTF#1 {\\elemRpE*{\\IfNoValueTF{#2} {\\Mat {#3}} {\\Matp*[#2]{#3}}}{#4}} {\\elemRpE {\\IfNoValueTF{#2} {\\Mat {#3}} {\\Matp*[#2]{#3}}}{#4}}"],
    "VectF": [["o","m","m"],"\\IfNoValueTF{#1} {\\elemL {\\Mat {#2}}{#3}} {\\elemLp*{\\Mat[#1]{#2}}{#3}}"],
    "VectFP": [["s","o","m","m"],"\\IfBooleanTF#1 {\\elemLP*{\\Mat[#2]{#3}}{#4}} {\\elemLP {\\Mat[#2]{#3}}{#4}}"],
    "VectFPE": [["s","o","m","m"],"\\IfBooleanTF#1 {\\elemLPE*{\\IfNoValueTF{#2} {\\Mat {#3}} {\\MatP*[#2]{#3}}}{#4}} {\\elemLPE {\\IfNoValueTF{#2} {\\Mat {#3}} {\\MatP*[#2]{#3}}}{#4}}"],
    "VectFp": [["s","o","m","m"],"\\IfBooleanTF#1 {\\elemLp*{\\Mat[#2]{#3}}{#4}} {\\elemLp {\\Mat[#2]{#3}}{#4}}"],
    "VectFpE": [["s","o","m","m"],"\\IfBooleanTF#1 {\\elemLpE*{\\IfNoValueTF{#2} {\\Mat {#3}} {\\Matp*[#2]{#3}}}{#4}} {\\elemLpE {\\IfNoValueTF{#2} {\\Mat {#3}} {\\Matp*[#2]{#3}}}{#4}}"],
    "VectP": [["s","O","O","m"],"\\IfBooleanTF#1 {\\Parentesis*{\\Vect[#2][#3]{#4}}} {\\Parentesis {\\Vect[#2][#3]{#4}}}"],
    "VectTC": [["o","m","m"],"\\IfNoValueTF{#1} {\\elemR {\\MatTpE* {#2}}{#3}} {\\elemRp*{\\MatT[#1]{#2}}{#3}}"],
    "VectTF": [["o","m","m"],"\\IfNoValueTF{#1} {\\elemL {\\MatTpE* {#2}}{#3}} {\\elemLp*{\\MatT[#1]{#2}}{#3}}"],
    "Vectp": [["s","O","O","m"],"\\IfBooleanTF#1 {\\parentesis*{\\Vect[#2][#3]{#4}}} {\\parentesis {\\Vect[#2][#3]{#4}}}"],
    "cols": [["s","m"],"\\IfBooleanTF#1 {\\Cols*{\\Mat{#2}}} {\\Cols {\\Mat{#2}}}"],
    "concat": [[],"\\mathbin{+\\mkern-10mu+}"],
    "concatSV": [["m","m"],"{#1}\\concat{#2}"],
    "eleM": [["o","m","m","m"],"\\elemLR {\\IfNoValueTF{#1} {\\Mat {#2}} {\\MatP*[#1]{#2}} }{#3}{#4}"],
    "eleMT": [["o","m","m","m"],"\\elemLRP*{\\MatT[#1]{#2}}{#3}{#4}"],
    "eleMp": [["s","o","m","m","m"],"\\IfBooleanTF#1 {\\elemLRp* {\\Mat[#2]{#3}}{#4}{#5}} {\\elemLRp {\\Mat[#2]{#3}}{#4}{#5}}"],
    "eleMpE": [["s","o","m","m","m"],"\\IfBooleanTF#1 {\\parentesis*{\\IfNoValueTF{#2} {\\eleM {#3}{#4}{#5}} {\\eleM[#2]{#3}{#4}{#5}} }} {\\parentesis {\\IfNoValueTF{#2} {\\eleM {#3}{#4}{#5}} {\\eleM[#2]{#3}{#4}{#5}} }}"],
    "eleVL": [["o","m","m"],"\\IfNoValueTF{#1} {\\elemL {\\Vect {#2}}{#3}} {\\elemLP*{\\Vect[#1]{#2}}{#3}}"],
    "eleVLp": [["s","o","m","m"],"\\IfBooleanTF{#1} {\\elemLp*{\\Vect[#2]{#3}}{#4}} {\\elemLp {\\Vect[#2]{#3}}{#4}}"],
    "eleVLpE": [["s","o","m","m"],"\\IfBooleanTF#1 {\\elemLpE*{\\IfNoValueTF{#2} {\\Vect {#3}} {\\Vectp*[#2]{#3}}}{#4}} {\\elemLpE {\\IfNoValueTF{#2} {\\Vect {#3}} {\\Vectp*[#2]{#3}}}{#4}}"],
    "eleVR": [["o","m","m"],"\\IfNoValueTF{#1} {\\elemR {\\Vect {#2}}{#3}} {\\elemRP*{\\Vect[#1]{#2}}{#3}}"],
    "eleVRPE": [["s","o","m","m"],"\\IfBooleanTF#1 {\\elemRPE*{\\IfNoValueTF{#2} {\\Vect {#3}} {\\VectP*[#2]{#3}}}{#4}} {\\elemRPE {\\IfNoValueTF{#2} {\\Vect {#3}} {\\VectP*[#2]{#3}}}{#4}}"],
    "eleVRp": [["s","o","m","m"],"\\IfBooleanTF{#1} {\\elemRp*{\\Vect[#2]{#3}}{#4}} {\\elemRp {\\Vect[#2]{#3}}{#4}}"],
    "eleVRpE": [["s","o","m","m"],"\\IfBooleanTF#1 {\\elemRpE*{\\IfNoValueTF{#2} {\\Vect {#3}} {\\Vectp*[#2]{#3}}}{#4}} {\\elemRpE {\\IfNoValueTF{#2} {\\Vect {#3}} {\\Vectp*[#2]{#3}}}{#4}}"],
    "elemL": [["m","m"],"\\Lidx{#1}{\\getitemL{#2}}"],
    "elemLP": [["s","m","m"],"\\IfBooleanTF#1 {\\elemL{\\Parentesis*{#2}}{#3}} {\\elemL{\\Parentesis {#2}}{#3}}"],
    "elemLPE": [["s","m","m"],"\\IfBooleanTF#1 {\\Parentesis*{\\elemL{#2}{#3}}} {\\Parentesis {\\elemL{#2}{#3}}}"],
    "elemLR": [["m","m","m"],"\\LRidx{#1}{\\getitemL{#2}}{\\getitemR{#3}}"],
    "elemLRP": [["s","m","m","m"],"\\IfBooleanTF#1 {\\elemLR{\\Parentesis*{#2}}{#3}{#4}} {\\elemLR{\\Parentesis {#2}}{#3}{#4}}"],
    "elemLRp": [["s","m","m","m"],"\\IfBooleanTF#1 {\\elemLR{\\parentesis*{#2}}{#3}{#4}} {\\elemLR{\\parentesis {#2}}{#3}{#4}}"],
    "elemLRpE": [["s","m","m","m"],"\\IfBooleanTF#1 {\\parentesis*{\\elemLR{#2}{#3}{#4}}} {\\parentesis {\\elemLR{#2}{#3}{#4}}}"],
    "elemLp": [["s","m","m"],"\\IfBooleanTF#1 {\\elemL{\\parentesis*{#2}}{#3}} {\\elemL{\\parentesis {#2}}{#3}}"],
    "elemLpE": [["s","m","m"],"\\IfBooleanTF#1 {\\parentesis*{\\elemL{#2}{#3}}} {\\parentesis {\\elemL{#2}{#3}}}"],
    "elemR": [["m","m"],"\\Ridx{#1}{\\getitemR{#2}}"],
    "elemRP": [["s","m","m"],"\\IfBooleanTF#1 {\\elemR{\\Parentesis*{#2}}{#3}} {\\elemR{\\Parentesis {#2}}{#3}}"],
    "elemRPE": [["s","m","m"],"\\IfBooleanTF#1 {\\Parentesis*{\\elemR{#2}{#3}}} {\\Parentesis {\\elemR{#2}{#3}}}"],
    "elemRp": [["s","m","m"],"\\IfBooleanTF#1 {\\elemR{\\parentesis*{#2}}{#3}} {\\elemR{\\parentesis {#2}}{#3}}"],
    "elemRpE": [["s","m","m"],"\\IfBooleanTF#1 {\\parentesis*{\\elemR{#2}{#3}}} {\\parentesis {\\elemR{#2}{#3}}}"],
    "getItem": [[],"\\boldsymbol{\\mid}"],
    "getitemL": [["m"],"{#1} \\getItem"],
    "getitemR": [["m"],"\\getItem {#1}"],
    "leftidx": [["m","m","m"],"{\\vphantom{#2}}#1#2#3"],
    "minus": [[],"\\hbox{-}"],
    "nulls": [["s","m"],"\\IfBooleanTF#1 {\\Nulls*{\\Mat{#2}}} {\\Nulls {\\Mat{#2}}}"],
    "parentesis": [["s","m"],"\\IfBooleanTF#1 { ( #2 ) } { \\big( #2 \\big)}"],
    "rango": [["s","m"],"\\IfBooleanTF#1 {\\rg{\\Parentesis*{#2}}} {\\rg{\\parentesis {#2}}}"],
    "rg": [[],"\\operatorname{rg}"],
    "vect": [["o","m"],"\\IfNoValueTF{#1} {\\vec{\\nacalmin{#2}}} {\\vec{\\nacalmin{#2}}_{#1}}"]
  };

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
  function cierre(s, p) {
    var nivel = 0, i = p, abre = s.charAt(p);
    for (; i < s.length; i++) {
      var c = s.charAt(i);
      if (c === '\\') i++;
      else if (c === '{') nivel++;
      else if (c === '}') { if (--nivel === 0 && abre === '{') return i + 1; }
      else if (c === ']' && nivel === 0 && abre === '[') return i + 1;
    }
    return s.length;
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
        v = parser.GetBrackets(cs);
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
