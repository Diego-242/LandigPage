'use strict';
GEN.placa = () => { const a = azar(0, 5) * 10, b = azar(6, 15) * 10, x = elige([-.5, 0, .5, .2, -.2]), v = (b - a) / 2 * x + (a + b) / 2; return { q: `Placas en $x=-1$ (a ${a} V) y $x=1$ (a ${b} V). ¿Qué potencial hay en $x=${x}$?`, v, s: `$\\varphi=\\frac{${b}-${a}}2x+\\frac{${b}+${a}}2=${(b - a) / 2}x+${(a + b) / 2}$. En $x=${x}$: $${num(v)}$ V.` }; };
GEN.coax = () => { const [r1, r2, r, f] = elige([[1, 4, 2, .5], [1, 8, 2, 1 / 3], [1, 8, 4, 2 / 3], [1, 9, 3, .5], [2, 18, 6, .5], [1, 16, 2, .25]]), V = azar(5, 20) * 12; return { q: `Cilindros coaxiales de radios ${r1} (a 0 V) y ${r2} (a ${V} V). ¿Qué potencial hay en $r=${r}$?`, v: V * f, s: `$\\varphi=${V}\\,\\dfrac{\\ln(${r}/${r1})}{\\ln(${r2}/${r1})}=${V}\\cdot${num(f)}=${num(V * f)}$ V.` }; };
GEN.angu = () => { const al = elige([60, 90, 120, 180]), V = azar(2, 12) * 10, t = elige([0, al / 4, -al / 4]), v = V / 2 + V * t / al; return { q: `Dos placas forman un ángulo de ${al}°: la de abajo ($\\theta=-${al / 2}°$) a 0 V y la de arriba ($\\theta=${al / 2}°$) a ${V} V. ¿Potencial en $\\theta=${t}°$?`, v, s: `Varía parejo con el ángulo: $\\frac{${V}}2+\\frac{${V}}{${al}}\\cdot${t}=${num(v)}$ V. No depende de $r$.` }; };
CAP({
  id: 'electrostatica', parte: 6, t: 'Campos electrostáticos', sub: 'Placas, cilindros, ángulos y cables', dia: '257–276', fase: ['ln((z-1)/(z+1))', 2.6],
  labs: { pl: { k: 'placas' }, ca: { k: 'cables' } },
  h: String.raw`
<x-idea>El voltaje entre conductores cumple la ecuación de Laplace. Entonces es la parte real de alguna función analítica, y sólo hay que adivinar cuál.</x-idea>
<h2>El planteamiento</h2>
<p>Donde no hay cargas, el potencial eléctrico $\varphi$ cumple $\nabla^2\varphi=0$. En la superficie de cada conductor el potencial es constante y conocido. Encontrar $\varphi$ en el espacio de en medio se llama <b>problema de Dirichlet</b>: conoces el borde, buscas el interior.</p>
<x-def t="Potencial complejo" s="262">$$\Phi(z)=\varphi(x,y)+i\,\psi(x,y)$$ con $\psi$ la conjugada armónica de $\varphi$.</x-def>
<ul><li>$\varphi=$ cte: <b>equipotenciales</b>. Moverte sobre ellas no cuesta energía.</li><li>$\psi=$ cte: <b>líneas de fuerza</b>, el camino que seguiría una carga.</li><li>Se cortan a 90°, salvo donde $\Phi'(z)=0$.</li></ul>
<p>Lo que hace la vida fácil es que hay pocas funciones básicas, y cada una corresponde a una geometría:</p>
<table><thead><tr><th>Si el potencial depende sólo de…</th><th>es</th><th>y el potencial complejo</th></tr></thead><tbody><tr><td>$x$ (placas paralelas)</td><td>$ax+b$</td><td>$az+b$</td></tr><tr><td>$r$ (cilindros coaxiales)</td><td>$a\ln r+b$</td><td>$a\Ln z+b$</td></tr><tr><td>$\theta$ (placas en ángulo)</td><td>$a+b\theta$</td><td>$a-ib\Ln z$</td></tr></tbody></table>
<p>El método siempre es igual: elige la fila, escribe las dos condiciones de borde, y resuelve dos ecuaciones con dos incógnitas.</p>
<x-ej t="Ejemplo 1: placas paralelas" s="260–264">Placas en $x=-1$ a $\varphi_1$ y en $x=1$ a $\varphi_2$.
<x-p>Por simetría, nada cambia al moverse en $y$: $\varphi=\varphi(x)$. Laplace se reduce a $\varphi''=0$, o sea $\varphi=ax+b$</x-p>
<x-p>$-a+b=\varphi_1$, $\;a+b=\varphi_2$. Suma: $b=\frac{\varphi_1+\varphi_2}2$. Resta: $a=\frac{\varphi_2-\varphi_1}2$</x-p>
<x-p>Conjugada: $\psi_y=\varphi_x=a$, $\psi_x=-\varphi_y=0$. Entonces $\psi=ay+k$</x-p>
<x-r>$\varphi=\dfrac{\varphi_2-\varphi_1}2x+\dfrac{\varphi_2+\varphi_1}2$, $\;\Phi=az+b$. Con 0 V y 110 V: $\varphi=55x+55$.</x-r></x-ej>
<x-ej t="Ejemplo 2: cilindros coaxiales" s="265–269">Radio $r_1$ a $\varphi_1$, radio $r_2$ a $\varphi_2$.
<x-p>Sólo depende de $r$. Laplace en polares: $r\varphi''+\varphi'=0$</x-p>
<x-p>$\dfrac{\varphi''}{\varphi'}=-\dfrac1r$. Integra: $\ln\varphi'=-\ln r+c$, así que $\varphi'=\dfrac ar$ y $\varphi=a\ln r+b$</x-p>
<x-p>Con los bordes: $a=\dfrac{\varphi_2-\varphi_1}{\ln r_2-\ln r_1}$, $\;b=\varphi_1-a\ln r_1$</x-p>
<x-r>$\varphi=\varphi_1+(\varphi_2-\varphi_1)\dfrac{\ln(r/r_1)}{\ln(r_2/r_1)}$, $\;\Phi=a\Ln z+b$. Líneas de fuerza: $\psi=a\theta$, los radios.</x-r></x-ej>
<x-ojo s="265">En la segunda viñeta dice $\nabla^2\varphi=\varphi''=0$. Eso vale para placas, no aquí. En polares el laplaciano tiene un término más: $\varphi''+\frac1r\varphi'=0$. Las líneas siguientes sí usan la ecuación correcta.</x-ojo>
<x-ej t="Ejemplo 3: placas en ángulo" s="270–273">En $\theta=-\frac\alpha2$ a $\varphi_1$ y en $\theta=+\frac\alpha2$ a $\varphi_2$.
<x-p>Cada rayo está a un solo potencial: $\varphi=a+b\theta$. Es armónica porque $\theta$ es la parte imaginaria de $\Ln z$.</x-p>
<x-p>$a-\frac{b\alpha}2=\varphi_1$, $a+\frac{b\alpha}2=\varphi_2$. Entonces $a=\frac{\varphi_1+\varphi_2}2$, $b=\frac{\varphi_2-\varphi_1}\alpha$</x-p>
<x-p>¿Cómo sale $\theta$ como parte <b>real</b>? $-i\Ln z=-i(\ln r+i\theta)=\theta-i\ln r$</x-p>
<x-r>$\Phi(z)=a-ib\Ln z$. Líneas de fuerza: $\psi=-b\ln r=$ cte, arcos de círculo.</x-r></x-ej>
<x-lab id="pl"></x-lab>
<x-si q="¿Dónde es más fuerte el campo en los cilindros?"><p>$|\nabla\varphi|=\frac{|a|}r$: pegado al cilindro de adentro. Mientras más delgado el cable interior, más intenso. Por eso las chispas salen de las puntas y los cables finos.</p></x-si>
<x-si q="¿Y en el vértice de las placas en ángulo?"><p>$|\nabla\varphi|=\frac{|b|}r\to\infty$ cuando $r\to0$. Es que dos conductores con distinto voltaje se estarían tocando: en la realidad tiene que haber un aislante ahí.</p></x-si>
<x-si q="¿Qué cambia si las placas están en $x=0$ y $x=5$?"><p>Sólo los números: $b=\varphi_1$ y $a=\frac{\varphi_2-\varphi_1}5$. No memorices la fórmula de $-1$ y 1; vuelve a plantear las dos ecuaciones.</p></x-si>
<h2>Superposición: dos cables cargados</h2>
<p>Laplace es lineal: si $\varphi_1$ y $\varphi_2$ son soluciones, su suma también. Entonces se pueden sumar potenciales sencillos para armar otros complicados.</p>
<x-ej t="Ejemplo 4: un par de cables opuestos" s="274–276">En $z=c$ y $z=-c$, con cargas de la misma intensidad y signo contrario.
<x-p>Un cable en $c$: $\Phi_1=K\Ln(z-c)$. El otro en $-c$: $\Phi_2=-K\Ln(z+c)$</x-p>
<x-p>Suma: $\Phi=K\left[\Ln(z-c)-\Ln(z+c)\right]$</x-p>
<x-p>$\varphi=K\ln\left|\dfrac{z-c}{z+c}\right|$ y $\psi=K(\theta_1-\theta_2)$</x-p>
<x-r>Equipotenciales: puntos con cociente de distancias fijo, que son <b>círculos</b>. Líneas de fuerza: puntos que ven el segmento bajo un ángulo fijo, que son <b>arcos</b> de cable a cable.</x-r></x-ej>
<x-lab id="ca"></x-lab>
<x-si q="¿Por qué el potencial es 0 en el eje imaginario?"><p>Ahí $|z-c|=|z+c|$, el cociente es 1 y $\ln1=0$. Es el plano que está a la misma distancia de los dos cables.</p></x-si>
<x-gen ids="placa,coax,angu"></x-gen>`,
  quiz: [
    { q: 'Entre dos cilindros coaxiales a 0 V y 100 V, ¿el potencial a media distancia es 50 V?', o: ['No, es más de 50 V', 'Sí', 'No, es menos de 50 V', 'Depende del voltaje'], c: 0, e: 'Si el de adentro está a 0 V, el logaritmo sube rápido al principio. Los 50 V están en $r=\\sqrt{r_1r_2}$, más cerca del centro.', p: 'El logaritmo no crece parejo.' },
    { q: '¿Qué potencial complejo usas para placas en ángulo?', o: ['$a-ib\\operatorname{Ln}z$', '$a\\operatorname{Ln}z+b$', '$az+b$', '$z^2$'], c: 0, e: 'Su parte real es $a+b\\theta$.', p: 'Necesitas $\\theta$ como parte real.' },
    { q: 'Si $\\Phi(z)=3z+5i$, las equipotenciales son…', o: ['rectas verticales', 'rectas horizontales', 'círculos', 'rayos'], c: 0, e: '$\\varphi=3x$: constante cuando $x$ es constante.', p: 'Toma la parte real.' },
    { q: 'Dos cables iguales (mismo signo). En el punto medio, el campo…', o: ['es cero', 'es máximo', 'es infinito', 'apunta hacia arriba'], c: 0, e: 'Los dos empujan igual en sentidos contrarios. $\\Phi\'=\\frac K{z-c}+\\frac K{z+c}=0$ en $z=0$.', p: 'Suma los dos efectos.' }]
});
