'use strict';
GEN.excb = () => { const [h, r, b] = elige([[.4, .4, .5], [.25, .25, 2 - Math.sqrt(3)], [0, .5, 0], [.3, .3, (() => { const m = 1 / .6; return m - Math.sqrt(m * m - 1); })()]]); return { q: `Tubo exterior $|z|=1$, tubo interior con centro ${h} y radio ${r}. Con $w=\\frac{z-b}{bz-1}$ se vuelven concéntricos. ¿Cuánto vale $b$? (el que cumple $|b|<1$)`, v: b, s: h === 0 ? 'Ya son concéntricos: $b=0$.' : `Los extremos del tubo interior son $0$ y $${2 * r}$. Deben ir a $r_0$ y $-r_0$: $\\;b=r_0$ y $\\frac{${2 * r}-b}{${2 * r}b-1}=-b$. Queda $${num(2 * r)}b^2-2b+${num(2 * r)}=0$, y $b=${num(b, 4)}$ (la otra raíz es mayor que 1).` }; };
GEN.semipot = () => { const V = azar(1, 6) * 1000, z = elige([[0, 0], [.5, 0], [0, Math.SQRT2 - 1], [0, 1 - Math.SQRT2], [0, 1 / Math.sqrt(3)]]), w = C.div(C.add([1, 0], z), C.sub([1, 0], z)), v = 2 * V / PI * C.arg(w), T = z[1] === 0 ? cn(z) : z[1] > .5 ? '\\tfrac{i}{\\sqrt3}' : z[1] > 0 ? '(\\sqrt2-1)i' : '(1-\\sqrt2)i'; return { q: `Disco unitario con el semicírculo de arriba a $${V}$ V y el de abajo a $-${V}$ V. ¿Potencial en $z=${T}$?`, v, s: `$w=\\frac{1+z}{1-z}$ tiene $\\operatorname{Arg}w=${pin(C.arg(w))}$. $\\varphi=\\frac{2\\cdot${V}}\\pi\\operatorname{Arg}w=${num(v, 1)}$ V.` }; };
CAP({
  id: 'uso-mapeo', parte: 6, t: 'Resolver potenciales con mapeo conforme', sub: 'Cambia la forma, resuelve lo fácil, regresa', dia: '277–287', fase: ['(2z-1)/(z-2)', 1.5],
  labs: { ex: { k: 'excentrico' }, se: { k: 'semicirc' } },
  h: String.raw`
<x-idea>¿La geometría es fea? Dóblala con una función analítica hasta que sea bonita, resuelve ahí, y deshaz el doblez.</x-idea>
<h2>Por qué se vale</h2>
<x-def t="Teorema 7.2" s="277">Si $\varphi^*$ es armónica en $D^*$ y $w=f(z)$ es analítica y manda $D$ en $D^*$, entonces $$\varphi(x,y)=\varphi^*\big(u(x,y),\,v(x,y)\big)$$ es armónica en $D$.</x-def>
<p>La razón cabe en un renglón: $\varphi^*$ es la parte real de una analítica $\Phi^*(w)$. Y una analítica dentro de otra analítica, $\Phi^*(f(z))$, sigue siendo analítica. Su parte real es armónica.</p>
<p>Además los bordes van a los bordes con su voltaje pegado. Así que la solución de allá es la solución de acá.</p>
<h3>La receta de tres pasos</h3>
<ol><li>Encuentra $w=f(z)$ que convierta tu región $D$ en una fácil $D^*$ (placas, cilindros concéntricos, o ángulo).</li><li>Resuelve en $D^*$: obtienes $\Phi^*(w)$.</li><li>Sustituye $w=f(z)$: $\;\Phi(z)=\Phi^*(f(z))$. La parte real es la respuesta.</li></ol>
<h2>Ejemplo 1: cilindros descentrados</h2>
<x-ej t="$|z|=1$ a 0 V, y $\left|z-\frac25\right|=\frac25$ a 110 V" s="278, 279">El de adentro no está centrado, así que $a\ln r+b$ no sirve directamente.
<x-p>Buscamos una Möbius que deje el disco unitario en su lugar y centre el de adentro: $w=\dfrac{z-b}{bz-1}$ con $b$ real, $|b|<1$</x-p>
<x-p>El tubo interior cruza el eje real en $0$ y $\frac45$. Si queda centrado con radio $r_0$, esos dos puntos deben ir a $r_0$ y $-r_0$.</x-p>
<x-p>$0\mapsto\dfrac{-b}{-1}=b=r_0$</x-p>
<x-p>$\dfrac45\mapsto\dfrac{\frac45-b}{\frac45b-1}=-b$. Multiplica: $\frac45-b=-\frac45b^2+b$, o sea $b^2-\frac52b+1=0$. Raíces: $2$ y $\frac12$<small>La de 2 no sirve porque $|b|<1$.</small></x-p>
<x-p>Entonces $w=\dfrac{2z-1}{z-2}$ y $r_0=\frac12$. En el plano $w$: $\varphi^*=a\ln|w|+k$</x-p>
<x-p>$|w|=1$ a 0 V da $k=0$. $|w|=\frac12$ a 110 V da $a=\dfrac{110}{\ln\frac12}=-158.7$</x-p>
<x-r>$$\varphi(z)=-158.7\,\ln\left|\frac{2z-1}{z-2}\right|$$</x-r></x-ej>
<p>Comprobación rápida: en $z=1$, $\left|\frac1{-1}\right|=1$ y $\varphi=0$ ✓. En $z=0$, $\left|\frac{-1}{-2}\right|=\frac12$ y $\varphi=110$ ✓. Hazla siempre: toma medio minuto.</p>
<p>Las equipotenciales son círculos (preimágenes de $|w|=$ cte), no centrados entre sí. Las líneas de fuerza son arcos que cortan a los dos tubos a 90°.</p>
<x-lab id="ex"></x-lab>
<x-si q="¿Cómo se generaliza a cualquier tubo interior?"><p>Si cruza el eje real en $p$ y $q$, la condición es $b^2-2b\,\dfrac{1+pq}{p+q}+1=0$, y se toma la raíz con $|b|<1$. Las dos raíces son inversas una de otra, así que siempre hay una buena. El laboratorio usa esta fórmula.</p></x-si>
<x-si q="¿Y si el tubo de adentro no está sobre el eje real?"><p>Gira primero: $z\to e^{-i\beta}z$ lo pone en el eje. O usa $w=\frac{z-z_0}{\overline{z_0}z-1}$ con $z_0$ complejo.</p></x-si>
<h2>Ejemplo 2: dos placas semicirculares</h2>
<x-ej t="Arriba a 3000 V, abajo a $-3000$ V" s="282, 283">
<x-p>$w=\dfrac{1+z}{1-z}$ manda el disco al semiplano derecho. Los puntos donde se tocan las placas, $-1$ y $1$, van a $0$ e $\infty$.</x-p>
<x-p>El semicírculo de arriba va al semieje imaginario positivo, y el de abajo al negativo. ¡Es el problema del ángulo, con $\alpha=\pi$!</x-p>
<x-p>$\varphi^*=\dfrac{-3000+3000}2+\dfrac{3000-(-3000)}\pi\Arg w=\dfrac{6000}\pi\Arg w$</x-p>
<x-p>$\Phi^*(w)=-\dfrac{6000}\pi i\Ln w$. Sustituye $w$.</x-p>
<x-r>$$\varphi(z)=\frac{6000}\pi\Arg\frac{1+z}{1-z}=\frac{6000}\pi\left[\Arg(1+z)-\Arg(1-z)\right]$$</x-r></x-ej>
<p>En el eje real $\frac{1+x}{1-x}>0$, así que el potencial es 0: justo a la mitad entre los dos. Las equipotenciales son arcos de círculo que pasan por $-1$ y $1$.</p>
<x-lab id="se"></x-lab>
<h2>Preguntas para pensar</h2>
<x-si q="¿Se necesita que $f$ sea uno a uno?"><p>Para que el teorema valga, no. Pero para que cada punto de $D^*$ corresponda a uno solo de $D$ y los bordes no se encimen, en la práctica se busca uno a uno.</p></x-si>
<x-si q="¿Sirve para calor y para fluidos?"><p>Igual. En calor, $\varphi$ es temperatura y las líneas $\psi$ son el flujo de calor. En fluidos, $\varphi$ es el potencial de velocidad. Es la misma matemática con otros nombres.</p></x-si>
<x-si q="¿Cómo sé qué mapeo usar?"><p>Mira la forma. Un disco o semiplano con dos voltajes en el borde: llévalo a un ángulo con una Möbius que mande los puntos de contacto a 0 e $\infty$. Una cuña: abre con $z^n$. Una franja: usa $e^z$. Dos círculos que no se tocan: hazlos concéntricos.</p></x-si>
<x-si q="¿Qué tiene que ver esto con los circuitos de corriente alterna?"><p>Es otro uso de lo mismo (diap. 287). Un voltaje $V\cos(\omega t+\phi)$ es la parte real de $Ve^{i\phi}e^{i\omega t}$. El número $Ve^{i\phi}$, el <b>fasor</b>, guarda tamaño y desfase juntos, y derivar se vuelve multiplicar por $i\omega$. Por eso los eléctricos trabajan con impedancias complejas.</p></x-si>
<x-gen ids="excb,semipot"></x-gen>`,
  quiz: [
    { q: '¿Qué condición debe cumplir el mapeo para poder trasladar la solución?', o: ['Ser analítico y llevar $D$ en $D^*$ con sus bordes', 'Conservar las áreas', 'Ser lineal', 'Mandar el centro al centro'], c: 0, e: 'La composición de analíticas es analítica.', p: 'Teorema 7.2.' },
    { q: 'En los cilindros descentrados, ¿por qué se descarta $b=2$?', o: ['Porque mandaría el interior del disco al exterior', 'Porque no es solución', 'Porque da voltaje negativo', 'Porque es entero'], c: 0, e: 'La fórmula conserva el disco por dentro sólo si $|b|<1$.', p: '¿Dónde caería $z=0$?' },
    { q: 'Con placas a 3000 y $-3000$ V, ¿cuánto vale el potencial en el centro del disco?', o: ['0', '3000 V', '1500 V', 'No se puede saber'], c: 0, e: '$z=0\\to w=1$, $\\operatorname{Arg}1=0$. También es el promedio del borde.', p: 'Calcula $w(0)$.' },
    { q: 'Para una cuña de 30° con las paredes a voltajes distintos, ¿hace falta mapeo?', o: ['No: ya es el problema del ángulo', 'Sí, $z^6$', 'Sí, $e^z$', 'Sí, una Möbius'], c: 0, e: '$\\varphi=a+b\\theta$ funciona con cualquier ángulo.', p: 'Revisa los tres problemas básicos.' }]
});
