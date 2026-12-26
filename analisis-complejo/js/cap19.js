'use strict';
GEN.moev = () => { const M = elige([[[1, 0], [0, -1], [1, 0], [0, 1]], [[1, 0], [1, 0], [-1, 0], [1, 0]], [[2, 0], [-1, 0], [1, 0], [-2, 0]], [[0, 1], [1, 0], [1, 0], [0, 1]]]), z = elige([[1, 0], [0, 0], [0, 2], [2, 0], [-1, 0], [1, 1]]), d = C.add(C.mul(M[2], z), M[3]); if (C.abs(d) < 1e-9) return GEN.moev(); const w = moe(M)(z); return { q: `Evalúa $w=\\dfrac{${linT(M[0], M[1])}}{${linT(M[2], M[3])}}$ en $z=${cn(z)}$.`, v: w, s: `$\\dfrac{${cn(C.add(C.mul(M[0], z), M[1]))}}{${cn(d)}}=${cn(w)}$` }; };
GEN.mopolo = () => { const a = azarN(-4, 4), b = azar(-4, 4), c = azarN(-3, 3), d = azarN(-5, 5); if (a * d === b * c) return GEN.mopolo(); const q = elige([0, 1]); return { q: q ? `¿A dónde manda $w=\\dfrac{${a}z${sg(b)}}{${c}z${sg(d)}}$ el punto $z=\\infty$?` : `¿Qué punto $z$ manda al infinito $w=\\dfrac{${a}z${sg(b)}}{${c}z${sg(d)}}$?`, v: q ? a / c : -d / c, s: q ? `$\\frac ac=\\frac{${a}}{${c}}=${num(a / c)}$` : `Donde el denominador es 0: $z=-\\frac dc=${num(-d / c)}$` }; };
GEN.mofijo = () => { const p = azar(-4, 4), q = (() => { let v; do v = azar(-4, 4); while (v === p); return v; })(), a = azarN(1, 5); const s = p + q, m = p * q, mayor = Math.max(p, q); return { q: `Encuentra el <b>mayor</b> de los puntos fijos de $w=\\dfrac{${a + s}z${sg(-m)}}{z${sg(a)}}$.`, v: mayor, s: `$z=w\\Rightarrow z^2${sg(a)}z=${a + s}z${sg(-m)}\\Rightarrow z^2${sg(-s)}z${sg(m)}=0$. Raíces $${p}$ y $${q}$. La mayor es $${mayor}$.` }; };
CAP({
  id: 'mobius', parte: 5, t: 'Transformaciones de Möbius', sub: 'Tres puntos y sus destinos lo deciden todo', dia: '234–254', fase: ['(z-i)/(z+i)', 3],
  labs: { mo: { k: 'mobius' }, cu: { k: 'mapeo', t: 'De una cuña a un disco', d: 'La combinación de la diapositiva 253: primero $z^3$ abre la cuña hasta medio plano, y luego una Möbius lo enrolla en un disco.', v: { f: 'i (z^3-1)/(z^3+1)', fig: 'pol', r0: 0, r1: 4, t0: -30, t1: 30, z: [1, .2] }, g_: { z: { s: 2.2 }, w: { s: 1.6 } }, pre: [['Paso 1: $z^3$', { f: 'z^3', fig: 'pol', r0: 0, r1: 1.4, t0: -30, t1: 30 }], ['Completa', { f: 'i (z^3-1)/(z^3+1)', fig: 'pol', r0: 0, r1: 4, t0: -30, t1: 30 }], ['Cuña de 45° con $z^4$', { f: 'i (z^4-1)/(z^4+1)', fig: 'pol', r0: 0, r1: 4, t0: -22.5, t1: 22.5 }]] } },
  h: String.raw`
<x-idea>Las transformaciones de Möbius son las que mandan círculos en círculos. Dime a dónde van tres puntos y te digo a dónde van todos.</x-idea>
<h2>La definición</h2>
<x-def t="Definición 6.1" s="234">$$w=\frac{az+b}{cz+d}\qquad ad-bc\ne0$$ También se llama transformación fraccionaria lineal o bilineal. Su inversa es $z=\dfrac{dw-b}{-cw+a}$, otra Möbius.</x-def>
<p>Todo lo del capítulo de mapeos básicos está incluido: traslación ($z+b$), rotación y estiramiento ($az$), inversión ($\frac1z$). Y al revés: toda Möbius es una cadena de esas tres.</p>
<x-si q="¿Qué pasa si $ad-bc=0$?"><p>Arriba y abajo son proporcionales y se cancelan: $\frac{2z+4}{z+2}=2$ para todo $z$. El plano entero se aplasta en un punto. Además la derivada es $w'=\dfrac{ad-bc}{(cz+d)^2}$, que sería 0 en todas partes. Con $ad-bc\ne0$ nunca se anula: <b>siempre es conforme</b>.</p></x-si>
<h3>El infinito es un punto más</h3>
<ul><li>$z=-\dfrac dc$ (denominador cero) se va a $w=\infty$.</li><li>$z=\infty$ cae en $w=\dfrac ac$.</li><li>Si $c=0$, el infinito se queda en el infinito.</li></ul>
<p>En la esfera de Riemann no hay nada raro en esto: $\infty$ es sólo el polo norte.</p>
<h3>Puntos fijos</h3>
<p>Son los que no se mueven: $f(z)=z$. Se resuelve $cz^2-(a-d)z-b=0$, una ecuación de segundo grado, así que hay <b>a lo mucho dos</b>. Si te dicen que hay tres o más, la transformación es la identidad.</p>
<table><thead><tr><th>Transformación</th><th>Puntos fijos</th></tr></thead><tbody><tr><td>$w=z$</td><td>todos</td></tr><tr><td>$w=\frac1z$</td><td>$\pm1$</td></tr><tr><td>rotación $w=az$, $|a|=1$</td><td>el 0 (y $\infty$)</td></tr><tr><td>traslación $w=z+b$</td><td>ninguno en el plano finito</td></tr></tbody></table>
<h3>Círculos y rectas</h3>
<x-def t="Teorema 6.3" s="238">Toda Möbius manda el conjunto de rectas y circunferencias en sí mismo.</x-def>
<p>Ya lo sabías para $\frac1z$. Trasladar, girar y estirar tampoco estropean un círculo. Como toda Möbius es una cadena de esas, tampoco. Y como un círculo queda determinado por <b>tres puntos</b>, basta con seguir tres.</p>
<h2>Tres puntos bastan</h2>
<x-def t="Teorema 6.4: razón cruzada" s="241">Hay una sola Möbius que manda $z_1,z_2,z_3$ a $w_1,w_2,w_3$: $$\frac{w-w_1}{w-w_3}\cdot\frac{w_2-w_3}{w_2-w_1}=\frac{z-z_1}{z-z_3}\cdot\frac{z_2-z_3}{z_2-z_1}$$ Si algún punto es $\infty$, el cociente de las dos diferencias que lo contienen se cambia por 1.</x-def>
<p>¿Por qué funciona? El lado derecho vale 0 en $z_1$, 1 en $z_2$ e $\infty$ en $z_3$. El izquierdo hace lo mismo con las $w$. Igualarlos empareja los tres puntos.</p>
<h3>Receta para mapear una región en otra</h3>
<ol><li>Toma tres puntos en el <b>borde</b> de la región, en orden de recorrido.</li><li>Decide a dónde van en el borde de la imagen, en el mismo sentido: si la región queda a tu izquierda al caminar $z_1\to z_2\to z_3$, la imagen debe quedar a tu izquierda al caminar $w_1\to w_2\to w_3$.</li><li>Despeja $w$ de la razón cruzada.</li><li>Prueba con un punto interior. Si cayó afuera, intercambia dos de las $w$.</li></ol>
<x-ej t="Ejemplo 1: semiplano superior al disco unitario" s="243">$-1,\,0,\,1\;\mapsto\;-1,\,-i,\,1$.
<x-p>Sustituye: $\;\dfrac{w+1}{w-1}\cdot\dfrac{-i-1}{-i+1}=\dfrac{z+1}{z-1}\cdot\dfrac{0-1}{0+1}$</x-p>
<x-p>Simplifica las constantes: $\dfrac{-i-1}{-i+1}=-i$. Queda $\;i\,\dfrac{w+1}{w-1}=\dfrac{z+1}{z-1}$</x-p>
<x-p>Despeja $w$: multiplica en cruz, junta las $w$ de un lado.</x-p>
<x-p>Punto de prueba: $z=i$ da $w=0$, el centro del disco. Va adentro. ✓</x-p>
<x-r>$w=\dfrac{z-i}{-iz+1}$</x-r></x-ej>
<x-ej t="Ejemplo 2: transformación de Cayley (con infinito)" s="245">$0,\,1,\,\infty\;\mapsto\;-1,\,-i,\,1$.
<x-p>En el lado derecho, $\dfrac{z_2-z_3}{z-z_3}$ con $z_3=\infty$ se cambia por 1. Queda sólo $\dfrac{z-0}{1-0}=z$</x-p>
<x-p>$\dfrac{w+1}{w-1}\cdot(-i)=z$. Despeja: $w=\dfrac{z-i}{z+i}$</x-p>
<x-p>Si $z=x$ es real, $|x-i|=|x+i|$, así que $|w|=1$: el eje real va al círculo.</x-p>
<x-r>$w=\dfrac{z-i}{z+i}$. Interpretación: compara la distancia a $i$ con la distancia a $-i$. Arriba estás más cerca de $i$, y por eso $|w|<1$.</x-r></x-ej>
<x-ej t="Ejemplo 3: disco al semiplano derecho" s="247">$-1,\,i,\,1\;\mapsto\;0,\,i,\,\infty$.
<x-p>$w=\dfrac{1+z}{1-z}$. Comprueba: $-1\to0$, $\;i\to\dfrac{1+i}{1-i}=i$, $\;1\to\infty$ ✓</x-p>
<x-p>$\Re w=\dfrac{1-|z|^2}{|1-z|^2}$, positivo justo cuando $|z|<1$.</x-p>
<x-r>El disco se abre en el semiplano derecho. La usarás para las placas semicirculares.</x-r></x-ej>
<x-ej t="Ejemplo 4: semiplano en semiplano" s="249">$-2,\,0,\,2\;\mapsto\;\infty,\,\frac14,\,\frac38$.
<x-p>$w=\dfrac{z+1}{2z+4}$. Comprueba: $-2\to\infty$, $0\to\frac14$, $2\to\frac38$ ✓</x-p>
<x-r>Cuando $a,b,c,d$ son reales y $ad-bc>0$, el semiplano superior va en sí mismo. Aquí $ad-bc=4-2=2$. Si fuera negativo, se voltearía al de abajo.</x-r></x-ej>
<x-ej t="Discos en discos" s="251">
<x-p>$w=\dfrac{z-z_0}{\overline{z_0}\,z-1}$ con $|z_0|<1$ manda el disco unitario en sí mismo, y $z_0$ al centro.</x-p>
<x-p>Si $|z|=1$, entonces $|z-z_0|=|\overline z-\overline{z_0}|=|z||\overline z-\overline{z_0}|=|1-\overline{z_0}z|$, y el cociente mide 1.</x-p>
<x-r>Con $z_0=\frac12$: $w=\dfrac{2z-1}{z-2}$. Será la clave de los cilindros descentrados.</x-r></x-ej>
<x-lab id="mo"></x-lab>
<h2>Combinar mapeos</h2>
<p>Las Möbius no pueden abrir una esquina, porque son conformes. Las potencias sí. Juntas hacen casi todo.</p>
<x-ej t="La cuña $-\frac\pi6\le\arg z\le\frac\pi6$ al disco" s="253">
<x-p>$Z=z^3$ triplica los ángulos: la cuña de 60° pasa a ser de 180°, el semiplano derecho.</x-p>
<x-p>$w=i\dfrac{Z-1}{Z+1}$ manda el semiplano derecho al disco ($Z=1$ va al centro).</x-p>
<x-r>$w=i\,\dfrac{z^3-1}{z^3+1}$</x-r></x-ej>
<x-lab id="cu"></x-lab>
<h2>Preguntas para pensar</h2>
<x-si q="¿Por qué tres puntos, si hay cuatro constantes $a,b,c,d$?"><p>Porque multiplicar las cuatro por el mismo número no cambia la función. Sólo importan las proporciones, y esas son tres.</p></x-si>
<x-si q="¿Puede una Möbius mandar un disco en un cuadrado?"><p>No. Los bordes deben ser círculos o rectas completos. El mapeo existe (lo garantiza el teorema de Riemann), pero no es de Möbius.</p></x-si>
<x-si q="¿El centro de un círculo va al centro de su imagen?"><p>En general no. En el ejemplo de los discos, el que va al centro es $z_0$, no el 0. Es un error muy común.</p></x-si>
<x-si q="¿Se pueden usar matrices?"><p>Sí. Componer dos Möbius es multiplicar sus matrices $\begin{pmatrix}a&b\\c&d\end{pmatrix}$, y la inversa es la matriz inversa. El laboratorio lo hace así por dentro.</p></x-si>
<x-gen ids="moev,mopolo,mofijo"></x-gen>`,
  quiz: [
    { q: '¿Cuántos puntos fijos puede tener una Möbius que no sea la identidad?', o: ['A lo mucho 2', 'Exactamente 2', 'A lo mucho 3', 'Infinitos'], c: 0, e: 'Salen de una ecuación de segundo grado.', p: 'Resuelve $z=\\frac{az+b}{cz+d}$.' },
    { q: '$w=\\frac{z-i}{z+i}$ manda el semiplano inferior a…', o: ['el exterior del disco unitario', 'el disco unitario', 'el semiplano superior', 'el semiplano izquierdo'], c: 0, e: 'Abajo estás más cerca de $-i$: $|z-i|>|z+i|$ y $|w|>1$.', p: 'Prueba $z=-2i$.' },
    { q: '$w=\\frac{3z+1}{z-2}$. ¿Qué recta o círculo sale del círculo $|z|=2$?', o: ['Una recta', 'Una circunferencia', 'Un punto', 'Una elipse'], c: 0, e: '$z=2$ está en el círculo y se va a $\\infty$. Lo que pasa por $\\infty$ es una recta.', p: '¿Algún punto del círculo se va al infinito?' },
    { q: 'Al mapear una región, tu punto de prueba interior cayó afuera de la imagen deseada. ¿Qué haces?', o: ['Intercambio dos de los puntos $w$', 'Cambio el signo de $w$', 'Sumo 1', 'No tiene arreglo'], c: 0, e: 'Eso invierte el sentido de recorrido y cambia el lado.', p: 'El problema es el sentido en que se recorre el borde.' }]
});
