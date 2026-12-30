#!/usr/bin/env python3
"""Sustituye las macros de nacal de una fórmula por su definición.

Lee nacal-mathjax.json y aplica las mismas reglas que nacal-mathjax.js, de
modo que el resultado solo lleva comandos que MathJax conoce de fábrica.
Sirve donde no se puede cargar nacal-mathjax.js (celdas de un Notebook) y
como descripción exacta de las reglas.

    from expande import Expansor
    e = Expansor('nacal-mathjax.json')
    e.expande(r'\\eleMT{A}{i}{j}=\\eleM{A}{j}{i}')
    Expansor('nacal-mathjax.json', eng=True)   # como la opción eng: «rank»

    python3 expande.py [--eng] [nacal-mathjax.json] < formulas.txt   (una por línea)

Solo usa la biblioteca estándar. Licencia: LPPL 1.3, la del paquete.
"""
import json
import os
import re
import sys

NOVALOR = '-NoValue-'  # marca de xparse para un opcional ausente


def _blancos(s, p):
    while p < len(s) and s[p].isspace():
        p += 1
    return p


def _hasta_cierre(s, p, abre, cierra):
    """s[p] == abre. Devuelve (contenido, posición tras el cierre).

    Como en xparse, un opcional puede llevar otros corchetes emparejados
    dentro: \\TrC[\\SOEg[1][p]]{A}."""
    nivel, corchetes, i = 0, 0, p
    while i < len(s):
        c = s[i]
        if c == '\\':
            i += 1
        elif c == '{':
            nivel += 1
        elif c == '}':
            nivel -= 1
        elif c == '[' and nivel == 0:
            corchetes += 1
        elif c == ']' and nivel == 0:
            corchetes -= 1
        if (abre == '{' and c == '}' and nivel == 0) or \
           (abre == '[' and c == ']' and nivel == 0 and corchetes == 0):
            return s[p + 1:i], i + 1
        i += 1
    raise ValueError('falta %s en: %s' % (cierra, s[p:]))


def _obligatorio(s, p):
    """Un argumento: {grupo}, \\comando o un solo carácter."""
    p = _blancos(s, p)
    if p >= len(s):
        raise ValueError('falta un argumento al final de: ' + s)
    if s[p] == '{':
        return _hasta_cierre(s, p, '{', '}')
    if s[p] == '\\':
        m = re.compile(r'\\([a-zA-Z]+|.)', re.S).match(s, p)
        return m.group(0), m.end()
    return s[p], p + 1


def _opcional(s, p):
    """[argumento] si lo hay; si no, (None, p)."""
    q = _blancos(s, p)
    if q < len(s) and s[q] == '[':
        return _hasta_cierre(s, q, '[', ']')
    return None, p


