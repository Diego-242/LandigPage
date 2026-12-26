'use strict';
GEN.trigr = () => { const [a, b, c] = elige([[5, 4, 3], [5, 3, 4], [2, 1, Math.sqrt(3)], [13, 5, 12], [13, 12, 5], [3, 1, Math.sqrt(8)], [10, 6, 8]]), s = elige([1, -1]); return { q: `Calcula $\\displaystyle\\int_0^{2\\pi}\\frac{d\\theta}{${a}${s > 0 ? '-' : '+'}${b === 1 ? '' : b}\\cos\\theta}$.`, v: TAU / c, s: `$\\dfrac{2\\pi}{\\sqrt{a^2-b^2}}=\\dfrac{2\\pi}{\\sqrt{${a * a}-${b * b}}}=${num(TAU / c, 4)}$. El signo de $b$ no importa: el coseno recorre los mismos valores.` }; };
GEN.impropia = () => { const k = azar(1, 4), L = [() => [`\\int_{-\\infty}^{\\infty}\\frac{dx}{x^2+${k * k}}`, PI / k, `Polo de arriba $${k === 1 ? '' : k}i$, residuo $\\frac1{${2 * k}i}$. $2\\pi i\\cdot\\frac1{${2 * k}i}=\\frac\\pi{${k}}$`], () => { const j = k + azar(1, 2); return [`\\int_{-\\infty}^{\\infty}\\frac{dx}{(x^2+${k * k})(x^2+${j * j})}`, PI / (k * j * (k + j)), `Residuos en $${k === 1 ? '' : k}i$ y $${j}i$: $\\frac1{${2 * k}i(${j * j - k * k})}$ y $\\frac1{${2 * j}i(${k * k - j * j})}$. Suma por $2\\pi i$: $\\frac{\\pi}{${k * j * (k + j)}}$`]; }, () => { const s = azar(1, 3); return [`\\int_{-\\infty}^{\\infty}\\frac{\\cos ${s === 1 ? '' : s}x}{x^2+${k * k}}dx`, PI / k * Math.exp(-k * s), `$\\frac\\pi ke^{-ks}$ con $k=${k}$, $s=${s}$: $\\frac\\pi{${k}}e^{-${k * s}}$`]; }, () => [`\\int_{0}^{\\infty}\\frac{dx}{x^2+${k * k}}`, PI / 2 / k, `Es la mitad de la integral completa, porque la función es par: $\\frac{\\pi}{${2 * k}}$`]], q = elige(L)(); return { q: `Calcula $\\displaystyle ${q[0]}$. Puedes escribir <code>pi/2</code> o <code>pi e^(-2)</code>.`, v: q[1], s: q[2] + ` $\\approx${num(q[1], 4)}$` }; };
CAP({
  id: 'integrales-reales', parte: 4, t: 'Integrales reales con residuos', sub: 'Salir al plano complejo para volver con la respuesta', dia: '178–195', fase: ['1/(1+z^4)', 1.9],
  labs: { tr: { k: 'trigreal' }, se: { k: 'semi' } },
  h: String.raw`
<x-idea>Hay integrales reales que con cálculo normal son una pesadilla. Con residuos se resuelven cerrando el camino y contando polos.</x-idea>
<h2>Tipo 1: seno y coseno en una vuelta</h2>
$$J=\int_0^{2\pi}F(\cos\theta,\sin\theta)\,d\theta$$
<p>Mientras $\theta$ va de 0 a $2\pi$, el punto $z=e^{i\theta}$ da una vuelta al círculo unitario. Entonces la integral real ya <b>era</b> una integral de contorno; sólo hay que cambiar el idioma:</p>
$$\cos\theta=\frac12\left(z+\frac1z\right)\qquad\sin\theta=\frac1{2i}\left(z-\frac1z\right)\qquad d\theta=\frac{dz}{iz}$$
<x-si q="¿De dónde sale $d\theta=\frac{dz}{iz}$?"><p>De derivar $z=e^{i\theta}$: $\frac{dz}{d\theta}=ie^{i\theta}=iz$. Despeja $d\theta$. No te lo aprendas: dedúcelo en dos segundos.</p></x-si>
<x-ej t="$\displaystyle\int_0^{2\pi}\frac{d\theta}{\sqrt2-\cos\theta}=2\pi$" s="179">
<x-p>Sustituye: $\displaystyle\oint\frac{dz/(iz)}{\sqrt2-\frac12\left(z+\frac1z\right)}$</x-p>
<x-p>Multiplica el denominador por $iz$: $\;i\sqrt2z-\frac i2z^2-\frac i2=-\frac i2\left(z^2-2\sqrt2z+1\right)$</x-p>
<x-p>Queda $\displaystyle-\frac2i\oint\frac{dz}{z^2-2\sqrt2z+1}$. Raíces: $z=\sqrt2\pm1$</x-p>
<x-p>$\sqrt2+1=2.41$ está afuera del círculo. $\sqrt2-1=0.41$ está adentro.</x-p>
<x-p>Residuo adentro: $\dfrac1{z-(\sqrt2+1)}\Big|_{\sqrt2-1}=-\dfrac12$</x-p>
<x-r>$-\dfrac2i\cdot2\pi i\cdot\left(-\dfrac12\right)=2\pi$</x-r></x-ej>
<x-lab id="tr"></x-lab>
<x-si q="¿Y con un numerador, como $\int_0^{2\pi}\frac{\sin^2\theta}{5-4\cos\theta}d\theta$?"><p>El mismo procedimiento. Al sustituir aparece un $z^2$ de más en el denominador, así que hay polos en $z=\frac12$ y también en $z=0$ (doble). La respuesta es $\frac\pi4$. No te olvides del polo en 0: es el error más común de este tipo.</p></x-si>

<h2>Tipo 2: de $-\infty$ a $\infty$</h2>
<h3>Primero, qué significa</h3>
<p>La integral impropia normal deja ir los dos extremos <b>por separado</b>. El <b>valor principal de Cauchy</b> los mueve <b>al mismo paso</b>:</p>
$$\pv\int_{-\infty}^\infty f(x)\,dx=\lim_{R\to\infty}\int_{-R}^Rf(x)\,dx$$
<p>No es lo mismo: $\int_{-\infty}^\infty x\,dx$ no existe, pero su valor principal es 0, porque lo de la izquierda cancela a lo de la derecha. Lo bueno: si la integral normal existe, las dos coinciden.</p>
<h3>El truco del semicírculo</h3>
<ol><li>El tramo de $-R$ a $R$ no es una curva cerrada. Ciérrala con un semicírculo $S$ por arriba.</li><li>El teorema del residuo da el total: $\int_{-R}^R+\int_S=2\pi i\sum\Res$, con los polos de <b>arriba</b>.</li><li>Haz $R\to\infty$. Si $f$ baja lo bastante rápido, la parte de $S$ tiende a 0.</li></ol>
$$\int_{-\infty}^\infty f(x)\,dx=2\pi i\sum_{\Im z>0}\Res f(z)$$
<x-def t="Condiciones" s="181">$f$ racional, sin polos en el eje real, y el grado del denominador al menos <b>2 más</b> que el del numerador.</x-def>
<p>¿Por qué 2? Porque entonces $|f|<\frac k{R^2}$ en el arco, que mide $\pi R$. Por $ML$: $\frac k{R^2}\cdot\pi R=\frac{k\pi}R\to0$. Con diferencia de sólo 1 quedaría $k\pi$, que no se va.</p>
<x-ojo s="181 y 182">Está escrito «grado del denominador $\ge2\times$ grado del numerador». Debe ser «al menos 2 unidades mayor» (grado $\ge$ grado $+2$). Con la regla de «el doble», $\frac{x}{x^2+1}$ pasaría, y su integral diverge; en cambio $\frac{x^4}{x^6+1}$ no pasaría, aunque sí converge. Lo mismo en las diapositivas 184 y 188.</x-ojo>
<x-ej t="$\displaystyle\int_0^\infty\frac{dx}{1+x^4}=\frac\pi{2\sqrt2}$" s="183">
<x-p>Polos: $z^4=-1$, es decir $e^{\pi i/4},e^{3\pi i/4}$ (arriba) y sus conjugados (abajo).</x-p>
<x-p>Residuo con $p/q'$: $\dfrac1{4z^3}$. Truco: como $z^4=-1$, $\dfrac1{4z^3}=\dfrac z{4z^4}=-\dfrac z4$</x-p>
<x-p>Suma: $-\frac14\left(e^{\pi i/4}+e^{3\pi i/4}\right)=-\frac14\cdot i\sqrt2$<small>Las partes reales se cancelan; las imaginarias suman $2\cdot\frac{\sqrt2}2$.</small></x-p>
<x-p>$\displaystyle\int_{-\infty}^\infty=2\pi i\cdot\left(-\frac{i\sqrt2}4\right)=\frac\pi{\sqrt2}$</x-p>
<x-r>La función es par, así que de 0 a $\infty$ es la mitad: $\dfrac\pi{2\sqrt2}\approx1.111$</x-r></x-ej>
<x-lab id="se"></x-lab>
<x-si q="¿Puedo cerrar por abajo?"><p>Sí, y da lo mismo. Pero entonces el recorrido es horario, y hay que poner $-2\pi i$ por los polos de abajo. Elige el lado con menos trabajo.</p></x-si>

<h2>Tipo 3: integrales de Fourier</h2>
$$\int_{-\infty}^\infty f(x)\cos sx\,dx\qquad\int_{-\infty}^\infty f(x)\sin sx\,dx\qquad(s>0)$$
<p>No uses $\cos sz$: hacia arriba crece como $e^{sy}$ y el arco no se apaga. Usa $e^{isz}$, cuyo tamaño es $e^{-sy}$ y se apaga solo. Al final, la parte real es la integral del coseno y la imaginaria la del seno.</p>
<x-ej t="$\displaystyle\int_{-\infty}^\infty\frac{\cos sx}{k^2+x^2}dx=\frac\pi ke^{-ks}$" s="185">
<x-p>Integra $\dfrac{e^{isz}}{k^2+z^2}$. Polo de arriba: $z=ik$.</x-p>
<x-p>Residuo: $\dfrac{e^{isz}}{2z}\Big|_{ik}=\dfrac{e^{-ks}}{2ik}$</x-p>
<x-p>$2\pi i\cdot\dfrac{e^{-ks}}{2ik}=\dfrac\pi ke^{-ks}$, que es real.</x-p>
<x-r>El coseno da $\frac\pi ke^{-ks}$ y el seno da 0 (era impar, tenía que ser).</x-r></x-ej>
<x-si q="¿Qué pasa si $s<0$?"><p>$e^{isz}$ crece hacia arriba. Cierra por abajo. O usa que el coseno es par: $\cos(-sx)=\cos sx$, así que la respuesta es $\frac\pi ke^{-k|s|}$.</p></x-si>

<h2>Tipo 4: polos sobre el eje real</h2>
<p>Si el camino choca con un polo, se rodea con un semicirculito de radio $r$ y se hace $r\to0$. El resultado es bonito: media vuelta, <b>medio residuo</b>.</p>
<x-def t="Teorema 5.7" s="187">Para un polo simple en $z=a$ real, el semicirculito antihorario $C_2$ cumple $\displaystyle\lim_{r\to0}\int_{C_2}f(z)\,dz=\pi i\,\underset{z=a}{\Res}f(z)$.</x-def>
<p>Al rodearlo por arriba se recorre en sentido horario, aporta $-\pi i\Res$, y al pasarlo al otro lado queda sumando:</p>
$$\pv\int_{-\infty}^\infty f(x)\,dx=2\pi i\sum_{\text{arriba}}\Res f+\pi i\sum_{\text{en el eje}}\Res f$$
<x-ej t="$\displaystyle\pv\int_{-\infty}^\infty\frac{dx}{(x^2-3x+2)(x^2+1)}=\frac\pi{10}$" s="189">
<x-p>Polos simples: $1$ y $2$ (en el eje), $i$ (arriba), $-i$ (abajo, no cuenta).</x-p>
<x-p>En 1: $\dfrac1{(1-2)(2)}=-\dfrac12$. $\;$ En 2: $\dfrac1{(1)(5)}=\dfrac15$</x-p>
<x-p>En $i$: $\dfrac1{(i^2-3i+2)(2i)}=\dfrac1{(1-3i)(2i)}=\dfrac1{6+2i}=\dfrac{3-i}{20}$</x-p>
<x-p>$2\pi i\cdot\dfrac{3-i}{20}+\pi i\left(-\dfrac12+\dfrac15\right)=\dfrac{3\pi i}{10}+\dfrac\pi{10}-\dfrac{3\pi i}{10}$</x-p>
<x-r>$\dfrac\pi{10}$. Las partes imaginarias se cancelan, como debe ser en una integral real. Si no se cancelan, hay un error.</x-r></x-ej>
<h2>La joya: $\displaystyle\int_0^\infty\frac{\sin x}x\,dx=\frac\pi2$</h2>
<p>Las diapositivas le dedican seis páginas. La estructura es esta:</p>
<x-ej t="Paso a paso" s="190–195">
<x-p>Usa $f(z)=\dfrac{e^{iz}}z$, que tiene un polo simple en 0. Contorno: eje real de $-R$ a $R$, semicirculito $C_2$ (radio $r$) para saltarse el 0, y arco grande $C_1$. Adentro no hay polos: total 0.</x-p>
<x-p>Junta los dos tramos rectos cambiando $x$ por $-x$ en el de la izquierda: $\;\displaystyle\int_r^R\frac{e^{ix}-e^{-ix}}xdx=2i\int_r^R\frac{\sin x}xdx$</x-p>
<x-p>Semicirculito, horario, residuo 1: aporta $-i\pi$</x-p>
<x-p>Arco grande: aquí $ML$ simple no alcanza, porque en los extremos $|e^{iz}|=1$. Se usa que $\sin\theta\ge\dfrac{2\theta}\pi$ en $[0,\frac\pi2]$ (la curva del seno está arriba de su cuerda): $$\int_0^\pi e^{-R\sin\theta}d\theta\le2\int_0^{\pi/2}e^{-2R\theta/\pi}d\theta=\frac\pi R\left(1-e^{-R}\right)\to0$$<small>Esta es la desigualdad de Jordan. También se usa en la transformada de Laplace.</small></x-p>
<x-p>Total: $2i\displaystyle\int_0^\infty\frac{\sin x}xdx-i\pi+0=0$</x-p>
<x-r>$\displaystyle\int_0^\infty\frac{\sin x}xdx=\frac\pi2$ y $\displaystyle\int_{-\infty}^\infty\frac{\sin x}xdx=\pi$. Además converge en el sentido normal, no sólo como valor principal.</x-r></x-ej>
<x-si q="¿Por qué no usar directamente $\frac{\sin z}z$, que ni siquiera tiene polo?"><p>Porque $\sin z$ explota en el arco: contiene $e^{-iz}$, que crece hacia arriba. El precio de usar $e^{iz}$ es que aparece un polo en 0, pero ese se controla con el semicirculito.</p></x-si>
<x-si q="¿Y $\int_{-\infty}^\infty\frac{\sin 5x}{x}dx$?"><p>También $\pi$. Con $u=5x$ el factor 5 se cancela. Para cualquier $s>0$ vale $\pi$; para $s<0$, $-\pi$; para $s=0$, 0. La función «signo» salió de una integral.</p></x-si>
<x-si q="¿Qué hago si el polo del eje es doble?"><p>El teorema 5.7 es sólo para polos simples. Con un polo doble el semicirculito normalmente explota: la integral $\int\frac{dx}{x^2}$ ni como valor principal existe. Con uno triple, como $\frac1{x^3}$, el valor principal puede existir por simetría (diap. 186).</p></x-si>
<x-gen ids="trigr,impropia"></x-gen>`,
  quiz: [
    { q: 'Para $\\int_{-\\infty}^\\infty\\frac{dx}{(x^2+1)(x^2+9)}$, ¿qué polos se usan?', o: ['$i$ y $3i$', '$\\pm i$ y $\\pm3i$', '$1$ y $3$', 'Sólo $i$'], c: 0, e: 'Sólo los del semiplano superior. Da $\\frac{\\pi}{12}$.', p: 'Cerramos por arriba.' },
    { q: '¿A cuál se le puede aplicar el truco del semicírculo sin más?', o: ['$\\dfrac{x^2}{x^4+1}$', '$\\dfrac{x^3}{x^4+1}$', '$\\dfrac{x}{x^2+1}$', '$\\dfrac{1}{x+i}$'], c: 0, e: 'Grados 2 y 4: diferencia de 2. En las demás es 1.', p: 'Resta los grados.' },
    { q: 'Para $\\int\\frac{\\cos 2x}{x^2+1}dx$, ¿qué función compleja integras?', o: ['$\\dfrac{e^{2iz}}{z^2+1}$', '$\\dfrac{\\cos2z}{z^2+1}$', '$\\dfrac{e^{-2iz}}{z^2+1}$', '$\\dfrac{\\sin2z}{z^2+1}$'], c: 0, e: '$|e^{2iz}|=e^{-2y}$ se apaga hacia arriba. Al final tomas la parte real: $\\pi e^{-2}$.', p: '¿Cuál se hace pequeña cuando $y\\to+\\infty$?' },
    { q: 'Un polo simple sobre el eje real aporta al valor principal…', o: ['$\\pi i\\operatorname{Res}$', '$2\\pi i\\operatorname{Res}$', '$0$', '$-\\pi i\\operatorname{Res}$'], c: 0, e: 'Media vuelta, medio residuo.', p: '¿Qué fracción de vuelta se le da?' },
    { q: 'Tu resultado para una integral real sale $\\frac\\pi3+2i$. ¿Qué concluyes?', o: ['Hay un error en algún residuo', 'La respuesta es $\\frac\\pi3$', 'La integral diverge', 'Está bien'], c: 0, e: 'Una función real integrada sobre los reales da un número real. No se vale borrar la parte imaginaria.', p: '¿Puede una suma de números reales dar algo con $i$?' }]
});
