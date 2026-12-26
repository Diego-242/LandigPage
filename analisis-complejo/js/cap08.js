'use strict';
GEN.cauchy0 = () => { const L = [['\\dfrac{e^z}{z-5}', 0, 'el polo $z=5$ está afuera'], ['z^4\\cos z', 0, 'es entera'], ['\\dfrac{1}{z^2+9}', 0, 'los polos $\\pm3i$ están afuera'], ['\\sec z', 0, 'los polos $\\pm\\frac{\\pi}{2}\\approx\\pm1.57$ están afuera'], ['\\dfrac{3}{z}', 6 * PI, 'es $3\\cdot2\\pi i$'], ['\\dfrac{1}{z^3}', 0, 'es $(z-0)^m$ con $m=-3$; Cauchy no aplica, pero da 0'], ['\\overline z', TAU, 'sobre el círculo $\\overline z=1/z$'], ['\\left(\\dfrac{2}{z}+\\sin z\\right)', 4 * PI, 'el seno aporta 0 y $\\frac2z$ aporta $4\\pi i$'], ['\\dfrac{1}{(z-4i)^2}', 0, 'el polo $4i$ está afuera']], q = elige(L), s = elige([1, 1, -1]); return { q: `Calcula $\\displaystyle\\oint_{|z|=1}${q[0]}\\,dz$ en sentido ${s > 0 ? 'antihorario' : 'horario'}.`, v: [0, s * q[1]], s: `Vale $${cn([0, s * q[1]])}$, porque ${q[2]}.${s < 0 && q[1] ? ' El sentido horario cambia el signo.' : ''}` }; };
GEN.deforma = () => { const a = azarN(-5, 5), b = azarN(-5, 5); return { q: `$f$ es analítica en todo el plano menos en $z_1$ y $z_2$. Un círculo pequeño antihorario alrededor de $z_1$ da $${a}\\pi i$, y otro alrededor de $z_2$ da $${b}\\pi i$. ¿Cuánto da un contorno grande antihorario que encierra a los dos?`, v: [0, (a + b) * PI], s: `Se suman: $${a}\\pi i${sg(b)}\\pi i=${a + b}\\pi i$.` }; };
CAP({
  id: 'teorema-cauchy', parte: 2, t: 'Teorema integral de Cauchy', sub: 'Vuelta completa en terreno limpio: siempre cero', dia: '71–86', fase: ['1/(z^2+4)', 3.4],
  labs: { co: { k: 'contorno' }, d2: { k: 'contorno', t: 'Un agujero, dos agujeros', d: 'El dominio triplemente conexo de la diapositiva 86: dos puntos prohibidos. Encierra uno, el otro, o los dos.', v: { f: '1/(z-1.2)+2/(z+1.2)', P: [[2.6, 0], [2, 1.5], [0, 1.7], [-2, 1.5], [-2.6, 0], [-2, -1.5], [0, -1.7], [2, -1.5]] }, pre: [['Los dos', { tipo: 'forma', P: [[2.6, 0], [2, 1.5], [0, 1.7], [-2, 1.5], [-2.6, 0], [-2, -1.5], [0, -1.7], [2, -1.5]] }], ['Sólo el derecho', { tipo: 'circ', c: [1.2, 0], r: .8 }], ['Sólo el izquierdo', { tipo: 'circ', c: [-1.2, 0], r: .8 }], ['Ninguno', { tipo: 'circ', c: [0, 1.6], r: .8 }], ['Un ocho', { tipo: 'forma', P: [[0, 0], [1.2, 1], [2.3, 0], [1.2, -1], [0, 0], [-1.2, 1], [-2.3, 0], [-1.2, -1]] }]], retos: [['Suma los resultados de «sólo el derecho» y «sólo el izquierdo». Es exactamente el de «los dos».'], ['En la curva en forma de ocho, un punto se rodea en un sentido y el otro al revés: uno suma y el otro resta.', { tipo: 'forma', P: [[0, 0], [1.2, 1], [2.3, 0], [1.2, -1], [0, 0], [-1.2, 1], [-2.3, 0], [-1.2, -1]] }]] } },
  h: String.raw`
<x-idea>Si sales a caminar por un terreno sin hoyos ni obstáculos y vuelves al punto de partida, el saldo es cero.</x-idea>
<h2>El teorema</h2>
<x-def t="Teorema 3.3 (Cauchy)" s="73">Si $f$ es analítica en un dominio simplemente conexo $D$, entonces para toda curva simple cerrada $C$ en $D$: $$\oint_Cf(z)\,dz=0$$</x-def>
<p>Dos palabras del enunciado:</p>
<ul><li><b>Curva simple cerrada:</b> vuelve al inicio y no se cruza consigo misma. Un óvalo sí; un ocho no.</li><li><b>Simplemente conexo:</b> todo lo que cualquier curva cerrada encierra también es de $D$. Un disco sí. Una rosquilla no: es «doblemente conexa». Con dos agujeros, «triplemente conexa». En general, $p$ veces conexo quiere decir $p-1$ agujeros.</li></ul>
<p>Versión para usar en los ejercicios: <b>mira adentro de la curva. Si $f$ no tiene ningún problema ahí ni sobre la curva, la integral es 0 y ya terminaste.</b></p>
<x-ej t="Casos rápidos en el círculo unitario" s="74, 75">
<x-p>$\oint e^zdz=0$, $\;\oint\cos z\,dz=0$, $\;\oint z^ndz=0$ (con $n\ge0$): son enteras, no hay nada malo en ningún lado.</x-p>
<x-p>$\oint\sec z\,dz=0$: tiene problemas en $\pm\frac\pi2\approx\pm1.57$, pero están <b>afuera</b> del círculo de radio 1.</x-p>
<x-p>$\oint\frac{dz}{z^2+4}=0$: los problemas están en $\pm2i$, afuera.</x-p>
<x-p>$\oint\overline z\,dz=2\pi i\ne0$. No contradice nada: $\overline z$ no es analítica.</x-p>
<x-p>$\oint\frac{dz}{z^2}=0$, pero <b>no</b> por Cauchy: hay un problema en 0, adentro. Da cero por la cuenta directa del capítulo anterior.</x-p>
<x-r>Analítica adentro ⟹ da 0. Pero que dé 0 no implica que sea analítica adentro.</x-r></x-ej>
<x-mal m="$\oint f\,dz=0$, por lo tanto $f$ es analítica adentro" b="El teorema sólo va en un sentido">$\frac1{z^2}$ lo demuestra. La analiticidad es <b>suficiente</b>, no <b>necesaria</b>.</x-mal>
<h2>¿Por qué da cero?</h2>
<x-ej t="Demostración con el teorema de Green" s="76">
<x-p>Separa en partes: $\oint f\,dz=\oint(u\,dx-v\,dy)+i\oint(u\,dy+v\,dx)$</x-p>
<x-p>Green convierte una integral por el borde en una integral por la superficie de adentro: $$\oint(u\,dx-v\,dy)=\iint\left(-v_x-u_y\right)dx\,dy\qquad\oint(u\,dy+v\,dx)=\iint\left(u_x-v_y\right)dx\,dy$$</x-p>
<x-p>Cauchy-Riemann: $u_y=-v_x$ hace cero el primer paréntesis, y $u_x=v_y$ hace cero el segundo.</x-p>
<x-r>$0+i\cdot0=0$. Cauchy-Riemann es justo lo que hace falta para que todo se cancele. Y se necesita que $f$ exista en <b>toda</b> la superficie: por eso no puede haber agujeros.</x-r></x-ej>
<p>¿Recuerdas del capítulo 2 que un campo potencial tiene circulación y flujo cero? Es este mismo teorema: la parte real es la circulación y la imaginaria es el flujo.</p>
<x-lab id="co"></x-lab>

<h2>Consecuencia 1: el camino no importa</h2>
<x-def t="Teorema 3.4" s="77">Si $f$ es analítica en $D$ simplemente conexo, la integral de $z_1$ a $z_2$ es la misma por cualquier camino dentro de $D$.</x-def>
<p>Se ve sin fórmulas: ve por $C_1$ y regresa por $C_2$. Es una vuelta cerrada, total 0. Entonces lo que ganaste de ida es lo que devuelves de regreso, o sea que $C_1$ y $C_2$ valen lo mismo.</p>
<p>Esto permite <b>deformar</b> el camino como una liga elástica, con los extremos fijos, mientras no pase por encima de un punto malo. El valor no cambia ni un poquito.</p>
<h2>Consecuencia 2: existe la primitiva</h2>
<x-def t="Teorema 3.5" s="79">En esas mismas condiciones, $F(z)=\int_{z_0}^zf(\xi)\,d\xi$ es analítica y $F'(z)=f(z)$.</x-def>
<p>Como el camino no importa, «la integral desde $z_0$ hasta $z$» es un número bien definido, y depende sólo de $z$. Eso la convierte en función. La demostración de las diapositivas 80 y 81 sigue esta idea:</p>
<ol><li>$F(z+\Delta z)-F(z)$ es la integral sólo en el tramito de $z$ a $z+\Delta z$.</li><li>En ese tramito $f$ casi no cambia: vale más o menos $f(z)$. Entonces la integral es más o menos $f(z)\,\Delta z$.</li><li>El error se acota con $ML$: es menor que $\varepsilon|\Delta z|$. Al dividir entre $\Delta z$ queda $\varepsilon$, que tiende a 0.</li></ol>
<p>Y la diapositiva 82 muestra dónde se rompe: si hay un agujero, dos caminos que lo rodean por lados distintos dan resultados distintos, y «la integral hasta $z$» ya no es un solo número. Es el caso de $\frac1z$ y $\ln z$.</p>

<h2>Consecuencia 3: deformar contornos</h2>
<x-def t="Teorema 3.6" s="83">Si $C_2$ está dentro de $C_1$ y $f$ es analítica en la zona entre las dos (y sobre ellas), entonces $$\oint_{C_1}f(z)\,dz=\oint_{C_2}f(z)\,dz$$ las dos en el mismo sentido. No importa lo que pase dentro de $C_2$.</x-def>
<x-ej t="Por qué funciona: el truco de los puentes" s="84, 85">
<x-p>La zona entre las dos curvas es una rosquilla: tiene agujero, así que Cauchy no aplica directamente.</x-p>
<x-p>Haz dos cortes $L_1$ y $L_2$ que unan las curvas. La rosquilla queda partida en dos pedazos <b>sin agujeros</b>.</x-p>
<x-p>En el borde de cada pedazo, Cauchy da 0. Suma los dos.</x-p>
<x-p>Cada puente se recorrió dos veces, una de ida y otra de vuelta: se cancela.<small>Queda $C_1$ antihoraria y $C_2$ horaria.</small></x-p>
<x-r>$\oint_{C_1}f\,dz-\oint_{C_2}f\,dz=0$</x-r></x-ej>
<p>Esto es muy poderoso. Una curva horrible alrededor de un punto malo se puede cambiar por un circulito perfecto. Y la integral del circulito ya la sabemos hacer.</p>
<p>Con varios agujeros, la curva grande es igual a la suma de los circulitos alrededor de cada uno:</p>
$$\oint_{C_1}f\,dz=\oint_{C_2}f\,dz+\oint_{C_3}f\,dz$$
<x-lab id="d2"></x-lab>
<h2>Preguntas para pensar</h2>
<x-si q="¿Cuánto vale $\oint\frac{dz}{z}$ sobre un cuadrado, un triángulo o una papa que encierra al 0?"><p>$2\pi i$ en todos los casos. Se deforman en el círculo unitario sin tocar el 0. No hay que parametrizar el cuadrado.</p></x-si>
<x-si q="¿Y si la curva pasa justo por encima del punto malo?"><p>La integral no existe en el sentido normal. Se le puede dar un «valor principal de Cauchy» y sale, justamente, la mitad de lo que saldría rodeándolo. Lo verás en el capítulo de integrales reales.</p></x-si>
<x-si q="¿Qué pasa con $\oint_{|z|=3}\frac{dz}{z^2+4}$? Ahora los dos polos están adentro."><p>También da 0, pero por otra razón. Con fracciones parciales, $\frac1{z^2+4}=\frac1{4i}\left(\frac1{z-2i}-\frac1{z+2i}\right)$: el primero aporta $\frac{2\pi i}{4i}$ y el segundo lo mismo con signo contrario. Se cancelan. Si encierras sólo $2i$, da $\frac{\pi}2$.</p></x-si>
<x-si q="¿Puedo usar Cauchy si $f$ es analítica adentro, pero tiene un punto malo muy cerca de la curva, por afuera?"><p>Sí, mientras no lo toque. Que esté cerca no afecta el resultado exacto, aunque sí complica hacerlo con una computadora.</p></x-si>
<x-gen ids="cauchy0,deforma"></x-gen>`,
  quiz: [
    { q: '¿Cuál de estas integrales sobre $|z|=1$ NO vale 0?', o: ['$\\oint\\frac{dz}{z(z-3)}$', '$\\oint\\frac{dz}{z-3}$', '$\\oint e^{z^2}dz$', '$\\oint\\frac{dz}{z^2}$'], c: 0, e: 'Tiene el polo $z=0$ adentro, con $\\frac1{z-3}\\approx-\\frac13$ ahí. Vale $-\\frac{2\\pi i}3$.', p: 'Busca un punto malo dentro del círculo, y recuerda el caso de $\\frac1{z^2}$.' },
    { q: 'El dominio $1<|z|<3$ es…', o: ['doblemente conexo', 'simplemente conexo', 'triplemente conexo', 'no conexo'], c: 0, e: 'Una pieza con un agujero: $p=2$.', p: '$p$ veces conexo significa $p-1$ agujeros.' },
    { q: '$\\oint_{|z|=5}f\\,dz=8$ y $f$ es analítica en $1\\le|z|\\le5$. ¿Cuánto vale $\\oint_{|z|=2}f\\,dz$?', o: ['$8$', '$0$', '$\\frac{16}5$', 'No se puede saber'], c: 0, e: 'Entre los dos círculos no hay puntos malos: es el teorema 3.6.', p: '¿Puedes deformar uno en el otro sin tocar nada malo?' },
    { q: '¿Qué ingrediente del teorema falla en $\\oint_{|z|=1}\\frac{dz}z$ si tomo $D$ como la corona $\\frac12<|z|<\\frac32$?', o: ['$D$ no es simplemente conexo', '$f$ no es analítica en $D$', 'La curva no es simple', 'La curva no es cerrada'], c: 0, e: 'En esa corona $\\frac1z$ es perfectamente analítica. Pero la corona tiene un agujero.', p: 'Revisa las condiciones una por una.' }]
});