class Expansor:
    def __init__(self, fichero=None, eng=False):
        if fichero is None:
            fichero = os.path.join(os.path.dirname(os.path.abspath(__file__)),
                                   '..', 'nacal-mathjax.json')
        with open(fichero, encoding='utf-8') as f:
            datos = json.load(f)
        self.version = datos['version']
        self.macros = datos['macros']
        if eng:  # opción eng del paquete: cuerpos en inglés donde los hay
            self.macros = {n: dict(d, cuerpo=datos.get('eng', {}).get(n, d['cuerpo']))
                           for n, d in self.macros.items()}
        self.caja = {n: (str.lower if v == 'minusculas' else str.upper)
                     for n, v in datos['caja'].items()}
        nombres = sorted(list(self.macros) + list(self.caja), key=len, reverse=True)
        self._re = re.compile(r'\\(%s)(?![a-zA-Z])' % '|'.join(nombres))

    def _cambia_caja(self, f, s):
        """Cambia la caja de las letras, sin tocar los nombres de los comandos
        ni los argumentos de otras macros de nacal (cada una decide la caja
        de los suyos, como en el paquete desde la v2.5)."""
        sal, i, salta = [], 0, False
        while i < len(s):
            c = s[i]
            if c == '\\':
                m = re.compile(r'\\([a-zA-Z]+|.)', re.S).match(s, i)
                sal.append(m.group(0))
                i = m.end()
                salta = m.group(1) in self.macros or m.group(1) in self.caja
            elif salta and c in '{[':
                try:
                    _, fin = _hasta_cierre(s, i, c, '}' if c == '{' else ']')
                except ValueError:  # sin cerrar: el resto, tal cual
                    fin = len(s)
                sal.append(s[i:fin])
                i = fin
            elif salta and (c == '*' or c.isspace()):
                sal.append(c)
                i += 1
            else:
                salta = False
                sal.append(f(c))
                i += 1
        return ''.join(sal)

    def _condiciones(self, s, args):
        """Resuelve \\IfBooleanTF e \\IfNoValueTF."""
        patron = re.compile(r'\\If(Boolean|NoValue)TF\s*(?:\{\s*#(\d)\s*\}|#(\d))')
        sal, i = '', 0
        while True:
            m = patron.search(s, i)
            if not m:
                return sal + s[i:]
            v = args[int(m.group(2) or m.group(3))]
            si, p = _hasta_cierre(s, _blancos(s, m.end()), '{', '}')
            no, p = _hasta_cierre(s, _blancos(s, p), '{', '}')
            cierto = (v is True) if m.group(1) == 'Boolean' else (v is None)
            sal += s[i:m.start()] + self._condiciones(si if cierto else no, args)
            i = p

    def _una(self, nombre, s, p):
        """Expande la macro cuyo nombre acaba en p: (texto, posición final)."""
        if nombre in self.caja:
            arg, p = _obligatorio(s, p)
            return self._cambia_caja(self.caja[nombre], arg), p
        firma, cuerpo = self.macros[nombre]['firma'], self.macros[nombre]['cuerpo']
        args = [None]
        for f in firma:
            if f == 's':
                q = _blancos(s, p)
                v = q < len(s) and s[q] == '*'
                if v:
                    p = q + 1
            elif f == 'm':
                v, p = _obligatorio(s, p)
            else:
                v, p = _opcional(s, p)
                if v is not None and v.strip() == NOVALOR:
                    v = None
                if f[0] == 'O' and v is None:
                    v = f[1:]
            args.append(v)

        def pon(m):
            a = args[int(m.group(2))]
            a = NOVALOR if a is None else str(a)
            antes = m.group(1) or ''
            # tras un comando (\times#3) el argumento no se pega a su nombre
            return antes + (' ' if antes and a[:1].isalpha() else '') + a

        texto = re.sub(r'(\\[a-zA-Z]+)?#(\d)', pon, self._condiciones(cuerpo, args))
        # los índices vacíos no se ven en LaTeX; MathJax les reserva un hueco
        # (lo mismo con la negrita vacía: el exponente de \Vect sin opcional)
        texto = re.sub(r'\\boldsymbol\s*\{\s*\}', '', texto)
        while True:
            nuevo = re.sub(r'(^|[^\\])[_^]\s*\{\s*\}', r'\1', texto)
            if nuevo == texto:
                break
            texto = nuevo
        return texto, p

    def expande(self, s):
        """Devuelve s sin macros de nacal."""
        i = 0
        for _ in range(100000):
            m = self._re.search(s, i)
            if not m:
                return s
            # un \\ antes (salto de línea de TeX seguido de letras) no es un comando
            barras = len(s[:m.start()]) - len(s[:m.start()].rstrip('\\'))
            if barras % 2:
                i = m.end()
                continue
            texto, p = self._una(m.group(1), s, m.end())
            resto = s[p:]
            if re.search(r'\\[a-zA-Z]+$', texto) and resto[:1].isalpha():
                texto += ' '
            # ni el resultado al comando anterior (\quad\eleMM{A}{i}{j})
            if texto[:1].isalpha() and re.search(r'\\[a-zA-Z]+$', s[:m.start()]):
                texto = ' ' + texto
            s = s[:m.start()] + texto + resto
            i = m.start()
        raise ValueError('demasiadas sustituciones (¿definición circular?)')


if __name__ == '__main__':
    argumentos = sys.argv[1:]
    eng = '--eng' in argumentos
    argumentos = [a for a in argumentos if a != '--eng']
    e = Expansor(argumentos[0] if argumentos else None, eng=eng)
    for linea in sys.stdin:
        print(e.expande(linea.rstrip('\n')))
