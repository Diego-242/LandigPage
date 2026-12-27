'use strict';
CAP({
  id: 'cauchy', parte: 1, t: 'Teorema de Cauchy', sub: 'Una vuelta en terreno limpio vale cero', dia: '71–76', fase: ['1/cos(z)', 3.4],
  labs: { co: { k: 'contorno', retos: [['Escribe $\\sec z$ como <code>sec(z)</code>. Con el círculo unitario da 0; agranda el radio más allá de 1.57 y mira qué pasa.', { f: 'sec(z)', tipo: 'circ', c: [0, 0], r: 1.9 }], ['Prueba $\\frac1{z^2}$ con el 0 adentro. Da 0 y no es por Cauchy.', { f: '1/z^2' }], ['Con $\\overline z$ no hay ningún punto malo y aun así no da 0. No es analítica.', { f: 'conj(z)' }]] } },
  h: String.raw`
<x-idea>Antes de calcular nada, mira adentro de la curva. Si ahí la función está sana, la respuesta es 0 y ya terminaste.</x-idea>
<x-def t="Teorema integral de Cauchy (3.3)" s="73">Si $f$ es analítica en un dominio simplemente conexo $D$, para toda curva simple cerrada $C$ en $D$: $$\oint_Cf(z)\,dz=0$$</x-def>
<h2>Cómo usarlo en diez segundos</h2>
<ol><li><b>Dibuja</b> la curva. Aunque sea un garabato.</li><li><b>Encuentra</b> dónde falla $f$: denominadores que se anulan, principalmente.</li><li><b>Márcalos</b> en el dibujo.</li><li>¿Todos afuera? <b>Cero.</b></li></ol>
<h3>Dónde fallan las funciones más comunes</h3>
<table><thead><tr><th>Función</th><th>Falla en</th><th>El más cercano al 0</th></tr></thead><tbody>
<tr><td>polinomios, $e^z$, $\sin z$, $\cos z$, $\sinh z$, $\cosh z$</td><td>ningún lado</td><td>—</td></tr>
<tr><td>$\tan z,\ \sec z$</td><td>$\frac\pi2+n\pi$</td><td>$\pm1.571$</td></tr>
<tr><td>$\cot z,\ \csc z$</td><td>$n\pi$</td><td>$0$</td></tr>
<tr><td>$\tanh z$</td><td>$i\left(\frac\pi2+n\pi\right)$</td><td>$\pm1.571i$</td></tr>
<tr><td>$\frac1{z^2+a^2}$</td><td>$\pm ai$</td><td>a distancia $a$</td></tr>
<tr><td>$\frac1{e^z-1}$</td><td>$2n\pi i$</td><td>$0$</td></tr>
<tr><td>$\frac1{e^z+1}$</td><td>$(2n+1)\pi i$</td><td>$\pm3.142i$</td></tr>
<tr><td>$\Ln(z-a)$</td><td>toda la semirrecta $x\le a$</td><td>—</td></tr></tbody></table>
<x-ej t="Seis integrales, seis respuestas" s="74, 75">Todas sobre $|z|=1$.
<x-p>$\oint e^{\sin z}dz=0$. Entera, por fea que se vea.</x-p>
<x-p>$\oint\sec z\,dz=0$. Falla en $\pm1.57$: afuera.</x-p>
<x-p>$\oint\dfrac{dz}{z^2+4}=0$. Falla en $\pm2i$: afuera.</x-p>
<x-p>$\oint\dfrac{z^3}{z^2-5z+6}dz=0$. Falla en 2 y 3: afuera.</x-p>
<x-p>$\oint\dfrac{dz}{2z-1}\ne0$. Falla en $\frac12$: <b>adentro</b>. Da $\pi i$.</x-p>
<x-r>$\oint\dfrac{dz}{z^2}=0$, pero <b>no por Cauchy</b>: falla en 0, adentro. Da cero por la cuenta de las potencias.</x-r></x-ej>
<x-mal m="La integral dio 0, entonces $f$ es analítica adentro" b="Cauchy va en un solo sentido">Analítica ⟹ cero. Cero no implica analítica: $\frac1{z^2}$ es el contraejemplo.</x-mal>
<x-lab id="co"></x-lab>
<h2>Las palabras del teorema</h2>
<ul><li><b>Curva simple:</b> no se cruza a sí misma.</li><li><b>Cerrada:</b> termina donde empieza.</li><li><b>Simplemente conexo:</b> sin hoyos. Prueba mental: pon una liga en cualquier lado del dominio. Si siempre se puede encoger hasta un punto sin salirse, no hay hoyos.</li><li><b>$p$ veces conexo:</b> tiene $p-1$ hoyos.</li></ul>
<h2>¿Por qué da cero?</h2>
<x-ej t="Demostración con Green" s="76">
<x-p>$\oint f\,dz=\oint(u\,dx-v\,dy)+i\oint(v\,dx+u\,dy)$</x-p>
<x-p>Green cambia el borde por la superficie de adentro: $$\iint(-v_x-u_y)\,dA\;+\;i\iint(u_x-v_y)\,dA$$</x-p>
<x-p>Cauchy-Riemann: $u_y=-v_x$ y $u_x=v_y$. Los dos paréntesis son 0 en <b>cada punto</b>.</x-p>
<x-r>$0+0i$. Hace falta que $f$ exista en toda la superficie: por eso no se permiten puntos malos adentro.</x-r></x-ej>
<h3>Otra manera de verlo</h3>
<p>Llena la curva de cuadritos diminutos. La integral del borde grande es la suma de las de los cuadritos, porque los lados compartidos se recorren en sentidos opuestos y se cancelan. En un cuadrito minúsculo, $f(z)\approx f(z_0)+f'(z_0)(z-z_0)$, un polinomio, y su integral cerrada es 0. Suma de ceros, cero.</p>
<x-si q="¿Y si la curva sí se cruza, como un ocho?"><p>Si $f$ está sana en todo lo encerrado, sigue dando 0: parte el ocho en dos óvalos.</p></x-si>
<x-si q="¿Y si el punto malo está justo sobre la curva?"><p>La integral no existe en sentido normal. No es ni «adentro» ni «afuera». En la lección 15 verás que, a veces, se le puede asignar la mitad.</p></x-si>
<x-si q="$\oint_{|z|=1}\frac{\sin z}{z}dz$: el 0 está adentro. ¿Es distinta de 0?"><p>Da 0. $\frac{\sin z}z=1-\frac{z^2}6+\cdots$ no tiene ningún problema de verdad: es una singularidad <b>removible</b>. Antes de asustarte por un denominador, revisa si el numerador también se anula.</p></x-si>
<x-gen ids="cauchy0"></x-gen>`,
  quiz: [
    { q: 'Sobre $|z|=1$, ¿cuál <b>no</b> se resuelve con Cauchy directo?', o: ['$\\oint\\cot z\\,dz$', '$\\oint\\tan z\\,dz$', '$\\oint\\frac{dz}{z-2}$', '$\\oint e^{z^2}dz$'], c: 0, e: '$\\cot z=\\frac{\\cos z}{\\sin z}$ falla en 0, adentro. Vale $2\\pi i$.', p: '¿Cuál tiene un punto malo dentro del círculo unitario?' },
    { q: '$\\oint_{|z-3|=1}\\dfrac{dz}{z^2+1}$', o: ['$0$', '$\\pi$', '$2\\pi i$', '$-\\pi$'], c: 0, e: '$\\pm i$ están a distancia $\\sqrt{10}$ del centro.', p: 'Mide la distancia de $\\pm i$ a 3.' },
    { q: '¿Qué le falta a «$f$ es analítica, luego $\\oint_Cf\\,dz=0$»?', o: ['Que lo sea en todo el interior de $C$', 'Que $C$ sea un círculo', 'Que $f$ sea un polinomio', 'Nada'], c: 0, e: '$\\frac1z$ es analítica sobre el círculo, pero no en todo el interior.', p: 'Piensa en $\\frac1z$.' },
    { q: 'El dominio que queda al quitarle 3 puntos a un disco es…', o: ['cuatro veces conexo', 'triplemente conexo', 'simplemente conexo', 'no conexo'], c: 0, e: '3 hoyos, $p=4$.', p: '$p-1$ es el número de hoyos.' }]
});

