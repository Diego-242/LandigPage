'use strict';
GEN.b1 = () => { const L = [() => { const k = azar(2, 6), s = k % 2 ? 0 : (-1) ** ((k - 2) / 2) / FACT[k - 1]; return [`\\frac{\\sin z}{z^{${k}}}`, s, `En $\\sin z$ se necesita el término $z^{${k - 1}}$${k % 2 ? ', y el seno no tiene potencias pares: es 0' : `, cuyo coeficiente es $${num(s, 5)}$`}`]; }, () => { const k = azar(1, 5); return [`\\frac{e^z}{z^{${k}}}`, 1 / FACT[k - 1], `En $e^z$ se necesita el término $z^{${k - 1}}$, con coeficiente $\\frac1{${k - 1}!}$`]; }, () => { const k = azar(0, 3); return [`z^{${k}}e^{1/z}`, 1 / FACT[k + 1], `$e^{1/z}=\\sum\\frac{1}{n!z^n}$. Al multiplicar por $z^{${k}}$, el que queda en $\\frac1z$ es $n=${k + 1}$: $\\frac1{${k + 1}!}$`]; }, () => { const a = azar(2, 5); return [`\\frac{1}{z^2(${a}-z)}`, 1 / a ** 2, `$\\frac1{${a}-z}=\\frac1{${a}}+\\frac z{${a * a}}+\\cdots$. Entre $z^2$: el término $\\frac1z$ tiene coeficiente $\\frac1{${a * a}}$ (cerca de 0)`]; }], q = elige(L)(); return { q: `Coeficiente de $\\frac1z$ en la serie de Laurent de $${q[0]}$ válida cerca de $z=0$.`, v: q[1], s: q[2] + '.' }; };
GEN.laurc = () => { const a = azar(2, 4), n = azar(1, 4), den = Math.random() < .5; return den ? { q: `En la región $|z|>${a}$, $\\dfrac1{z-${a}}=\\dfrac1z+\\cdots$ ¿Cuál es el coeficiente de $\\dfrac1{z^{${n + 1}}}$?`, v: a ** n, s: `$\\frac1{z-${a}}=\\frac1z\\cdot\\frac1{1-${a}/z}=\\sum\\frac{${a}^n}{z^{n+1}}$. Con $n=${n}$: $${a ** n}$.` } : { q: `En la región $|z|<${a}$, ¿cuál es el coeficiente de $z^{${n}}$ en $\\dfrac1{z-${a}}$?`, v: -1 / a ** (n + 1), s: `$\\frac1{z-${a}}=-\\frac1{${a}}\\cdot\\frac1{1-z/${a}}=-\\sum\\frac{z^n}{${a}^{n+1}}$. Con $n=${n}$: $-\\frac1{${a ** (n + 1)}}$.` }; };
CAP({
  id: 'laurent', parte: 4, t: 'Series de Laurent', sub: 'Taylor con potencias negativas, para anillos en vez de discos', dia: '145–152', fase: ['(-2z+3)/(z^2-3z+2)', 3, [1, 0]],
  labs: { la: { k: 'laurent' } },
  h: String.raw`
<x-idea>Taylor se detiene al llegar a un punto malo. Laurent lo rodea: permite potencias negativas y funciona en un anillo.</x-idea>
<h2>Por qué hace falta</h2>
<p>Quieres una serie de $\dfrac{e^z}z$ alrededor de $z=0$. Taylor no puede: la función no existe en 0. Pero la serie de $e^z$ dividida entre $z$ se ve perfectamente razonable:</p>
$$\frac{e^z}z=\frac1z+1+\frac z{2!}+\frac{z^2}{3!}+\cdots$$
<p>Lo único raro es ese $\frac1z$. Aceptarlo es toda la idea de Laurent.</p>
<x-def t="Teorema 5.1 (Laurent)" s="146">Si $f$ es analítica en la corona $r_2<|z-z_0|<r_1$: $$f(z)=\underbrace{\sum_{n=0}^\infty a_n(z-z_0)^n}_{\text{parte analítica}}+\underbrace{\sum_{n=1}^\infty\frac{b_n}{(z-z_0)^n}}_{\text{parte principal}}$$ con $a_n=\dfrac1{2\pi i}\displaystyle\oint_C\frac{f(z^*)}{(z^*-z_0)^{n+1}}dz^*$ y $b_n=\dfrac1{2\pi i}\displaystyle\oint_C(z^*-z_0)^{n-1}f(z^*)\,dz^*$.</x-def>
<p>También se escribe junta, $\sum_{n=-\infty}^{\infty}a_n(z-z_0)^n$, con $a_{-n}=b_n$. Fíjate en el caso $n=1$:</p>
$$b_1=\frac1{2\pi i}\oint_Cf(z^*)\,dz^*$$
<p>Es la integral de $f$, sin nada más. Si encuentras $b_1$ por otro camino, ¡ya integraste! Ese es el plan de los capítulos que siguen.</p>
<p>¿Por qué un anillo? La parte analítica converge <b>dentro</b> de un círculo. La parte principal es una serie en $\frac1{z-z_0}$, así que converge <b>fuera</b> de otro círculo. Las dos a la vez: entre los dos círculos.</p>
<h2>Una función, varias series</h2>
<p>Con Taylor había una sola serie por centro. Con Laurent hay <b>una por cada anillo</b>. Los anillos se dibujan así: círculos con centro en $z_0$ que pasen por cada singularidad. Entre círculo y círculo, una serie distinta.</p>
<h3>El truco de dos caras de la geométrica</h3>
<p>Todo se reduce a decidir qué factorizar en $\dfrac1{c-z}$ (con centro 0):</p>
<table><thead><tr><th>Si $|z|<|c|$</th><th>Si $|z|>|c|$</th></tr></thead><tbody><tr><td>Saca $c$: $\;\dfrac1c\cdot\dfrac1{1-z/c}=\displaystyle\sum_{n=0}^\infty\frac{z^n}{c^{n+1}}$</td><td>Saca $-z$: $\;-\dfrac1z\cdot\dfrac1{1-c/z}=-\displaystyle\sum_{n=0}^\infty\frac{c^n}{z^{n+1}}$</td></tr><tr><td>potencias positivas</td><td>potencias negativas</td></tr></tbody></table>
<p>Regla: <b>saca siempre el más grande</b>, para que la fracción que queda sea menor que 1.</p>
<x-ej t="Ejemplo 3: $\frac1{1-z}$ de las dos formas" s="149">
<x-p>$|z|<1$: $\;1+z+z^2+\cdots$</x-p>
<x-p>$|z|>1$: $\;\dfrac1{1-z}=\dfrac{-1}{z\left(1-\frac1z\right)}=-\dfrac1z-\dfrac1{z^2}-\dfrac1{z^3}-\cdots$</x-p>
<x-r>Pruébalo en $z=2$: $-\frac12-\frac14-\frac18-\cdots=-1$, y $\frac1{1-2}=-1$. La serie que antes fallaba ahora sí sirve.</x-r></x-ej>
<h2>Ejemplos resueltos</h2>
<x-ej t="Ejemplo 1: $z^{-5}\sin z$" s="148">
<x-p>$\sin z=z-\dfrac{z^3}{3!}+\dfrac{z^5}{5!}-\dfrac{z^7}{7!}+\cdots$</x-p>
<x-p>Resta 5 a cada exponente: $\;\dfrac1{z^4}-\dfrac1{6z^2}+\dfrac1{120}-\dfrac{z^2}{5040}+\cdots$</x-p>
<x-r>Vale para todo $z\ne0$. La parte principal es $\dfrac1{z^4}-\dfrac1{6z^2}$. No hay término $\frac1z$, así que $b_1=0$.</x-r></x-ej>
<x-ej t="Ejemplo 2: $z^2e^{1/z}$" s="149">
<x-p>En la serie de $e^w$ pon $w=\frac1z$: $\;1+\dfrac1z+\dfrac1{2!z^2}+\dfrac1{3!z^3}+\cdots$</x-p>
<x-p>Multiplica por $z^2$: $\;z^2+z+\dfrac12+\dfrac1{3!\,z}+\dfrac1{4!\,z^2}+\cdots$</x-p>
<x-r>Vale para $|z|>0$. La parte principal no termina nunca. $b_1=\frac16$.</x-r></x-ej>
<x-ej t="Ejemplo 4: $\dfrac1{z^3-z^4}$" s="150">
<x-p>Factoriza: $\dfrac1{z^3}\cdot\dfrac1{1-z}$. Singularidades: 0 y 1. Con centro 0 hay dos anillos.</x-p>
<x-p>$0<|z|<1$: $\;\dfrac1{z^3}(1+z+z^2+\cdots)=\dfrac1{z^3}+\dfrac1{z^2}+\dfrac1z+1+z+\cdots$</x-p>
<x-p>$|z|>1$: $\;\dfrac1{z^3}\left(-\dfrac1z-\dfrac1{z^2}-\cdots\right)=-\dfrac1{z^4}-\dfrac1{z^5}-\cdots$</x-p>
<x-r>En el primer anillo $b_1=1$; en el segundo, $b_1=0$. Misma función, coeficientes distintos.</x-r></x-ej>
<x-ej t="Ejemplo 5: todas las series de $\dfrac{-2z+3}{z^2-3z+2}$ con centro 0" s="151, 152">
<x-p>Fracciones parciales: $\;f=-\dfrac1{z-1}-\dfrac1{z-2}=\dfrac1{1-z}+\dfrac1{2-z}$. Singularidades en 1 y 2: tres regiones.</x-p>
<x-p>Región I, $|z|<1$: los dos con potencias positivas. $\;\displaystyle\sum\left(1+\frac1{2^{n+1}}\right)z^n$</x-p>
<x-p>Región II, $1<|z|<2$: el primero ya se pasó (negativas), el segundo no (positivas). $\;\displaystyle\sum\frac{z^n}{2^{n+1}}-\sum\frac1{z^{n+1}}$</x-p>
<x-p>Región III, $|z|>2$: los dos con negativas. $\;\displaystyle-\sum\frac{1+2^n}{z^{n+1}}$</x-p>
<x-r>En la región I no hay parte principal: es la serie de Taylor. Laurent incluye a Taylor como caso particular.</x-r></x-ej>
<x-lab id="la"></x-lab>
<h2>Preguntas para pensar</h2>
<x-si q="¿Y si me piden el centro en $z_0=1$ en vez de 0?"><p>Todo se reescribe con $t=z-1$. En el ejemplo 5: $f=-\dfrac1t-\dfrac1{t-1}=-\dfrac1t+\dfrac1{1-t}$. Para $0<|t|<1$: $-\dfrac1t+1+t+t^2+\cdots$ Ahora sólo hay dos anillos, porque una de las singularidades es el propio centro.</p></x-si>
<x-si q="¿Cuántas series de Laurent hay para $\frac1{(z-1)(z-2)(z-2i)}$ con centro 0?"><p>Tres. Las singularidades están a distancias 1, 2 y 2. Las dos últimas comparten círculo. Se cuentan <b>distancias distintas</b>, no singularidades: 2 círculos, 3 regiones.</p></x-si>
<x-si q="¿Qué serie uso para calcular el residuo?"><p>Siempre la del anillo pegado a la singularidad, $0<|z-z_0|<R$. Usar la de otro anillo es el error clásico: en el ejemplo 4 darías $b_1=0$ en vez de 1.</p></x-si>
<x-si q="¿Se puede hacer Laurent de $\ln z$ alrededor de 0?"><p>No. Hace falta que $f$ sea analítica en un anillo completo alrededor del 0, y el corte de rama atraviesa todos los anillos.</p></x-si>
<x-gen ids="b1,laurc"></x-gen>`,
  quiz: [
    { q: '¿Cuántos desarrollos de Laurent distintos con centro 0 tiene $\\dfrac1{z(z-3)}$?', o: ['2', '1', '3', 'Infinitos'], c: 0, e: '$0<|z|<3$ y $|z|>3$.', p: 'Dibuja círculos con centro 0 que pasen por las singularidades.' },
    { q: 'Para $|z|>4$, ¿cómo conviene escribir $\\dfrac1{z-4}$?', o: ['$\\dfrac1z\\cdot\\dfrac1{1-4/z}$', '$-\\dfrac14\\cdot\\dfrac1{1-z/4}$', '$\\dfrac1z-\\dfrac14$', '$\\dfrac14\\cdot\\dfrac1{z-1}$'], c: 0, e: 'Se saca el más grande, que es $z$. Queda $|4/z|<1$.', p: 'La fracción que queda debe ser menor que 1.' },
    { q: 'La serie de Laurent de $f$ en $0<|z-z_0|<1$ no tiene potencias negativas. Entonces…', o: ['en ese disco es una serie de Taylor', '$f=0$', 'hay un error', '$f$ tiene un polo'], c: 0, e: 'La parte principal vacía significa que no hay nada malo en $z_0$, o que se puede arreglar.', p: '¿Qué queda si quitas la parte principal?' },
    { q: '$\\oint_C f\\,dz$ alrededor de $z_0$ se lee directo de un coeficiente. ¿Cuál?', o: ['$b_1$', '$a_0$', '$a_1$', '$b_2$'], c: 0, e: '$\\oint f\\,dz=2\\pi i\\,b_1$: es el único término que sobrevive a la vuelta.', p: 'Recuerda $\\oint(z-z_0)^mdz$.' }]
});
