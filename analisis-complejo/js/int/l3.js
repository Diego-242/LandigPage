'use strict';
CAP({
  id: 'residuo', parte: 2, t: 'Calcular un residuo', sub: 'Cinco maneras, y cuándo conviene cada una', dia: '153–156, 168–173', fase: ['sin(z)/z^4', 2.2],
  labs: { cl: { k: 'clasifica' } },
  h: String.raw`
<x-idea>Al dar una vuelta alrededor de un punto malo, casi toda la función se cancela. Lo único que queda es un número: el residuo.</x-idea>
<h2>De dónde sale</h2>
<p>Cerca de un punto malo, $f$ se puede escribir con potencias positivas y negativas (serie de Laurent):</p>
$$f(z)=\cdots+\frac{b_3}{(z-z_0)^3}+\frac{b_2}{(z-z_0)^2}+\frac{\cw{b_1}}{z-z_0}+a_0+a_1(z-z_0)+\cdots$$
<p>Integra término a término en un circulito. Ya sabes que $\oint(z-z_0)^mdz$ da 0 para todo $m$, menos $m=-1$. Sobrevive uno:</p>
$$\oint f\,dz=2\pi i\,\cw{b_1}\qquad\Res_{z=z_0}f=\cw{b_1}$$
<h2>Primero, ¿qué clase de punto es?</h2>
<table><thead><tr><th>Clase</th><th>Potencias negativas</th><th>Cómo se reconoce</th><th>Ejemplo en 0</th></tr></thead><tbody>
<tr><td>Removible</td><td>ninguna</td><td>arriba se anula tanto o más que abajo</td><td>$\frac{\sin z}z$. Residuo 0</td></tr>
<tr><td>Polo simple</td><td>sólo $\frac{b_1}{z-z_0}$</td><td>abajo se anula una vez más que arriba</td><td>$\frac{\cos z}z$</td></tr>
<tr><td>Polo de orden $m$</td><td>hasta $\frac{b_m}{(z-z_0)^m}$</td><td>abajo se anula $m$ veces más</td><td>$\frac{e^z}{z^3}$</td></tr>
<tr><td>Esencial</td><td>infinitas</td><td>$\frac1{z-z_0}$ dentro de una exponencial, seno…</td><td>$e^{1/z}$</td></tr></tbody></table>
<p><b>Orden = (cero de abajo) − (cero de arriba).</b> Para saber de qué orden es un cero, mira el primer término de su serie:</p>
<table><thead><tr><th>Función</th><th>Empieza en</th><th>Orden del cero en 0</th></tr></thead><tbody><tr><td>$\sin z,\ \tan z,\ e^z-1,\ \sinh z,\ \Ln(1+z)$</td><td>$z$</td><td>1</td></tr><tr><td>$1-\cos z,\ \cosh z-1$</td><td>$\frac{z^2}2$</td><td>2</td></tr><tr><td>$z-\sin z,\ \sinh z-z$</td><td>$\frac{z^3}6$</td><td>3</td></tr></tbody></table>
<h2>Vía 1. Tapar y evaluar</h2>
<p><b>Cuándo:</b> polo simple con el denominador factorizado.</p>
$$\Res_{z=z_0}f=\lim_{z\to z_0}(z-z_0)f(z)$$
<x-ej t="$\dfrac{9z+i}{z(z^2+1)}$ en $z=i$" s="172"><x-p>$z(z+i)(z-i)$. Tapa $(z-i)$: $\dfrac{9z+i}{z(z+i)}$</x-p><x-p>En $i$: $\dfrac{10i}{i\cdot2i}=\dfrac{10i}{-2}$</x-p><x-r>$-5i$</x-r></x-ej>
<h2>Vía 2. Arriba igual, abajo la derivada</h2>
<p><b>Cuándo:</b> polo simple con un denominador que no quieres factorizar.</p>
$$f=\frac pq,\ q(z_0)=0,\ q'(z_0)\ne0,\ p(z_0)\ne0\quad\Rightarrow\quad\Res_{z=z_0}f=\frac{p(z_0)}{q'(z_0)}$$
<x-ej t="$\dfrac{z}{z^4+4}$ en $z_0=1+i$"><x-p>Comprueba que es raíz: $(1+i)^4=(2i)^2=-4$ ✓</x-p><x-p>$\dfrac p{q'}=\dfrac z{4z^3}=\dfrac1{4z^2}$. $\;$En $1+i$: $\dfrac1{4\cdot2i}$</x-p><x-r>$\dfrac1{8i}=-\dfrac i8$</x-r></x-ej>
<x-ej t="$\cot z$ en $z=n\pi$"><x-p>$\cot z=\dfrac{\cos z}{\sin z}$, $\;q'=\cos z$</x-p><x-r>$\dfrac{\cos n\pi}{\cos n\pi}=1$, en <b>todos</b> sus polos.</x-r></x-ej>
<h2>Vía 3. Multiplicar, derivar, evaluar</h2>
<p><b>Cuándo:</b> polo de orden 2 o 3, y lo que queda es fácil de derivar.</p>
$$\Res_{z=z_0}f=\frac1{(m-1)!}\lim_{z\to z_0}\frac{d^{m-1}}{dz^{m-1}}\Big[(z-z_0)^mf(z)\Big]$$
<x-ej t="$\dfrac{50z}{(z+4)(z-1)^2}$ en $z=1$" s="173"><x-p>$m=2$. Quita $(z-1)^2$: $\dfrac{50z}{z+4}$</x-p><x-p>Derivada: $\dfrac{200}{(z+4)^2}$</x-p><x-r>$\dfrac{200}{25}=8$</x-r></x-ej>
<x-ej t="$\dfrac1{(z^2+1)^3}$ en $z=i$"><x-p>$m=3$. Quita $(z-i)^3$: $(z+i)^{-3}$</x-p><x-p>Dos derivadas: $(-3)(-4)(z+i)^{-5}=\dfrac{12}{(z+i)^5}$</x-p><x-p>En $i$: $(2i)^5=32i$. Divide entre $2!$</x-p><x-r>$\dfrac12\cdot\dfrac{12}{32i}=\dfrac3{16i}=-\dfrac{3i}{16}$</x-r></x-ej>
<x-mal m="Polo doble: evalúo $\frac{50z}{z+4}$ en 1 y sale 10" b="Falta derivar: sale 8">El 10 es $b_2$, el coeficiente de $\frac1{(z-1)^2}$. No aporta nada a la integral.</x-mal>
<h2>Vía 4. La serie</h2>
<p><b>Cuándo:</b> singularidad esencial, orden alto, o funciones cuya serie conoces. Muchas veces es la más rápida.</p>
<x-ej t="$\dfrac{\sin z}{z^4}$ en 0" s="171"><x-p>$\dfrac1{z^4}\left(z-\dfrac{z^3}6+\cdots\right)=\dfrac1{z^3}-\dfrac1{6z}+\cdots$</x-p><x-r>$-\dfrac16$</x-r></x-ej>
<x-ej t="$z^2\sin\dfrac1z$ en 0"><x-p>$\sin\frac1z=\dfrac1z-\dfrac1{6z^3}+\dfrac1{120z^5}-\cdots$</x-p><x-p>Por $z^2$: $\;z-\dfrac1{6z}+\cdots$</x-p><x-r>$-\dfrac16$. Es esencial: ninguna de las vías 1 a 3 sirve.</x-r></x-ej>
<x-ej t="$\dfrac1{z\,(e^z-1)}$ en 0"><x-p>$e^z-1=z\left(1+\dfrac z2+\dfrac{z^2}6+\cdots\right)$. Entonces $f=\dfrac1{z^2}\cdot\dfrac1{1+\frac z2+\cdots}$</x-p><x-p>Geométrica: $\dfrac1{1+q}=1-q+\cdots$, con $q=\frac z2+\cdots$. $\;f=\dfrac1{z^2}\left(1-\dfrac z2+\cdots\right)$</x-p><x-r>$-\dfrac12$. Derivando habrías necesitado L'Hôpital dos veces.</x-r></x-ej>
<h2>Vía 5. Por simetría</h2>
<p><b>Cuándo:</b> en $z=0$ y con funciones pares o impares.</p>
<p>Si $f$ es <b>par</b> ($f(-z)=f(z)$), su serie sólo tiene potencias pares, así que no hay $\frac1z$ y <b>el residuo en 0 es 0</b>. Ejemplos: $\frac{\cos z}{z^2}$, $\frac1{z\sin z}$, $\frac{z}{\sin^3 z}$. Un segundo de trabajo.</p>
<x-lab id="cl"></x-lab>
<x-ojo s="156">Dice que $\dfrac1{z^3-z^4}$ en $|z|>1$ tiene una «singularidad esencial aislada» en 0. No es correcto: esa serie vale lejos de 0. Para clasificar y para el residuo se usa sólo la serie pegada al punto, $0<|z|<1$. Es un <b>polo de orden 3</b> con residuo 1.</x-ojo>
<h2>Preguntas para pensar</h2>
<x-si q="¿Un residuo puede ser 0 en un polo?"><p>En un polo doble o mayor, sí: $\frac1{z^2}$. En uno simple, nunca: si $b_1=0$ no habría polo.</p></x-si>
<x-si q="¿Puedo usar $\frac{p}{q'}$ en un polo doble?"><p>No: $q'(z_0)=0$ y estarías dividiendo entre 0. Es la señal de que el polo no es simple.</p></x-si>
<x-si q="¿Qué pasa si arriba también se anula?"><p>El orden baja. $\frac{z-1}{(z-1)^2(z+3)}$ es en realidad $\frac1{(z-1)(z+3)}$: polo simple. Simplifica siempre primero.</p></x-si>
<x-si q="¿El residuo depende del radio del circulito?"><p>No, mientras no encierre otro punto malo. Compruébalo en el laboratorio con <code>1/(z(z-1))</code> y el radio.</p></x-si>
<x-gen ids="ressimple,resdoble"></x-gen>`,
  quiz: [
    { q: 'Residuo de $\\dfrac{e^z}{z^2+\\pi^2}$ en $z=\\pi i$', o: ['$\\dfrac{i}{2\\pi}$', '$-\\dfrac{i}{2\\pi}$', '$\\dfrac{1}{2\\pi i}$', '$-1$'], c: 0, e: '$\\frac{e^{\\pi i}}{2\\pi i}=\\frac{-1}{2\\pi i}=\\frac i{2\\pi}$.', p: '$e^{\\pi i}=-1$ y $\\frac1i=-i$.' },
    { q: '¿Qué vía conviene para $z^4e^{1/z}$ en 0?', o: ['La serie', 'Tapar', '$p/q\'$', 'Derivar 4 veces'], c: 0, e: 'Es esencial. $\\frac{z^4}{5!z^5}$: residuo $\\frac1{120}$.', p: '¿Es un polo?' },
    { q: 'Residuo de $\\dfrac{\\cos z}{z^4}$ en 0', o: ['$0$', '$\\dfrac1{24}$', '$-\\dfrac12$', '$1$'], c: 0, e: 'Es par: no tiene potencias impares.', p: '¿La función es par o impar?' },
    { q: 'Orden del polo de $\\dfrac{z^2}{(1-\\cos z)^2}$ en 0', o: ['2', '4', '3', '1'], c: 0, e: 'Abajo: cero de orden 4. Arriba: 2. Resta.', p: '$1-\\cos z$ tiene un cero doble.' },
    { q: 'Residuo de $\\tan z$ en $\\frac\\pi2$', o: ['$-1$', '$1$', '$0$', '$\\frac\\pi2$'], c: 0, e: '$\\frac{\\sin z}{-\\sin z}=-1$.', p: '$\\tan z=\\frac{\\sin z}{\\cos z}$, y usa $p/q\'$.' }]
});

