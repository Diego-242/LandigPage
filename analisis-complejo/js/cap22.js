'use strict';
GEN.media = () => { const L = [() => { const a = azar(1, 9) * 10, b = azar(0, 9) * 10; return [`El borde del disco está a ${a}° en la mitad de arriba y a ${b}° en la de abajo. ¿Temperatura en el centro?`, (a + b) / 2, `Promedio del borde: $\\frac{${a}+${b}}2=${(a + b) / 2}$`]; }, () => { const a = azar(2, 9) * 10, t = elige([30, 60, 90, 120]); return [`Un arco de ${t}° del borde está a ${a} V y el resto a 0 V. ¿Potencial en el centro?`, a * t / 360, `$${a}\\cdot\\frac{${t}}{360}=${num(a * t / 360)}$ V`]; }, () => { const a = azar(1, 9), b = azarN(-5, 5); return [`En el borde de $|z|=1$, $\\varphi=${a}${sg(b)}\\cos\\alpha$. ¿Cuánto vale $\\varphi$ en el centro?`, a, `El coseno promedia 0. Queda $${a}$.`]; }], q = elige(L)(); return { q: q[0], v: q[1], s: q[2] }; };
GEN.fourier = () => { const n = azar(1, 3), A = azarN(-6, 6), c = azar(0, 5), r = elige([.5, .2]), f = elige(['\\cos', '\\sin']), [t, T, tc, ts] = elige([[0, '0', 1, 0], [PI / 2, '\\frac\\pi2', Math.cos(n * PI / 2), Math.sin(n * PI / 2)], [PI, '\\pi', Math.cos(n * PI), 0]]), v = c + A * r ** n * (f === '\\cos' ? tc : ts); return { q: `En $|z|=1$ el borde es $\\varphi=${c || ''}${c ? sg(A) : A}${f}(${n === 1 ? '' : n}\\alpha)$. ¿Cuánto vale $\\varphi$ en $r=${r},\\ \\theta=${T}$?`, v, s: `Cada término se multiplica por $r^n$: $\\varphi=${c || ''}${c ? sg(A) : A}\\,r^{${n}}${f}(${n === 1 ? '' : n}\\theta)$. Aquí $${r}^{${n}}=${num(r ** n, 4)}$ y queda $${num(v, 4)}$.` }; };
CAP({
  id: 'poisson', parte: 6, t: 'Fórmula integral de Poisson', sub: 'El borde de un disco decide todo lo de adentro', dia: '288–297', fase: ['(1+z)/(1-z)', 1.7],
  labs: { po: { k: 'poisson' } },
  h: String.raw`
<x-idea>Si conoces el voltaje en todo el borde de un disco, el voltaje en cualquier punto de adentro es un promedio de esos valores, donde pesan más los más cercanos.</x-idea>
<h2>La fórmula</h2>
$$\boxed{\varphi(r,\theta)=\frac1{2\pi}\int_0^{2\pi}\varphi(R,\alpha)\;\frac{R^2-r^2}{R^2-2Rr\cos(\theta-\alpha)+r^2}\;d\alpha}$$
<p>Se ve pesada, pero sólo dice: «recorre el borde con $\alpha$, toma el valor $\varphi(R,\alpha)$ que hay ahí, multiplícalo por un <b>peso</b>, y promedia».</p>
<ul><li>El denominador es la <b>distancia al cuadrado</b> entre tu punto y el punto del borde (ley de cosenos). Cerca, el peso es grande; lejos, pequeño.</li><li>El numerador lo ajusta para que los pesos promedien exactamente 1.</li></ul>
<p>Es como sentarte cerca de una fogata: sientes todo lo que te rodea, pero sobre todo lo que tienes más cerca.</p>
<x-lab id="po"></x-lab>
<h2>De dónde sale</h2>
<x-ej t="Deducción a partir de Cauchy" s="288–290">
<x-p>Fórmula de Cauchy con $z^*=Re^{i\alpha}$, $dz^*=iz^*d\alpha$: $$F(z)=\frac1{2\pi}\int_0^{2\pi}F(z^*)\frac{z^*}{z^*-z}\,d\alpha$$</x-p>
<x-p>Toma el punto reflejado $Z=\dfrac{R^2}{\overline z}$, que está <b>fuera</b> del disco. Para él, la misma integral da 0.<small>$|Z|=\frac{R^2}r>R$. Afuera no hay singularidad adentro.</small></x-p>
<x-p>Resta las dos. El valor de $F(z)$ no cambia, porque restas 0, pero el factor se vuelve <b>real</b>: $$\frac{z^*}{z^*-z}-\frac{\overline z}{\overline z-\overline{z^*}}=\frac{R^2-r^2}{|z^*-z|^2}$$</x-p>
<x-p>Como el factor es real, puedes tomar la parte real de los dos lados sin que se mezclen $\varphi$ y $\psi$.</x-p>
<x-r>Queda $\varphi$ de adentro en términos sólo de $\varphi$ del borde. La resta del punto reflejado es la que hace que $\psi$ no estorbe.</x-r></x-ej>
<x-si q="¿Qué da la fórmula en el centro?"><p>Con $r=0$ el peso es $\frac{R^2}{R^2}=1$ para todos. Entonces $\varphi(0)=\frac1{2\pi}\int_0^{2\pi}\varphi(R,\alpha)d\alpha$: el promedio exacto del borde.</p></x-si>
<h2>La versión en serie</h2>
<p>El mismo peso se puede abrir como serie geométrica (otra vez):</p>
$$\frac{R^2-r^2}{R^2-2Rr\cos(\theta-\alpha)+r^2}=\Re\frac{z^*+z}{z^*-z}=1+2\sum_{n=1}^\infty\left(\frac rR\right)^n\cos n(\theta-\alpha)$$
<p>Al meterla en la integral aparecen los coeficientes de Fourier del borde:</p>
$$\boxed{\varphi(r,\theta)=a_0+\sum_{n=1}^\infty\left(\frac rR\right)^n\left(a_n\cos n\theta+b_n\sin n\theta\right)}$$
$$a_0=\frac1{2\pi}\int_0^{2\pi}\varphi(R,\alpha)d\alpha\quad a_n=\frac1\pi\int_0^{2\pi}\varphi(R,\alpha)\cos n\alpha\,d\alpha\quad b_n=\frac1\pi\int_0^{2\pi}\varphi(R,\alpha)\sin n\alpha\,d\alpha$$
<p><b>Receta corta:</b> haz la serie de Fourier del borde y multiplica cada término $n$ por $\left(\frac rR\right)^n$. Nada más.</p>
<p>Ese factor cuenta una historia: los detalles finos ($n$ grande) se borran muy rápido al alejarse del borde. En el centro sólo queda $a_0$.</p>
<x-ej t="Ejemplo: borde en forma de V" s="296, 297">Disco $r<1$ con $\varphi(1,\alpha)=\dfrac{|\alpha|}\pi$, para $-\pi<\alpha<\pi$.
<x-p>Es una función par: todos los $b_n=0$.</x-p>
<x-p>$a_0$ es el promedio de una V que va de 0 a 1: $\frac12$</x-p>
<x-p>$a_n=\dfrac2\pi\displaystyle\int_0^\pi\frac\alpha\pi\cos n\alpha\,d\alpha=\frac2{\pi^2}\left[\frac{\alpha\sin n\alpha}n+\frac{\cos n\alpha}{n^2}\right]_0^\pi=\frac2{n^2\pi^2}(\cos n\pi-1)$<small>Integración por partes. El término con seno desaparece en 0 y en $\pi$.</small></x-p>
<x-p>Si $n$ es par, $\cos n\pi=1$ y $a_n=0$. Si es impar, $a_n=-\dfrac4{n^2\pi^2}$</x-p>
<x-r>$$\varphi(r,\theta)=\frac12-\frac4{\pi^2}\left[r\cos\theta+\frac{r^3}{3^2}\cos3\theta+\frac{r^5}{5^2}\cos5\theta+\cdots\right]$$</x-r></x-ej>
<x-ojo s="296 y 297">En la suma está escrito $\cos(n\alpha)$. Debe ser $\cos(n\theta)$: $\alpha$ recorre el borde y ya se integró; el punto donde evalúas tiene ángulo $\theta$. En la línea siguiente sí aparece bien.</x-ojo>
<h2>Preguntas para pensar</h2>
<x-si q="¿Puede haber un punto de adentro más caliente que todo el borde?"><p>No. Cada valor interior es un promedio con pesos positivos, y un promedio nunca supera al máximo. Es el <b>principio del máximo</b>. El punto más caliente y el más frío siempre están en la orilla.</p></x-si>
<x-si q="¿Qué pasa en un salto del borde, como de 0 V a 1 V?"><p>La fórmula sigue funcionando adentro, donde todo es suave. Justo en el punto del salto no hay un valor único: depende de por dónde llegues. Es lo que dice la última viñeta de la diapositiva 291.</p></x-si>
<x-si q="Si el borde es $\varphi=5+3\cos\alpha-2\sin4\alpha$, ¿tengo que integrar?"><p>No. Ya es una serie de Fourier. Con $R=1$: $\varphi=5+3r\cos\theta-2r^4\sin4\theta$. Reconocer esto te ahorra media hora.</p></x-si>
<x-si q="¿Y si la región no es un disco?"><p>Mapéala al disco (capítulo anterior), usa Poisson y regresa. Con eso, el teorema del mapeo de Riemann dice que en principio puedes resolver cualquier región sin agujeros.</p></x-si>
<x-gen ids="media,fourier"></x-gen>`,
  quiz: [
    { q: 'El borde vale $\\varphi=2+\\cos3\\alpha$ con $R=1$. ¿Cuánto vale en $r=\\frac12,\\ \\theta=0$?', o: ['$2.125$', '$2.5$', '$3$', '$2$'], c: 0, e: '$2+\\left(\\frac12\\right)^3=2.125$.', p: 'El término $n=3$ se multiplica por $r^3$.' },
    { q: 'El peso de Poisson es más grande para los puntos del borde que están…', o: ['más cerca de $z$', 'más lejos de $z$', 'en $\\alpha=0$', 'todos pesan igual'], c: 0, e: 'La distancia al cuadrado está en el denominador. Sólo en el centro pesan todos igual.', p: 'Mira el denominador.' },
    { q: 'El borde es $-1$ en la mitad izquierda y $1$ en la derecha. ¿Qué coeficientes son cero?', o: ['$a_0$ y todos los $b_n$', 'Todos los $a_n$', 'Sólo $a_0$', 'Ninguno'], c: 0, e: 'Es par respecto al eje real (sin senos) y su promedio es 0.', p: '¿Es par o impar? ¿Cuál es su promedio?' },
    { q: 'Una placa circular tiene el borde entre 20° y 80°. ¿Puede haber un punto interior a 85°?', o: ['No', 'Sí, cerca del centro', 'Sí, cerca del borde', 'Sólo si hay un salto'], c: 0, e: 'Principio del máximo.', p: 'Lo de adentro es un promedio.' }]
});
