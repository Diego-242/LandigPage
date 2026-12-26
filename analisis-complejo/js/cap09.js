'use strict';
GEN.fcauchy = () => { const F = [['z^2+1', z => C.add(C.mul(z, z), [1, 0])], ['z^3', z => C.powi(z, 3)], ['2z-5', z => C.sub(C.k(2, z), [5, 0])], ['e^{z}', C.exp], ['\\cos z', C.cos]], q = elige(F), z0 = q[0][0] === 'e' || q[0][1] === 'c' ? [azar(0, 1), 0] : elige([[1, 0], [0, 1], [-1, 0], [0, -1], [1, 1]]), r = elige([2, 3]), fuera = Math.random() < .2, z = fuera ? [5, 0] : z0, w = fuera ? O : C.mul([0, TAU], q[1](z)), t = cn(C.k(-1, z)); return { q: `Calcula $\\displaystyle\\oint_{|z|=${r}}\\frac{${q[0]}}{z${t === '0' ? '' : t[0] === '-' ? t : '+' + t}}\\,dz$ (antihorario).`, v: w, s: fuera ? `El punto $z_0=5$ está fuera de $|z|=${r}$: la función es analítica adentro y da 0.` : `$z_0=${cn(z)}$ está adentro. $2\\pi i\\,f(z_0)=2\\pi i\\,(${cn(q[1](z))})=${cn(w)}$` }; };
GEN.fderiv = () => { const n = azar(1, 3), F = [['z^4', [[0, 0, 0, 0, 1]]], ['z^3-2z', [[0, -2, 0, 1]]], ['5z^2+z^3', [[0, 0, 5, 1]]]], q = elige(F), a = azarN(-2, 2), c = q[1][0]; let d = [...c]; for (let k = 0; k < n; k++) d = d.map((v, j) => v * j).slice(1); const fn = d.reduce((s, v, j) => s + v * a ** j, 0), w = [0, TAU * fn / FACT[n]]; return { q: `Calcula $\\displaystyle\\oint_C\\frac{${q[0]}}{(z${sg(-a)})^{${n + 1}}}\\,dz$, con $C$ antihoraria alrededor de $${a}$.`, v: w, s: `El exponente es $n+1=${n + 1}$, así que $n=${n}$. $f^{(${n})}(${a})=${fn}$. Resultado: $\\frac{2\\pi i}{${n}!}\\cdot${fn}=${cn(w)}$` }; };
CAP({
  id: 'formula-cauchy', parte: 2, t: 'Fórmula integral de Cauchy', sub: 'El borde lo sabe todo sobre el interior', dia: '87–97', fase: ['(z^2+1)/(z^2-1)', 2.2],
  labs: { f: { k: 'formula' }, g: { k: 'contorno', t: 'El ejemplo de las cuatro circunferencias', d: 'Es el de las diapositivas 89 y 90: $\\frac{z^2+1}{z^2-1}$ con círculos de radio 1 en distintos lugares. Muévelo tú.', v: { f: '(z^2+1)/(z^2-1)', tipo: 'circ', c: [1, 0], r: 1 }, pre: [['a. centro 1', { tipo: 'circ', c: [1, 0], r: 1 }], ['b. centro ½', { tipo: 'circ', c: [.5, 0], r: 1 }], ['c. centro $-1+\\frac i2$', { tipo: 'circ', c: [-1, .5], r: 1 }], ['d. centro $i$', { tipo: 'circ', c: [0, 1], r: 1 }], ['$\\frac{\\tan z}{z^2-1}$', { f: 'tan(z)/(z^2-1)', tipo: 'circ', c: [0, 0], r: 1.5 }]], retos: [['Agranda el círculo hasta encerrar 1 y $-1$: los dos aportes, $2\\pi i$ y $-2\\pi i$, se cancelan.', { f: '(z^2+1)/(z^2-1)', tipo: 'circ', c: [0, 0], r: 1.6 }], ['En $\\frac{\\tan z}{z^2-1}$ sube el radio más allá de $\\frac\\pi2$: se cuelan dos polos más, los de la tangente.', { f: 'tan(z)/(z^2-1)', tipo: 'circ', c: [0, 0], r: 1.8 }]] } },
  h: String.raw`
<x-idea>Si conoces una función analítica sólo sobre una curva cerrada, ya conoces su valor en cada punto de adentro. Sin adivinar: exactamente.</x-idea>
<h2>La fórmula</h2>
<x-def t="Teorema 3.7" s="87">Sea $f$ analítica en $D$ simplemente conexo, y $C$ una curva simple cerrada antihoraria que encierra a $z_0$: $$\oint_C\frac{f(z)}{z-z_0}\,dz=2\pi i\,f(z_0)$$</x-def>
<p>Traducción: si lo único malo dentro de la curva es un $(z-z_0)$ dividiendo, <b>tapa ese factor con el dedo</b>, evalúa lo que queda en $z_0$ y multiplica por $2\pi i$. No hay que integrar nada.</p>
<x-ej t="Usarla directamente" s="88">
<x-p>$\displaystyle\oint\frac{e^z}{z-2}dz$ con 2 adentro: tapa $(z-2)$, queda $e^z$, evalúa en 2: $\;2\pi ie^2\approx46.4268i$</x-p>
<x-p>$\displaystyle\oint\frac{z^3-6}{2z-i}dz$ con $\frac i2$ adentro. Cuidado: abajo dice $2z-i$, no $z-z_0$. Saca el 2: $\;\displaystyle\oint\frac{\frac12z^3-3}{z-\frac i2}dz$<small>La fórmula exige que el coeficiente de $z$ sea 1.</small></x-p>
<x-p>Evalúa en $z=\frac i2$: $\;\frac12\left(\frac i2\right)^3-3=-\frac i{16}-3$</x-p>
<x-r>$2\pi i\left(-\frac i{16}-3\right)=\frac\pi8-6\pi i$</x-r></x-ej>
<x-mal m="$\oint\frac{z^3-6}{2z-i}dz=2\pi i\left[z^3-6\right]_{z=i/2}$" b="Primero divide todo entre 2">Olvidar el 2 te da el doble de lo correcto.</x-mal>
<h2>Cuando hay varios puntos malos</h2>
<x-ej t="$\dfrac{z^2+1}{z^2-1}$ con cuatro círculos de radio 1" s="89, 90">Los puntos malos son $1$ y $-1$.
<x-p>Factoriza: $\dfrac{z^2+1}{(z-1)(z+1)}$</x-p>
<x-p>(a) Centro $1$: adentro está sólo $1$. Tapa $(z-1)$ y mete lo demás en $f$: $\;f(z)=\frac{z^2+1}{z+1}$, $f(1)=1$. Da $2\pi i$.</x-p>
<x-p>(b) Centro $\frac12$: adentro está sólo $1$. Lo mismo: $2\pi i$.<small>El centro del círculo no importa. Sólo importa quién quedó adentro.</small></x-p>
<x-p>(c) Centro $-1+\frac i2$: adentro está sólo $-1$. Tapa $(z+1)$: $\;f(z)=\frac{z^2+1}{z-1}$, $f(-1)=-1$. Da $-2\pi i$.</x-p>
<x-r>(d) Centro $i$: la distancia a $1$ y a $-1$ es $\sqrt2>1$. Los dos están afuera: da 0, por Cauchy.</x-r></x-ej>
<x-lab id="g"></x-lab>
<p>Si hay dos puntos malos adentro a la vez, se separan con <b>fracciones parciales</b> y cada pedazo se hace por su lado.</p>
<x-ej t="$\oint\frac{\tan z}{z^2-1}dz$ en $|z|=\frac32$" s="91">
<x-p>$\tan z$ falla en $\pm\frac\pi2\approx\pm1.571$. Como $1.571>1.5$, están afuera, por poquito.</x-p>
<x-p>$\dfrac1{z^2-1}=\dfrac12\left(\dfrac1{z-1}-\dfrac1{z+1}\right)$</x-p>
<x-p>$\dfrac12\left[2\pi i\tan1-2\pi i\tan(-1)\right]$, y $\tan(-1)=-\tan1$</x-p>
<x-r>$2\pi i\tan1\approx9.785i$</x-r></x-ej>
<h2>¿Por qué funciona?</h2>
<x-ej t="La idea de la demostración" s="92">
<x-p>Deforma $C$ hasta un circulito $K$ de radio $\rho$ alrededor de $z_0$. El valor no cambia.</x-p>
<x-p>Escribe $f(z)=f(z_0)+[f(z)-f(z_0)]$ y separa en dos integrales.</x-p>
<x-p>La primera: $f(z_0)\oint\frac{dz}{z-z_0}=2\pi i\,f(z_0)$</x-p>
<x-p>La segunda: en un circulito minúsculo, $f(z)$ casi es $f(z_0)$, así que la resta es menor que $\varepsilon$. Por $ML$: $\frac\varepsilon\rho\cdot2\pi\rho=2\pi\varepsilon\to0$<small>El radio se cancela: el circulito es chico justo en la misma medida en que $\frac1{z-z_0}$ es grande.</small></x-p>
<x-r>Sólo queda $2\pi i\,f(z_0)$.</x-r></x-ej>
<x-si q="¿Qué dice la fórmula si $C$ es un círculo centrado en $z_0$?"><p>Con $z=z_0+\rho e^{it}$ queda $f(z_0)=\frac1{2\pi}\int_0^{2\pi}f(z_0+\rho e^{it})\,dt$. El valor en el centro es el <b>promedio</b> de los valores en el borde. Es la propiedad de las funciones de Laplace que mencionamos en el capítulo 2.</p></x-si>
<x-si q="¿Y si el dominio es un anillo?"><p>Se usan los dos bordes (diapositiva 93): $f(z_0)=\frac1{2\pi i}\oint_{C_1}\frac{f}{z-z_0}dz+\frac1{2\pi i}\oint_{C_2}\frac{f}{z-z_0}dz$, con el de afuera antihorario y el de adentro <b>horario</b>. Regla para acordarse: camina por el borde dejando siempre la zona buena a tu izquierda.</p></x-si>

<h2>Las derivadas también salen gratis</h2>
<x-def t="Teorema 3.8" s="94">Una función analítica tiene derivadas de <b>todos</b> los órdenes, todas analíticas, y $$f^{(n)}(z_0)=\frac{n!}{2\pi i}\oint_C\frac{f(z)}{(z-z_0)^{n+1}}\,dz$$</x-def>
<p>Para resolver integrales se usa despejada:</p>
$$\oint_C\frac{f(z)}{(z-z_0)^{n+1}}\,dz=\frac{2\pi i}{n!}\,f^{(n)}(z_0)$$
<x-mal m="El denominador está al cubo, derivo 3 veces" b="Al cubo es $n+1=3$, derivo $n=2$ veces y divido entre $2!$">El número de derivadas es siempre uno menos que el exponente.</x-mal>
<x-ej t="Tres ejemplos" s="95">
<x-p>$\displaystyle\oint\frac{\cos z}{(z-\pi i)^2}dz$: exponente 2, una derivada. $\;2\pi i(-\sin\pi i)=-2\pi i\cdot i\sinh\pi=2\pi\sinh\pi$</x-p>
<x-p>$\displaystyle\oint\frac{z^4-3z^2+6}{(z+i)^3}dz$: exponente 3, dos derivadas y $\frac1{2!}$. $\;\pi i\,(12z^2-6)\big|_{z=-i}=\pi i(-12-6)=-18\pi i$</x-p>
<x-p>$\displaystyle\oint\frac{e^z}{(z-1)^2(z^2+4)}dz$, con 1 adentro y $\pm2i$ afuera. Lo bueno va en $f$: $\;f=\frac{e^z}{z^2+4}$. Una derivada: $f'=\frac{e^z(z^2+4)-2ze^z}{(z^2+4)^2}$, en 1 da $\frac{5e-2e}{25}$</x-p>
<x-r>El tercero vale $2\pi i\cdot\frac{3e}{25}=\frac{6e\pi}{25}i\approx2.050i$</x-r></x-ej>
<x-lab id="f"></x-lab>
<h2>Dos consecuencias sorprendentes</h2>
<x-def t="Desigualdad de Cauchy" s="96">Si $|f|\le M$ en el círculo de radio $r$ alrededor de $z_0$: $$\left|f^{(n)}(z_0)\right|\le\frac{n!\,M}{r^n}$$</x-def>
<p>Es la cota $ML$ aplicada a la fórmula anterior. Dice que una función que no crece mucho no puede tener derivadas muy grandes.</p>
<x-def t="Teorema de Liouville" s="97">Una función <b>entera</b> (analítica en todo $\C$) y <b>acotada</b> tiene que ser constante.</x-def>
<x-ej t="Demostración en tres renglones" s="97">
<x-p>$|f|<K$ en todo el plano. Por la desigualdad con $n=1$: $|f'(z_0)|\le\frac Kr$</x-p>
<x-p>Como $f$ es entera, puedes usar un círculo tan grande como quieras: $r\to\infty$, y $\frac Kr\to0$.</x-p>
<x-r>$f'(z_0)=0$ en todo punto: $f$ es constante.</x-r></x-ej>
<x-si q="Pero $\sin x$ está acotado y no es constante."><p>En la recta real sí. En el plano complejo no está acotado: $\sin(iy)=i\sinh y$ crece sin límite. Liouville avisaba: si es entera y no es constante, en alguna dirección se tiene que disparar.</p></x-si>
<x-si q="¿Y $\frac{1}{1+z^2}$? Tiende a 0 por todos lados."><p>No es entera: explota en $\pm i$. Liouville pide las dos cosas a la vez.</p></x-si>
<x-si q="¿Es cierto en cálculo real que si hay una derivada hay todas?"><p>No. $x|x|$ tiene derivada $2|x|$, que no se puede derivar en 0. En los complejos eso no puede pasar: una derivada trae infinitas.</p></x-si>
<x-gen ids="fcauchy,fderiv"></x-gen>`,
  quiz: [
    { q: '$\\oint_{|z|=2}\\dfrac{e^{z}}{z-1}dz$ vale…', o: ['$2\\pi ie$', '$2\\pi i$', '$0$', '$e$'], c: 0, e: '$z_0=1$ está adentro y $f(1)=e$.', p: 'Tapa el denominador y evalúa.' },
    { q: '$\\oint\\dfrac{\\sin z}{z^4}dz$ alrededor de 0. ¿Cuántas veces derivas el seno?', o: ['3', '4', '2', '1'], c: 0, e: '$n+1=4$, $n=3$. Da $\\frac{2\\pi i}{3!}(-\\cos0)=-\\frac{\\pi i}3$.', p: 'El exponente es $n+1$.' },
    { q: '¿Qué hago antes de usar la fórmula en $\\oint\\frac{z}{3z-1}dz$?', o: ['Dividir entre 3 para que quede $z-\\frac13$', 'Evaluar $z$ en 1', 'Derivar', 'Nada, evaluar $z$ en $\\frac13$'], c: 0, e: '$\\frac{z/3}{z-1/3}$, y da $2\\pi i\\cdot\\frac19$.', p: 'La fórmula pide $z-z_0$ con coeficiente 1.' },
    { q: 'Una función entera cumple $|f(z)|\\le7$ siempre, y $f(0)=2i$. ¿Cuánto vale $f(100)$?', o: ['$2i$', '$7$', 'Falta información', '$200i$'], c: 0, e: 'Por Liouville es constante.', p: 'Entera y acotada…' },
    { q: '$f$ vale 3 en todos los puntos de $|z|=1$ y es analítica adentro. ¿Cuánto vale $f(0.4-0.2i)$?', o: ['$3$', '$0$', 'Depende de $f$', '$6\\pi i$'], c: 0, e: '$f(z_0)=\\frac{1}{2\\pi i}\\oint\\frac{3}{z-z_0}dz=3$. El borde decide el interior.', p: 'Pon $f=3$ en la fórmula integral.' }]
});
