'use strict';
GEN.lineal = () => { const A = elige([[0, 1], [1, 1], [0, 2], [-1, 0], [1, -1], [2, 1]]), B = [azar(-3, 3), azar(-3, 3)], z = [azar(-2, 3), azar(-2, 3)], w = C.add(C.mul(A, z), B); return { q: `¿A dónde manda $w=${linT(A, B)}$ el punto $z=${cn(z)}$?`, v: w, s: `$${pcn(A)}(${cn(z)})=${cn(C.mul(A, z))}$. Más $${cn(B)}$: $${cn(w)}$. Gira ${num(C.arg(A) * 180 / PI, 1)}°, estira por $${num(C.abs(A))}$ y traslada.` }; };
GEN.critico = () => { const L = [['z^2+6z', [-3, 0], "$w'=2z+6$"], ['z^2-4iz', [0, 2], "$w'=2z-4i$"], ['(z-2)^3', [2, 0], "$w'=3(z-2)^2$"], ['z^2-2z+5', [1, 0], "$w'=2z-2$"], ['iz^2+2z', [0, 1], "$w'=2iz+2$, $z=-\\frac1i=i$"], ['z^4+7', [0, 0], "$w'=4z^3$"]], q = elige(L); return { q: `¿En qué punto NO es conforme $w=${q[0]}$?`, v: q[1], s: `${q[2]}. Se anula en $z=${cn(q[1])}$.` }; };
GEN.inver = () => { const q = elige([0, 1]), k = azarN(-4, 4); if (q) return { q: `La recta $x=${k}$ se transforma con $w=\\frac1z$ en una circunferencia. ¿Cuál es su centro?`, v: [1 / (2 * k), 0], s: `$\\frac u{u^2+v^2}=${k}\\Rightarrow u^2+v^2-\\frac u{${k}}=0$. Centro $\\frac1{${2 * k}}$, radio $\\frac1{${Math.abs(2 * k)}}$. Atajo: el punto $x=${k}$ va a $\\frac1{${k}}$, el infinito va a 0, y son los extremos de un diámetro.` }; const r = azar(1, 4); return { q: `La circunferencia $|z-${r}|=${r}$ pasa por 0, así que con $w=\\frac1z$ se vuelve la recta vertical $u=c$. ¿Cuánto vale $c$?`, v: 1 / (2 * r), s: `El punto opuesto al 0 es $z=${2 * r}$, que va a $\\frac1{${2 * r}}$. La recta es $u=\\frac1{${2 * r}}$.` }; };
CAP({
  id: 'mapeos', parte: 5, t: 'Mapeo conforme: los básicos', sub: 'Mover, girar, invertir y elevar al cuadrado', dia: '201–219', fase: ['z^2-1', 2],
  labs: { li: { k: 'mapeo', t: 'Transformaciones lineales $w=Az+B$', d: '$A$ gira y estira. $B$ mueve. Cambia los números en la fórmula y mira la figura del plano $w$.', v: { f: 'i z+1', x0: 0, x1: 4, y0: 0, y1: 2, z: [1, 1] }, g_: { z: { s: 5 }, w: { s: 5 } }, pre: [['diap. 202: $z+2-3i$', { f: 'z+2-3i', fig: 'rect', x0: 0, x1: 4, y0: 0, y1: 2 }], ['diap. 203: $iz$', { f: 'i z', fig: 'rect', x0: 0, x1: 4, y0: 0, y1: 2 }], ['diap. 204: $iz+1$', { f: 'i z+1', fig: 'rect', x0: 0, x1: 4, y0: 0, y1: 2 }], ['diap. 205: $(1+i)z+2-i$', { f: '(1+i)z+2-i', fig: 'rect', x0: 0, x1: 1, y0: 0, y1: 2 }]], retos: [['Cambia $i$ por $2i$: gira lo mismo, pero ahora también duplica el tamaño.', { f: '2i z+1' }], ['Cambia el orden: compara $iz+1$ con $i(z+1)$. No es igual girar y luego mover, que mover y luego girar.', { f: 'i(z+1)' }]] },
    inv: { k: 'inversion' },
    cu: { k: 'mapeo', t: 'La transformación $w=z^2$', d: 'Los radios se elevan al cuadrado y los ángulos se duplican.', v: { f: 'z^2', fig: 'rect', x0: .5, x1: 1, y0: -1.5, y1: 1.5, z: [1, .8] }, pre: [['Franja $\\frac12\\le x\\le1$ (214)', { f: 'z^2', fig: 'rect', x0: .5, x1: 1, y0: -2, y1: 2, z: [.75, .5] }], ['Cardioide (216)', { f: 'z^2', fig: 'circ', c: [1, 0], r: 1, z: [1, 1] }], ['Sector (217)', { f: 'z^2', fig: 'pol', r0: 1, r1: 1.5, t0: 30, t1: 60, z: [1, .8] }], ['$z^3$, ángulo de 60°', { f: 'z^3', fig: 'pol', r0: 0, r1: 1.4, t0: 0, t1: 60, z: [1, .5] }], ['$z^4$, ángulo de 45°', { f: 'z^4', fig: 'pol', r0: 0, r1: 1.3, t0: 0, t1: 45, z: [1, .3] }]], retos: [['Lleva $z_0$ al origen. El ángulo de 90° entre las flechas se abre a 180°: ahí no es conforme.', { f: 'z^2', fig: 'pol', r0: 0, r1: 1.5, t0: 0, t1: 90, z: [0, 0] }], ['Abre el sector a 180°: su imagen da la vuelta completa al plano.', { f: 'z^2', fig: 'pol', r0: 0, r1: 1.5, t0: 0, t1: 180, z: [1, .8] }], ['Mueve el centro del círculo de la cardioide a 0.7. El 0 queda adentro y la punta se convierte en un lazo.', { f: 'z^2', fig: 'circ', c: [.7, 0], r: 1 }]] } },
  h: String.raw`
<x-idea>Una función compleja es una deformación del plano. Si es analítica, deforma sin romper los ángulos: a eso se le llama conforme.</x-idea>
<h2>Pensar en mapeos</h2>
<p>Ya no miramos un punto a la vez, sino <b>figuras completas</b>. Tomamos una región del plano $\cz z$, le aplicamos $f$ a todos sus puntos y vemos qué región sale en el plano $\cw w$. Sirve porque un problema difícil en una forma rara puede volverse fácil en otra forma.</p>
<p><b>La receta general</b> para encontrar una imagen a mano:</p>
<ol><li>Separa $w=u+iv$ para tener $u(x,y)$ y $v(x,y)$.</li><li>Toma cada <b>borde</b> de la región, mete su ecuación y elimina $x,y$. Queda una ecuación en $u,v$: el borde de la imagen.</li><li>Prueba con <b>un punto de adentro</b> para saber de qué lado quedó la región.</li></ol>
<h2>Trasladar, girar, estirar</h2>
<table><thead><tr><th>Función</th><th>Qué hace</th></tr></thead><tbody><tr><td>$w=z+B$</td><td>mueve todo por la flecha $B$</td></tr><tr><td>$w=Az$ con $|A|=1$</td><td>gira un ángulo $\Arg A$ alrededor del 0</td></tr><tr><td>$w=Az$ en general</td><td>gira $\Arg A$ y estira por $|A|$</td></tr><tr><td>$w=Az+B$</td><td>las dos cosas: primero gira y estira, luego mueve</td></tr></tbody></table>
<p>Ninguna deforma: un cuadrado sigue siendo cuadrado, quizá girado y de otro tamaño.</p>
<x-ej t="La banda $x>0,\ 0<y<2$ con $w=iz+1$" s="204">
<x-p>$w=i(x+iy)+1=(1-y)+ix$, entonces $u=1-y$, $v=x$</x-p>
<x-p>$x>0$ se vuelve $v>0$</x-p>
<x-p>$0<y<2$: despeja $y=1-u$, y queda $0<1-u<2$, o sea $-1<u<1$</x-p>
<x-r>Una banda vertical hacia arriba, $-1<u<1$, $v>0$. Giró 90° y se corrió 1 a la derecha.</x-r></x-ej>
<x-ej t="El rectángulo $0\le x\le1,\ 0\le y\le2$ con $w=(1+i)z+2-i$" s="205">
<x-p>$u=x-y+2$, $\;v=x+y-1$</x-p>
<x-p>Bordes: $x=0\Rightarrow u+v=1$. $\;y=0\Rightarrow u-v=3$. $\;x=1\Rightarrow u+v=3$. $\;y=2\Rightarrow v-u=1$</x-p>
<x-r>Un rectángulo girado 45° y $\sqrt2$ veces más grande. Comprueba una esquina: $z=0\to w=2-i$.</x-r></x-ej>
<x-lab id="li"></x-lab>
<h2>La inversión $w=\frac1z$</h2>
<p>En polar es clarísima: $w=\frac1re^{-i\theta}$. Lo cercano se va lejos, lo lejano se acerca, y se refleja en el eje real. El círculo unitario se queda en su sitio (volteado).</p>
<p>Para cartesianas, despeja $z=\frac1w$:</p>
$$x=\frac u{u^2+v^2}\qquad y=\frac{-v}{u^2+v^2}$$
<x-def t="La regla de oro">$\frac1z$ manda rectas y circunferencias en rectas y circunferencias. Para saber cuál: <b>¿la original pasa por el 0?</b> Si sí, su imagen es una recta (porque el 0 se va a $\infty$). Si no, es una circunferencia.</x-def>
<x-ej t="La recta $x-y=1$" s="207">
<x-p>Sustituye: $\dfrac u{u^2+v^2}+\dfrac v{u^2+v^2}=1$</x-p>
<x-p>$u^2-u+v^2-v=0$. Completa cuadrados: $\left(u-\frac12\right)^2+\left(v-\frac12\right)^2=\frac12$</x-p>
<x-r>Circunferencia de centro $\frac12+\frac i2$ y radio $\frac1{\sqrt2}$. Pasa por 0, porque la recta llegaba al infinito.</x-r></x-ej>
<x-ej t="La circunferencia $|z+1|=1$" s="208">
<x-p>$(x+1)^2+y^2=1\Rightarrow x^2+y^2+2x=0$. Pasa por el 0: esperamos una recta.</x-p>
<x-p>Sustituye, usando $x^2+y^2=\dfrac1{u^2+v^2}$: $\;\dfrac{1+2u}{u^2+v^2}=0$</x-p>
<x-r>$u=-\frac12$, una recta vertical.</x-r></x-ej>
<x-lab id="inv"></x-lab>
<h2>¿Qué significa «conforme»?</h2>
<p>Dos curvas se cruzan en $z_0$ con cierto ángulo. Después del mapeo, sus imágenes se cruzan en $f(z_0)$. El mapeo es <b>conforme</b> si el ángulo es el mismo, <b>en tamaño y en sentido</b>.</p>
<x-def t="Teorema 6.1" s="218">Si $f$ es analítica, el mapeo es conforme en todos los puntos donde $f'(z)\ne0$. Los puntos donde $f'(z)=0$ se llaman <b>puntos críticos</b>.</x-def>
<p>¿Por qué? Cerca de $z_0$, $f(z)\approx f(z_0)+f'(z_0)(z-z_0)$. Es una transformación lineal: gira y estira todo por igual. Si todas las curvas giran lo mismo, el ángulo entre ellas no cambia. Pero si $f'(z_0)=0$, no hay «giro», y mandan los términos siguientes.</p>
<x-ej t="¿Son conformes?" s="210, 211">
<x-p>$w=z^2$: $f'=2z$, que se anula en 0. Conforme en todos lados menos en $z=0$.</x-p>
<x-p>$w=e^z$: $f'=e^z$, que nunca es 0.</x-p>
<x-r>$e^z$ es conforme en todo el plano.</x-r></x-ej>
<x-ojo s="211">El argumento usa sólo «si $z=0$, $e^0=1$». Un punto no basta: la razón es que $|e^z|=e^x>0$ para <b>todo</b> $z$.</x-ojo>
<x-si q="¿$w=\overline z$ es conforme?"><p>No. Conserva el tamaño de los ángulos, pero invierte el sentido, como un espejo. Se llama <b>anticonforme</b> o isogonal. Conforme pide las dos cosas.</p></x-si>
<h2>$w=z^2$</h2>
<ul><li><b>En polar:</b> $R=r^2$, $\phi=2\theta$. Círculos en círculos, rayos en rayos con el doble de ángulo.</li><li><b>En cartesianas:</b> $u=x^2-y^2$, $v=2xy$. Las rectas verticales y horizontales se vuelven <b>parábolas</b>.</li></ul>
<x-ej t="Las rectas $x=c$ y $y=k$" s="215">
<x-p>Con $x=c$: $u=c^2-y^2$, $v=2cy$. Despeja $y=\frac v{2c}$</x-p>
<x-p>$u=c^2-\dfrac{v^2}{4c^2}$, o $v^2=4c^2(c^2-u)$: parábola abierta a la <b>izquierda</b>.</x-p>
<x-r>Con $y=k$: $v^2=4k^2(k^2+u)$, abierta a la <b>derecha</b>. Todas con foco en el 0, y se cruzan a 90°.</x-r></x-ej>
<x-ej t="La cardioide" s="216">Imagen de $|z-1|=1$ con $w=z^2$.
<x-p>$x^2+y^2=2x$, en polar: $r^2=2r\cos\theta$, es decir $r=2\cos\theta$</x-p>
<x-p>Eleva al cuadrado: $r^2=4\cos^2\theta=2(1+\cos2\theta)$</x-p>
<x-p>Pero $r^2=R$ y $2\theta=\phi$</x-p>
<x-r>$R=2(1+\cos\phi)$: una curva en forma de corazón. La punta está en $w=0$, justo donde el círculo pasa por el punto crítico.</x-r></x-ej>
<x-lab id="cu"></x-lab>
<h3>Con $z^n$: abrir ángulos</h3>
<p>$w=z^n$ multiplica los ángulos por $n$. Entonces la cuña $0\le\theta\le\frac\pi n$ se abre hasta ser el semiplano superior completo. Es la herramienta estándar para «enderezar» esquinas.</p>
<x-si q="¿Qué función convierte la cuña de 45° en un semiplano?"><p>$w=z^4$, porque $4\cdot45°=180°$. Y para una esquina de 270° se usa $w=z^{2/3}$. No tiene que ser entero, mientras elijas una rama.</p></x-si>
<x-si q="¿$z^2$ es uno a uno?"><p>No en todo el plano: $z$ y $-z$ van al mismo lugar. Sí lo es en cualquier semiplano. Para mapear regiones conviene que lo sea; si no, la imagen se encima.</p></x-si>
<x-gen ids="lineal,critico,inver"></x-gen>`,
  quiz: [
    { q: '¿Qué le hace $w=-2iz$ a una figura?', o: ['La gira $-90°$ y duplica su tamaño', 'La gira 90° y la duplica', 'La refleja y la duplica', 'La mueve 2 hacia abajo'], c: 0, e: '$|-2i|=2$ y $\\operatorname{Arg}(-2i)=-90°$.', p: 'Saca módulo y argumento de $-2i$.' },
    { q: 'La recta $y=x$ bajo $w=\\frac1z$ se convierte en…', o: ['la recta $v=-u$', 'una circunferencia por 0', 'la recta $v=u$', 'el círculo unitario'], c: 0, e: 'Pasa por 0, así que sale una recta; y la inversión cambia el ángulo de 45° a $-45°$.', p: '¿Pasa por el origen? ¿Qué le pasa al ángulo?' },
    { q: 'El semiplano superior $\\Im z>0$ con $w=z^2$ cubre…', o: ['todo el plano menos el eje real positivo y el 0', 'el semiplano superior', 'el primer cuadrante', 'sólo un disco'], c: 0, e: 'Ángulos de 0 a 180° pasan a ser de 0 a 360°.', p: 'Duplica los ángulos.' },
    { q: 'Un mapeo analítico tiene $f\'(z_0)=2i$. ¿Qué le pasa a una flechita que sale de $z_0$?', o: ['Gira 90° y se estira al doble', 'Gira 2 radianes', 'Desaparece', 'Sólo se estira al doble'], c: 0, e: 'Multiplicar por $2i$: módulo 2, ángulo 90°.', p: 'Cerca de $z_0$ el mapeo es multiplicar por $f\'(z_0)$.' }]
});