CAP({
  id: 'teorema-residuo', parte: 2, t: 'El teorema del residuo', sub: 'La herramienta que las reúne a todas', dia: '174–177', fase: ['1/((z^2+1)(z-1))', 2.4],
  labs: { r: { k: 'resC', pre: [['$\\frac{4-3z}{z^2-z}$', { f: '(4-3z)/(z^2-z)', c: [0, 0], r: 2 }], ['$\\frac{\\tan z}{z^2-1}$', { f: 'tan(z)/(z^2-1)', c: [0, 0], r: 1.5 }], ['$\\frac1{z^4+1}$', { f: '1/(z^4+1)', c: [1, 0], r: 1 }], ['$\\cot z$, radio 4', { f: 'cot(z)', c: [0, 0], r: 4 }], ['$\\frac{e^{1/z}}{1-z}$', { f: 'e^(1/z)/(1-z)', c: [0, 0], r: .5 }], ['$\\frac{z^5}{z^6-1}$', { f: 'z^5/(z^6-1)', c: [0, 0], r: 2 }]] }, co: { k: 'contorno', v: { f: 'z e^(pi z)/(z^4-16)', P: [[1, 0], [.71, 2.12], [0, 3], [-.71, 2.12], [-1, 0], [-.71, -2.12], [0, -3], [.71, -2.12]] }, g_: { z: { s: 4 } }, t: 'La elipse de la diapositiva 177', d: '$9x^2+y^2=9$ encierra $\\pm2i$ pero no $\\pm2$. Estírala hasta atrapar los otros dos.', pre: null, retos: null } },
  h: String.raw`
<x-idea>Encuentra los puntos malos, tacha los de afuera, suma los residuos de los de adentro, multiplica por $2\pi i$.</x-idea>
<x-def t="Teorema 5.6" s="174">Si $f$ es analítica sobre $C$ y adentro, salvo en un número finito de puntos $z_1,\dots,z_k$: $$\oint_Cf(z)\,dz=2\pi i\sum_{j=1}^k\Res_{z=z_j}f$$</x-def>
<p>Es la deformación de contornos más la definición de residuo. No hay nada nuevo que demostrar. Y contiene a los anteriores:</p>
<ul><li>Ningún punto adentro: suma vacía, 0. Es <b>Cauchy</b>.</li><li>Uno, polo simple $\frac{f(z)}{z-z_0}$: el residuo es $f(z_0)$. Es la <b>fórmula de Cauchy</b>.</li><li>Uno, de orden $n+1$: el residuo es $\frac{f^{(n)}(z_0)}{n!}$. Es la <b>fórmula para derivadas</b>.</li></ul>
<p>Si sólo pudieras aprenderte un teorema de todo el tema, que sea este.</p>
<h2>Los ejemplos de las diapositivas</h2>
<x-ej t="$\displaystyle\oint\frac{4-3z}{z^2-z}dz$, cuatro casos" s="175"><x-p>Polos: 0 y 1, simples.</x-p><x-p>En 0: $\dfrac4{-1}=-4$. $\;$En 1: $\dfrac11=1$</x-p><x-r>Los dos: $-6\pi i$. Sólo 0: $-8\pi i$. Sólo 1: $2\pi i$. Ninguno: 0.</x-r></x-ej>
<x-ej t="$\displaystyle\oint_{|z|=3/2}\frac{\tan z}{z^2-1}dz$" s="176"><x-p>$\pm\frac\pi2$ están afuera ($1.571>1.5$). Adentro: $\pm1$.</x-p><x-p>$\dfrac p{q'}=\dfrac{\tan z}{2z}$: en 1 y en $-1$ da $\dfrac{\tan1}2$</x-p><x-r>$2\pi i\tan1\approx9.7855i$</x-r></x-ej>
<x-ej t="Polos y una esencial juntos" s="177">$\displaystyle\oint_C\left(\frac{z\,e^{\pi z}}{z^4-16}+z\,e^{\pi/z}\right)dz$, con $C$: $9x^2+y^2=9$.
<x-p>La elipse mide 1 en horizontal y 3 en vertical. $\pm2$ afuera, $\pm2i$ adentro, $0$ adentro.</x-p>
<x-p>$\dfrac{z\,e^{\pi z}}{4z^3}=\dfrac{e^{\pi z}}{4z^2}$. En $\pm2i$: $\dfrac1{4(-4)}=-\dfrac1{16}$ cada uno.</x-p>
<x-p>$z\,e^{\pi/z}=z+\pi+\dfrac{\pi^2}{2z}+\cdots$. Residuo $\dfrac{\pi^2}2$</x-p>
<x-r>$2\pi i\left(\dfrac{\pi^2}2-\dfrac18\right)\approx30.221i$</x-r></x-ej>
<x-lab id="co"></x-lab>
<h2>Más ejemplos, con las trampas de examen</h2>
<x-ej t="Trampa 1: polos que parecen estar y no están">$\displaystyle\oint_{|z|=2}\frac{z^2-1}{(z-1)(z^2+1)}dz$
<x-p>$z^2-1=(z-1)(z+1)$: se simplifica. Queda $\dfrac{z+1}{z^2+1}$. En 1 no hay polo.</x-p>
<x-p>En $i$: $\dfrac{i+1}{2i}$. En $-i$: $\dfrac{1-i}{-2i}$. Suma: $\dfrac{(1+i)-(1-i)}{2i}=1$</x-p><x-r>$2\pi i$</x-r></x-ej>
<x-ej t="Trampa 2: el seno escondido">$\displaystyle\oint_{|z|=4}\frac{dz}{z\sin z}$
<x-p>Ceros de abajo: $z=0$ <b>doble</b> (uno de $z$ y uno del seno), y $\pm\pi$ simples.</x-p>
<x-p>En 0 la función es par: residuo 0.</x-p>
<x-p>En $\pm\pi$: $\dfrac1{z\cos z}$ da $\dfrac1{\pi(-1)}$ y $\dfrac1{(-\pi)(-1)}$. Se cancelan.</x-p><x-r>$0$</x-r></x-ej>
<x-ej t="Trampa 3: esencial y polo a la vez">$\displaystyle\oint_{|z|=1/2}\frac{e^{1/z}}{1-z}dz$
<x-p>1 está afuera. En 0 hay una esencial. Multiplica dos series, válidas para $0<|z|<1$: $$\left(1+\frac1z+\frac1{2!z^2}+\cdots\right)\left(1+z+z^2+\cdots\right)$$</x-p>
<x-p>Para formar $\frac1z$: $\frac1z\cdot1$, $\frac1{2!z^2}\cdot z$, $\frac1{3!z^3}\cdot z^2$… La suma es $1+\frac1{2!}+\frac1{3!}+\cdots=e-1$</x-p><x-r>$2\pi i(e-1)$</x-r></x-ej>
<x-lab id="r"></x-lab>
<h2>Atajos</h2>
<h3>Todos los polos adentro</h3>
<p>Si $f$ es un cociente de polinomios y <b>todos</b> los polos están dentro de $C$, sólo importa cómo se ve $f$ de lejos:</p>
<ul><li>Si el grado de abajo gana por <b>2 o más</b>: la integral es <b>0</b>.</li><li>Si gana por <b>1</b>: es $2\pi i\cdot\dfrac{\text{coeficiente principal de arriba}}{\text{coeficiente principal de abajo}}$.</li><li>Si gana por menos, divide primero: el polinomio que sale no aporta nada, y aplicas la regla al resto.</li></ul>
<x-ej t="$\displaystyle\oint_{|z|=2}\frac{7z^5+z}{2z^6-1}dz$ sin buscar polos"><x-p>Los seis polos miden $\left(\frac12\right)^{1/6}\approx0.89<2$: todos adentro.</x-p><x-p>Diferencia de grados: 1. Coeficientes: $\frac72$</x-p><x-r>$2\pi i\cdot\frac72=7\pi i$</x-r></x-ej>
<p>¿Por qué? Agranda el círculo hasta el infinito. No cruzas más polos, así que nada cambia, y allá $f\approx\frac{7}{2z}$.</p>
<h3>Contar ceros y polos</h3>
<x-si q="¿Qué da $\oint\frac{f'(z)}{f(z)}dz$?"><p>$2\pi i\,(Z-P)$: ceros menos polos de $f$ dentro de $C$, contados con su orden. En cada cero de orden $n$, $\frac{f'}f$ tiene un polo simple con residuo $n$; en cada polo, $-n$. Se llama <b>principio del argumento</b>, y en control es el criterio de Nyquist.</p></x-si>
<x-si q="¿Y si la curva rodea un polo dos veces?"><p>Su residuo cuenta doble. En sentido horario, cuenta negativo.</p></x-si>
<x-si q="Me sale una integral cerrada con valor real. ¿Está mal?"><p>No tiene por qué. Si la suma de residuos es imaginaria, como $\frac1{2i}$, el resultado es real. Es justo lo que pasa en las integrales reales.</p></x-si>
<x-gen ids="teores,ressimple"></x-gen>`,
  quiz: [
    { q: '$\\oint_{|z|=3}\\dfrac{dz}{(z-1)(z-2)}$', o: ['$0$', '$2\\pi i$', '$-2\\pi i$', '$4\\pi i$'], c: 0, e: 'Residuos $-1$ y $1$. O el atajo: todos adentro y diferencia de grados 2.', p: 'Usa el atajo de los grados.' },
    { q: '$\\oint_{|z|=4}\\cot z\\,dz$', o: ['$6\\pi i$', '$2\\pi i$', '$4\\pi i$', '$0$'], c: 0, e: 'Adentro: $0,\\pm\\pi$. Cada uno con residuo 1.', p: '¿Cuántos múltiplos de $\\pi$ caben?' },
    { q: '¿Cuál es el <b>primer</b> paso siempre?', o: ['Encontrar las singularidades y ver cuáles quedan adentro', 'Hacer fracciones parciales', 'Parametrizar la curva', 'Derivar'], c: 0, e: 'Te ahorra calcular residuos que no cuentan.', p: '¿Para qué calcular un residuo de afuera?' },
    { q: '$\\oint_{|z|=1}\\dfrac{e^z-1}{z^2}dz$', o: ['$2\\pi i$', '$0$', '$\\pi i$', '$4\\pi i$'], c: 0, e: 'Arriba hay un cero simple: es un polo simple. $\\frac{z+z^2/2+\\cdots}{z^2}=\\frac1z+\\frac12+\\cdots$', p: 'Desarrolla el numerador.' },
    { q: '$\\oint_{|z|=9}\\dfrac{3z^2}{z^3+z+1}dz$', o: ['$6\\pi i$', '$2\\pi i$', '$0$', 'No se puede sin las raíces'], c: 0, e: 'Las raíces miden menos de 2. Diferencia de grados 1: $2\\pi i\\cdot3$.', p: 'Todos los polos están adentro.' }]
});
