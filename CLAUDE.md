# nacal.sty: contexto para Claude

`nacal` es el paquete de LaTeX de Marcos Bujosa (UCM) con la notación de
**álgebra lineal** de su libro. Lo usan el libro, las clases de Matemáticas II,
unos 750 ficheros de vídeos, los bancos de preguntas (Moodle y AMC), exámenes
en curso y los apuntes de Econometría.

**Regla general: ningún documento existente cambia de aspecto sin que Marcos
lo haya decidido.** Le preocupa más romper lo que funciona que la elegancia.

Este fichero lleva solo lo vigente. El porqué de las decisiones, las medidas y
los pasos ya cerrados están en `HISTORIA.md` (copia del `CLAUDE.md` anterior,
hasta el 30/12/2026: buscar en él, no leerlo entero) y en `CHANGELOG.md`. Al
cerrar un trabajo, el relato va a `CHANGELOG.md` o a `HISTORIA.md`; aquí,
solo lo que cambie para la próxima sesión.

## Cómo trabajar con Marcos

- En español. Es matemático y profesor, no desarrollador de LaTeX: agradece
  que se explique por qué una práctica es estándar.
- Cada propuesta, con su riesgo y con cómo se comprueba. Los cambios de
  notación los decide él.
- El banco de pruebas calienta el portátil: `JOBS=6` como mucho, avisar de las
  tareas largas y no lanzar a la vez el banco y un `qbank` (agotan la memoria).

## Encargos de otras sesiones

Llegan a `~/SynologyDrive/ReposGH/Docencia/coordinacion/para-nacaltex/`
(`encargo-*.md`, `respuesta-*.md`, `aviso-*.md`). Es un repositorio git sin
remoto. Usar siempre la ruta completa. Reglas en su `LEEME.md` y en
`coordinacion-entre-repositorios.md`: el libro manda en qué notación se usa y
este paquete en cómo se compone.

- Un fichero nuevo o con cambios sin commit es un encargo sin tratar. Un hook
  (`.claude/settings.json`) avisa con «ENCARGOS SIN TRATAR». Si no aparece al
  empezar la sesión, comprobarlo a mano:
  `git -C ~/SynologyDrive/ReposGH/Docencia/coordinacion status --short -- para-nacaltex/`.
- Si hay alguno: leerlo, decir cuál es y de qué repositorio viene, resumirlo en
  pocas líneas y preguntar a Marcos. **No cambiar nada hasta que responda.** Si
  Marcos ha pedido otra cosa en ese mensaje, atenderla y avisar al final.
- Tratado: anotar la respuesta al final del fichero y hacer commit allí, **solo
  de `para-nacaltex/`**. Nunca `git add -A`: se llevaría encargos de otros.
- Para escribir a otra sesión: un fichero `…-desde-nacaltex.md` en su
  subcarpeta, **sin commit** (lo hace quien lo recibe). Subcarpetas:
  `para-el-libro/`, `para-nacal/` (módulo de Python `nacallib`),
  `para-las-clases/`, `para-los-notebooks/`, `para-los-videos/`,
  `para-el-banco/` (`qbank-matematicasII`) y `para-la-pagina-personal/` (sin
  hook: Marcos le dice que lo lea).
- `qbank-econometria`, `qbank-PEconometria`, `qbank` y Econometría no tienen
  aviso automático: decírselo a Marcos.
- Provisional: el hook mira también la raíz de este repositorio (sitio
  antiguo). Lo que llegue ahí se trata igual y se mueve a `para-nacaltex/`, sin
  commit aquí. Quitarlo cuando ninguna sesión cite ya la raíz.

## Fuentes y ficheros generados

- **Se edita `NAcAL-Tex.org`**, y nada más. De él salen (tangle) `nacal.ins`,
  `nacal.dtx`, `makefile` y `.gitignore`; `make ficheros` produce `nacal.sty` y
  `nacal.pdf`. Nunca editar a mano `nacal.sty` ni `nacal.dtx`.
- `latex nacal.ins` pregunta antes de sobrescribir: borrar antes el `.sty`
  (como hace el makefile) y lanzarlo con `</dev/null`.
- `v1/*.sty`: probabilidad y econometría de la v1.6, congelados. Son ficheros
  estáticos, no salen del dtx.
