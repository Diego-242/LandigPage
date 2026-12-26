'use strict';
GEN.radio = () => { const L = [() => { const a = azar(2, 9); return [`\\sum\\frac{z^n}{${a}^n}`, a, `$\\left|\\frac z{${a}}\\right|<1$`]; }, () => { const a = azar(2, 9); return [`\\sum ${a}^nz^n`, 1 / a, `$|${a}z|<1$`]; }, () => { const [x, y, r] = elige([[3, 4, 5], [6, 8, 10], [5, 12, 13]]); return [`\\sum\\frac{(z-i)^n}{(${x}+${y}i)^n}`, r, `$|${x}+${y}i|=${r}$. El centro no influye en $R$`]; }, () => { const a = azar(2, 6); return [`\\sum n^2\\frac{z^n}{${a}^n}`, a, `el $n^2$ no cambia el radio, porque $\\frac{(n+1)^2}{n^2}\\to1$`]; }, () => { const a = azar(2, 6); return [`\\sum\\frac{z^{2n}}{${a * a}^n}`, a, `$|z|^2<${a * a}$, así que $|z|<${a}$. Ojo con el $2n$`]; }], q = elige(L)(); return { q: `¿Cuál es el radio de convergencia de $\\displaystyle ${q[0]}$?`, v: q[1], s: `${q[2]}. $R=${num(q[1])}$` }; };
GEN.radiosing = () => { const L = [['\\dfrac1{z-3}', [[3, 0]]], ['\\dfrac{1}{z^2+4}', [[0, 2], [0, -2]]], ['\\dfrac{z}{(z-1)(z+4i)}', [[1, 0], [0, -4]]], ['\\tan z', [[PI / 2, 0], [-PI / 2, 0]]], ['\\dfrac{e^z}{z+5}', [[-5, 0]]]], q = elige(L), z0 = elige([[0, 0], [1, 1], [0, 1], [2, 0], [-1, 0]]), D = q[1].map(s => C.abs(C.sub(s, z0))), r = Math.min(...D); if (r < 1e-9) return GEN.radiosing(); return { q: `Radio de convergencia de la serie de Taylor de $${q[0]}$ con centro en $z_0=${cn(z0)}$.`, v: r, s: `Distancia de $z_0$ a cada singularidad: ${q[1].map((s, i) => `a $${cn(s, 2)}$ hay $${num(D[i])}$`).join(', ')}. La menor es $R=${num(r)}$.` }; };
GEN.coeft = () => { const n = azar(2, 5), k = azarN(-3, 3), L = [[`e^{${k}z}`, k ** n / FACT[n], `\\frac{(${k})^{${n}}}{${n}!}`], [`\\frac{1}{1-${k < 0 ? '(' + k + ')' : k}z}`, k ** n, `(${k})^{${n}}`], [`z\\,e^{${k}z}`, k ** (n - 1) / FACT[n - 1], `\\frac{(${k})^{${n - 1}}}{${n - 1}!}`]], q = elige(L); return { q: `¿Cuál es el coeficiente de $z^{${n}}$ en la serie de Maclaurin de $${q[0]}$?`, v: q[1], s: `$${q[2]}=${num(q[1], 5)}$. No hace falta derivar: sustituye en una serie conocida.` }; };
CAP({
  id: 'taylor', parte: 3, t: 'Series de potencias y Taylor', sub: 'Un polinomio infinito que imita a la función', dia: '116–143', fase: ['1/(1+z^2)', 2.2],
  labs: { ta: { k: 'taylor' }, ge: { k: 'geo' } },
  h: String.raw`
<x-idea>Toda función analítica es un polinomio de grado infinito, dentro de un disco. El disco crece hasta chocar con el primer punto malo.</x-idea>
<h2>Series de potencias</h2>
$$\sum_{n=0}^{\infty}a_n(z-z_0)^n=a_0+a_1(z-z_0)+a_2(z-z_0)^2+\cdots$$
<ul><li>$z_0$ es el <b>centro</b>.</li><li>$a_0,a_1,\dots$ son los <b>coeficientes</b>, números fijos.</li><li>$z$ es la variable. Para algunos $z$ la suma converge y para otros no.</li></ul>
<p>La pregunta es: ¿para cuáles $z$? La respuesta es muy ordenada: siempre un <b>disco</b> con centro $z_0$.</p>
<x-def t="Teorema 4.11" s="120">Si converge en un punto $z_1$, converge (absolutamente) en todos los que están más cerca del centro. Si diverge en $z_2$, diverge en todos los que están más lejos.</x-def>
<p>Es como la señal de una antena: si llega a 5 km, llega a todo lo que esté a menos de 5 km. La distancia límite es el <b>radio de convergencia</b> $R$.</p>
<table><thead><tr><th>Serie</th><th>Razón</th><th>$R$</th><th>Converge en</th></tr></thead><tbody>
<tr><td>$\sum z^n$</td><td>$|z|$</td><td>1</td><td>$|z|<1$</td></tr>
<tr><td>$\sum\frac{z^n}{n!}$</td><td>$\frac{|z|}{n+1}\to0$</td><td>$\infty$</td><td>todo el plano</td></tr>
<tr><td>$\sum n!\,z^n$</td><td>$(n+1)|z|\to\infty$</td><td>0</td><td>sólo $z=0$ (inútil)</td></tr></tbody></table>
<p>Para calcular $R$ usa la prueba de la razón con el término completo, y despeja $|z-z_0|$. En la práctica: $R=\lim\left|\dfrac{a_n}{a_{n+1}}\right|$, si el límite existe.</p>
<h3>¿Y justo en el borde?</h3>
<p>En $|z-z_0|=R$ puede pasar cualquier cosa (diap. 123). Las tres tienen $R=1$:</p>
<ul><li>$\sum\frac{z^n}{n^2}$ converge en todo el borde.</li><li>$\sum\frac{z^n}n$ converge en $z=-1$ y diverge en $z=1$.</li><li>$\sum z^n$ diverge en todo el borde.</li></ul>
<x-mal m="$R=\lim\left|\frac{a_{n+1}}{a_n}\right|$" b="$R=\lim\left|\frac{a_n}{a_{n+1}}\right|$">Está al revés de la prueba de la razón. Comprueba con $\sum2^nz^n$: converge si $|z|<\frac12$, y $\frac{a_n}{a_{n+1}}=\frac12$.</x-mal>
<h2>Son funciones muy bien portadas</h2>
<p>Dentro de su disco, una serie de potencias se trata como un polinomio:</p>
<ul><li>Se <b>suman</b> y se <b>multiplican</b> término a término (en el disco más pequeño de los dos).</li><li>Se <b>derivan</b> término a término: $\left(\sum a_nz^n\right)'=\sum na_nz^{n-1}$, con el <b>mismo</b> $R$.</li><li>Se <b>integran</b> término a término: $\sum\frac{a_n}{n+1}z^{n+1}$, con el mismo $R$.</li></ul>
<p>Por eso su suma siempre es una función analítica. Y además la serie es única: si dos series con el mismo centro dan la misma función, tienen los mismos coeficientes. No importa por qué camino la encontraste.</p>
<x-ej t="Usar la derivada para encontrar $R$" s="126">¿Radio de $\displaystyle\sum_{n=2}^\infty\binom n2z^n=z^2+3z^3+6z^4+\cdots$?
<x-p>Deriva dos veces la geométrica: $\left(\sum z^n\right)''=\sum n(n-1)z^{n-2}$</x-p>
<x-p>Multiplica por $\frac{z^2}2$: $\;\sum\frac{n(n-1)}2z^n=\sum\binom n2z^n$. ¡Es la nuestra!</x-p>
<x-r>Derivar no cambia el radio: $R=1$, igual que la geométrica.</x-r></x-ej>
<h2>Serie de Taylor</h2>
<x-def t="Teorema 4.15 (Taylor)" s="132">Si $f$ es analítica en $z_0$, tiene exactamente una serie de potencias con ese centro: $$f(z)=\sum_{n=0}^\infty a_n(z-z_0)^n,\qquad a_n=\frac{f^{(n)}(z_0)}{n!}=\frac1{2\pi i}\oint_C\frac{f(z^*)}{(z^*-z_0)^{n+1}}\,dz^*$$ y vale en el mayor disco abierto donde $f$ es analítica.</x-def>
<p>Con centro $z_0=0$ se llama <b>serie de Maclaurin</b>.</p>
<x-ej t="¿Por qué es cierto? La idea" s="133, 134">
<x-p>La fórmula de Cauchy da $f(z)=\frac1{2\pi i}\oint\frac{f(z^*)}{z^*-z}dz^*$</x-p>
<x-p>Escribe $\dfrac1{z^*-z}=\dfrac1{(z^*-z_0)\left(1-\frac{z-z_0}{z^*-z_0}\right)}$ y ábrelo como geométrica con $q=\frac{z-z_0}{z^*-z_0}$<small>Como $z$ está dentro del círculo y $z^*$ sobre él, $|q|<1$. Siempre es la geométrica.</small></x-p>
<x-p>Integra término a término. Cada integral es la fórmula de una derivada: aparecen $\frac{f^{(n)}(z_0)}{n!}$</x-p>
<x-r>Lo que sobra, $R_n$, se acota por $\widetilde M\left|\frac{z-z_0}r\right|^{n+1}\to0$.</x-r></x-ej>
<h3>El radio se lee en el dibujo</h3>
<p><b>$R$ es la distancia del centro a la singularidad más cercana.</b> No hay que calcular ningún límite. Es la manera más rápida, y la que más preguntan.</p>
<x-lab id="ta"></x-lab>
<x-si q="¿Por qué $\frac1{1+x^2}$ tiene $R=1$ si es perfecta en toda la recta real?"><p>Porque la recta es sólo una rebanada del plano. En $z=\pm i$ la función explota, y están a distancia 1 del origen. El disco no puede tragarse esos puntos. En cálculo real parecía un misterio; aquí se ve.</p></x-si>
<x-ojo s="135">Dice que la serie de $\Ln z$ con centro $z_0=-1+i$ tiene $R=2$. Lo correcto es $R=\sqrt2\approx1.414$: es la distancia de $-1+i$ al origen, que es la verdadera singularidad. La idea de la diapositiva sí es cierta: el radio ($\sqrt2$) es mayor que la distancia al corte (1), porque el corte es una línea que elegimos nosotros y no un punto malo de verdad. Se comprueba con los coeficientes: $a_n=\frac{(-1)^{n+1}}{n\,z_0^n}$, y $\left|\frac{a_n}{a_{n+1}}\right|\to|z_0|=\sqrt2$.</x-ojo>
<h2>Las series que hay que saberse</h2>
<table><thead><tr><th>Función</th><th>Serie</th><th>Vale en</th></tr></thead><tbody>
<tr><td>$\dfrac1{1-z}$</td><td>$1+z+z^2+z^3+\cdots$</td><td>$|z|<1$</td></tr>
<tr><td>$e^z$</td><td>$1+z+\dfrac{z^2}{2!}+\dfrac{z^3}{3!}+\cdots$</td><td>todo $z$</td></tr>
<tr><td>$\cos z$</td><td>$1-\dfrac{z^2}{2!}+\dfrac{z^4}{4!}-\cdots$</td><td>todo $z$</td></tr>
<tr><td>$\sin z$</td><td>$z-\dfrac{z^3}{3!}+\dfrac{z^5}{5!}-\cdots$</td><td>todo $z$</td></tr>
<tr><td>$\cosh z$</td><td>$1+\dfrac{z^2}{2!}+\dfrac{z^4}{4!}+\cdots$</td><td>todo $z$</td></tr>
<tr><td>$\sinh z$</td><td>$z+\dfrac{z^3}{3!}+\dfrac{z^5}{5!}+\cdots$</td><td>todo $z$</td></tr>
<tr><td>$\Ln(1+z)$</td><td>$z-\dfrac{z^2}2+\dfrac{z^3}3-\cdots$</td><td>$|z|<1$</td></tr>
<tr><td>$\Ln\dfrac{1+z}{1-z}$</td><td>$2\left(z+\dfrac{z^3}3+\dfrac{z^5}5+\cdots\right)$</td><td>$|z|<1$</td></tr>
<tr><td>$\tan^{-1}z$</td><td>$z-\dfrac{z^3}3+\dfrac{z^5}5-\cdots$</td><td>$|z|<1$</td></tr></tbody></table>
<p>Para recordar: el coseno es par (sólo potencias pares), el seno es impar. Las hiperbólicas son iguales pero sin alternar signos.</p>
<h2>Métodos prácticos: casi nunca se deriva</h2>
<p>Calcular $f^{(n)}$ a mano es horrible. En lugar de eso se disfraza la función de una conocida. Por la unicidad, el resultado es el mismo.</p>
<x-ej t="Sustitución: $\frac1{1+z^2}$" s="140">
<x-p>$\dfrac1{1+z^2}=\dfrac1{1-(-z^2)}$: es la geométrica con $q=-z^2$</x-p>
<x-r>$1-z^2+z^4-z^6+\cdots$, para $|z^2|<1$, o sea $|z|<1$.</x-r></x-ej>
<x-ej t="Integración: $\tan^{-1}z$" s="140">
<x-p>Su derivada es $\frac1{1+z^2}$, que ya tenemos.</x-p>
<x-p>Integra término a término, con constante 0 porque $\tan^{-1}0=0$.</x-p>
<x-r>$z-\dfrac{z^3}3+\dfrac{z^5}5-\cdots$, con el mismo $R=1$.</x-r></x-ej>
<x-ej t="El truco del centro: $\frac1{c-z}$ alrededor de $z_0$" s="141">
<x-p>Suma y resta $z_0$ abajo: $\dfrac1{c-z}=\dfrac1{(c-z_0)-(z-z_0)}$<small>Queremos que aparezca $z-z_0$, porque las potencias son de eso.</small></x-p>
<x-p>Saca factor $(c-z_0)$: $\dfrac1{c-z_0}\cdot\dfrac1{1-\frac{z-z_0}{c-z_0}}$</x-p>
<x-r>$\displaystyle\sum_{n=0}^\infty\frac{(z-z_0)^n}{(c-z_0)^{n+1}}$, para $|z-z_0|<|c-z_0|$.</x-r></x-ej>
<x-lab id="ge"></x-lab>
<x-ej t="Fracciones parciales y binomial" s="142, 143">$f(z)=\dfrac{2z^2+9z+5}{z^3+z^2-8z-12}$ con centro $z_0=1$.
<x-p>Factoriza abajo: $(z+2)^2(z-3)$. Fracciones parciales: $\;f=\dfrac1{(z+2)^2}+\dfrac2{z-3}$</x-p>
<x-p>Escribe todo con $z-1$: $\;z+2=3+(z-1)$ y $z-3=-2+(z-1)$</x-p>
<x-p>Saca factores: $\;f=\dfrac19\cdot\dfrac1{\left[1+\frac13(z-1)\right]^2}-\dfrac1{1-\frac12(z-1)}$</x-p>
<x-p>El segundo es geométrica. El primero es la serie binomial $\frac1{(1+q)^2}=\sum(-1)^n(n+1)q^n$<small>También sale derivando $\frac{-1}{1+q}$.</small></x-p>
<x-r>$$f=\sum_{n=0}^\infty\left[\frac{(-1)^n(n+1)}{3^{n+2}}-\frac1{2^n}\right](z-1)^n=-\frac89-\frac{31}{54}(z-1)-\frac{23}{108}(z-1)^2-\cdots$$ Vale en $|z-1|<2$: de 1 a $-2$ hay 3, y de 1 a $3$ hay 2. Manda el más cercano.</x-r></x-ej>
<h2>Preguntas para pensar</h2>
<x-si q="¿Cuánto vale $f^{(10)}(0)$ si $f=\frac1{1+z^2}$?"><p>El coeficiente de $z^{10}$ es $-1$ (los signos van $+,-,+,\dots$ y $z^{10}$ es el sexto). Entonces $f^{(10)}(0)=10!\cdot(-1)=-3628800$. Sin derivar ni una vez.</p></x-si>
<x-si q="¿Puedo usar la serie de $\frac1{1-z}$ en $z=2$?"><p>No: daría $1+2+4+8+\cdots$, que diverge, aunque la función vale $-1$ ahí. La función existe; la que no llega es la serie. Para $z=2$ se cambia de centro o se usa Laurent.</p></x-si>
<x-si q="¿Cuántos términos necesito para tener buena precisión?"><p>Depende de $\frac{|z-z_0|}R$. Si es 0.1, cada término da un decimal más. Si es 0.9, necesitas unos 22 términos por decimal. Cerca del borde es desesperante.</p></x-si>
<x-gen ids="radio,radiosing,coeft"></x-gen>`,
  quiz: [
    { q: 'Radio de convergencia de $\\sum\\frac{(z-2)^n}{5^n}$', o: ['$5$', '$\\frac15$', '$2$', '$7$'], c: 0, e: '$\\left|\\frac{z-2}5\\right|<1$. El centro es 2 y el radio 5.', p: 'Pide que $|q|<1$.' },
    { q: 'La serie de Taylor de $\\frac{1}{z}$ con centro $3+4i$ tiene radio…', o: ['$5$', '$3$', '$4$', '$1$'], c: 0, e: 'La singularidad está en 0, a distancia $|3+4i|=5$.', p: '¿A qué distancia está el punto malo?' },
    { q: 'Una serie $\\sum a_nz^n$ converge en $z=3i$. ¿Qué pasa en $z=2$?', o: ['Converge', 'Diverge', 'No se sabe', 'Depende de los $a_n$'], c: 0, e: '$|2|<|3i|$: está más cerca del centro.', p: 'Teorema 4.11.' },
    { q: '¿Y en $z=-3$, si converge en $z=3i$?', o: ['No se sabe', 'Converge', 'Diverge', 'Converge absolutamente'], c: 0, e: 'Está a la misma distancia. Puede ser el borde, y ahí pasa cualquier cosa.', p: 'Compara las distancias con cuidado.' },
    { q: '¿Cuál es la serie de $z^2e^{-z}$?', o: ['$z^2-z^3+\\frac{z^4}{2!}-\\cdots$', '$1-z+\\frac{z^2}{2!}-\\cdots$', '$z^2+z^3+\\frac{z^4}{2!}+\\cdots$', '$z^2-\\frac{z^3}{3!}+\\cdots$'], c: 0, e: 'Cambia $z$ por $-z$ en $e^z$ y multiplica todo por $z^2$.', p: 'Primero $e^{-z}$, después multiplica.' }]
});
