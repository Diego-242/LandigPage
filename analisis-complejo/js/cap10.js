'use strict';
GEN.geom = () => { const q = elige([[.5, .5], [0, .5], [0, -.5], [.5, 0], [-.5, 0], [.5, -.5], [1 / 3, 1 / 3]]), T = q[0] === 1 / 3 ? '\\frac{1+i}{3}' : { '0.5,0.5': '\\frac{1+i}{2}', '0,0.5': '\\frac i2', '0,-0.5': '-\\frac i2', '0.5,0': '\\frac12', '-0.5,0': '-\\frac12', '0.5,-0.5': '\\frac{1-i}2' }[q.join()], w = C.div([1, 0], C.sub([1, 0], q)); return { q: `Suma la serie $\\displaystyle\\sum_{n=0}^\\infty\\left(${T}\\right)^n$.`, v: w, s: `$|q|=${num(C.abs(q))}<1$, converge a $\\frac1{1-q}=${cn(w)}$` }; };
GEN.limrazon = () => { const a = elige([[3, 4, 5], [6, 8, 10], [1, 0, 1], [0, 2, 2], [5, 12, 13]]), b = azar(2, 12), k = azar(0, 2); return { q: `En $\\displaystyle\\sum\\frac{(${cn([a[0], a[1]])})^n${k ? `\\,n${k > 1 ? '^2' : ''}` : ''}}{${b}^n}$, ¿a qué tiende $\\left|\\frac{z_{n+1}}{z_n}\\right|$?`, v: a[2] / b, s: `$\\frac{|${cn([a[0], a[1]])}|}{${b}}=\\frac{${a[2]}}{${b}}=${num(a[2] / b)}$${k ? ' (el factor con $n$ aporta $\\frac{n+1}n\\to1$)' : ''}. ${a[2] < b ? 'Menor que 1: converge.' : a[2] > b ? 'Mayor que 1: diverge.' : 'Da 1: la prueba no decide.'}` }; };
GEN.limsuc = () => { const a = azarN(-4, 4), b = azarN(-4, 4), c = azar(2, 5), d = azar(1, 9); return { q: `¿A qué converge $z_n=\\dfrac{${a}n+${d}}{n}+i\\,\\dfrac{${b * c}n^2-1}{${c}n^2+n}$?`, v: [a, b], s: `Cada parte por su lado: la real tiende a $${a}$ y la imaginaria a $\\frac{${b * c}}{${c}}=${b}$. Límite: $${cn([a, b])}$` }; };
CAP({
  id: 'series', parte: 3, t: 'Sucesiones, series y pruebas', sub: '¿Una suma infinita da un número o se escapa?', dia: '99–115', fase: ['1/(1-z)', 2.2],
  labs: { su: { k: 'sucesion' }, se: { k: 'serie' } },
  h: String.raw`
<x-idea>Sumar infinitos números puede dar algo finito, si los sumandos se hacen pequeños lo bastante rápido. Las pruebas de este capítulo miden justo eso: qué tan rápido.</x-idea>
<h2>Sucesiones</h2>
<p>Una sucesión es una lista infinita de números, $z_1,z_2,z_3,\dots$ En el plano son puntitos que van apareciendo. <b>Converge</b> a $c$ si, por pequeño que dibujes un disco alrededor de $c$, a partir de algún momento todos los puntos caen adentro y ya no salen:</p>
$$|z_n-c|<\varepsilon\quad\text{para todo }n>N$$
<x-def t="Teorema 4.1" s="101">$z_n=x_n+iy_n$ converge a $c=a+ib$ si y sólo si $x_n\to a$ y $y_n\to b$. Puedes tratar cada parte por separado.</x-def>
<x-ej t="Cuatro sucesiones" s="99">
<x-p>$\dfrac{i^n}n$: gira 90° en cada paso, pero el tamaño $\frac1n$ baja a 0. <b>Converge</b> a 0.</x-p>
<x-p>$i^n$: gira sin encogerse, $i,-1,-i,1,\dots$ para siempre. <b>Diverge</b>, aunque está acotada.</x-p>
<x-p>$(1+i)^n$: el tamaño es $(\sqrt2)^n$. <b>Diverge</b> hacia infinito.</x-p>
<x-p>$1-\dfrac1{n^2}+i\left(2+\dfrac4n\right)$: la parte real va a 1 y la imaginaria a 2.</x-p>
<x-r>La última converge a $1+2i$.</x-r></x-ej>
<x-lab id="su"></x-lab>
<h2>Series: sumas infinitas</h2>
<p>Como no se puede sumar infinitas veces, se mira la sucesión de <b>sumas parciales</b>: $s_1=z_1$, $s_2=z_1+z_2$, $s_3=z_1+z_2+z_3$… Si $s_n$ converge a $s$, la serie converge y su suma es $s$. Lo que falta por sumar es el <b>residuo</b> $R_n=s-s_n$ (no confundir con los residuos del capítulo 14).</p>
<x-def t="Prueba de divergencia (4.3)" s="104">Si la serie converge, entonces $z_m\to0$. Por lo tanto, si $z_m$ <b>no</b> tiende a 0, la serie diverge.</x-def>
<x-mal m="$\frac1n\to0$, luego $\sum\frac1n$ converge" b="$\sum\frac1n$ diverge">Que los términos tiendan a cero es necesario, pero no suficiente. Esta prueba sólo sirve para decir «no».</x-mal>
<h3>La serie geométrica</h3>
<x-def t="Teorema 4.5" s="106">$$\sum_{m=0}^{\infty}q^m=1+q+q^2+\cdots=\frac1{1-q}\quad\text{si }|q|<1$$ Si $|q|\ge1$, diverge.</x-def>
<x-ej t="De dónde sale $\frac1{1-q}$" s="106">
<x-p>$s_n=1+q+q^2+\cdots+q^n$</x-p>
<x-p>Multiplica por $q$: $\;qs_n=q+q^2+\cdots+q^{n+1}$</x-p>
<x-p>Resta: casi todo se cancela. $\;s_n-qs_n=1-q^{n+1}$, así que $s_n=\dfrac{1-q^{n+1}}{1-q}$</x-p>
<x-r>Si $|q|<1$, $q^{n+1}\to0$ y queda $\frac1{1-q}$.</x-r></x-ej>
<p>Es la serie más importante de todas. En los próximos capítulos, casi todo se va a reducir a disfrazar una función de $\frac1{1-q}$.</p>
<x-si q="¿Y si la serie empieza en $n=1$ y no en $n=0$?"><p>Le falta el primer término, que es 1: $\sum_{n=1}^\infty q^n=\frac1{1-q}-1=\frac q{1-q}$. Mira siempre desde dónde empieza la suma.</p></x-si>
<h2>Absoluta o condicional</h2>
<ul><li><b>Absolutamente convergente:</b> converge incluso si cambias cada término por su tamaño, $\sum|z_m|$. Es la convergencia fuerte: puedes reordenar los términos sin miedo.</li><li><b>Condicionalmente convergente:</b> $\sum z_m$ converge, pero $\sum|z_m|$ no. Se salva sólo porque los términos apuntan en direcciones distintas y se cancelan.</li></ul>
<x-ej t="Una de cada una" s="107, 108">
<x-p>$\displaystyle\sum\frac{(1+i)^n}{3^n}$: tamaño $\left(\frac{\sqrt2}3\right)^n$, geométrica con $q=0.471$. Converge <b>absolutamente</b>.</x-p>
<x-p>$\displaystyle\sum\frac{i^n}n$: los tamaños dan $\sum\frac1n$, que diverge. No es absoluta.</x-p>
<x-p>Pero al separar en partes: los $n$ pares dan $-\frac12+\frac14-\frac16+\cdots=-\frac12\ln2$, y los impares $i\left(1-\frac13+\frac15-\cdots\right)=\frac\pi4i$</x-p>
<x-r>Converge a $-\frac12\ln2+\frac\pi4i$, sólo <b>condicionalmente</b>.</x-r></x-ej>
<h2>Las tres pruebas</h2>
<h3>Comparación</h3>
<p>Si $|z_n|\le b_n$ y $\sum b_n$ converge, la tuya también, y absolutamente. Si el gordo cabe por la puerta, el flaco también.</p>
<p>Ejemplo (diap. 109): $\left|\dfrac{i^n}{n^2+3}\right|=\dfrac1{n^2+3}\le\dfrac1{n^2}$, y $\sum\frac1{n^2}$ converge. Listo.</p>
<h3>Razón</h3>
<p>Mira cuánto cambia un término respecto al anterior: $L=\lim\left|\dfrac{z_{n+1}}{z_n}\right|$. A la larga, la serie se parece a una geométrica de razón $L$.</p>
<h3>Raíz</h3>
<p>Mira $L=\lim\sqrt[n]{|z_n|}$. Mismo criterio:</p>
<table><thead><tr><th>$L$</th><th>Conclusión</th></tr></thead><tbody><tr><td>$L<1$</td><td>converge absolutamente</td></tr><tr><td>$L>1$</td><td>diverge</td></tr><tr><td>$L=1$</td><td>la prueba no dice nada: usa otra</td></tr></tbody></table>
<x-si q="¿Cuál uso?"><p>Si ves factoriales o productos, <b>razón</b>. Si ves algo elevado a la $n$, <b>raíz</b>. Si ves potencias de $n$ solas como $\frac1{n^2}$, las dos dan $L=1$: usa <b>comparación</b>. Y antes que nada, revisa si los términos tienden a 0.</p></x-si>
<x-si q="¿Qué hago si el límite no existe porque salta?"><p>Las versiones generales (teoremas 4.7 y 4.9) no piden límite: basta con que, a partir de algún $N$, todos los cocientes o raíces sean $\le q$ con $q<1$ <b>fijo</b>. Es decir, el mayor valor al que se acerca, el <b>límite superior</b>, debe ser menor que 1.</p></x-si>
<x-ej t="$\sum\frac{(100+75i)^n}{n!}$ por la razón" s="111">
<x-p>$\left|\dfrac{z_{n+1}}{z_n}\right|=\dfrac{|100+75i|^{n+1}}{(n+1)!}\cdot\dfrac{n!}{|100+75i|^n}=\dfrac{|100+75i|}{n+1}$<small>$\frac{n!}{(n+1)!}=\frac1{n+1}$.</small></x-p>
<x-p>$|100+75i|=\sqrt{10000+5625}=125$</x-p>
<x-p>$\dfrac{125}{n+1}\to0<1$</x-p>
<x-r>Converge absolutamente. Al principio los términos crecen de forma monstruosa, hasta $n=125$. El factorial gana al final.</x-r></x-ej>
<x-ej t="Una razón que salta" s="112">$1+\dfrac i2+\dfrac{i^2}6+\dfrac{i^3}{12}+\dfrac{i^4}{36}+\cdots$
<x-p>De par a impar se divide entre 2: la razón es $\frac12$. De impar a par se divide entre 3: es $\frac13$.</x-p>
<x-p>El límite de la razón <b>no existe</b>: el teorema 4.8 no se puede usar.</x-p>
<x-p>Pero la razón nunca pasa de $\frac12$, que es menor que 1. El teorema 4.7 sí aplica.</x-p>
<x-r>Converge absolutamente.</x-r></x-ej>
<x-ej t="Por la raíz: diverge por poco" s="114">$\displaystyle\sum\frac{(-1)^n}{2^{2n}+3}(4-i)^n$
<x-p>$\sqrt[n]{|z_n|}=\dfrac{|4-i|}{\sqrt[n]{4^n+3}}=\dfrac{\sqrt{17}}{\sqrt[n]{4^n+3}}$</x-p>
<x-p>Para $n$ grande, el 3 no pesa nada junto a $4^n$: el denominador tiende a 4.</x-p>
<x-r>$L=\dfrac{\sqrt{17}}4=1.031>1$: diverge.</x-r></x-ej>
<x-ej t="Por la raíz, con límite superior" s="115">$\displaystyle\sum\left(\frac12+\frac{i^n+(-i)^n}8\right)^ne^{in\pi/3}$
<x-p>$|e^{in\pi/3}|=1$: no influye.</x-p>
<x-p>$i^n+(-i)^n=2\cos\frac{n\pi}2$, que vale 0, 2 o $-2$ según $n$.</x-p>
<x-p>La raíz da $\left|\frac12+\frac14\cos\frac{n\pi}2\right|$: salta entre $\frac12$, $\frac34$ y $\frac14$.</x-p>
<x-r>El mayor es $\frac34<1$: converge absolutamente por el teorema 4.9.</x-r></x-ej>
<x-lab id="se"></x-lab>
<x-si q="¿Qué pasaría con $\sum\frac{(4-i)^n}{4.2^n}$?"><p>$\frac{\sqrt{17}}{4.2}=\frac{4.123}{4.2}=0.982<1$. ¡Converge! Un cambio mínimo en el número cambia la respuesta. Por eso hay que comparar con cuidado el módulo, y no a ojo con «4 contra 4».</p></x-si>
<x-si q="¿La razón siempre baja si la serie converge?"><p>No. En $\frac{i^n}{n^2+3}$ la razón tiende a 1 y la serie converge. En $\frac1n$ también tiende a 1 y diverge. Por eso $L=1$ no concluye nada.</p></x-si>
<x-gen ids="geom,limrazon,limsuc"></x-gen>`,
  quiz: [
    { q: 'La prueba de la razón da $L=1$. ¿Qué concluyes?', o: ['Nada: hay que usar otra prueba', 'Converge', 'Diverge', 'Converge condicionalmente'], c: 0, e: '$\\sum\\frac1n$ y $\\sum\\frac1{n^2}$ dan las dos $L=1$ y se portan distinto.', p: 'Piensa en $\\sum\\frac1n$ y $\\sum\\frac1{n^2}$.' },
    { q: '¿Converge $\\sum\\left(\\frac{3+4i}{5}\\right)^n$?', o: ['No, porque $|q|=1$', 'Sí, porque $q\\ne1$', 'Sí, a $\\frac{5}{2-4i}$', 'Sí, condicionalmente'], c: 0, e: 'Los términos siempre miden 1, no tienden a 0. Diverge.', p: 'Calcula $|q|$.' },
    { q: '$z_n=\\left(1+\\frac1n\\right)i^n$. ¿Converge?', o: ['No: da vueltas en un círculo de radio cercano a 1', 'Sí, a 1', 'Sí, a $i$', 'Sí, a 0'], c: 0, e: 'El tamaño tiende a 1, pero la dirección sigue girando de 90° en 90°.', p: '¿El ángulo se tranquiliza?' },
    { q: '¿Qué prueba conviene para $\\sum\\frac{n!\\,(2i)^n}{n^n}$?', o: ['Razón, por el factorial', 'Divergencia', 'Comparación con $\\frac1n$', 'Serie geométrica directa'], c: 0, e: '$\\left|\\frac{z_{n+1}}{z_n}\\right|=2\\left(\\frac n{n+1}\\right)^n\\to\\frac2e=0.736<1$. Converge.', p: 'Hay un $n!$.' },
    { q: 'Los términos de una serie tienden a 0. Entonces la serie…', o: ['puede converger o divergir', 'converge', 'diverge', 'converge absolutamente'], c: 0, e: 'Es condición necesaria, no suficiente.', p: '$\\sum\\frac1n$.' }]
});