- La «Guía rápida» de sufijos de `nacal.pdf` tiene las filas escritas en el
  `.org`: si se añade una familia con sufijos, añadir su fila a mano.
- `AUDITORIA.md` y `REPARTO-paquetes.org` son documentos históricos.

## El paquete hoy: v2.6 (instalada el 11/12/2026)

- `\usepackage{nacal}` es solo álgebra lineal. `[v1]` carga además los dos
  `.sty` congelados, para documentos antiguos. `[soloAL]` no tiene efecto.
  `[eng]` cambia «rg» por «rank» y «esp» por «mir». `[avisacaja]` avisa en el
  `.log` cuando un argumento llega con la caja contraria a la que se imprime.
- Cambio de caja (`\Vect`, `\Mat`…): no entra en los argumentos de los comandos
  protegidos (los de `\NewDocumentCommand`); sí en los robustos (`\widehat`).
- `nacal.sty` carga `xcolor` sin usarlo: **no quitarlo**, hay documentos que
  usan `\color` sin cargarlo.

Ya decidido; no volver a proponerlo sin algo nuevo:

- `\Matdim` en texto corrido baja la línea siguiente: se queda así.
- `\xspace` y `\MakeUppercase`/`\MakeLowercase` se quedan: quitar el cambio de
  caja no compensa en tiempo y se pierde la red de seguridad.
- Negrita guardada en cajas (libro de 14,5 a 10,5 s): no adoptada, puede fallar
  en silencio. Leer `pruebas/prototipos/cajas-boldsymbol.org` antes de tocar
  `\boldsymbol`.

## Paquetes hermanos

La probabilidad y la econometría van en un paquete por proyecto, **sin
converger** entre ellos. No se cargan junto a `\usepackage[v1]{nacal}`.

| Paquete | Dónde está | Versión | Quién lo usa |
|---|---|---|---|
| `alprobnot` | `CursoDeAlgebraLineal-SRC/` (lo lleva la sesión del libro) | v1.1 | el libro, Matemáticas II |
| `ectrnot`, `ectrnot-moodle` | `../ectrnot` | v1.1 | Econometría, `qbank-econometria`, `qbank` |
| `probnot` | `../probnot` (tiene su `CLAUDE.md`; se trabaja allí) | la de su repositorio | el libro de probabilidad con Andrés |
| `nacal-moodle` | `../NAcAL-MoodleTex` | v2.0 | salidas Moodle |

- `alprobnot` y `ectrnot` están enlazados desde `~/texmf`: un cambio en su
  repositorio queda instalado al momento.
- En la próxima versión real de `ectrnot` y de `alprobnot`, añadir
  `\RequirePackage{xcolor}`. No sacar versiones solo para eso.
- `nacal-moodle`: commit en `master`, fusionar en `main` y `git pull --ff-only`
  en `~/texmf/tex/latex/nacal-moodle-latex-package/`, que es un clon de `main`.
  Sigue solo en español. Su `nacal.sty` es un enlace a este repositorio.
- LaTeX admite 16 familias matemáticas y los documentos grandes están cerca:
  medirlo antes de añadir fuentes o alfabetos (receta en `HISTORIA.md`,
  «Para medir las familias»).
- **Carpeta compartida con Andrés**, `~/repos/SynologyDrive/libroProbabilidad`:
  solo lectura, salvo que Marcos pida escribir. Sus documentos llevan
  `\usepackage[v1]{nacal}`. Andrés baja `nacal` de GitHub y puede tener otra
  versión de TeX Live (aquí, la 2022).

## Pruebas de regresión

En `pruebas/`, sobre copias en `~/temporal/nacal-banco/`. Ninguna toca los
repositorios ni `~/texmf`. Todas: `instantanea`, `generar DIR NOMBRE`,
`comparar A B` (`DIR` es la carpeta del `.sty` candidato).

| Guion | Qué compila | Última referencia |
|---|---|---|
| `banco.sh` | documentos de `muestra.txt`: libro, clases, exámenes, Econometría, figuras | `v26` |
| `banco-manim.sh` | 2 155 fórmulas de los vídeos | `manim/v26` |
| `banco-amc.sh` | los seis exámenes AMC más recientes (solo fuentes, nunca datos de alumnos) | `amc/v26` |
| `banco-qbank.sh` | un banco de preguntas entero, XML y PDF; 45 a 90 min | la generación anterior |

