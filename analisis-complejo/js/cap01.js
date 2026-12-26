'use strict';
GEN.multi = () => { const a = [azarN(-5, 5), azarN(-5, 5)], b = [azarN(-5, 5), azarN(-5, 5)], w = C.mul(a, b); return { q: `Calcula $(${cn(a)})(${cn(b)})$`, v: w, s: `$$\\begin{aligned}&${a[0]}(${b[0]})+${a[0]}(${b[1]}i)+${a[1]}i(${b[0]})+${a[1]}(${b[1]})i^2\\\\&=(${a[0] * b[0]}${sg(-a[1] * b[1])})+(${a[0] * b[1]}${sg(a[1] * b[0])})i=${cn(w)}\\end{aligned}$$` }; };
GEN.divi = () => { const b = elige([[1, 1], [1, -1], [2, 1], [1, 2], [2, -1], [3, 1], [0, 2], [1, -3]]), w = [azar(-3, 3), azarN(-3, 3)], a = C.mul(w, b), d = b[0] ** 2 + b[1] ** 2; return { q: `Calcula $\\dfrac{${cn(a)}}{${cn(b)}}$`, v: w, s: `Multiplica arriba y abajo por el conjugado $${cn(C.conj(b))}$: $$\\frac{(${cn(a)})(${cn(C.conj(b))})}{${d}}=\\frac{${cn(C.mul(a, C.conj(b)))}}{${d}}=${cn(w)}$$` }; };
GEN.modu = () => { const [x, y, r] = elige([[3, 4, 5], [5, 12, 13], [8, 6, 10], [1, 1, Math.SQRT2], [2, 1, Math.sqrt(5)], [15, 8, 17]]), z = [x * elige([1, -1]), y * elige([1, -1])]; return { q: `¿Cuánto vale $|${cn(z)}|$?`, v: r, s: `$$\\sqrt{(${z[0]})^2+(${z[1]})^2}=\\sqrt{${x * x + y * y}}=${num(r, 4)}$$Los signos no importan, porque se elevan al cuadrado.` }; };
GEN.argu = () => { const [z, t] = elige([[[1, 1], PI / 4], [[-1, 1], 3 * PI / 4], [[-1, -1], -3 * PI / 4], [[1, -1], -PI / 4], [[0, 3], PI / 2], [[0, -2], -PI / 2], [[-5, 0], PI], [[Math.sqrt(3), 1], PI / 6]]), k = azar(1, 3), w = C.k(k, z), T = z[0] === Math.sqrt(3) ? `${k === 1 ? '' : k}\\sqrt3+${k === 1 ? '' : k}i` : cn(w); return { q: `Encuentra el argumento principal $\\operatorname{Arg}(${T})$ en radianes, entre $-\\pi$ y $\\pi$.`, v: t, s: `Dibuja el punto: está en $(${num(w[0], 2)},\\ ${num(w[1], 2)})$. Su ángulo es $${pin(t)}$.` }; };

