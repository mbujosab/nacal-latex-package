ficheros:
	rm -f nacal.sty
	latex nacal.ins
	pdflatex -interaction nonstopmode nacal.dtx
	makeindex -s gglo.ist -o nacal.gls nacal.glo
	makeindex -s gind.ist -o nacal.ind nacal.idx
	pdflatex  -interaction batchmode nacal.dtx
	pdflatex  -interaction batchmode nacal.dtx
	pdflatex  -interaction batchmode nacal.dtx

# Macros del paquete para MathJax (webs): regenera nacal-mathjax.js a
# partir de nacal.sty. Ver mathjax/LEEME.org
.PHONY: mathjax
mathjax:
	node mathjax/genera.mjs
