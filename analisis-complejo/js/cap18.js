'use strict';
GEN.jou = () => { const r = elige([2, 3, 4, .5]), q = elige([0, 1]); return { q: `$w=z+\\frac1z$ convierte $|z|=${r}$ en una elipse. ¿Cuánto mide su semieje ${q ? 'menor (vertical)' : 'mayor (horizontal)'}?`, v: q ? Math.abs(r - 1 / r) : r + 1 / r, s: `$${q ? '\\left|r-\\frac1r\\right|' : 'r+\\frac1r'}=${num(q ? Math.abs(r - 1 / r) : r + 1 / r, 4)}$` }; };
GEN.expmap = () => { const L = [() => { const a = azar(-2, 3); return [`La recta $x=${a}$ se vuelve con $w=e^z$ una circunferencia. ¿De qué radio?`, Math.exp(a), `$|w|=e^x=e^{${a}}=${num(Math.exp(a), 4)}$`]; }, () => { const [t, T] = elige([[PI / 6, '\\frac\\pi6'], [PI / 4, '\\frac\\pi4'], [PI / 3, '\\frac\\pi3'], [PI / 2, '\\frac\\pi2'], [-PI / 4, '-\\frac\\pi4']]); return [`La recta $y=${T}$ se vuelve con $w=e^z$ un rayo. ¿Con qué ángulo, en radianes?`, t, `$\\arg w=y=${T}$`]; }, () => { const y = azar(1, 2); return [`$w=\\sin z$ convierte el segmento $y=${y}$, $-\\pi\\le x\\le\\pi$, en una elipse. ¿Cuánto mide el semieje horizontal?`, Math.cosh(y), `$\\cosh ${y}=${num(Math.cosh(y), 4)}$. El vertical es $\\sinh ${y}$.`]; }], q = elige(L)(); return { q: q[0], v: q[1], s: q[2] }; };
CAP({
  id: 'mapeos-especiales', parte: 5, t: 'Mapeos especiales: alas, anillos y elipses', sub: '$z+\\frac1z$, $e^z$ y $\\sin z$', dia: '220–233', fase: ['z+1/z', 2.4],
  labs: { jo: { k: 'joukowski' }, ex: { k: 'mapeo', t: 'Qué hace $e^z$ con las figuras', d: 'Verticales en círculos, horizontales en rayos.', v: { f: 'e^z', fig: 'rect', x0: 0, x1: 1, y0: 0, y1: 3.14159265, z: [.5, 1] }, pre: [['diap. 227: $0\\le x\\le1,\\ 0\\le y\\le\\pi$', { f: 'e^z', fig: 'rect', x0: 0, x1: 1, y0: 0, y1: 3.14159265, z: [.5, 1] }], ['diap. 226, arriba', { f: 'e^z', fig: 'rect', x0: 0, x1: 1, y0: .5, y1: 1, z: [.5, .75] }], ['Banda completa', { f: 'e^z', fig: 'rect', x0: -3, x1: 1.2, y0: -3.14159265, y1: 3.14159265, z: [.5, 1] }], ['Mitad izquierda', { f: 'e^z', fig: 'rect', x0: -4, x1: 0, y0: 0, y1: 3.14159265, z: [-1, 1] }]], retos: [['Alarga $y$ hasta $2\\pi$: el medio anillo se cierra. Más allá, empieza a encimarse.', { f: 'e^z', fig: 'rect', x0: 0, x1: 1, y0: 0, y1: 6.2831853 }]] },
    si: { k: 'mapeo', t: 'Qué hace $\\sin z$', d: 'Verticales en hipérbolas, horizontales en elipses. Todas con los mismos focos: $\\pm1$.', v: { f: 'sin(z)', fig: 'rect', x0: -1.57079633, x1: 1.57079633, y0: -1, y1: 1, z: [.6, .5] }, g_: { w: { s: 2.4 } }, pre: [['diap. 231', { f: 'sin(z)', fig: 'rect', x0: -1.57079633, x1: 1.57079633, y0: -1, y1: 1, z: [.6, .5] }], ['diap. 232', { f: 'sin(z)', fig: 'rect', x0: -1.57079633, x1: 0, y0: 0, y1: 1.5, z: [-.8, .7] }], ['$\\cos z$', { f: 'cos(z)', fig: 'rect', x0: 0, x1: 3.14159265, y0: -1, y1: 1, z: [1, .5] }], ['$\\sinh z$', { f: 'sinh(z)', fig: 'rect', x0: -1, x1: 1, y0: -1.57079633, y1: 1.57079633, z: [.5, .6] }]], retos: [['Lleva $z_0$ a $\\frac\\pi2$: ahí $\\cos z=0$, y la esquina recta se aplana.', { z: [1.57079633, 0] }]] } },
  h: String.raw`
<x-idea>Con tres funciones más puedes convertir círculos en alas, franjas en anillos y rectángulos en elipses.</x-idea>
<h2>$w=z+\frac1z$, la de Joukowski</h2>
<p>Pon $z=re^{i\theta}$ y separa:</p>
$$u=\left(r+\frac1r\right)\cos\theta\qquad v=\left(r-\frac1r\right)\sin\theta$$
<ul><li><b>Círculo $|z|=r$</b> ($r$ fijo): es la parametrización de una <b>elipse</b> con semiejes $r+\frac1r$ y $\left|r-\frac1r\right|$.</li>
<li><b>Círculo unitario</b>: $v=0$ y $u=2\cos\theta$. La elipse se aplasta y queda el segmento de $-2$ a $2$, recorrido de ida y vuelta.</li>
<li><b>Rayo $\theta=\beta$</b> ($\theta$ fijo): una <b>hipérbola</b>.</li></ul>
<x-ej t="$|z|=2$ se vuelve elipse" s="222">
<x-p>$r+\frac1r=\frac52$, $\;r-\frac1r=\frac32$</x-p>
<x-p>$\cos\theta=\dfrac u{5/2}$, $\sin\theta=\dfrac v{3/2}$. Eleva al cuadrado y suma: $\cos^2+\sin^2=1$</x-p>
<x-r>$\dfrac{u^2}{(5/2)^2}+\dfrac{v^2}{(3/2)^2}=1$</x-r></x-ej>
<x-ej t="El rayo $\theta=\beta$ se vuelve hipérbola" s="221">
<x-p>$\dfrac u{\cos\beta}=r+\dfrac1r$ y $\dfrac v{\sin\beta}=r-\dfrac1r$</x-p>
<x-p>Eleva y <b>resta</b>: $\left(r+\frac1r\right)^2-\left(r-\frac1r\right)^2=4$. La $r$ desaparece.<small>Regla: para eliminar $\theta$ se suma; para eliminar $r$ se resta.</small></x-p>
<x-r>$\dfrac{u^2}{4\cos^2\beta}-\dfrac{v^2}{4\sin^2\beta}=1$. Cruza el eje $u$ en $\pm2\cos\beta$.</x-r></x-ej>
<x-ojo s="221">En la ecuación final los denominadores aparecen como $\left[\frac{\cos\beta}2\right]^2$ y $\left[\frac{\sin\beta}2\right]^2$. Al dividir entre $2^2$ deben quedar $[2\cos\beta]^2$ y $[2\sin\beta]^2$. El propio vértice $u_0=\pm2\cos\beta$ que sigue abajo lo confirma.</x-ojo>
<h3>El ala de avión</h3>
<p>$w'=1-\dfrac1{z^2}$ se anula en $z=\pm1$: dos puntos críticos. Si un círculo pasa por $z=1$, su borde suave se dobla ahí y forma una punta afilada. Si además encierra a $-1$ con holgura, el otro lado sale redondeado. Eso es un perfil de ala.</p>
<p>Así diseñaron los primeros perfiles: el flujo alrededor de un círculo se conoce exacto, se mapea, y se tiene el flujo alrededor de un ala.</p>
<x-lab id="jo"></x-lab>

<h2>$w=e^z$</h2>
<p>$|w|=e^x$ y $\arg w=y$. Dos frases:</p>
<ul><li><b>Vertical</b> $x=a$: círculo de radio $e^a$. Si $a>0$ el radio es mayor que 1; si $a<0$, menor; si $a=0$, el círculo unitario.</li><li><b>Horizontal</b> $y=b$: rayo desde el 0 con ángulo $b$, es decir $v=u\tan b$.</li></ul>
<p>Entonces un <b>rectángulo</b> se convierte en un <b>pedazo de anillo</b>. Y la banda $0<y<\pi$ se convierte en el semiplano superior: la mitad izquierda ($x<0$) va adentro del disco unitario y la derecha, afuera.</p>
<x-ej t="Imagen de $0\le x\le1,\ 0\le y\le\pi$" s="227">
<x-p>$0\le x\le1$ da $1\le|w|\le e$</x-p>
<x-p>$0\le y\le\pi$ da $0\le\arg w\le\pi$</x-p>
<x-p>Punto de prueba: $z=\frac12+\frac\pi2i\to w=1.65i$, adentro del medio anillo.</x-p>
<x-r>Medio anillo superior, entre los radios 1 y $e\approx2.718$.</x-r></x-ej>
<x-ojo s="227">Aquí la respuesta de la diapositiva no es correcta. Concluye $u\in[-1,e]$, $v\in[0,e]$ y dibuja un <b>rectángulo</b>. Hay dos problemas. Uno: $e^x\cos y$ llega hasta $-e$ (en $x=1,\ y=\pi$), no hasta $-1$. Dos: conocer los rangos de $u$ y de $v$ por separado no da la región; por ejemplo $w=0.1i$ está en ese rectángulo, pero $|w|=0.1<1$ no es imagen de ningún punto. La imagen es el medio anillo $1\le|w|\le e$, $\Im w\ge0$. Compruébalo en el laboratorio.</x-ojo>
<x-lab id="ex"></x-lab>
<x-si q="¿Y si el rectángulo es más alto que $2\pi$?"><p>El anillo se cierra y se empieza a encimar: $e^z$ deja de ser uno a uno. Por eso se trabaja en una banda de alto máximo $2\pi$.</p></x-si>

<h2>$w=\sin z$</h2>
$$u=\sin x\cosh y\qquad v=\cos x\sinh y$$
<x-ej t="Verticales y horizontales" s="229, 230">
<x-p>Vertical $x=a$: $\cosh y=\dfrac u{\sin a}$, $\sinh y=\dfrac v{\cos a}$. Como $\cosh^2-\sinh^2=1$: $$\frac{u^2}{\sin^2a}-\frac{v^2}{\cos^2a}=1\quad\text{(hipérbola)}$$</x-p>
<x-p>Horizontal $y=b$: $\sin x=\dfrac u{\cosh b}$, $\cos x=\dfrac v{\sinh b}$. Como $\sin^2+\cos^2=1$: $$\frac{u^2}{\cosh^2b}+\frac{v^2}{\sinh^2b}=1\quad\text{(elipse)}$$</x-p>
<x-r>La franja $-\frac\pi2\le x\le\frac\pi2$ cubre todo el plano una vez. Puntos críticos en $\pm\frac\pi2$, donde $\cos z=0$.</x-r></x-ej>
<x-ej t="La semirrecta $x=c_1<0$, $y>0$" s="232">
<x-p>$u=\sin c_1\cosh y$: $\sin c_1<0$ y $\cosh y>0$, así que $u<0$</x-p>
<x-p>$v=\cos c_1\sinh y$: los dos positivos, así que $v>0$</x-p>
<x-r>Sólo la mitad superior de la rama izquierda de la hipérbola. Los signos dicen qué pedazo de la curva es.</x-r></x-ej>
<x-lab id="si"></x-lab>
<p>El coseno y el seno hiperbólico no hay que estudiarlos aparte (diap. 233):</p>
<ul><li>$\cos z=\sin\left(z+\frac\pi2\right)$: primero mueve $\frac\pi2$ a la derecha, luego seno.</li><li>$\sinh z=-i\sin(iz)$: gira 90°, seno, gira $-90°$.</li></ul>
<x-si q="¿Cómo sé si una curva es elipse o hipérbola sin hacer cuentas?"><p>Fíjate en qué variable queda libre. Si la que se mueve entra en senos y cosenos, la curva es acotada: elipse. Si entra en $\cosh$ y $\sinh$ (o en $r\pm\frac1r$), se va al infinito: hipérbola.</p></x-si>
<x-gen ids="jou,expmap"></x-gen>`,
  quiz: [
    { q: '$w=z+\\frac1z$ manda $|z|=3$ y $|z|=\\frac13$ a…', o: ['la misma elipse', 'dos elipses distintas', 'una elipse y una hipérbola', 'dos círculos'], c: 0, e: '$r+\\frac1r$ no cambia si pones $\\frac1r$ en lugar de $r$. Sólo cambia el sentido del recorrido.', p: 'Calcula los semiejes en los dos casos.' },
    { q: 'La franja $\\ln2\\le x\\le\\ln3$ (todo $y$) bajo $e^z$ es…', o: ['el anillo $2\\le|w|\\le3$', 'una franja vertical', 'un sector', 'el disco $|w|\\le3$'], c: 0, e: '$|w|=e^x$ va de 2 a 3, y el ángulo recorre todo.', p: '¿Qué controla $x$?' },
    { q: '¿Dónde deja de ser conforme $w=\\sin z$?', o: ['En $z=\\frac\\pi2+n\\pi$', 'En $z=n\\pi$', 'En ninguna parte', 'En $z=0$'], c: 0, e: '$w\'=\\cos z=0$.', p: 'Deriva e iguala a 0.' },
    { q: '¿Por qué el ala de Joukowski tiene punta?', o: ['Porque el círculo pasa por un punto donde $w\'=0$', 'Porque el círculo no está centrado', 'Porque $\\frac1z$ explota en 0', 'Porque el radio es mayor que 1'], c: 0, e: 'En $z=1$ los ángulos se duplican: 180° se vuelven 360° y el borde se dobla.', p: 'Busca los puntos críticos de $z+\\frac1z$.' }]
});