CAP({
  id: 'deformar', parte: 1, t: 'Deformar contornos', sub: 'Cambiar una curva horrible por un círculo', dia: '77–78, 83–86', fase: ['1/(z-1.2)+2/(z+1.2)', 2.8],
  labs: { de: { k: 'deforma' }, co: { k: 'contorno', t: 'Dos puntos malos', d: 'Residuos 1 y 2. Rodea uno, el otro, los dos o ninguno.', v: { f: '1/(z-1.2)+2/(z+1.2)', P: [[2.6, 0], [2, 1.5], [0, 1.7], [-2, 1.5], [-2.6, 0], [-2, -1.5], [0, -1.7], [2, -1.5]] }, pre: [['los dos', { tipo: 'forma', P: [[2.6, 0], [2, 1.5], [0, 1.7], [-2, 1.5], [-2.6, 0], [-2, -1.5], [0, -1.7], [2, -1.5]] }], ['derecho', { tipo: 'circ', c: [1.2, 0], r: .8 }], ['izquierdo', { tipo: 'circ', c: [-1.2, 0], r: .8 }], ['un ocho', { tipo: 'forma', P: [[0, 0], [1.2, 1], [2.3, 0], [1.2, -1], [0, 0], [-1.2, 1], [-2.3, 0], [-1.2, -1]] }]], retos: null } },
  h: String.raw`
<x-idea>La curva es una liga. Puedes estirarla, encogerla y torcerla sin que la integral cambie, mientras no la hagas pasar por encima de un punto malo.</x-idea>
<x-def t="Teorema 3.6" s="83">Si $C_2$ está dentro de $C_1$ y $f$ es analítica <b>entre</b> las dos (y sobre ellas): $$\oint_{C_1}f\,dz=\oint_{C_2}f\,dz$$ ambas en el mismo sentido. No importa qué pase dentro de $C_2$.</x-def>
<x-lab id="de"></x-lab>
<h2>Por qué es tan útil</h2>
<x-ej t="$\displaystyle\oint_C\frac{dz}{z-2}$, con $C$ el cuadrado de vértices $\pm3\pm3i$">El 2 está adentro.
<x-p>Parametrizar sería: cuatro lados, cuatro integrales, logaritmos y arcotangentes.</x-p>
<x-p>Deforma el cuadrado en un circulito alrededor de 2.</x-p>
<x-r>$2\pi i$. Fin.</x-r></x-ej>
<p>Conclusión práctica: <b>la forma de la curva no importa</b>. Cuando un problema dice «el cuadrado de vértices…» o «la elipse…», sólo quiere que averigües qué puntos quedan adentro.</p>
<h3>Cómo saber si un punto está adentro</h3>
<table><thead><tr><th>Curva</th><th>El punto $z_0=x_0+iy_0$ está adentro si…</th></tr></thead><tbody><tr><td>$|z-c|=r$</td><td>$|z_0-c|<r$</td></tr><tr><td>elipse $\frac{x^2}{a^2}+\frac{y^2}{b^2}=1$</td><td>$\frac{x_0^2}{a^2}+\frac{y_0^2}{b^2}<1$</td></tr><tr><td>rectángulo $|x|\le a,\ |y|\le b$</td><td>$|x_0|<a$ y $|y_0|<b$</td></tr><tr><td>rombo $|x|+|y|=a$</td><td>$|x_0|+|y_0|<a$</td></tr></tbody></table>
<h2>¿Por qué se puede deformar?</h2>
<x-ej t="El truco de los puentes" s="84, 85">
<x-p>La zona entre las dos curvas es una rosquilla. Como tiene hoyo, Cauchy no aplica de frente.</x-p>
<x-p>Corta la rosquilla con dos puentes, $L_1$ y $L_2$. Quedan dos mitades <b>sin hoyo</b>.</x-p>
<x-p>Cauchy en cada mitad: 0 y 0. Súmalas.</x-p>
<x-p>Cada puente aparece dos veces, en sentidos opuestos: se cancela.</x-p>
<x-r>Queda $\oint_{C_1}-\oint_{C_2}=0$. El signo menos sale porque al recorrer el borde de las mitades, $C_2$ se camina al revés.</x-r></x-ej>
<h2>Con varios puntos malos</h2>
$$\oint_{C}f\,dz=\oint_{K_1}f\,dz+\oint_{K_2}f\,dz+\cdots$$
<p>Un circulito por cada punto malo de adentro. Es el teorema del residuo en pañales.</p>
<x-lab id="co"></x-lab>
<x-ej t="Fracciones parciales + deformación">$\displaystyle\oint_{|z|=3}\frac{5z-2}{z(z-1)}\,dz$
<x-p>Separa: $\dfrac{5z-2}{z(z-1)}=\dfrac Az+\dfrac B{z-1}$. Tapando: $A=\dfrac{-2}{-1}=2$, $\;B=\dfrac{3}{1}=3$</x-p>
<x-p>Los dos puntos, 0 y 1, están dentro de $|z|=3$.</x-p>
<x-r>$2\pi i(2+3)=10\pi i$</x-r></x-ej>
<x-si q="¿Cuánto cambia la integral si la curva cruza un punto malo?"><p>Exactamente lo que aporta ese punto: $2\pi i$ por su residuo. Ni más, ni menos, y de golpe.</p></x-si>
<x-si q="¿Se puede deformar un camino abierto?"><p>Sí, dejando fijos los extremos. Es la independencia de la trayectoria (teorema 3.4).</p></x-si>
<x-si q="¿Se puede deformar una curva hacia afuera, hasta el infinito?"><p>Sí, si no hay más puntos malos afuera. Y si además $f$ baja más rápido que $\frac1{|z|}$, la integral sobre el círculo gigante tiende a 0. Entonces la original también era 0. Así se resuelve $\oint_{|z|=2}\frac{dz}{z^{10}+1}=0$ sin calcular diez residuos.</p></x-si>
<x-gen ids="deforma,cauchy0"></x-gen>`,
  quiz: [
    { q: '$\\oint\\frac{dz}{z}$ sobre el cuadrado de vértices $\\pm2\\pm2i$, antihorario', o: ['$2\\pi i$', '$8$', '$16i$', '$4\\pi i$'], c: 0, e: 'El 0 está adentro. La forma no importa.', p: 'Deforma el cuadrado en un círculo.' },
    { q: 'Para la elipse $x^2+4y^2=4$, ¿está $i$ adentro?', o: ['No: está justo sobre ella', 'Sí', 'No: está afuera', 'Depende del sentido'], c: 0, e: '$0+4\\cdot1=4$: igualdad. La integral con un polo en $i$ no existiría.', p: 'Sustituye $x=0,\\ y=1$.' },
    { q: 'Pasas la curva por encima de un polo con residuo $-3$, dejándolo afuera. ¿Cuánto cambia la integral (antihoraria)?', o: ['Sube $6\\pi i$', 'Baja $6\\pi i$', 'No cambia', 'Se vuelve 0'], c: 0, e: 'Ese polo aportaba $-6\\pi i$. Al quitarlo, la integral aumenta $6\\pi i$.', p: 'Deja de aportar $2\\pi i\\cdot(-3)$.' },
    { q: 'Para deformar $C_1$ en $C_2$ hace falta que $f$ sea analítica…', o: ['en la zona entre las dos', 'dentro de $C_2$', 'en todo el plano', 'sólo sobre las curvas'], c: 0, e: 'Dentro de $C_2$ puede pasar lo que sea.', p: '¿Por dónde pasa la liga al deformarse?' }]
});