CAP({
  id: 'numeros', parte: 0, t: 'Números complejos y regiones', sub: 'Puntos del plano que se pueden sumar y multiplicar', dia: '10–12', fase: ['z', 2.4],
  labs: { arit: { k: 'aritmetica' }, polar: { k: 'polar' }, region: { k: 'region' } },
  h: String.raw`
<x-idea>Un número complejo es un punto del plano. Sumar es caminar. Multiplicar es girar y estirar.</x-idea>
<h2>¿De dónde sale la $i$?</h2>
<p>En los números reales la ecuación $x^2=-1$ no tiene solución: todo número al cuadrado da cero o positivo. En lugar de rendirse, se inventa un número nuevo, se le llama $i$, y se le pone una sola regla:</p>
$$i^2=-1$$
<p>Con esa regla y todo el álgebra que ya conoces, alcanza. Un <b>número complejo</b> es una mezcla de un número normal y un múltiplo de $i$:</p>
$$z=x+iy$$
<ul><li>$x$ es la <b>parte real</b>. Se escribe $\Re\{z\}$.</li><li>$y$ es la <b>parte imaginaria</b>. Se escribe $\Im\{z\}$. Ojo: es el número $y$, sin la $i$.</li></ul>
<p>Ejemplo: en $z=3-4i$ la parte real es 3 y la imaginaria es $-4$ (no $-4i$).</p>
<p>Como hay dos números, $z$ no cabe en una recta. Necesita un plano: $x$ hacia la derecha, $y$ hacia arriba. Ese es el <b>plano complejo</b> $\C$. Una sola variable $z$, pero dos dimensiones. De ahí viene todo lo raro y todo lo bueno del curso.</p>

<h2>Sumar, restar, multiplicar, dividir</h2>
<p>Trata a la $i$ como si fuera una letra cualquiera, y cada vez que aparezca $i^2$, cámbialo por $-1$.</p>
<x-ej t="Multiplicar paso a paso">Calcula $(2+i)(1+2i)$.
<x-p>Todos por todos: $2\cdot1+2\cdot2i+i\cdot1+i\cdot2i$<small>Es la misma propiedad distributiva de siempre.</small></x-p>
<x-p>Queda $2+4i+i+2i^2$</x-p>
<x-p>Cambia $i^2$ por $-1$: $2+5i-2$<small>El $2i^2$ se convirtió en $-2$, un número real. Por eso salta al otro grupo.</small></x-p>
<x-r>$(2+i)(1+2i)=0+5i=5i$</x-r></x-ej>
<p>Para dividir se usa el <b>conjugado</b>. El conjugado de $z=x+iy$ es $\overline z=x-iy$: el mismo punto reflejado en el eje horizontal, como en un espejo. Sirve porque $z\,\overline z=x^2+y^2$, que siempre es un número real.</p>
<x-ej t="Dividir paso a paso">Calcula $\dfrac{5i}{2+i}$.
<x-p>Multiplica arriba y abajo por el conjugado de abajo, $2-i$: $\dfrac{5i(2-i)}{(2+i)(2-i)}$<small>Multiplicar arriba y abajo por lo mismo no cambia la fracción.</small></x-p>
<x-p>Abajo: $(2+i)(2-i)=2^2+1^2=5$</x-p>
<x-p>Arriba: $5i\cdot2-5i\cdot i=10i-5i^2=10i+5$</x-p>
<x-r>$\dfrac{5+10i}{5}=1+2i$. Coincide con el ejemplo anterior.</x-r></x-ej>
<x-lab id="arit"></x-lab>
<x-mal m="$(3+2i)^2=9+4i^2=5$" b="$(3+2i)^2=9+12i+4i^2=5+12i$">El cuadrado de una suma tiene término del medio. Olvidarlo es el error más común del capítulo.</x-mal>

<h2>La forma polar: distancia y dirección</h2>
<p>Puedo decirte dónde está un punto de dos maneras: «3 cuadras al este y 4 al norte» o «5 cuadras en aquella dirección». La segunda es la forma polar.</p>
<ul><li>La distancia al origen es el <b>módulo</b>: $r=|z|=\sqrt{x^2+y^2}$. Es Pitágoras.</li><li>El ángulo desde el eje real positivo es el <b>argumento</b>: $\theta=\arg z$, en radianes y en sentido antihorario.</li></ul>
<p>Entonces $x=r\cos\theta$, $y=r\sin\theta$, y con la fórmula de Euler $e^{i\theta}=\cos\theta+i\sin\theta$ todo se escribe cortito:</p>
$$z=r(\cos\theta+i\sin\theta)=re^{i\theta}$$
<x-def t="arg y Arg">Si das una vuelta entera ($2\pi$) llegas al mismo punto. Por eso $\arg z$, con minúscula, tiene infinitos valores: $\theta\pm2n\pi$. El <b>valor principal</b> $\Arg z$, con mayúscula, es el único que está en $-\pi<\theta\le\pi$. Esta diferencia parece un detalle, pero el logaritmo y las integrales dependen de ella.</x-def>
<p>Lo mejor de la forma polar es la multiplicación:</p>
$$r_1e^{i\theta_1}\cdot r_2e^{i\theta_2}=(r_1r_2)\,e^{i(\theta_1+\theta_2)}$$
<p>Los tamaños se multiplican y los ángulos se suman. Por eso multiplicar por $i$ (tamaño 1, ángulo 90°) es girar un cuarto de vuelta, y hacerlo dos veces es media vuelta: $i^2=-1$.</p>
<x-mal m="$\Arg(-1-i)=\tan^{-1}\!\left(\frac{-1}{-1}\right)=\frac{\pi}{4}$" b="$\Arg(-1-i)=-\frac{3\pi}{4}$">La calculadora no distingue $\frac{-1}{-1}$ de $\frac11$. Antes de creerle, dibuja el punto y mira en qué cuadrante está. Si $x<0$, corrige sumando o restando $\pi$.</x-mal>
<x-lab id="polar"></x-lab>
<h3>¿Por qué hay $n$ raíces?</h3>
<p>Buscamos $w$ con $w^n=z$. Al elevar a la $n$, el ángulo de $w$ se multiplica por $n$. Entonces $n\,\varphi$ tiene que ser $\theta$, o $\theta+2\pi$, o $\theta+4\pi$… todos son el mismo punto. Al dividir entre $n$ esos ángulos dejan de ser iguales y aparecen $n$ respuestas distintas:</p>
$$w_k=\sqrt[n]{r}\;e^{i(\theta+2\pi k)/n},\qquad k=0,1,\dots,n-1$$

<h2>Círculos, discos y coronas</h2>
<p>La clave es una sola frase: <b>$|z-a|$ es la distancia entre $z$ y $a$.</b> Léela así cada vez y todas las regiones se entienden solas.</p>
<table><thead><tr><th>Se escribe</th><th>Se lee</th><th>Se llama</th></tr></thead><tbody>
<tr><td>$|z|=1$</td><td>a distancia 1 del origen</td><td>circunferencia unitaria</td></tr>
<tr><td>$|z-a|=\rho$</td><td>a distancia $\rho$ de $a$</td><td>circunferencia de centro $a$</td></tr>
<tr><td>$|z-a|<\rho$</td><td>a menos de $\rho$ de $a$</td><td>disco abierto, o vecindad de $a$</td></tr>
<tr><td>$|z-a|\le\rho$</td><td>a lo mucho a $\rho$ de $a$</td><td>disco cerrado (con su borde)</td></tr>
<tr><td>$\rho_1<|z-a|<\rho_2$</td><td>entre $\rho_1$ y $\rho_2$ de $a$</td><td>corona abierta (una rosquilla)</td></tr>
<tr><td>$|z-a|>\rho$</td><td>a más de $\rho$ de $a$</td><td>exterior del círculo</td></tr></tbody></table>
<x-mal m="$|z+1|=2$ tiene centro en $1$" b="$|z+1|=|z-(-1)|$: centro en $-1$">La fórmula pide una resta. Si ves una suma, el centro es el opuesto.</x-mal>
<x-lab id="region"></x-lab>
<h2>El vocabulario de las regiones</h2>
<p>Estas palabras aparecen en todos los teoremas que siguen. Conviene tenerlas claras ahora.</p>
<ul>
<li><b>Vecindad de un punto:</b> un disco abierto alrededor de él, por pequeño que sea. Es su «espacio personal».</li>
<li><b>Conjunto abierto:</b> cada punto tiene una vecindad que cabe entera adentro. Nadie está parado en el borde. Ejemplo: $\Re z>0$.</li>
<li><b>Punto frontera:</b> cualquier vecindad suya, por pequeña que sea, tiene puntos de adentro y de afuera.</li>
<li><b>Cerrado:</b> contiene a todos sus puntos frontera. Ejemplo: $|z|\le1$. Dicho de otra forma, su complemento es abierto.</li>
<li><b>Conexo:</b> es de una sola pieza. Puedes ir de un punto a otro sin salirte, en tramos rectos.</li>
<li><b>Dominio:</b> abierto y conexo a la vez. Es el terreno ideal para trabajar.</li>
<li><b>Región:</b> un dominio más algunos, todos o ninguno de sus puntos frontera.</li>
<li><b>Simplemente conexo:</b> sin agujeros. Una liga cerrada puesta en cualquier parte se puede encoger hasta un punto sin salirse.</li></ul>
<x-si q="¿Un conjunto puede no ser ni abierto ni cerrado?"><p>Sí. Toma $1\le|z|<2$: contiene el borde de adentro pero no el de afuera. No es abierto (los puntos de $|z|=1$ están en el borde) ni cerrado (le falta $|z|=2$).</p></x-si>
<x-si q="¿Y si le quito un solo punto a un disco abierto?"><p>Sigue siendo abierto y conexo, así que sigue siendo un dominio. Pero ya no es simplemente conexo: una liga alrededor del punto que falta no se puede cerrar. Ese agujero de tamaño cero va a ser el protagonista del capítulo de residuos.</p></x-si>
<x-si q="¿Se puede decir que $3+2i$ es mayor que $1+i$?"><p>No. En el plano no hay un orden que respete las operaciones. Si $i>0$, entonces $i\cdot i>0$, es decir $-1>0$. Si $i<0$ pasa lo mismo. Sólo se comparan módulos: $|3+2i|>|1+i|$ sí tiene sentido.</p></x-si>
<x-si q="¿Qué pasa si multiplico por un número de módulo 1?"><p>Sólo gira. No estira ni encoge. $|zw|=|z||w|=|z|$. Todas las rotaciones del plano son multiplicaciones por algún $e^{i\theta}$.</p></x-si>
<x-gen ids="multi,divi,modu,argu"></x-gen>`,
  quiz: [
    { q: '¿Cuánto vale $i^{7}$?', o: ['$-i$', '$i$', '$-1$', '$1$'], c: 0, e: 'Las potencias de $i$ se repiten cada 4: $i,-1,-i,1$. Como $7=4+3$, $i^7=i^3=-i$.', p: 'Escribe $i^7=i^4\\cdot i^3$ y usa que $i^4=1$.' },
    { q: '¿Qué dibuja $|z-2i|=3$?', o: ['Una circunferencia con centro en $2i$ y radio 3', 'Una circunferencia con centro en $-2i$ y radio 3', 'Una recta horizontal en $y=2$', 'Un disco lleno de radio 3'], c: 0, e: 'Son los puntos a distancia exacta 3 de $2i$. Con $=$ sólo está el borde; con $<$ sería el disco.', p: 'Lee $|z-a|$ como «distancia de $z$ a $a$».' },
    { q: 'Si $|z|=2$ y $\\arg z=30°$, ¿qué es $z^3$?', o: ['$8i$', '$6i$', '$8$', '$2i$'], c: 0, e: 'El módulo se eleva: $2^3=8$. El ángulo se multiplica: $3\\cdot30°=90°$. El número de módulo 8 y ángulo 90° es $8i$.', p: 'Los tamaños se multiplican, los ángulos se suman.' },
    { q: '¿Cuál de estos conjuntos es un dominio simplemente conexo?', o: ['$|z-1|<2$', '$1<|z|<2$', '$|z|\\le1$', '$0<|z|<1$'], c: 0, e: 'Es abierto, de una pieza y sin agujeros. Las coronas tienen agujero, y $|z|\\le1$ no es abierto.', p: 'Dominio pide abierto y conexo. Simplemente conexo pide además que no haya agujeros.' },
    { q: '¿Cuántas soluciones tiene $z^5=32$ en $\\mathbb C$?', o: ['5', '1', '2', 'Infinitas'], c: 0, e: 'Son 5, en un pentágono regular de radio 2. Una es $z=2$; las otras cuatro no son reales.', p: 'Piensa en las raíces $n$-ésimas repartidas en un círculo.' }]
});
