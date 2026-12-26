'use strict';
GEN.ordenpolo = () => { const L = [() => { const a = azar(1, 5), b = azar(1, 4); return [`\\frac{z+${b}}{z^{${a}}(z-${b})}`, 0, a, `$z^{${a}}$ abajo y arriba no se anula en 0`]; }, () => { const k = azar(2, 6); return [`\\frac{\\sin z}{z^{${k}}}`, 0, k - 1, `el seno tiene un cero simple en 0 y se come un orden: $${k}-1$`]; }, () => { const k = azar(3, 7); return [`\\frac{1-\\cos z}{z^{${k}}}`, 0, k - 2, `$1-\\cos z$ tiene un cero doble: $${k}-2$`]; }, () => { const k = azar(2, 4); return [`\\frac{1}{\\sin^{${k}}z}`, 0, k, `$\\sin^{${k}}z$ tiene un cero de orden ${k}`]; }, () => { const a = azar(1, 3), b = azar(1, 4); return [`\\frac{1}{(z-${a})^{${b}}(z+5)}`, a, b, `el factor $(z-${a})$ está elevado a la ${b}`]; }, () => { const k = azar(2, 5); return [`\\frac{e^z-1}{z^{${k}}}`, 0, k - 1, `$e^z-1$ tiene un cero simple en 0`]; }], q = elige(L)(); return { q: `¿De qué orden es el polo de $${q[0]}$ en $z=${q[1]}$?`, v: q[2], s: `Orden ${q[2]}: ${q[3]}.` }; };
GEN.ordencero = () => { const L = [['(z^2+1)^{3}', 'i', 3, 'como $z^2+1=(z-i)(z+i)$, el factor $(z-i)$ aparece 3 veces'], ['z^2\\sin z', '0', 3, '2 de $z^2$ más 1 del seno'], ['1-\\cos z', '0', 2, 'empieza en $\\frac{z^2}2$'], ['z-\\sin z', '0', 3, 'empieza en $\\frac{z^3}{3!}$'], ['(1-z^4)^2', '1', 2, '$1-z^4$ tiene un cero simple en 1, y está al cuadrado'], ['\\sin^2z', '\\pi', 2, 'el seno tiene un cero simple en $\\pi$'], ['e^{z^2}-1', '0', 2, 'empieza en $z^2$'], ['(1-\\cos z)^2', '2\\pi', 4, '$2\\cdot2$']], q = elige(L); return { q: `¿De qué orden es el cero de $${q[0]}$ en $z=${q[1]}$?`, v: q[2], s: `Orden ${q[2]}: ${q[3]}.` }; };
CAP({
  id: 'singularidades', parte: 4, t: 'Singularidades, ceros e infinito', sub: 'Tres maneras muy distintas de fallar en un punto', dia: '153–167', fase: ['e^(1/z)', .7],
  labs: { si: { k: 'singular' }, pi: { k: 'picard' }, es: { k: 'esfera' }, cl: { k: 'clasifica', v: { f: 'sin(z)/z^5', z0: [0, 0], r: 1 } } },
  h: String.raw`
<x-idea>Un punto malo puede ser un bache que se tapa, una chimenea que sube al infinito, o un caos total. La parte principal de Laurent te dice cuál es.</x-idea>
<h2>Qué es una singularidad</h2>
<p>$f$ tiene una <b>singularidad</b> en $z_0$ si ahí no es analítica, pero sí lo es cerca. Es <b>aislada</b> si hay un disquito alrededor de $z_0$ sin ningún otro punto malo.</p>
<ul><li>$\tan z$ tiene singularidades en $\pm\frac\pi2,\pm\frac{3\pi}2,\dots$ Todas aisladas: entre una y otra hay distancia $\pi$.</li>
<li>$\tan\frac1z$ tiene singularidades en $z=\dfrac2{\pi(1+2n)}$, que se amontonan hacia 0. Entonces $z=0$ es una singularidad <b>no aislada</b>: en cualquier vecindad hay infinitas más. Estas no se estudian en el curso.</li></ul>
<h2>Las tres clases</h2>
<p>Haz la serie de Laurent en $0<|z-z_0|<R$, <b>la pegada al punto</b>, y cuenta los términos de la parte principal:</p>
<table><thead><tr><th>Parte principal</th><th>Nombre</th><th>Qué hace $f$ al acercarte</th><th>Ejemplo en 0</th></tr></thead><tbody>
<tr><td>No hay</td><td><b>Removible</b></td><td>tiende a un número: es un hueco que se tapa</td><td>$\dfrac{\sin z}z\to1$</td></tr>
<tr><td>Termina en $\dfrac{b_m}{(z-z_0)^m}$</td><td><b>Polo de orden $m$</b> (simple si $m=1$)</td><td>$|f|\to\infty$, llegues por donde llegues</td><td>$\dfrac1{z^2}$</td></tr>
<tr><td>No termina</td><td><b>Esencial</b></td><td>depende de la dirección: puede ser cualquier cosa</td><td>$e^{1/z}$</td></tr></tbody></table>
<x-lab id="si"></x-lab>
<x-ej t="Clasificar polos a simple vista" s="156">$f(z)=\dfrac1{z(z-2)^5}+\dfrac3{(z-2)^2}$
<x-p>Pon todo sobre el mismo denominador: $\dfrac{1+3z(z-2)^3}{z(z-2)^5}$</x-p>
<x-p>Arriba no se anula ni en 0 ni en 2 (vale 1 en ambos).</x-p>
<x-r>$z=0$ es polo simple. $z=2$ es polo de orden 5: manda el exponente más grande.</x-r></x-ej>
<x-mal m="$\dfrac{\sin z}{z^5}$ tiene un polo de orden 5" b="Es de orden 4">El seno también vale 0 en 0 y cancela un orden: $\frac{\sin z}{z^5}=\frac1{z^4}-\frac1{6z^2}+\cdots$ Antes de contar, revisa si el numerador también se anula.</x-mal>
<x-ojo s="156">Dice que $\dfrac1{z^3-z^4}$ en $|z|>1$ tiene en $z=0$ una «singularidad esencial aislada», porque esa serie tiene infinitas potencias negativas. No es correcto: esa serie vale lejos de 0, no en su vecindad, y no sirve para clasificar. En $z=0$ hay un <b>polo de orden 3</b> y nada más. Una misma singularidad no puede ser de dos tipos. (La propia diapositiva 155 lo advierte: la serie debe ser válida «en la vecindad inmediata».)</x-ojo>
<x-lab id="cl"></x-lab>
<h2>El caos de una singularidad esencial</h2>
<p>Mira $e^{1/z}$ cuando $z\to0$ (diap. 158):</p>
<ul><li>Por el eje real positivo, $\frac1z\to+\infty$: la función explota.</li><li>Por el eje real negativo, $\frac1z\to-\infty$: la función tiende a 0.</li><li>Por el eje imaginario, $e^{\mp i/|y|}$: da vueltas en el círculo unitario, cada vez más rápido, sin límite.</li></ul>
<x-def t="Teorema 5.3 (Picard)" s="159">Cerca de una singularidad esencial aislada, por pequeña que sea la vecindad, $f$ toma <b>todos</b> los valores complejos infinitas veces, con a lo mucho una excepción.</x-def>
<x-ej t="Encontrar dónde $e^{1/z}=c$" s="158">
<x-p>Toma logaritmo: $\dfrac1z=\ln c=\ln|c|+i(\alpha+2n\pi)$, con $\alpha=\Arg c$</x-p>
<x-p>$z_n=\dfrac1{\ln|c|+i(\alpha+2n\pi)}$</x-p>
<x-p>Su distancia a 0 es $r=\dfrac1{\sqrt{(\ln|c|)^2+(\alpha+2n\pi)^2}}$</x-p>
<x-r>Al subir $n$, $r\to0$, y en todos esos puntos la función vale exactamente $c$. La única excepción es $c=0$.</x-r></x-ej>
<x-lab id="pi"></x-lab>
<h2>Ceros</h2>
<p>$f$ tiene un <b>cero de orden $n$</b> en $z_0$ si ahí valen cero $f,f',\dots,f^{(n-1)}$ y la primera que no se anula es $f^{(n)}$. En la serie de Taylor es más fácil: el orden es el <b>primer exponente que aparece</b>.</p>
<table><thead><tr><th>Función</th><th>Ceros</th><th>Orden</th></tr></thead><tbody>
<tr><td>$1+z^2$</td><td>$\pm i$</td><td>1 (simple)</td></tr><tr><td>$(1-z^4)^2$</td><td>$\pm1,\pm i$</td><td>2</td></tr><tr><td>$(z-a)^3$</td><td>$a$</td><td>3</td></tr><tr><td>$e^z$</td><td>no tiene</td><td>—</td></tr><tr><td>$\sin z$</td><td>$0,\pm\pi,\pm2\pi,\dots$</td><td>1</td></tr><tr><td>$\sin^2z$</td><td>los mismos</td><td>2</td></tr><tr><td>$1-\cos z$</td><td>$0,\pm2\pi,\pm4\pi,\dots$</td><td>2</td></tr><tr><td>$(1-\cos z)^2$</td><td>los mismos</td><td>4</td></tr></tbody></table>
<x-si q="¿Por qué el cero de $1-\cos z$ es doble?"><p>$1-\cos z=1-\left(1-\frac{z^2}2+\frac{z^4}{24}-\cdots\right)=\frac{z^2}2-\cdots$. El primer exponente es 2. También se ve en la gráfica real: toca el eje sin cruzarlo.</p></x-si>
<x-def t="Teoremas 5.4 y 5.5" s="161, 162"><p>Los ceros de una función analítica (que no sea la constante 0) están <b>aislados</b>: no se pueden amontonar.</p><p>Si $f$ tiene un cero de orden $n$ en $z_0$, entonces $\dfrac1f$ tiene un <b>polo de orden $n$</b> ahí. Lo mismo $\dfrac hf$, si $h(z_0)\ne0$.</p></x-def>
<p>Regla práctica: orden del polo = (orden del cero de abajo) − (orden del cero de arriba). Si da 0 o negativo, es removible.</p>
<h2>El punto en el infinito</h2>
<p>En la recta real hay dos infinitos, $+\infty$ y $-\infty$. En el plano complejo hay <b>uno solo</b>: es a donde llegas si te alejas en cualquier dirección. La <b>esfera de Riemann</b> lo hace visible.</p>
<p>Pon una esfera de diámetro 1 sobre el plano, tocándolo en el origen. Desde el polo norte $N$ lanza una recta hasta $z$. Donde perfora la esfera está el representante de $z$. Los puntos lejanos quedan cerca de $N$, y $N$ mismo es $\infty$.</p>
<ul><li>El círculo unitario es el ecuador. Adentro, hemisferio sur; afuera, hemisferio norte.</li><li>Rectas por el origen: meridianos. Círculos centrados en 0: paralelos.</li><li>Cualquier recta o círculo del plano es un círculo en la esfera. Las rectas son los que pasan por $N$.</li></ul>
<x-lab id="es"></x-lab>
<h3>¿Cómo se porta $f$ en el infinito?</h3>
<p>Se cambia $z=\dfrac1w$ y se mira $g(w)=f\left(\frac1w\right)$ en $w=0$. Lo que le pase a $g$ en 0 es, por definición, lo que le pasa a $f$ en $\infty$.</p>
<table><thead><tr><th>$f(z)$</th><th>$g(w)=f(1/w)$</th><th>En el infinito</th></tr></thead><tbody><tr><td>$\frac1{z^2}$</td><td>$w^2$</td><td>analítica, con un cero de orden 2</td></tr><tr><td>$z^3$</td><td>$\frac1{w^3}$</td><td>polo de orden 3</td></tr><tr><td>$e^z$</td><td>$e^{1/w}$</td><td>singularidad esencial</td></tr><tr><td>$\sin z,\ \cos z$</td><td>$\sin\frac1w,\ \cos\frac1w$</td><td>singularidad esencial</td></tr></tbody></table>
<x-si q="¿Qué tiene $\frac{z^2+1}{z^2-4}$ en el infinito?"><p>$g(w)=\frac{1+w^2}{1-4w^2}\to1$. Es analítica en $\infty$, con valor 1. En general: grado de arriba menos grado de abajo te da el orden del polo en $\infty$.</p></x-si>
<x-si q="¿$\frac1{\sin(1/z)}$ tiene una singularidad aislada en 0?"><p>No. Hay polos en $z=\frac1{n\pi}$, que se amontonan hacia 0. Es no aislada, igual que $\tan\frac1z$.</p></x-si>
<x-si q="Si $|f|\to\infty$ por el eje real, ¿es un polo?"><p>No necesariamente. $e^{1/z}$ también explota por el eje positivo, y es esencial. Para que sea polo debe explotar por <b>todas</b> las direcciones.</p></x-si>
<x-gen ids="ordenpolo,ordencero"></x-gen>`,
  quiz: [
    { q: '¿Qué tiene $\\dfrac{e^z-1}{z}$ en $z=0$?', o: ['Una singularidad removible', 'Un polo simple', 'Una singularidad esencial', 'Un polo doble'], c: 0, e: '$e^z-1=z+\\frac{z^2}2+\\cdots$. Al dividir entre $z$ queda $1+\\frac z2+\\cdots$', p: 'Desarrolla el numerador.' },
    { q: '¿Y $z^3\\sin\\frac1z$ en $z=0$?', o: ['Singularidad esencial', 'Un cero de orden 3', 'Un polo de orden 3', 'Removible'], c: 0, e: '$z^3\\left(\\frac1z-\\frac1{6z^3}+\\frac{1}{120z^5}-\\cdots\\right)$: el $z^3$ sólo arregla los primeros. Quedan infinitas potencias negativas.', p: 'Escribe la serie de $\\sin\\frac1z$.' },
    { q: 'Orden del polo de $\\dfrac{z}{(1-\\cos z)^2}$ en 0', o: ['3', '4', '2', '5'], c: 0, e: 'Abajo hay un cero de orden 4, arriba uno de orden 1: $4-1=3$.', p: 'Resta órdenes.' },
    { q: '¿Qué serie de Laurent se usa para clasificar $z_0$?', o: ['La que vale en $0<|z-z_0|<R$', 'Cualquiera', 'La de la región más exterior', 'La que tenga más términos'], c: 0, e: 'La de la vecindad inmediata. Las otras describen lo que pasa lejos.', p: 'Queremos saber qué ocurre cerquita de $z_0$.' },
    { q: '$f(z)=z+\\dfrac1z$ en el infinito tiene…', o: ['un polo simple', 'un cero simple', 'una singularidad esencial', 'nada raro'], c: 0, e: '$g(w)=\\frac1w+w$: polo simple en $w=0$.', p: 'Cambia $z$ por $\\frac1w$.' }]
});
