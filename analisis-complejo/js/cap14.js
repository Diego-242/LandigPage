'use strict';
GEN.ressimple = () => { const a = azar(-3, 3), b = (() => { let v; do v = azar(-4, 4); while (v === a); return v; })(), m = azar(1, 4), n = azarN(-5, 5), r = (m * a + n) / (a - b), f = x => x === 0 ? 'z' : `(z${sg(-x)})`; if (m * a + n === 0) return GEN.ressimple(); return { q: `Residuo de $f(z)=\\dfrac{${m === 1 ? '' : m}z${sg(n)}}{${f(a)}${f(b)}}$ en $z=${a}$.`, v: r, s: `Polo simple. Tapa $${f(a)}$ y evalúa: $\\dfrac{${m}(${a})${sg(n)}}{${a}${sg(-b)}}=\\dfrac{${m * a + n}}{${a - b}}=${num(r, 4)}$` }; };
GEN.resdoble = () => { const a = azarN(-2, 2), c = (() => { let v; do v = azar(-4, 4); while (v === a); return v; })(), k = azar(1, 5), r = k * (-c) / (a - c) ** 2; return { q: `Residuo de $f(z)=\\dfrac{${k === 1 ? '' : k}z}{(z${sg(-a)})^2${c ? `(z${sg(-c)})` : 'z'}}$ en $z=${a}$ (polo ${c ? 'doble' : 'doble'}).`, v: c ? r : 0, s: c ? `Multiplica por $(z${sg(-a)})^2$ y deriva: $\\left(\\dfrac{${k}z}{z${sg(-c)}}\\right)'=\\dfrac{${-k * c}}{(z${sg(-c)})^2}$. En $${a}$: $${num(r, 4)}$` : `Se simplifica la $z$: queda $\\frac{${k}}{(z${sg(-a)})^2}$, que no tiene término $\\frac1{z${sg(-a)}}$. Residuo 0.` }; };
GEN.teores = () => { const p = [azarN(-2, 2), azarN(-2, 2)]; if (p[0] === p[1]) return GEN.teores(); const [a, b] = p, r = elige([[1.5, 1], [2.5, 2], [.5, 0], [4, 2]]), R = r[0], A = azarN(-4, 4), B = azarN(-4, 4), dA = Math.abs(a) < R, dB = Math.abs(b) < R, s = (dA ? A : 0) + (dB ? B : 0); return { q: `Calcula $\\displaystyle\\oint_{|z|=${R}}\\left[\\frac{${A}}{z${sg(-a)}}${B < 0 ? '-' : '+'}\\frac{${Math.abs(B)}}{z${sg(-b)}}\\right]dz$ (antihorario).`, v: [0, TAU * s], s: `$z=${a}$ está ${dA ? 'adentro' : 'afuera'}, $z=${b}$ está ${dB ? 'adentro' : 'afuera'}. $2\\pi i\\,(${[dA && A, dB && B].filter(v => v !== false).join('+').replace('+-', '-') || 0})=${cn([0, TAU * s])}$` }; };
CAP({
  id: 'residuos', parte: 4, t: 'El método de residuos', sub: 'Integrar sin integrar', dia: '168–177', fase: ['tan(z)/(z^2-1)', 2.6],
  labs: { cl: { k: 'clasifica' }, co: { k: 'contorno', t: 'Teorema del residuo en vivo', d: 'Prueba con la función que quieras. El laboratorio busca los polos, calcula sus residuos y compara con la integral hecha a la fuerza.', v: { f: '(4-3z)/(z^2-z)' }, sing: [{ z: [0, 0], m: 99, f: 'z e^(pi/z)' }, { z: [0, 0], m: 99, f: 'z e^(pi z)/(z^4-16)+z e^(pi/z)' }], pre: [['$\\frac{4-3z}{z^2-z}$', { f: '(4-3z)/(z^2-z)', tipo: 'circ', c: [.4, 0], r: 1.2 }], ['$\\frac{\\tan z}{z^2-1}$', { f: 'tan(z)/(z^2-1)', tipo: 'circ', c: [0, 0], r: 1.5 }], ['$\\frac{\\sin z}{z^4}$', { f: 'sin(z)/z^4', tipo: 'circ', c: [0, 0], r: 1 }], ['diap. 177', { f: 'z e^(pi z)/(z^4-16)+z e^(pi/z)', tipo: 'forma', P: [[1, 0], [.71, 2.12], [0, 3], [-.71, 2.12], [-1, 0], [-.71, -2.12], [0, -3], [.71, -2.12]], _s: 4 }]], retos: [['En $\\frac{4-3z}{z^2-z}$ logra las cuatro respuestas de la diapositiva 175: $-6\\pi i$, $-8\\pi i$, $2\\pi i$ y 0.', { f: '(4-3z)/(z^2-z)', tipo: 'circ', c: [-.6, 0], r: 1 }], ['Inventa una función cuyos residuos sumen 0 y encierra todos los polos. Prueba $\\frac1{z^2-1}$.', { f: '1/(z^2-1)', tipo: 'circ', c: [0, 0], r: 1.8 }]] } },
  h: String.raw`
<x-idea>Una vuelta alrededor de un punto malo borra toda la serie de Laurent, menos un número. Ese número es el residuo.</x-idea>
<h2>Qué es el residuo</h2>
<p>Escribe $f$ como su serie de Laurent cerca de $z_0$ e integra dando una vuelta:</p>
$$\oint_C\left[\cdots+\frac{b_2}{(z-z_0)^2}+\frac{b_1}{z-z_0}+a_0+a_1(z-z_0)+\cdots\right]dz$$
<p>Ya sabemos que $\oint(z-z_0)^mdz=0$, salvo cuando $m=-1$, que da $2\pi i$. Todo desaparece excepto un término:</p>
$$\oint_Cf(z)\,dz=2\pi i\,b_1$$
<p>A $b_1$ se le llama <b>residuo</b> de $f$ en $z_0$: es, literalmente, lo que queda. Se escribe $\underset{z=z_0}{\operatorname{Res}}f(z)$.</p>
<h2>Cómo calcularlo</h2>
<h3>Vía 1: mirar la serie</h3>
<x-ej t="$\oint\frac{\sin z}{z^4}dz$ en el círculo unitario" s="171">
<x-p>$\dfrac{\sin z}{z^4}=\dfrac1{z^3}-\dfrac1{3!\,z}+\dfrac z{5!}-\cdots$</x-p>
<x-p>El coeficiente de $\frac1z$ es $-\frac16$. Ese es el residuo.</x-p>
<x-r>$2\pi i\left(-\frac16\right)=-\dfrac{\pi i}3$</x-r></x-ej>
<x-ej t="$\oint\frac{dz}{z^3-z^4}$ en $|z|=\frac12$, sentido horario" s="171">
<x-p>Singularidades: 0 (adentro) y 1 (afuera).</x-p>
<x-p>Usa la serie de $0<|z|<1$: $\;\dfrac1{z^3}+\dfrac1{z^2}+\dfrac1z+1+\cdots$. Residuo 1.</x-p>
<x-p>Sentido horario: signo menos.</x-p>
<x-r>$-2\pi i$. Con la serie de $|z|>1$ habrías leído $b_1=0$, que está mal: esa serie no vale sobre $|z|=\frac12$.</x-r></x-ej>
<h3>Vía 2: polo simple</h3>
$$\underset{z=z_0}{\operatorname{Res}}f(z)=\lim_{z\to z_0}(z-z_0)f(z)\qquad\text{o bien}\qquad\frac{p(z_0)}{q'(z_0)}\ \text{ si }f=\frac pq$$
<p>La primera es «tapar el factor y evaluar». La segunda es comodísima cuando no quieres factorizar: <b>arriba igual, abajo la derivada</b>. Sólo sirve para polos simples.</p>
<x-ej t="$\dfrac{9z+i}{z(z^2+1)}$ en $z=i$, de las dos formas" s="172">
<x-p>Tapando: $\dfrac{9z+i}{z(z+i)}\Big|_{z=i}=\dfrac{10i}{i\cdot2i}=\dfrac{10i}{-2}=-5i$</x-p>
<x-p>Con la derivada: $q=z^3+z$, $q'=3z^2+1$. $\;\dfrac{9i+i}{3(-1)+1}=\dfrac{10i}{-2}=-5i$</x-p>
<x-r>$-5i$ por los dos caminos.</x-r></x-ej>
<h3>Vía 3: polo de orden $m$</h3>
$$\underset{z=z_0}{\operatorname{Res}}f(z)=\frac1{(m-1)!}\lim_{z\to z_0}\frac{d^{\,m-1}}{dz^{\,m-1}}\Big[(z-z_0)^mf(z)\Big]$$
<p>Tres pasos: multiplica para matar el polo, deriva $m-1$ veces, evalúa y divide entre $(m-1)!$.</p>
<x-ej t="$\dfrac{50z}{(z+4)(z-1)^2}$ en $z=1$" s="173">
<x-p>Polo doble, $m=2$. Multiplica por $(z-1)^2$: queda $\dfrac{50z}{z+4}$</x-p>
<x-p>Deriva una vez: $\dfrac{50(z+4)-50z}{(z+4)^2}=\dfrac{200}{(z+4)^2}$</x-p>
<x-r>En $z=1$: $\dfrac{200}{25}=8$</x-r></x-ej>
<x-mal m="Polo doble: evalúo $(z-1)^2f$ en 1 y sale $10$" b="Hay que derivar primero: sale $8$">Evaluar sin derivar te da $b_2$, no $b_1$.</x-mal>
<x-lab id="cl"></x-lab>
<x-si q="¿Qué vía uso?"><p>Factores a la vista y polo simple: tapar. Polo simple con denominador feo, como $z^4-16$ o $\sin z$: $p/q'$. Polo de orden 2 o 3 con función sencilla: derivar. Numerador con seno, coseno o exponencial y mucha potencia abajo, o singularidad esencial: <b>serie</b>, siempre.</p></x-si>

<h2>El teorema del residuo</h2>
<x-def t="Teorema 5.6" s="174">Si $f$ es analítica sobre $C$ y adentro, salvo en un número finito de puntos $z_1,\dots,z_k$, entonces (antihorario) $$\oint_Cf(z)\,dz=2\pi i\sum_{j=1}^k\underset{z=z_j}{\operatorname{Res}}f(z)$$</x-def>
<p>Es juntar dos ideas que ya tienes: deformar el contorno en circulitos alrededor de cada punto malo, y que cada circulito da $2\pi i$ por su residuo.</p>
<p><b>La receta completa:</b></p>
<ol><li>Encuentra todas las singularidades.</li><li>Dibuja $C$ y tacha las que quedan afuera.</li><li>Calcula el residuo de las de adentro.</li><li>Suma, multiplica por $2\pi i$, y pon un menos si vas en sentido horario.</li></ol>
<x-ej t="Ejemplo 1: $\oint\dfrac{4-3z}{z^2-z}dz$" s="175">
<x-p>Polos simples en 0 y 1.</x-p>
<x-p>En 0: $\dfrac{4-3z}{z-1}\Big|_0=-4$. $\;$ En 1: $\dfrac{4-3z}z\Big|_1=1$</x-p>
<x-r>Los dos adentro: $2\pi i(-4+1)=-6\pi i$. Sólo 0: $-8\pi i$. Sólo 1: $2\pi i$. Ninguno: 0.</x-r></x-ej>
<x-ej t="Ejemplo 2: $\oint\frac{\tan z}{z^2-1}dz$ en $|z|=\frac32$" s="176">
<x-p>Adentro sólo $\pm1$. Con $p/q'$: $\dfrac{\tan z}{2z}$</x-p>
<x-p>En 1: $\frac{\tan1}2$. En $-1$: $\dfrac{\tan(-1)}{-2}=\dfrac{\tan1}2$</x-p>
<x-r>$2\pi i\tan1\approx9.7855i$. Lo mismo que con fracciones parciales, en la mitad de renglones.</x-r></x-ej>
<x-ej t="Ejemplo 3: polos y una esencial" s="177">$\displaystyle\oint_C\left(\frac{ze^{\pi z}}{z^4-16}+ze^{\pi/z}\right)dz$, con $C$ la elipse $9x^2+y^2=9$.
<x-p>La elipse llega a $\pm1$ en horizontal y a $\pm3$ en vertical.</x-p>
<x-p>$z^4=16$ en $\pm2$ (afuera) y $\pm2i$ (adentro). Con $p/q'$: $\dfrac{ze^{\pi z}}{4z^3}=\dfrac{e^{\pi z}}{4z^2}$. En $\pm2i$: $\dfrac{e^{\pm2\pi i}}{4(-4)}=-\dfrac1{16}$ cada uno.</x-p>
<x-p>$ze^{\pi/z}=z\left(1+\dfrac\pi z+\dfrac{\pi^2}{2z^2}+\cdots\right)=z+\pi+\dfrac{\pi^2}{2z}+\cdots$. Residuo $\dfrac{\pi^2}2$.</x-p>
<x-r>$2\pi i\left(-\dfrac1{16}-\dfrac1{16}+\dfrac{\pi^2}2\right)=\pi\left(\pi^2-\dfrac14\right)i\approx30.221i$</x-r></x-ej>
<x-lab id="co"></x-lab>
<h2>Preguntas para pensar</h2>
<x-si q="¿El residuo puede ser 0 en un polo?"><p>Sí. $\frac1{z^2}$ tiene un polo doble con residuo 0. Pero en un polo <b>simple</b> nunca es 0, porque $b_1$ es justo lo que lo hace polo.</p></x-si>
<x-si q="¿Puedo usar $p/q'$ si $p(z_0)=0$?"><p>No. Si arriba también se anula, el orden del polo baja o desaparece. En $\frac{\sin z}{z}$, $p/q'$ da $\frac{\sin0}1=0$, y en este caso coincide porque es removible, pero en $\frac{\sin z}{z^2}$ la fórmula da $\frac00$ y el residuo es 1.</p></x-si>
<x-si q="Tengo 10 polos adentro y ninguno afuera. ¿Hay atajo?"><p>Sí. Para funciones racionales, la suma de <b>todos</b> los residuos, incluido el del infinito, es 0. Si el grado de abajo le gana al de arriba por 2 o más, el del infinito es 0, y entonces la integral es 0 sin calcular nada.</p></x-si>
<x-si q="¿Qué cambia si la curva da dos vueltas al polo?"><p>El aporte se multiplica por 2. En general, por el número de vueltas (el índice), con signo según el sentido.</p></x-si>
<x-gen ids="ressimple,resdoble,teores"></x-gen>`,
  quiz: [
    { q: 'Residuo de $\\dfrac{1}{z^4-1}$ en $z=i$', o: ['$\\dfrac{i}{4}$', '$-\\dfrac i4$', '$\\dfrac14$', '$4i$'], c: 0, e: '$\\frac1{4z^3}$ en $i$: $\\frac1{4(-i)}=\\frac i4$.', p: 'Usa $p/q\'$ y recuerda $i^3=-i$.' },
    { q: 'Residuo de $\\dfrac{\\cos z}{z^3}$ en 0', o: ['$-\\dfrac12$', '$0$', '$1$', '$\\dfrac12$'], c: 0, e: '$\\frac1{z^3}\\left(1-\\frac{z^2}2+\\cdots\\right)=\\frac1{z^3}-\\frac1{2z}+\\cdots$', p: 'Usa la serie del coseno.' },
    { q: 'Residuo de $\\dfrac{5}{(z-1)^3}$ en 1', o: ['$0$', '$5$', '$\\dfrac52$', '$10$'], c: 0, e: 'Su serie de Laurent es ella misma: sólo tiene $b_3=5$. No hay término $\\frac1{z-1}$.', p: '¿Cuál es el coeficiente de $\\frac{1}{z-1}$?' },
    { q: '$\\oint_{|z|=2}\\dfrac{dz}{z(z-1)(z-5)}$: ¿qué residuos cuentan?', o: ['Los de 0 y 1', 'Los tres', 'Sólo el de 0', 'Sólo el de 5'], c: 0, e: '5 está fuera del círculo de radio 2.', p: 'Dibuja el círculo.' },
    { q: 'En un polo de orden 4, ¿cuántas veces se deriva?', o: ['3', '4', '5', '24'], c: 0, e: '$m-1=3$ derivadas, y se divide entre $3!$.', p: 'Mira la fórmula: $\\frac{d^{m-1}}{dz^{m-1}}$.' }]
});