CAP({
  id: 'formula', parte: 1, t: 'Fórmula integral de Cauchy', sub: 'Tapa el factor malo y evalúa el resto', dia: '87–93', fase: ['e^z/(z-1)', 2.6],
  labs: { f: { k: 'formula' }, r: { k: 'resC', t: 'Tu integral, paso a paso', v: { f: '(z^2+1)/(z^2-1)', c: [1, 0], r: 1 }, pre: [['a. centro 1', { f: '(z^2+1)/(z^2-1)', c: [1, 0], r: 1 }], ['b. centro ½', { f: '(z^2+1)/(z^2-1)', c: [.5, 0], r: 1 }], ['c. centro $-1+\\frac i2$', { f: '(z^2+1)/(z^2-1)', c: [-1, .5], r: 1 }], ['d. centro $i$', { f: '(z^2+1)/(z^2-1)', c: [0, 1], r: 1 }], ['$\\frac{z^3-6}{2z-i}$', { f: '(z^3-6)/(2z-i)', c: [0, 0], r: 1 }]] } },
  h: String.raw`
<x-idea>Una integral que parecía de una página se convierte en evaluar una función en un punto.</x-idea>
<x-def t="Teorema 3.7" s="87">Si $f$ es analítica sobre $C$ y adentro, y $z_0$ está adentro: $$\oint_C\frac{f(z)}{z-z_0}\,dz=2\pi i\,f(z_0)$$</x-def>
<h2>La técnica del dedo</h2>
<ol><li>Factoriza el denominador.</li><li>Encuentra el factor $(z-z_0)$ cuyo punto está <b>adentro</b>.</li><li>Tápalo con el dedo. Todo lo que sigue visible es tu $f(z)$, incluidos los otros factores de abajo.</li><li>Evalúa en $z_0$ y multiplica por $2\pi i$.</li></ol>
<x-ej t="Directo: $\displaystyle\oint_{|z|=3}\frac{e^z}{z-2}dz$" s="88"><x-p>2 está adentro. Tapa: queda $e^z$.</x-p><x-r>$2\pi ie^2\approx46.43i$</x-r></x-ej>
<x-ej t="Con coeficiente: $\displaystyle\oint_{|z|=1}\frac{z^3-6}{2z-i}dz$" s="88">
<x-p>$2z-i=2\left(z-\frac i2\right)$. El 2 se queda en $f$: $\;f(z)=\dfrac{z^3-6}2$</x-p>
<x-p>$\left(\frac i2\right)^3=\dfrac{i^3}8=-\dfrac i8$. $\;f\left(\frac i2\right)=-\dfrac i{16}-3$</x-p>
<x-r>$2\pi i\left(-\dfrac i{16}-3\right)=\dfrac\pi8-6\pi i$</x-r></x-ej>
<x-ej t="Con dos factores: $\displaystyle\oint_{|z|=2}\frac{z}{(9-z^2)(z+i)}dz$">
<x-p>$9-z^2=0$ en $\pm3$: afuera. $z=-i$: adentro.</x-p>
<x-p>Tapa $(z+i)$. Todo lo demás es $f$: $\;f(z)=\dfrac z{9-z^2}$</x-p>
<x-p>$f(-i)=\dfrac{-i}{9-(-1)}=-\dfrac i{10}$<small>$(-i)^2=-1$.</small></x-p>
<x-r>$2\pi i\cdot\left(-\dfrac i{10}\right)=\dfrac\pi5$</x-r></x-ej>
<x-ej t="Cuatro círculos, una función: $\dfrac{z^2+1}{z^2-1}$" s="89, 90">Radio 1 y centros en $1$, $\frac12$, $-1+\frac i2$ e $i$.
<x-p>(a) y (b): adentro está sólo $1$. $f=\dfrac{z^2+1}{z+1}$, $f(1)=1$: da $2\pi i$</x-p>
<x-p>(c): adentro sólo $-1$. $f=\dfrac{z^2+1}{z-1}$, $f(-1)=-1$: da $-2\pi i$</x-p>
<x-r>(d): ninguno. Da 0.</x-r></x-ej>
<x-lab id="r"></x-lab>
<h2>Si hay dos adentro</h2>
<p>La fórmula sirve para <b>uno</b>. Con dos o más tienes tres salidas equivalentes:</p>
<ol><li><b>Fracciones parciales</b> y la fórmula en cada pedazo.</li><li><b>Un circulito por cada uno</b>, y la fórmula en cada circulito.</li><li><b>Residuos</b> (lección 11), que es lo mismo con mejor nombre.</li></ol>
<x-ej t="$\displaystyle\oint_{|z|=3/2}\frac{\tan z}{z^2-1}dz$" s="91">
<x-p>$\tan z$ falla en $\pm1.571$, y el radio es $1.5$: afuera, por poco.</x-p>
<x-p>Circulito en 1: $f=\dfrac{\tan z}{z+1}$, $f(1)=\dfrac{\tan1}2$</x-p>
<x-p>Circulito en $-1$: $f=\dfrac{\tan z}{z-1}$, $f(-1)=\dfrac{-\tan1}{-2}=\dfrac{\tan1}2$</x-p>
<x-r>$2\pi i\left(\dfrac{\tan1}2+\dfrac{\tan1}2\right)=2\pi i\tan1\approx9.785i$</x-r></x-ej>
<x-mal m="$\oint_{|z|=3}\frac{e^z}{z(z-1)}dz=2\pi i\left[\frac{e^z}{z-1}\right]_{z=0}$" b="Falta el aporte de $z=1$">Al tapar sólo $z$, el $f$ que queda tiene un punto malo adentro, y la fórmula no se puede usar. Son dos aportes: $2\pi i(-1+e)$.</x-mal>
<x-lab id="f"></x-lab>
<h2>¿Por qué funciona?</h2>
<p>Encoge la curva hasta un circulito diminuto alrededor de $z_0$. Ahí $f(z)$ es prácticamente la constante $f(z_0)$, sale de la integral, y queda $f(z_0)\oint\frac{dz}{z-z_0}=2\pi i\,f(z_0)$. La demostración formal (diap. 92) controla ese «prácticamente» con la cota $ML$.</p>
<x-si q="¿Qué dice la fórmula leída al revés?"><p>$f(z_0)=\frac1{2\pi i}\oint\frac{f(z)}{z-z_0}dz$: los valores en el borde determinan los de adentro. Con un círculo centrado en $z_0$, $f(z_0)$ es el <b>promedio</b> del borde.</p></x-si>
<x-si q="¿Y si $z_0$ está afuera?"><p>El cociente es analítico adentro y da 0. La fórmula no falla: simplemente no aplica, y aplica Cauchy.</p></x-si>
<x-si q="¿Y si el contorno es un anillo con dos bordes?"><p>Se usan los dos (diap. 93): el de afuera antihorario y el de adentro horario. Siempre con la zona buena a tu izquierda.</p></x-si>
<x-gen ids="fcauchy"></x-gen>`,
  quiz: [
    { q: 'En $\\oint_{|z|=2}\\dfrac{z^2}{(z-1)(z+5)}dz$, ¿cuál es $f$?', o: ['$\\dfrac{z^2}{z+5}$', '$z^2$', '$\\dfrac{z^2}{z-1}$', '$\\dfrac{1}{z+5}$'], c: 0, e: 'Tapas sólo el factor de adentro. $f(1)=\\frac16$ y da $\\frac{\\pi i}3$.', p: '¿Qué punto está adentro? Tapa ese factor nada más.' },
    { q: '$\\oint_{|z|=1}\\dfrac{\\cos z}{3z}dz$', o: ['$\\dfrac{2\\pi i}3$', '$2\\pi i$', '$6\\pi i$', '$0$'], c: 0, e: '$f=\\frac{\\cos z}3$, $f(0)=\\frac13$.', p: 'No olvides el 3.' },
    { q: '$\\oint_{|z-1|=1}\\dfrac{dz}{z^2+z-2}$', o: ['$\\dfrac{2\\pi i}3$', '$-\\dfrac{2\\pi i}3$', '$0$', '$2\\pi i$'], c: 0, e: '$(z-1)(z+2)$. Adentro sólo 1: $f(1)=\\frac13$.', p: 'Factoriza.' },
    { q: 'La integral en sentido horario de $\\dfrac{e^z}{z}$ alrededor de 0 vale…', o: ['$-2\\pi i$', '$2\\pi i$', '$-2\\pi ie$', '$0$'], c: 0, e: '$f(0)=1$ y el sentido cambia el signo.', p: 'Calcula la antihoraria y cambia el signo.' }]
});