- Ejemplo: `JOBS=6 pruebas/banco.sh generar DIR v27` y
  `pruebas/banco.sh comparar v26 v27`. Resultado en `informe/`. Sin `JOBS`,
  `banco.sh` lanza 10 procesos.
- Antes de instalar: las tres primeras (unos 5 minutos en total). La cuarta, si
  el cambio puede afectar a Moodle o Marcos lo pide.
- Los `.sty` de cada candidata están en `sty/v23` a `sty/v26`. Los resultados
  anteriores a `v26` se borraron el 30/12/2026.
- Si cambian las fuentes: `instantanea`, `preparar` y rehacer la referencia con
  la versión instalada (unos 12 minutos). Un error de `rsync` en `instantanea`
  indica que un repositorio ha cambiado de estructura: el banco seguiría con la
  copia vieja.
- Los documentos con `\py{…}` dentro de comandos de `nacal` necesitan el ciclo
  completo con pythontex si cambia el número de evaluaciones: `generar` no
  basta (explicado en `HISTORIA.md`, apartado de la v2.2).
- Contar apariciones en los fuentes no dice qué se compila: mirar qué ficheros
  incluye el documento principal.
- Para probar una versión en un proyecto sin instalarla:
  `TEXINPUTS=<carpeta del .sty>: make …`. No copiar el `.sty` a los proyectos.

## Cómo se saca una versión

1. Ningún comando existente cambia de significado; lo nuevo, con nombre nuevo o
   tras una opción. Lo que se retire, con `\PackageWarning` durante un curso.
2. Editar `NAcAL-Tex.org` (con fecha y versión en `\ProvidesPackage`), tangle y
   `make ficheros`.
3. Pruebas de regresión. Enseñar a Marcos los cambios visibles y esperar su
   aprobación.
4. `make mathjax` y `mathjax/prueba.mjs`. Anotar en `CHANGELOG.md`.
5. Commit y etiqueta `vX.Y`. En `~/texmf` solo se instalan versiones
   etiquetadas.
6. Guardar lo instalado en `~/temporal/nacal-instalada-vX.Y/` y copiar
   `nacal.sty`, `.pdf`, `.dtx` e `.ins` a `~/texmf/tex/latex/nacal/`, y
   `v1/*.sty` a su subcarpeta `v1/`.
7. Fusionar `master` en `main` (sin forzar) y subir las dos cuando Marcos lo
   apruebe. Avisar a las sesiones afectadas.

## Web y MathJax

- `https://mbujosab.github.io/nacal-latex-package/` sirve la rama `main`: nada
  se ve hasta fusionar y subir (tarda alrededor de un minuto). `index.html` está
  escrito a mano, sin estilos propios; la barra común sigue las reglas de
  coordinación.
- `nacal-mathjax.js` (páginas web) y `nacal-mathjax.json` con
  `mathjax/expande.py` (Notebooks y banco de preguntas, que guardan su propia
  copia de los dos ficheros). El `.js` y el `.json` **se generan** con
  `make mathjax` desde `nacal.sty`: 318 macros el 30/12/2026.
- Para añadir macros: nombre en `mathjax/macros.txt`, un ejemplo en
  `mathjax/ejemplos.txt`, `make mathjax` y
  `node mathjax/prueba.mjs ~/temporal/nacal-mathjax`. Comprobar además que las
  macros anteriores se expanden igual, y mirar las nuevas junto a LaTeX: la
  prueba no ve si un índice se monta.
- Una regla que cambie en `plantilla.js` se cambia también en `expande.py` y en
  `mathjax/LEEME.org`, donde están las reglas y los ajustes a mano.
- Para ver una página real: `google-chrome --headless
  --virtual-time-budget=15000 --dump-dom`; una macro desconocida sale en un
  `mjx-mtext` rojo.

## `~/temporal`

- De esta sesión: `nacal-banco`, `nacal-mathjax` (MathJax de npm),
  `nacal-instalada-v2.5` (para volver atrás; las anteriores se sacan de su
  etiqueta de git), `nacal-moodle-congelado`, `estrategia-fable` (plan y copias
  previas de ficheros que no estaban en git: no borrar) y
  `Econometria-copia-2026-11-05` (ficheros de Marcos).
- Lo demás es de otras sesiones o de Marcos: no tocarlo.
- Para borrar, dar rutas literales: el `rm -rf` con variables está bloqueado.
