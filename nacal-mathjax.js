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
    "EInvOEg": [["O"],"\\operatorname{esp}( \\InvOEg[#1] )"],
    "EInvTEC": [["O","m"],"\\Ridx{#2}{\\EInvOEg[#1]}"],
    "EInvTECP": [["s","O","m"],"\\IfBooleanTF#1 {\\RidxP* {#3}{\\EInvOEg[#2]}} {\\RidxP {#3}{\\EInvOEg[#2]}}"],
    "EInvTECPE": [["s","O","m"],"\\IfBooleanTF#1 {\\RidxPE*{#3}{\\EInvOEg[#2]}} {\\RidxPE{#3}{\\EInvOEg[#2]}}"],
    "EInvTECp": [["s","O","m"],"\\IfBooleanTF#1 {\\Ridxp* {#3}{\\EInvOEg[#2]}} {\\Ridxp {#3}{\\EInvOEg[#2]}}"],
    "EInvTECpE": [["s","O","m"],"\\IfBooleanTF#1 {\\RidxpE*{#3}{\\EInvOEg[#2]}} {\\RidxpE{#3}{\\EInvOEg[#2]}}"],
    "EInvTEF": [["O","m"],"\\Lidx{#2}{\\EInvOEg[#1]}"],
    "EInvTEFP": [["s","O","m"],"\\IfBooleanTF#1 {\\LidxP* {#3}{\\EInvOEg[#2]}} {\\LidxP {#3}{\\EInvOEg[#2]}}"],
    "EInvTEFPE": [["s","O","m"],"\\IfBooleanTF#1 {\\LidxPE*{#3}{\\EInvOEg[#2]}} {\\LidxPE{#3}{\\EInvOEg[#2]}}"],
    "EInvTEFp": [["s","O","m"],"\\IfBooleanTF#1 {\\Lidxp* {#3}{\\EInvOEg[#2]}} {\\Lidxp {#3}{\\EInvOEg[#2]}}"],
    "EInvTEFpE": [["s","O","m"],"\\IfBooleanTF#1 {\\LidxpE*{#3}{\\EInvOEg[#2]}} {\\LidxpE{#3}{\\EInvOEg[#2]}}"],
    "EOEg": [["O","O"],"\\operatorname{esp}( \\OEg[#1][#2] )"],
    "EOEpr": [["m","m"],"\\operatorname{esp}\\Bigl(\\OEpr{#1}{#2} \\Bigr)"],
    "EOEsu": [["m","m","m"],"\\operatorname{esp}\\Bigl(\\OEsu{#1}{#2}{#3}\\Bigr)"],
    "ETEC": [["O","O","m"],"\\Ridx{#3}{\\EOEg[#1][#2]}"],
    "ETECP": [["s","O","O","m"],"\\IfBooleanTF#1 {\\RidxP* {#4}{\\EOEg[#2][#3]}} {\\RidxP {#4}{\\EOEg[#2][#3]}}"],
    "ETECPE": [["s","O","O","m"],"\\IfBooleanTF#1 {\\RidxPE*{#4}{\\EOEg[#2][#3]}} {\\RidxPE{#4}{\\EOEg[#2][#3]}}"],
    "ETECp": [["s","O","O","m"],"\\IfBooleanTF#1 {\\Ridxp* {#4}{\\EOEg[#2][#3]}} {\\Ridxp {#4}{\\EOEg[#2][#3]}}"],
    "ETECpE": [["s","O","O","m"],"\\IfBooleanTF#1 {\\RidxpE*{#4}{\\EOEg[#2][#3]}} {\\RidxpE{#4}{\\EOEg[#2][#3]}}"],
    "ETEF": [["O","O","m"],"\\Lidx{#3}{\\EOEg[#1][#2]}"],
    "ETEFP": [["s","O","O","m"],"\\IfBooleanTF#1 {\\LidxP* {#4}{\\EOEg[#2][#3]}} {\\LidxP {#4}{\\EOEg[#2][#3]}}"],
    "ETEFPE": [["s","O","O","m"],"\\IfBooleanTF#1 {\\LidxPE*{#4}{\\EOEg[#2][#3]}} {\\LidxPE{#4}{\\EOEg[#2][#3]}}"],
    "ETEFp": [["s","O","O","m"],"\\IfBooleanTF#1 {\\Lidxp* {#4}{\\EOEg[#2][#3]}} {\\Lidxp {#4}{\\EOEg[#2][#3]}}"],
    "ETEFpE": [["s","O","O","m"],"\\IfBooleanTF#1 {\\LidxpE*{#4}{\\EOEg[#2][#3]}} {\\LidxpE{#4}{\\EOEg[#2][#3]}}"],
    "EV": [["O","O","m"],"\\RidxE{\\mathcal{#3}}{\\scriptstyle{#1}}{#2}"],
    "EspacioCol": [[],"\\operatorname{\\EV{C}}"],
    "EspacioNul": [[],"\\operatorname{\\EV{N}}"],
    "Estmc": [["m"],"\\widehat{#1}"],
    "Inv": [["m"],"\\RidxE{#1}{}{\\minus1}"],
    "InvMTM": [["s","o","m"],"\\IfBooleanTF#1 {\\InvP*{ \\MTM[#2]{#3} }} {\\Invp { \\MTM[#2]{#3} }}"],
    "InvMat": [["O","m"],"\\RidxE{\\Mat{#2}}{#1}{\\minus1}"],
    "InvMatT": [["s","o","m"],"\\IfBooleanTF#1 {\\InvP*{ \\MatT[#2]{#3} }} {\\Invp { \\MatT[#2]{#3} }}"],
    "InvMatp": [["s","o","m"],"\\IfBooleanTF#1 {\\Invp*{\\Mat[#2]{#3}}} {\\Invp {\\Mat[#2]{#3}}}"],
    "InvMatpE": [["s","O","m"],"\\IfBooleanTF#1 {\\RidxEpE*{\\Mat{#3}}{#2}{\\minus1}} {\\RidxEpE*{\\Mat{#3}}{#2}{\\minus1}}"],
    "InvOEg": [["O"],"\\OEg[#1][\\minus1]"],
    "InvP": [["s","m"],"\\IfBooleanTF#1 {\\Inv{{\\Parentesis*{#2}}}} {\\Inv{{\\Parentesis {#2}}}}"],
    "InvTEC": [["O","m"],"\\Ridx{#2}{\\InvOEg[#1]}"],
    "InvTECP": [["s","O","m"],"\\IfBooleanTF#1 {\\RidxP* {#3}{\\InvOEg[#2]}} {\\RidxP {#3}{\\InvOEg[#2]}}"],
    "InvTECPE": [["s","O","m"],"\\IfBooleanTF#1 {\\RidxPE*{#3}{\\InvOEg[#2]}} {\\RidxPE{#3}{\\InvOEg[#2]}}"],
    "InvTECp": [["s","O","m"],"\\IfBooleanTF#1 {\\Ridxp* {#3}{\\InvOEg[#2]}} {\\Ridxp {#3}{\\InvOEg[#2]}}"],
    "InvTECpE": [["s","O","m"],"\\IfBooleanTF#1 {\\RidxpE*{#3}{\\InvOEg[#2]}} {\\RidxpE{#3}{\\InvOEg[#2]}}"],
    "InvTEF": [["O","m"],"\\Lidx{#2}{\\InvOEg[#1]}"],
    "InvTEFP": [["s","O","m"],"\\IfBooleanTF#1 {\\LidxP* {#3}{\\InvOEg[#2]}} {\\LidxP {#3}{\\InvOEg[#2]}}"],
    "InvTEFPE": [["s","O","m"],"\\IfBooleanTF#1 {\\LidxPE*{#3}{\\InvOEg[#2]}} {\\LidxPE{#3}{\\InvOEg[#2]}}"],
    "InvTEFp": [["s","O","m"],"\\IfBooleanTF#1 {\\Lidxp* {#3}{\\InvOEg[#2]}} {\\Lidxp {#3}{\\InvOEg[#2]}}"],
    "InvTEFpE": [["s","O","m"],"\\IfBooleanTF#1 {\\LidxpE*{#3}{\\InvOEg[#2]}} {\\LidxpE{#3}{\\InvOEg[#2]}}"],
    "Invp": [["s","m"],"\\IfBooleanTF#1 {\\Inv{{\\parentesis*{#2}}}} {\\Inv{{\\parentesis {#2}}}}"],
    "LRidx": [["m","m","m"],"{\\LRidxE{#1}{#2}{#3}{}}"],
    "LRidxE": [["m","m","m","m"],"\\leftidx{_{#2}^{}}{{#1}}{_{#3}^{#4}}"],
    "Lidx": [["m","m"],"\\LidxE {#1}{#2}{}"],
    "LidxE": [["m","m","m"],"{\\leftidx{_{#2}^{}}{{#1}}{_{ }^{#3}}}"],
    "LidxP": [["s","m","m"],"\\IfBooleanTF#1 {\\Lidx{\\Parentesis*{#2}}{#3}} {\\Lidx{\\Parentesis {#2}}{#3}}"],
    "LidxPE": [["s","m","m"],"\\IfBooleanTF#1 {\\Parentesis*{\\Lidx{#2}{#3}}} {\\Parentesis {\\Lidx{#2}{#3}}}"],
    "Lidxp": [["s","m","m"],"\\IfBooleanTF#1 {\\Lidx{\\parentesis*{#2}}{#3}} {\\Lidx{\\parentesis {#2}}{#3}}"],
    "LidxpE": [["s","m","m"],"\\IfBooleanTF#1 {\\parentesis*{\\Lidx{#2}{#3}}} {\\parentesis {\\Lidx{#2}{#3}}}"],
    "MInvMTMMT": [["s","O","m"],"\\IfBooleanTF#1 {\\MVect[#2]{#3}\\Invp{\\VTV[#2]{#3}}\\MVectT[#2]{#3}} {\\Mat[#2]{#3}\\InvMTM[#2]{#3}\\MatT[#2]{#3}}"],
    "MMT": [["O","m"],"\\MNT[#1]{#2}[#1]{#2}"],
    "MN": [["O","m","O","m"],"\\Mat[#1]{#2}\\Mat[#3]{#4}"],
    "MNT": [["O","m","O","m"],"\\Mat[#1]{#2}\\MatT[#3]{#4}"],
    "MP": [[],"\\PC {\\Mat{I}}"],
    "MPT": [[],"\\PF {\\Mat{I}}"],
    "MTM": [["O","m"],"\\MTN[#1]{#2}[#1]{#2}"],
    "MTN": [["O","m","O","m"],"\\MatT[#1]{#2}\\Mat[#3]{#4}"],
    "MTV": [["O","m","O","m"],"\\MatT[#1]{#2}\\Vect[#3]{#4}"],
    "MTVP": [["s","O","m","O","m"],"\\IfBooleanTF#1 {\\MatTPE*[#2]{#3}\\Vect[#4]{#5}} {\\MatTPE [#2]{#3}\\Vect[#4]{#5}}"],
    "MV": [["O","m","O","m"],"\\Mat[#1]{#2}\\Vect[#3]{#4}"],
    "MVect": [["s","o","m"],"\\IfBooleanTF#1 {\\left[\\Vect[#2]{#3}\\vphantom{\\Big.}\\right]} { \\big[\\Vect[#2]{#3} \\big ]}"],
    "MVectC": [["s","o","m","m"],"\\IfBooleanTF#1 {\\left[\\VectC[#2]{#3}{#4}\\vphantom{\\Big.}\\right]} { \\big[\\VectC[#2]{#3}{#4} \\big ]}"],
    "MVectFT": [["s","o","m","m"],"\\IfBooleanTF#1 {\\Trans{\\left[\\VectF[#2]{#3}{#4}\\vphantom{\\Big.}\\right]}} {\\Trans{ \\big[\\VectF[#2]{#3}{#4} \\big]}}"],
    "MVectT": [["s","o","m"],"\\IfBooleanTF#1 {\\Trans{\\MVect*[#2]{#3}} } {\\Trans{\\MVect [#2]{#3}} }"],
    "Mat": [["O","m"],"\\Ridx{\\boldsymbol{\\mathsf{\\nacalmay{#2}}}}{#1}"],
    "MatP": [["s","o","m"],"\\IfBooleanTF#1 {\\Parentesis*{\\IfNoValueTF{#2}{\\Mat{#3}}{\\Mat[#2]{#3}}}} {\\Parentesis {\\IfNoValueTF{#2}{\\Mat{#3}}{\\Mat[#2]{#3}}}}"],
    "MatT": [["O","m"],"\\RidxE{\\Mat{#2}}{#1}{\\T}"],
    "MatTPE": [["s","O","m"],"\\IfBooleanTF#1 {\\RidxEPE*{\\Mat{#3}}{#2}{\\T}} {\\RidxEPE*{\\Mat{#3}}{#2}{\\T}}"],
    "MatTp": [["s","o","m"],"\\IfBooleanTF#1 {\\Transp* {\\Mat[#2]{#3}}} {\\Transp {\\Mat[#2]{#3}}}"],
    "MatTpE": [["s","O","m"],"\\IfBooleanTF#1 {\\RidxEpE*{\\Mat{#3}}{#2}{\\T}} {\\RidxEpE*{\\Mat{#3}}{#2}{\\T}}"],
    "Matdim": [["o","m","m","m"],"\\Dim{\\Mat[#1]{#2}}{#3}{#4}"],
    "Matdimp": [["s","o","m","m","m"],"\\IfBooleanTF#1 {\\Dimp*{\\Mat[#2]{#3}}{#4}{#5}} {\\Dimp {\\Mat[#2]{#3}}{#4}{#5}}"],
    "Matp": [["s","o","m"],"\\IfBooleanTF#1 {\\parentesis*{\\IfNoValueTF{#2}{\\Mat{#3}}{\\Mat[#2]{#3}}}} {\\parentesis {\\IfNoValueTF{#2}{\\Mat{#3}}{\\Mat[#2]{#3}}}}"],
    "Mint": [["m","m"],"\\TEIC{#1}{#2}{\\Mat{I}}"],
    "MintT": [["m","m"],"\\TEIF{#1}{#2}{\\Mat{I}}"],
    "Nulls": [["s","m"],"\\IfBooleanTF#1 {\\EspacioNul\\Parentesis*{#2}} {\\EspacioNul\\parentesis {#2}}"],
    "OEg": [["O","O"],"\\RidxE{\\TrEl}{#1}{#2}"],
    "OEin": [["m","m"],"\\OpE{ \\pe{#1}{#2} }"],
    "OEper": [[],"\\OpE{ \\perm }"],
    "OEpr": [["m","m"],"\\OpE{ \\pr{#1}{#2} }"],
    "OEsu": [["m","m","m"],"\\OpE{ \\su{#1}{#2}{#3} }"],
    "OpE": [["m"],"\\underset{\\left[{#1}\\right]}{\\TrEl}"],
    "PC": [["m"],"\\Ridx{#1}{\\!\\OEper }"],
    "PF": [["m"],"\\Lidx{#1}{ \\OEper\\! }"],
    "Parentesis": [["s","m"],"\\IfBooleanTF#1 {\\left( #2 \\right)} { \\Big( #2 \\Big)}"],
    "R": [["O"],"{\\Rr}^{#1}"],
    "Ridx": [["m","m"],"\\RidxE {#1}{#2}{}"],
    "RidxE": [["m","m","m"],"{{#1}_{#2}^{#3}}"],
    "RidxEPE": [["s","m","m","m"],"\\IfBooleanTF#1 {\\Parentesis*{\\RidxE{#2}{#3}{#4}}} {\\Parentesis {\\RidxE{#2}{#3}{#4}}}"],
    "RidxEpE": [["s","m","m","m"],"\\IfBooleanTF#1 {\\parentesis*{\\RidxE{#2}{#3}{#4}}} {\\parentesis {\\RidxE{#2}{#3}{#4}}}"],
    "RidxP": [["s","m","m"],"\\IfBooleanTF#1 {\\Ridx{\\Parentesis*{#2}}{#3}} {\\Ridx{\\Parentesis {#2}}{#3}}"],
    "RidxPE": [["s","m","m"],"\\IfBooleanTF#1 {\\Parentesis*{\\Ridx{#2}{#3}}} {\\Parentesis {\\Ridx{#2}{#3}}}"],
    "Ridxp": [["s","m","m"],"\\IfBooleanTF#1 {\\Ridx{\\parentesis*{#2}}{#3}} {\\Ridx{\\parentesis {#2}}{#3}}"],
    "RidxpE": [["s","m","m"],"\\IfBooleanTF#1 {\\parentesis*{\\Ridx{#2}{#3}}} {\\parentesis {\\Ridx{#2}{#3}}}"],
    "Rr": [[],"{\\mathbb{R}}"],
    "SEL": [["m","m","m"],"\\MV {#1}{#2}=\\Vect{#3}"],
    "SELTP": [["m","m","m"],"\\MTVP*{#1}{#2}=\\Vect{#3}"],
    "SITEC": [["m","m","m"],"\\Ridx{#3}{\\dSOEg{#1}{#2}}"],
    "SITECP": [["s","m","m","m"],"\\IfBooleanTF#1 {\\SITEC {#2}{#3}{\\Parentesis*{#4}}} {\\SITEC {#2}{#3}{\\Parentesis {#4}}}"],
    "SITECPE": [["s","m","m","m"],"\\IfBooleanTF#1 {\\Parentesis*{\\SITEC {#2}{#3}{#4}}} {\\Parentesis {\\SITEC {#2}{#3}{#4}}}"],
    "SITECp": [["s","m","m","m"],"\\IfBooleanTF#1 {\\SITEC {#2}{#3}{\\parentesis*{#4}}} {\\SITEC {#2}{#3}{\\parentesis {#4}}}"],
    "SITECpE": [["s","m","m","m"],"\\IfBooleanTF#1 {\\parentesis*{\\SITEC {#2}{#3}{#4}}} {\\parentesis {\\SITEC {#2}{#3}{#4}}}"],
    "SITEF": [["m","m","m"],"\\Lidx{#3}{\\dSOEg{#1}{#2}}"],
    "SITEFC": [["m","m","m"],"{\\LRidx{#3}{\\dSOEg{#2}{#1}}{\\dSOEg{#1}{#2}}}"],
    "SITEFCP": [["s","m","m","m"],"\\IfBooleanTF#1 {\\SITEFC {#2}{#3}{\\Parentesis*{#4}}} {\\SITEFC {#2}{#3}{\\Parentesis {#4}}}"],
    "SITEFCPE": [["s","m","m","m"],"\\IfBooleanTF#1 {\\Parentesis*{\\SITEFC {#2}{#3}{#4}}} {\\Parentesis {\\SITEFC {#2}{#3}{#4}}}"],
    "SITEFCR": [["m","m","m"],"{\\LRidx{#3}{\\dSOEg{#1}{#2}}{\\dSOEg{#1}{#2}}}"],
    "SITEFCRP": [["s","m","m","m"],"\\IfBooleanTF#1 {\\SITEFCR {#2}{#3}{\\Parentesis*{#4}}} {\\SITEFCR {#2}{#3}{\\Parentesis {#4}}}"],
    "SITEFCRPE": [["s","m","m","m"],"\\IfBooleanTF#1 {\\Parentesis*{\\SITEFCR {#2}{#3}{#4}}} {\\Parentesis {\\SITEFCR {#2}{#3}{#4}}}"],
    "SITEFCRp": [["s","m","m","m"],"\\IfBooleanTF#1 {\\SITEFCR {#2}{#3}{\\parentesis*{#4}}} {\\SITEFCR {#2}{#3}{\\parentesis {#4}}}"],
    "SITEFCRpE": [["s","m","m","m"],"\\IfBooleanTF#1 {\\parentesis*{\\SITEFCR {#2}{#3}{#4}}} {\\parentesis {\\SITEFCR {#2}{#3}{#4}}}"],
    "SITEFCp": [["s","m","m","m"],"\\IfBooleanTF#1 {\\SITEFC {#2}{#3}{\\parentesis*{#4}}} {\\SITEFC {#2}{#3}{\\parentesis {#4}}}"],
    "SITEFCpE": [["s","m","m","m"],"\\IfBooleanTF#1 {\\parentesis*{\\SITEFC {#2}{#3}{#4}}} {\\parentesis {\\SITEFC {#2}{#3}{#4}}}"],
    "SITEFP": [["s","m","m","m"],"\\IfBooleanTF#1 {\\SITEF {#2}{#3}{\\Parentesis*{#4}}} {\\SITEF {#2}{#3}{\\Parentesis {#4}}}"],
    "SITEFPE": [["s","m","m","m"],"\\IfBooleanTF#1 {\\Parentesis*{\\SITEF {#2}{#3}{#4}}} {\\Parentesis {\\SITEF {#2}{#3}{#4}}}"],
    "SITEFp": [["s","m","m","m"],"\\IfBooleanTF#1 {\\SITEF {#2}{#3}{\\parentesis*{#4}}} {\\SITEF {#2}{#3}{\\parentesis {#4}}}"],
    "SITEFpE": [["s","m","m","m"],"\\IfBooleanTF#1 {\\parentesis*{\\SITEF {#2}{#3}{#4}}} {\\parentesis {\\SITEF {#2}{#3}{#4}}}"],
    "SOEg": [["O1","Ok","O"],"\\OEg[#1][#3]\\cdots\\OEg[#2][#3]"],
    "SV": [["O","m"],"\\mathsf{\\nacalmay{#2}}_{#1}"],
    "Span": [["s","m"],"\\IfBooleanTF#1 {\\EV{L}\\Parentesis*{#2}} {\\EV{L}\\parentesis {#2}}"],
    "T": [[],"\\intercal"],
    "TEC": [["O","O","m"],"\\Ridx{#3}{\\OEg[#1\\!][#2\\!]}"],
    "TECP": [["s","O","O  ","m"],"\\IfBooleanTF#1 {\\RidxP* {#4}{\\OEg[#2][#3]}} {\\RidxP {#4}{\\!\\OEg[#2][#3]}}"],
    "TECPE": [["s","O","O  ","m"],"\\IfBooleanTF#1 {\\RidxPE*{#4}{\\OEg[#2][#3]}} {\\RidxPE{#4}{\\OEg[#2][#3]}}"],
    "TECp": [["s","O","O  ","m"],"\\IfBooleanTF#1 {\\Ridxp* {#4}{\\OEg[#2][#3]}} {\\Ridxp {#4}{\\!\\OEg[#2][#3]}}"],
    "TECpE": [["s","O","O  ","m"],"\\IfBooleanTF#1 {\\RidxpE*{#4}{\\OEg[#2][#3]}} {\\RidxpE{#4}{\\OEg[#2][#3]}}"],
    "TEF": [["O","O","m"],"\\Lidx{#3}{\\OEg[#1\\!][#2\\!]}"],
    "TEFP": [["s","O","O\\,","m"],"\\IfBooleanTF#1 {\\LidxP* {#4}{\\OEg[#2][#3]\\!}} {\\LidxP {#4}{\\OEg[#2][#3]\\!\\!}}"],
    "TEFPE": [["s","O","O\\,","m"],"\\IfBooleanTF#1 {\\LidxPE*{#4}{\\OEg[#2][#3]\\!}} {\\LidxPE{#4}{\\OEg[#2][#3]\\!}}"],
    "TEFp": [["s","O","O\\,","m"],"\\IfBooleanTF#1 {\\Lidxp* {#4}{\\OEg[#2][#3]\\!}} {\\Lidxp {#4}{\\OEg[#2][#3]\\!\\!}}"],
    "TEFpE": [["s","O","O\\,","m"],"\\IfBooleanTF#1 {\\LidxpE*{#4}{\\OEg[#2][#3]\\!}} {\\LidxpE{#4}{\\OEg[#2][#3]\\!}}"],
    "TEIC": [["m","m","m"],"\\Ridx{#3}{\\!\\OEin{#1}{#2} }"],
    "TEICP": [["s","m","m","m"],"\\IfBooleanTF#1 {\\RidxP* {#4}{\\!\\!\\OEin{#2}{#3}}} {\\RidxP {#4}{\\!\\!\\OEin{#2}{#3}} }"],
    "TEICPE": [["s","m","m","m"],"\\IfBooleanTF#1 {\\RidxPE*{#4}{\\! \\OEin{#2}{#3}}} {\\RidxPE{#4}{\\!\\OEin{#2}{#3}} }"],
    "TEICp": [["s","m","m","m"],"\\IfBooleanTF#1 {\\Ridxp* {#4}{\\!\\!\\OEin{#2}{#3}}} {\\Ridxp {#4}{\\!\\!\\OEin{#2}{#3}} }"],
    "TEICpE": [["s","m","m","m"],"\\IfBooleanTF#1 {\\RidxpE*{#4}{\\! \\OEin{#2}{#3}}} {\\RidxpE{#4}{\\!\\OEin{#2}{#3}} }"],
    "TEIF": [["m","m","m"],"\\Lidx{#3}{ \\OEin{#1}{#2}\\!}"],
    "TEIFP": [["s","m","m","m"],"\\IfBooleanTF#1 {\\LidxP* {#4}{\\OEin{#2}{#3}\\!\\!}} {\\LidxP {#4}{\\OEin{#2}{#3}\\!\\!} }"],
    "TEIFPE": [["s","m","m","m"],"\\IfBooleanTF#1 {\\LidxPE*{#4}{\\OEin{#2}{#3}\\! }} {\\LidxPE{#4}{\\OEin{#2}{#3}\\!} }"],
    "TEIFp": [["s","m","m","m"],"\\IfBooleanTF#1 {\\Lidxp* {#4}{\\OEin{#2}{#3}\\!\\!}} {\\Lidxp {#4}{\\OEin{#2}{#3}\\!\\!} }"],
    "TEIFpE": [["s","m","m","m"],"\\IfBooleanTF#1 {\\LidxpE*{#4}{\\OEin{#2}{#3}\\! }} {\\LidxpE{#4}{\\OEin{#2}{#3}\\!} }"],
    "TEPC": [["m","m","m"],"\\Ridx{#3}{\\!\\OEpr{#1}{#2} }"],
    "TEPCP": [["s","m","m","m"],"\\IfBooleanTF#1 {\\RidxP* {#4}{\\!\\!\\OEpr{#2}{#3}}} {\\RidxP {#4}{\\!\\!\\OEpr{#2}{#3}} }"],
    "TEPCPE": [["s","m","m","m"],"\\IfBooleanTF#1 {\\RidxPE*{#4}{\\! \\OEpr{#2}{#3}}} {\\RidxPE{#4}{\\!\\OEpr{#2}{#3}} }"],
    "TEPCp": [["s","m","m","m"],"\\IfBooleanTF#1 {\\Ridxp* {#4}{\\!\\!\\OEpr{#2}{#3}}} {\\Ridxp {#4}{\\!\\!\\OEpr{#2}{#3}} }"],
    "TEPCpE": [["s","m","m","m"],"\\IfBooleanTF#1 {\\RidxpE*{#4}{\\! \\OEpr{#2}{#3}}} {\\RidxpE{#4}{\\!\\OEpr{#2}{#3}} }"],
    "TEPF": [["m","m","m"],"\\Lidx{#3}{ \\OEpr{#1}{#2}\\!}"],
    "TEPFP": [["s","m","m","m"],"\\IfBooleanTF#1 {\\LidxP* {#4}{\\OEpr{#2}{#3}\\!\\!}} {\\LidxP {#4}{\\OEpr{#2}{#3}\\!\\!} }"],
    "TEPFPE": [["s","m","m","m"],"\\IfBooleanTF#1 {\\LidxPE*{#4}{\\OEpr{#2}{#3}\\! }} {\\LidxPE{#4}{\\OEpr{#2}{#3}\\!} }"],
    "TEPFp": [["s","m","m","m"],"\\IfBooleanTF#1 {\\Lidxp* {#4}{\\OEpr{#2}{#3}\\!\\!}} {\\Lidxp {#4}{\\OEpr{#2}{#3}\\!\\!} }"],
    "TEPFpE": [["s","m","m","m"],"\\IfBooleanTF#1 {\\LidxpE*{#4}{\\OEpr{#2}{#3}\\! }} {\\LidxpE{#4}{\\OEpr{#2}{#3}\\!} }"],
    "TESC": [["m","m","m","m"],"\\Ridx{#4}{\\!\\OEsu{#1}{#2}{#3} }"],
    "TESCP": [["s","m","m","m","m"],"\\IfBooleanTF#1 {\\RidxP* {#5}{\\!\\!\\OEsu{#2}{#3}{#4}}} {\\RidxP {#5}{\\!\\!\\OEsu{#2}{#3}{#4}}}"],
    "TESCPE": [["s","m","m","m","m"],"\\IfBooleanTF#1 {\\RidxPE*{#5}{\\! \\OEsu{#2}{#3}{#4}}} {\\RidxPE{#5}{\\! \\OEsu{#2}{#3}{#4}}}"],
    "TESCp": [["s","m","m","m","m"],"\\IfBooleanTF#1 {\\Ridxp* {#5}{\\!\\!\\OEsu{#2}{#3}{#4}}} {\\Ridxp {#5}{\\!\\!\\OEsu{#2}{#3}{#4}}}"],
    "TESCpE": [["s","m","m","m","m"],"\\IfBooleanTF#1 {\\RidxpE*{#5}{\\! \\OEsu{#2}{#3}{#4}}} {\\RidxpE{#5}{\\! \\OEsu{#2}{#3}{#4}}}"],
    "TESF": [["m","m","m","m"],"\\Lidx{#4}{ \\OEsu{#1}{#2}{#3}\\!}"],
    "TESFP": [["s","m","m","m","m"],"\\IfBooleanTF#1 {\\LidxP* {#5}{\\OEsu{#2}{#3}{#4}\\!\\!}} {\\LidxP {#5}{\\OEsu{#2}{#3}{#4}\\!\\!}}"],
    "TESFPE": [["s","m","m","m","m"],"\\IfBooleanTF#1 {\\LidxPE*{#5}{\\OEsu{#2}{#3}{#4}\\! }} {\\LidxPE{#5}{\\OEsu{#2}{#3}{#4}\\! }}"],
    "TESFp": [["s","m","m","m","m"],"\\IfBooleanTF#1 {\\Lidxp* {#5}{\\OEsu{#2}{#3}{#4}\\!\\!}} {\\Lidxp {#5}{\\OEsu{#2}{#3}{#4}\\!\\!}}"],
    "TESFpE": [["s","m","m","m","m"],"\\IfBooleanTF#1 {\\LidxpE*{#5}{\\OEsu{#2}{#3}{#4}\\! }} {\\LidxpE{#5}{\\OEsu{#2}{#3}{#4}\\! }}"],
    "TInvMat": [["s","o","m"],"\\IfBooleanTF#1 {\\Trans{\\left.\\InvMatpE*[#2]{#3}\\!\\right.}} {\\Trans{ \\InvMatpE [#2]{#3}}}"],
    "TrC": [["O\\SOEg","m"],"\\Ridx{#2}{#1}"],
    "TrCP": [["s","O\\SOEg","m"],"\\IfBooleanTF#1 {\\TrC[#2]{\\Parentesis*{#3}}} {\\TrC[#2]{\\Parentesis {#3}}}"],
    "TrCPE": [["s","O\\SOEg","m"],"\\IfBooleanTF#1 {\\Parentesis*{\\TrC[#2]{#3}}} {\\Parentesis {\\TrC[#2]{#3}}}"],
    "TrCp": [["s","O\\SOEg","m"],"\\IfBooleanTF#1 {\\TrC[#2]{\\parentesis*{#3}}} {\\TrC[#2]{\\parentesis {#3}}}"],
    "TrCpE": [["s","O\\SOEg","m"],"\\IfBooleanTF#1 {\\parentesis*{\\TrC[#2]{#3}}} {\\parentesis {\\TrC[#2]{#3}}}"],
    "TrEl": [[],"\\operatorname{\\boldsymbol{\\tau}}"],
    "TrF": [["O\\SOEg","m"],"\\Lidx{#2}{#1}"],
    "TrFC": [["O\\SOEg","O\\SOEg[(k+1)][p]","m"],"\\LRidx{#3}{#1}{#2}"],
    "TrFCP": [["s","O\\SOEg","O\\SOEg[(k+1)][p]","m"],"\\IfBooleanTF#1 {\\TrFC[#2][#3]{\\Parentesis*{#4}}} {\\TrFC[#2][#3]{\\Parentesis {#4}}}"],
    "TrFCPE": [["s","O\\SOEg","O\\SOEg[(k+1)][p]","m"],"\\IfBooleanTF#1 {\\Parentesis*{\\TrFC[#2][#3]{#4}}} {\\Parentesis {\\TrFC[#2][#3]{#4}}}"],
    "TrFCp": [["s","O\\SOEg","O\\SOEg[(k+1)][p]","m"],"\\IfBooleanTF#1 {\\TrFC[#2][#3]{\\parentesis*{#4}}} {\\TrFC[#2][#3]{\\parentesis {#4}}}"],
    "TrFCpE": [["s","O\\SOEg","O\\SOEg[(k+1)][p]","m"],"\\IfBooleanTF#1 {\\parentesis*{\\TrFC[#2][#3]{#4}}} {\\parentesis {\\TrFC[#2][#3]{#4}}}"],
    "TrFP": [["s","O\\SOEg","m"],"\\IfBooleanTF#1 {\\TrF[#2]{\\Parentesis*{#3}}} {\\TrF[#2]{\\Parentesis {#3}}}"],
    "TrFPE": [["s","O\\SOEg","m"],"\\IfBooleanTF#1 {\\Parentesis*{\\TrF[#2]{#3}}} {\\Parentesis {\\TrF[#2]{#3}}}"],
    "TrFp": [["s","O\\SOEg","m"],"\\IfBooleanTF#1 {\\TrF[#2]{\\parentesis*{#3}}} {\\TrF[#2]{\\parentesis {#3}}}"],
    "TrFpE": [["s","O\\SOEg","m"],"\\IfBooleanTF#1 {\\parentesis*{\\TrF[#2]{#3}}} {\\parentesis {\\TrF[#2]{#3}}}"],
    "Trans": [["s","m"],"\\IfBooleanTF#1 {\\RidxE{#2\\big.}{}{\\T} } {\\RidxE{#2}{}{\\T} }"],
    "TransP": [["s","m"],"\\IfBooleanTF#1 {\\Trans{{\\Parentesis*{#2}}}} {\\Trans{{\\Parentesis {#2}}}}"],
    "Transp": [["s","m"],"\\IfBooleanTF#1 {\\Trans{{\\parentesis*{#2}}}} {\\Trans{{\\parentesis {#2}}}}"],
    "VEstmc": [["O","m"],"\\Estmc{\\Vect[#1]{#2}}"],
    "VM": [["O","m","O","m"],"\\Vect[#1]{#2}\\Mat[#3]{#4}"],
    "VTV": [["o","m"],"\\MVectT[#1]{#2}\\!\\MVect[#1]{#2}"],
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
    "Z": [["O"],"{\\Zz}^{#1}"],
    "Zz": [[],"{\\mathbb{Z}}"],
    "cols": [["s","m"],"\\IfBooleanTF#1 {\\Cols*{\\Mat{#2}}} {\\Cols {\\Mat{#2}}}"],
    "concat": [[],"\\mathbin{+\\mkern-10mu+}"],
    "concatSV": [["m","m"],"{#1}\\concat{#2}"],
    "dEInvOEg": [["m"],"\\operatorname{esp}(\\dInvOEg{#1} )"],
    "dEInvTEC": [["m","m"],"\\Ridx {#2}{{\\dEInvOEg{#1}}}"],
    "dEInvTECP": [["m","m"],"\\RidxP {#2}{{\\dEInvOEg{#1}}}"],
    "dEInvTECPE": [["m","m"],"\\RidxPE{#2}{{\\dEInvOEg{#1}}}"],
    "dEInvTECp": [["m","m"],"\\Ridxp {#2}{{\\dEInvOEg{#1}}}"],
    "dEInvTECpE": [["m","m"],"\\RidxpE{#2}{{\\dEInvOEg{#1}}}"],
    "dEInvTEF": [["m","m"],"\\Lidx {#2}{{\\dEInvOEg{#1}}}"],
    "dEInvTEFP": [["m","m"],"\\LidxP {#2}{{\\dEInvOEg{#1}}}"],
    "dEInvTEFPE": [["m","m"],"\\LidxPE{#2}{{\\dEInvOEg{#1}}}"],
    "dEInvTEFp": [["m","m"],"\\Lidxp {#2}{{\\dEInvOEg{#1}}}"],
    "dEInvTEFpE": [["m","m"],"\\LidxpE{#2}{{\\dEInvOEg{#1}}}"],
    "dEOEg": [["m"],"\\operatorname{esp}(\\dOEg {#1} )"],
    "dEOEgE": [["m","m"],"\\operatorname{esp}(\\dOEgE{#1}{#2} )"],
    "dETEC": [["m","m"],"\\Ridx {#2}{{ \\dEOEg{#1}}}"],
    "dETECP": [["m","m"],"\\RidxP {#2}{{ \\dEOEg{#1}}}"],
    "dETECPE": [["m","m"],"\\RidxPE{#2}{{ \\dEOEg{#1}}}"],
    "dETECp": [["m","m"],"\\Ridxp {#2}{{ \\dEOEg{#1}}}"],
    "dETECpE": [["m","m"],"\\RidxpE{#2}{{ \\dEOEg{#1}}}"],
    "dETEF": [["m","m"],"\\Lidx {#2}{{ \\dEOEg{#1}}}"],
    "dETEFP": [["m","m"],"\\LidxP {#2}{{ \\dEOEg{#1}}}"],
    "dETEFPE": [["m","m"],"\\LidxPE{#2}{{ \\dEOEg{#1}}}"],
    "dETEFp": [["m","m"],"\\Lidxp {#2}{{ \\dEOEg{#1}}}"],
    "dETEFpE": [["m","m"],"\\LidxpE{#2}{{ \\dEOEg{#1}}}"],
    "dInvOEg": [["m"],"\\dOEgE{#1}{\\minus1}"],
    "dInvTEC": [["m","m"],"\\Ridx {#2}{{ \\dInvOEg{#1}}}"],
    "dInvTECP": [["m","m"],"\\RidxP {#2}{{ \\dInvOEg{#1}}}"],
    "dInvTECPE": [["m","m"],"\\RidxPE{#2}{{ \\dInvOEg{#1}}}"],
    "dInvTECp": [["m","m"],"\\Ridxp {#2}{{ \\dInvOEg{#1}}}"],
    "dInvTECpE": [["m","m"],"\\RidxpE{#2}{{ \\dInvOEg{#1}}}"],
    "dInvTEF": [["m","m"],"\\Lidx {#2}{{ \\dInvOEg{#1}}}"],
    "dInvTEFP": [["m","m"],"\\LidxP {#2}{{ \\dInvOEg{#1}}}"],
    "dInvTEFPE": [["m","m"],"\\LidxPE{#2}{{ \\dInvOEg{#1}}}"],
    "dInvTEFp": [["m","m"],"\\Lidxp {#2}{{ \\dInvOEg{#1}}}"],
    "dInvTEFpE": [["m","m"],"\\LidxpE{#2}{{ \\dInvOEg{#1}}}"],
    "dOEg": [["m"],"\\dOEgE{#1}{}"],
    "dOEgE": [["m","m"],"\\RidxE{\\TrEl}{#1}{#2}"],
    "dSOEg": [["m","m"],"\\dOEg {#1} \\cdots\\dOEg {#2}"],
    "dSOEgE": [["m","m","m"],"\\dOEgE{#1}{#3}\\cdots\\dOEgE{#2}{#3}"],
    "dTEC": [["m","m"],"\\Ridx {#2}{{ \\dOEg{#1}}}"],
    "dTECP": [["m","m"],"\\RidxP {#2}{{ \\dOEg{#1}}}"],
    "dTECPE": [["m","m"],"\\RidxPE{#2}{{ \\dOEg{#1}}}"],
    "dTECp": [["m","m"],"\\Ridxp {#2}{{ \\dOEg{#1}}}"],
    "dTECpE": [["m","m"],"\\RidxpE{#2}{{ \\dOEg{#1}}}"],
    "dTEEC": [["m","m","m"],"\\Ridx {#3}{\\dOEgE{#1}{#2}}"],
    "dTEECP": [["m","m","m"],"\\RidxP {#3}{\\dOEgE{#1}{#2}}"],
    "dTEECPE": [["m","m","m"],"\\RidxPE{#3}{\\dOEgE{#1}{#2}}"],
    "dTEECp": [["m","m","m"],"\\Ridxp {#3}{\\dOEgE{#1}{#2}}"],
    "dTEECpE": [["m","m","m"],"\\RidxpE{#3}{\\dOEgE{#1}{#2}}"],
    "dTEEF": [["m","m","m"],"\\Lidx {#3}{\\dOEgE{#1}{#2\\!}}"],
    "dTEEFP": [["m","m","m"],"\\LidxP {#3}{\\dOEgE{#1}{#2\\!}}"],
    "dTEEFPE": [["m","m","m"],"\\LidxPE{#3}{\\dOEgE{#1}{#2\\!}}"],
    "dTEEFp": [["m","m","m"],"\\Lidxp {#3}{\\dOEgE{#1}{#2\\!}}"],
    "dTEEFpE": [["m","m","m"],"\\LidxpE{#3}{\\dOEgE{#1}{#2\\!}}"],
    "dTEF": [["m","m"],"\\Lidx {#2}{{ \\dOEg{#1}}}"],
    "dTEFP": [["m","m"],"\\LidxP {#2}{{ \\dOEg{#1}}}"],
    "dTEFPE": [["m","m"],"\\LidxPE{#2}{{ \\dOEg{#1}}}"],
    "dTEFp": [["m","m"],"\\Lidxp {#2}{{ \\dOEg{#1}}}"],
    "dTEFpE": [["m","m"],"\\LidxpE{#2}{{ \\dOEg{#1}}}"],
    "dTrC": [["m","m"],"\\Ridx{#2}{#1}"],
    "dTrCP": [["m","m"],"\\dTrC{#1}{\\Parentesis{#2}}"],
    "dTrCPE": [["m","m"],"\\Parentesis{\\dTrC{#1}{#2}}"],
    "dTrCp": [["m","m"],"\\dTrC{#1}{\\parentesis{#2}}"],
    "dTrCpE": [["m","m"],"\\parentesis{\\dTrC{#1}{#2}}"],
    "dTrF": [["m","m"],"\\Lidx{#2}{#1}"],
    "dTrFC": [["m","m","m"],"\\LRidx{#3}{#1}{#2}"],
    "dTrFCP": [["m","m","m"],"\\dTrFC{#1}{#2}{\\Parentesis{#3}}"],
    "dTrFCPE": [["m","m","m"],"\\Parentesis{\\dTrFC{#1}{#2}{#3}}"],
    "dTrFCp": [["m","m","m"],"\\dTrFC{#1}{#2}{\\parentesis{#3}}"],
    "dTrFCpE": [["m","m","m"],"\\parentesis{\\dTrFC{#1}{#2}{#3}}"],
    "dTrFP": [["m","m"],"\\dTrF{#1}{\\Parentesis{#2}}"],
    "dTrFPE": [["m","m"],"\\Parentesis{\\dTrF{#1}{#2}}"],
    "dTrFp": [["m","m"],"\\dTrF{#1}{\\parentesis{#2}}"],
    "dTrFpE": [["m","m"],"\\parentesis{\\dTrF{#1}{#2}}"],
    "dotProd": [["m","m"],"{#1}\\cdot{#2}"],
    "dotprod": [["O","m","O","m"],"\\dotProd{\\Vect[#1]{#2}}{\\Vect[#3]{#4}}"],
    "eleM": [["o","m","m","m"],"\\elemLR {\\IfNoValueTF{#1} {\\Mat {#2}} {\\MatP*[#1]{#2}} }{#3}{#4}"],
    "eleMM": [["m","m","m"],"\\nacalmin{#1}_{{#2}{#3}}"],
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
    "mifun": [["s","m","m","m"],"\\IfBooleanTF#1 {#3\\xrightarrow{#2}#4} {#2 \\colon #3 \\to #4}"],
    "minus": [[],"\\hbox{-}"],
    "modulus": [["s","m"],"\\IfBooleanTF#1 {\\left|{#2}\\right|} { |{#2} |}"],
    "norma": [["s","O","m"],"\\IfBooleanTF#1 {{\\left\\lVert{#3}\\right\\rVert}_{#2}} {{\\lVert{#3}\\rVert}_{#2}}"],
    "nulls": [["s","m"],"\\IfBooleanTF#1 {\\Nulls*{\\Mat{#2}}} {\\Nulls {\\Mat{#2}}}"],
    "parentesis": [["s","m"],"\\IfBooleanTF#1 { ( #2 ) } { \\big( #2 \\big)}"],
    "pe": [["m","m"],"\\boldsymbol{#1} \\rightleftharpoons \\boldsymbol{#2}"],
    "perm": [[],"\\mathfrak{S}"],
    "pr": [["m","m"],"\\left(#1\\right){\\boldsymbol{#2}}"],
    "rango": [["s","m"],"\\IfBooleanTF#1 {\\rg{\\Parentesis*{#2}}} {\\rg{\\parentesis {#2}}}"],
    "rg": [[],"\\operatorname{rg}"],
    "su": [["m","m","m"],"\\left(#1\\right){\\boldsymbol{#2}}+{\\boldsymbol{#3}}"],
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