CAP({
  id: 'derivadas', parte: 1, t: 'Fórmula para derivadas', sub: 'Cuando el factor malo está al cuadrado, al cubo…', dia: '94–97', fase: ['cos(z)/z^3', 2.4],
  labs: { f: { k: 'formula', v: { f: 'cos(z)', z0: [0, 0], n: 2, c: [0, 0], r: 1.5 }, pre: [['$\\frac{\\cos z}{(z-\\pi i)^2}$', { f: 'cos(z)', z0: [0, 3.14159265], n: 1, c: [0, 3], r: 1 }], ['$\\frac{z^4-3z^2+6}{(z+i)^3}$', { f: 'z^4-3z^2+6', z0: [0, -1], n: 2, c: [0, 0], r: 2 }], ['$\\frac{e^{2z}}{z^4}$', { f: 'e^(2z)', z0: [0, 0], n: 3, c: [0, 0], r: 1 }]], retos: [['Sube $n$ con $f=\\cos z$ en 0: sale $2\\pi i$, $0$, $-\\pi i$, $0$… Son las derivadas del coseno en 0.', { f: 'cos(z)', z0: [0, 0], n: 1, c: [0, 0], r: 1.5 }], ['Pon un polinomio de grado 2 y $n=3$: da 0, porque la tercera derivada es 0.', { f: 'z^2+z', z0: [0, 0], n: 3, c: [0, 0], r: 1 }]] }, r: { k: 'resC', t: 'Compruébalo con polos dobles y triples', v: { f: 'e^z/((z-1)^2(z^2+4))', c: [1, 0], r: 1 } } },
  h: String.raw`
<x-idea>Si el factor está a la potencia $n+1$, deriva $n$ veces antes de evaluar.</x-idea>
<x-def t="Teorema 3.8" s="94">$$\oint_C\frac{f(z)}{(z-z_0)^{n+1}}\,dz=\frac{2\pi i}{n!}\,f^{(n)}(z_0)$$</x-def>
<table><thead><tr><th>Abajo dice</th><th>$n$</th><th>Se calcula</th></tr></thead><tbody><tr><td>$(z-z_0)$</td><td>0</td><td>$2\pi i\,f(z_0)$</td></tr><tr><td>$(z-z_0)^2$</td><td>1</td><td>$2\pi i\,f'(z_0)$</td></tr><tr><td>$(z-z_0)^3$</td><td>2</td><td>$\dfrac{2\pi i}{2}f''(z_0)=\pi i\,f''(z_0)$</td></tr><tr><td>$(z-z_0)^4$</td><td>3</td><td>$\dfrac{2\pi i}{6}f'''(z_0)=\dfrac{\pi i}3f'''(z_0)$</td></tr></tbody></table>
<x-mal m="Está al cubo: derivo 3 veces y divido entre $3!$" b="Al cubo: derivo 2 veces y divido entre $2!$">El número de derivadas es <b>uno menos</b> que el exponente. Compruébalo con el caso $n=0$: exponente 1, cero derivadas.</x-mal>
<h2>Ejemplos</h2>
<x-ej t="$\displaystyle\oint\frac{\cos z}{(z-\pi i)^2}dz$" s="95"><x-p>Exponente 2: una derivada. $f'=-\sin z$</x-p><x-p>$-\sin(\pi i)=-i\sinh\pi$</x-p><x-r>$2\pi i(-i\sinh\pi)=2\pi\sinh\pi\approx72.56$. ¡Un número real!</x-r></x-ej>
<x-ej t="$\displaystyle\oint\frac{z^4-3z^2+6}{(z+i)^3}dz$" s="95"><x-p>Exponente 3: dos derivadas. $f''=12z^2-6$</x-p><x-p>$z_0=-i$: $12(-1)-6=-18$</x-p><x-r>$\pi i(-18)=-18\pi i$</x-r></x-ej>
<x-ej t="$\displaystyle\oint\frac{e^z}{(z-1)^2(z^2+4)}dz$, con 1 adentro y $\pm2i$ afuera" s="95"><x-p>Todo lo que no es $(z-1)^2$ va en $f$: $\;f=\dfrac{e^z}{z^2+4}$</x-p><x-p>Regla del cociente: $f'=\dfrac{e^z(z^2+4)-2z\,e^z}{(z^2+4)^2}$</x-p><x-p>En 1: $\dfrac{5e-2e}{25}=\dfrac{3e}{25}$</x-p><x-r>$\dfrac{6\pi e}{25}i\approx2.05i$</x-r></x-ej>
<x-ej t="Con paréntesis y coeficiente: $\displaystyle\oint_{|z|=1}\frac{\sin z}{(2z-1)^3}dz$"><x-p>$(2z-1)^3=8\left(z-\frac12\right)^3$. <b>Sale $2^3=8$, no 2.</b></x-p><x-p>$f=\dfrac{\sin z}8$, $\;f''=-\dfrac{\sin z}8$</x-p><x-r>$\pi i\cdot\left(-\dfrac{\sin\frac12}8\right)\approx-0.188i$</x-r></x-ej>
<x-lab id="f"></x-lab>
<h2>¿Derivar o usar la serie?</h2>
<p>Hay una salida mucho más rápida cuando el exponente es grande y $f$ es conocida. Recuerda que $\dfrac{f^{(n)}(z_0)}{n!}$ es el coeficiente $a_n$ de Taylor. Entonces:</p>
$$\oint_C\frac{f(z)}{(z-z_0)^{n+1}}\,dz=2\pi i\cdot(\text{coeficiente de }(z-z_0)^n\text{ en la serie de }f)$$
<x-ej t="$\displaystyle\oint_{|z|=1}\frac{\sin z}{z^{10}}dz$"><x-p>Derivando: nueve derivadas. Con la serie: busca el coeficiente de $z^9$ en el seno.</x-p><x-p>$\sin z=z-\frac{z^3}{3!}+\frac{z^5}{5!}-\frac{z^7}{7!}+\frac{z^9}{9!}-\cdots$: es $\frac1{9!}$</x-p><x-r>$\dfrac{2\pi i}{9!}$. Y con $z^9$ abajo daría 0, porque el seno no tiene $z^8$.</x-r></x-ej>
<x-lab id="r"></x-lab>
<h2>Lo que implica esta fórmula</h2>
<ul><li><b>Infinitas derivadas gratis.</b> Si $f$ tiene una derivada compleja en una región, las tiene todas. En los reales eso es falso.</li>
<li><b>Desigualdad de Cauchy</b> (diap. 96): si $|f|\le M$ en el círculo de radio $r$, entonces $|f^{(n)}(z_0)|\le\dfrac{n!M}{r^n}$. Es la cota $ML$ aplicada a la fórmula.</li>
<li><b>Liouville</b> (diap. 97): una función entera y acotada es constante. Con $n=1$: $|f'(z_0)|\le\frac Mr$, y como $r$ puede ser tan grande como quieras, $f'=0$.</li></ul>
<x-si q="¿Cómo ayuda Liouville a demostrar que todo polinomio tiene raíces?"><p>Si $p(z)$ nunca fuera 0, $\frac1{p(z)}$ sería entera. Como $|p|\to\infty$, también sería acotada. Entonces sería constante, y $p$ también. Contradicción: $p$ tiene al menos una raíz.</p></x-si>
<x-si q="¿Qué pasa con $\oint\frac{f(z)}{(z-z_0)^2}dz$ si $f'(z_0)=0$?"><p>Da 0, aunque haya un punto malo adentro. Por ejemplo $\oint\frac{\cos z}{z^2}dz=0$.</p></x-si>
<x-gen ids="fderiv"></x-gen>`,
  quiz: [
    { q: '$\\oint_{|z|=1}\\dfrac{e^{3z}}{z^3}dz$', o: ['$9\\pi i$', '$18\\pi i$', '$27\\pi i$', '$3\\pi i$'], c: 0, e: '$f\'\'(0)=9$ y $\\frac{2\\pi i}{2}\\cdot9=9\\pi i$.', p: 'Dos derivadas, entre 2!.' },
    { q: '¿Cuánto sale de factor en $(3z-6)^2$?', o: ['9, y queda $(z-2)^2$', '3, y queda $(z-2)^2$', '6', '9, y queda $(z-6)^2$'], c: 0, e: '$(3(z-2))^2=9(z-2)^2$.', p: 'Eleva también el coeficiente.' },
    { q: '$\\oint_{|z|=1}\\dfrac{\\cos z}{z^6}dz$', o: ['$0$', '$\\dfrac{2\\pi i}{5!}$', '$-\\dfrac{2\\pi i}{5!}$', '$\\dfrac{2\\pi i}{6!}$'], c: 0, e: 'Se necesita el coeficiente de $z^5$ en el coseno, que no tiene potencias impares.', p: 'Usa la serie.' },
    { q: '$\\oint_{|z|=2}\\dfrac{z^2+1}{(z-1)^2}dz$', o: ['$4\\pi i$', '$2\\pi i$', '$8\\pi i$', '$0$'], c: 0, e: '$f\'(1)=2$.', p: 'Una derivada.' }]
});
