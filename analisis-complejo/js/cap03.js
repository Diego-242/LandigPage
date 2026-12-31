'use strict';
GEN.evalf = () => { const a = azarN(-3, 3), b = azarN(-4, 4), z = [azarN(-3, 3), azarN(-3, 3)], con = Math.random() < .35, w = con ? C.add(C.mul([0, a], z), C.k(b, C.conj(z))) : C.add(C.k(a, C.mul(z, z)), C.k(b, z)), z2 = C.mul(z, z); return con ? { q: `Sea $f(z)=${cn([0, a])}\\,z${sg(b)}\\,\\overline z$. Calcula $f(${cn(z)})$.`, v: w, s: `$\\overline z=${cn(C.conj(z))}$. Entonces $${cn([0, a])}(${cn(z)})${sg(b)}(${cn(C.conj(z))})=${pcn(C.mul([0, a], z))}+${pcn(C.k(b, C.conj(z)))}=${cn(w)}$` } : { q: `Sea $f(z)=${a === 1 ? '' : a === -1 ? '-' : a}z^2${sg(b)}z$. Calcula $f(${cn(z)})$.`, v: w, s: `$z^2=${cn(z2)}$. Entonces $${a}(${cn(z2)})${sg(b)}(${cn(z)})=${cn(w)}$` }; };
GEN.derz = () => { const n = azar(2, 4), a = azarN(-3, 3), b = azarN(-4, 4), z = elige([[1, 1], [0, 1], [2, 0], [1, -1], [0, 2], [-1, 1]]), w = C.add(C.k(a * n, C.powi(z, n - 1)), [b, 0]); return { q: `Sea $f(z)=${a}z^{${n}}${sg(b)}z${sg(azar(1, 9))}i$. Calcula $f'(${cn(z)})$.`, v: w, s: `$f'(z)=${a * n}z^{${n - 1}}${sg(b)}$ (la constante con $i$ desaparece). $(${cn(z)})^{${n - 1}}=${cn(C.powi(z, n - 1))}$, así que $f'=${cn(w)}$.` }; };
GEN.noanal = () => { const a = azarN(-4, 4), b = azarN(-4, 4), q = elige([1, 2]), z = q === 1 ? [a, b] : [a, 0]; return q === 1 ? { q: `¿En qué punto NO es analítica $f(z)=\\dfrac{z^2+1}{z${sg(-a)}${b > 0 ? '-' : '+'}${Math.abs(b) === 1 ? '' : Math.abs(b)}i}$?`, v: z, s: `Falla donde el denominador es 0: $z=${cn(z)}$. Arriba no se cancela.` } : { q: `$f(z)=\\dfrac{5}{(z${sg(-a)})^{${azar(2, 5)}}}$ es analítica en todo el plano menos un punto. ¿Cuál?`, v: z, s: `El denominador se anula en $z=${a}$. El exponente no cambia el lugar, sólo qué tan rápido explota.` }; };
CAP({
  id: 'derivada', parte: 1, t: 'Función, límite y derivada', sub: 'La derivada compleja es mucho más exigente que la real', dia: '13–22', fase: ['z^2+3z', 4.2, [-1.5, 0]],
  labs: { ret: { k: 'retrato', v: { f: 'z^2', z: [1, .5] } }, ev: { k: 'evaluar' }, ed: { k: 'epsdelta' }, de: { k: 'derivada' } },
  h: String.raw`
<x-idea>En la recta sólo puedes acercarte a un punto por la izquierda o por la derecha. En el plano hay infinitas direcciones, y la derivada compleja exige que todas den el mismo resultado.</x-idea>
<h2>Qué es una función compleja</h2>
<p>Es una regla que recibe un número complejo $\cz{z}$ y devuelve otro, $\cw{w}=f(z)$. Entra un punto del plano, sale un punto de otro plano. El conjunto de los $z$ permitidos es el <b>dominio de definición</b>, y el conjunto de los $w$ que salen es el <b>rango</b>.</p>
<p>Para dibujar $y=f(x)$ bastaba una hoja: un eje para la entrada, otro para la salida. Aquí la entrada ya ocupa un plano entero y la salida ocupa otro. Harían falta cuatro dimensiones. Por eso dibujamos <b>dos planos</b> lado a lado, o usamos colores.</p>
<p>Toda función compleja se puede partir en dos funciones reales de $x$ y $y$:</p>
$$w=f(z)=u(x,y)+i\,v(x,y)$$
<p>La receta para encontrar $u$ y $v$ es siempre la misma: cambia $z$ por $x+iy$, expande, y junta por un lado lo que no tiene $i$ y por otro lo que sí.</p>
<x-ej t="Ejemplo 1: $f(z)=z^2+3z$" s="14">Encuentra $u$ y $v$. Calcula $f(1+3i)$.
<x-p>Sustituye: $f=(x+iy)^2+3(x+iy)$</x-p>
<x-p>Expande: $x^2+2ixy-y^2+3x+3iy$<small>El $-y^2$ viene de $(iy)^2=i^2y^2$.</small></x-p>
<x-p>Agrupa: $u=x^2-y^2+3x$, $\;v=2xy+3y$</x-p>
<x-p>Evalúa en $x=1,\ y=3$: $u=1-9+3=-5$, $\;v=6+9=15$</x-p>
<x-r>$f(1+3i)=-5+15i$</x-r></x-ej>
<x-ojo s="14">En la penúltima línea dice $(1+3i)^2+3(1+3i)=1-6i-9+3+9i$. El signo está mal: es $+6i$. Con $-6i$ saldría $-5+3i$. El resultado final $-5+15i$ sí es correcto.</x-ojo>
<x-ej t="Ejemplo 2: $f(z)=2iz+6\overline z$" s="15">Encuentra $u$ y $v$. Calcula $f\left(\tfrac12+4i\right)$.
<x-p>Sustituye, con cuidado en el conjugado: $2i(x+iy)+6(x-iy)$</x-p>
<x-p>Expande: $2ix-2y+6x-6iy$<small>$2i\cdot iy=2i^2y=-2y$: un número con $i$ por otro con $i$ da uno real.</small></x-p>
<x-p>Agrupa: $u=6x-2y$, $\;v=2x-6y$</x-p>
<x-p>En $x=\tfrac12,\ y=4$: $u=3-8=-5$, $\;v=1-24=-23$</x-p>
<x-r>$f\left(\tfrac12+4i\right)=-5-23i$</x-r></x-ej>
<x-lab id="ev"></x-lab>

<h2>Cómo leer los gráficos de colores</h2>
<p>El fondo de cada capítulo y varios laboratorios usan un dibujo de colores. Se llama <b>retrato de fase</b>. No aparece en las diapositivas, así que no necesitas estudiarlo para la prueba, pero sirve para <b>ver</b> ceros y polos de un vistazo.</p>
<p>En cada punto $z$ se calcula $f(z)$ y se pinta el punto según el <b>ángulo</b> del resultado:</p>
<table><thead><tr><th>Color</th><th>$f(z)$ apunta a</th></tr></thead><tbody>
<tr><td>Rojo</td><td>0°: real positivo</td></tr><tr><td>Verde</td><td>90°: hacia $i$</td></tr><tr><td>Celeste</td><td>180°: real negativo</td></tr><tr><td>Morado</td><td>270°: hacia $-i$</td></tr>
<tr><td>Negro</td><td>$f(z)$ es casi 0, como junto a un cero</td></tr><tr><td>Blanco</td><td>$f(z)$ es enorme, como junto a un polo</td></tr></tbody></table>
<p>Los <b>anillos</b> son el tamaño: de uno al siguiente, $|f(z)|$ se duplica.</p>
<x-def t="Cómo distinguir un cero de un polo">Da una vuelta <b>antihoraria</b> alrededor del punto. Si los colores salen rojo, verde, celeste, morado, es un <b>cero</b>. Si salen al revés, es un <b>polo</b>. Las veces que se repite la rueda son el <b>orden</b>.</x-def>
<x-lab id="ret"></x-lab>
<x-si q="¿Por qué en $z^2$ cada color sale dos veces?"><p>Porque $z^2$ duplica el ángulo. Al dar una vuelta en $z$, el resultado da dos. Por eso 0 es un cero doble.</p></x-si>
<x-si q="¿Y si un punto tiene todos los colores amontonados sin fin?"><p>Es una singularidad esencial, como $e^{1/z}$ en 0. Tan cerca como quieras, la función apunta a todos lados y toma casi cualquier valor.</p></x-si>
<h2>El límite: el juego de ε y δ</h2>
$$\lim_{z\to z_0}f(z)=L$$
<p>En palabras: si $z$ se acerca a $z_0$, $f(z)$ se acerca a $L$. La definición formal es un juego entre dos personas:</p>
<ol><li>Tu rival escoge un $\varepsilon>0$, tan pequeño como quiera. Es la tolerancia en la salida.</li><li>Tú respondes con un $\delta>0$. Es qué tan cerca de $z_0$ te vas a poner.</li><li>Ganas si <b>todos</b> los $z$ con $0<|z-z_0|<\delta$ cumplen $|f(z)-L|<\varepsilon$.</li></ol>
<p>El límite existe si puedes ganar siempre, sin importar qué $\varepsilon$ te pongan. Nota que se pide $0<|z-z_0|$: el valor en el propio $z_0$ no importa, y $f$ ni siquiera tiene que existir ahí.</p>
<p>Si además $f(z_0)$ existe y es igual al límite, la función es <b>continua</b> en $z_0$: no hay saltos ni huecos. Y si el límite existe, es único.</p>
<x-ej t="Demostrar que un límite es 0" s="17">Sea $u=\dfrac{x^3-y^3}{x^2+y^2}$, $v=\dfrac{x^3+y^3}{x^2+y^2}$. Demuestra que $\lim_{z\to0}f(z)=0$.
<x-p>Queremos que $|u+iv|$ sea chico. Por la desigualdad del triángulo: $|u+iv|\le|u|+|v|$<small>Ir en línea recta nunca es más largo que ir en dos tramos.</small></x-p>
<x-p>Pasa a polares, $x=r\cos\theta$, $y=r\sin\theta$: abajo queda $r^2$ y arriba $r^3$. $$u=r(\cos^3\theta-\sin^3\theta),\quad v=r(\cos^3\theta+\sin^3\theta)$$<small>Este paso es el truco: en polares, «cerca de 0» es simplemente «$r$ pequeño», en cualquier dirección.</small></x-p>
<x-p>Como el seno y el coseno nunca pasan de 1: $|u|\le2r$ y $|v|\le2r$</x-p>
<x-p>Suma: $|f(z)|\le4r=4|z|$</x-p>
<x-p>Para que $4|z|<\varepsilon$ basta pedir $|z|<\varepsilon/4$. Ese es tu $\delta$.</x-p>
<x-r>Con $\delta=\varepsilon/4$ ganas siempre, así que el límite es 0.</x-r></x-ej>
<x-lab id="ed"></x-lab>
<x-si q="¿Cómo demuestro que un límite NO existe?"><p>Basta con encontrar dos caminos que den resultados distintos. Ejemplo: $f(z)=\dfrac{\Re z}{|z|}$ en 0. Por el eje real positivo vale $\frac{x}{x}=1$. Por el eje imaginario vale $\frac{0}{|y|}=0$. Dos valores distintos: no hay límite. Es mucho más fácil que demostrar que sí existe.</p></x-si>

<h2>La derivada compleja</h2>
<p>La fórmula se ve igual que siempre:</p>
$$f'(z_0)=\lim_{\Delta z\to0}\frac{f(z_0+\Delta z)-f(z_0)}{\Delta z}$$
<p>La diferencia está en $\Delta z$. Ahora es un número complejo: una flechita que puede venir de la derecha, de arriba, en diagonal o en espiral. Para que haya derivada, el cociente tiene que acercarse al <b>mismo número</b> por todos esos caminos.</p>
<x-ej t="$f(z)=z^2$ sí se deriva" s="19">Encuentra $f'(z)$ con la definición.
<x-p>$\dfrac{(z+\Delta z)^2-z^2}{\Delta z}=\dfrac{2z\,\Delta z+(\Delta z)^2}{\Delta z}$</x-p>
<x-p>Cancela $\Delta z$: queda $2z+\Delta z$<small>La dirección de $\Delta z$ sólo aparece en un término que se va a cero. Por eso no importa.</small></x-p>
<x-r>$f'(z)=2z$, para todo $z$.</x-r></x-ej>
<x-ej t="$f(z)=\overline z$ no se deriva en ningún lado" s="20">Una función tan simple como reflejar en un espejo.
<x-p>$\dfrac{\overline{z+\Delta z}-\overline z}{\Delta z}=\dfrac{\overline{\Delta z}}{\Delta z}=\dfrac{\Delta x-i\Delta y}{\Delta x+i\Delta y}$</x-p>
<x-p>Camino I, horizontal ($\Delta y=0$): $\dfrac{\Delta x}{\Delta x}=+1$</x-p>
<x-p>Camino II, vertical ($\Delta x=0$): $\dfrac{-i\Delta y}{i\Delta y}=-1$</x-p>
<x-r>$+1\ne-1$. No hay derivada, en ningún punto.</x-r></x-ej>
<x-lab id="de"></x-lab>
<p>Las <b>reglas para derivar</b> son las mismas de cálculo real: suma, producto, cociente, cadena, y $(z^n)'=nz^{n-1}$. No hay que aprender nada nuevo:</p>
$$(fg)'=f'g+fg'\qquad\left(\frac fg\right)'=\frac{f'g-fg'}{g^2}$$
<p>Y si $f$ es derivable en $z_0$, entonces es continua ahí. Al revés no vale: $\overline z$ es continua en todos lados y no es derivable en ninguno.</p>

<h2>Función analítica</h2>
<x-def t="Definición 2.1" s="21"><p>$f$ es <b>analítica en un dominio</b> $D$ si tiene derivada en todos los puntos de $D$.</p><p>$f$ es <b>analítica en un punto</b> $z_0$ si es derivable en toda una vecindad de $z_0$, no sólo en $z_0$.</p><p>Holomorfa quiere decir lo mismo.</p></x-def>
<x-mal m="$|z|^2$ tiene derivada en 0, luego es analítica en 0" b="$|z|^2$ no es analítica en ningún punto">Tener derivada en un punto suelto no basta. Se necesita en toda una vecindad, y $|z|^2$ sólo se deriva en $z=0$.</x-mal>
<p>¿Quiénes son analíticas?</p>
<ul><li><b>Polinomios</b> $c_0+c_1z+\dots+c_nz^n$: en todo el plano.</li><li><b>Funciones racionales</b> $\dfrac{g(z)}{h(z)}$: en todos lados menos donde $h(z)=0$.</li><li><b>Fracciones parciales</b> $\dfrac{c}{(z-z_0)^m}$: en todos lados menos en $z_0$.</li></ul>
<p>Regla práctica: si la fórmula se escribe sólo con $z$, sin $\overline z$, $|z|$, $\Re z$ ni $\Im z$, lo más probable es que sea analítica.</p>
<x-si q="¿Qué pasa si escribo $f=x+iy$? No veo la $z$."><p>Es $z$ disfrazada, y sí es analítica. Lo que importa es si se puede juntar todo en $z$. Un truco: cambia $x=\frac{z+\overline z}{2}$, $y=\frac{z-\overline z}{2i}$ y simplifica. Si al final sobrevive algún $\overline z$, no es analítica.</p></x-si>
<x-si q="¿Por qué hacemos tanto escándalo con «analítica»?"><p>Porque una sola derivada compleja te regala todo: que existan todas las demás derivadas, que la función sea igual a su serie de Taylor, que las integrales por caminos cerrados den cero, y que sus partes real e imaginaria resuelvan Laplace. En cálculo real nada de eso es cierto. Es la palabra más importante del curso.</p></x-si>
<x-gen ids="evalf,derz,noanal"></x-gen>`,
  quiz: [
    { q: 'Si $f(z)=z\\,\\overline z$, ¿cuánto valen $u$ y $v$?', o: ['$u=x^2+y^2,\\ v=0$', '$u=x^2-y^2,\\ v=2xy$', '$u=x^2,\\ v=y^2$', '$u=x^2+y^2,\\ v=2xy$'], c: 0, e: '$(x+iy)(x-iy)=x^2+y^2$. Es siempre real.', p: 'Multiplica $(x+iy)(x-iy)$.' },
    { q: '¿Dónde es analítica $\\dfrac{z+1}{z^2+9}$?', o: ['En todos lados menos en $\\pm3i$', 'En todos lados menos en $\\pm3$', 'En todos lados', 'Sólo en $z=-1$'], c: 0, e: '$z^2+9=0$ da $z=\\pm3i$. El cero del numerador no estorba.', p: 'Busca dónde se anula el denominador, con números complejos.' },
    { q: 'Por un camino el cociente de la derivada tiende a 4, y por otro también a 4. ¿Existe la derivada?', o: ['No se sabe: faltan los demás caminos', 'Sí, y vale 4', 'No existe', 'Sí, si uno es horizontal y otro vertical'], c: 0, e: 'Dos caminos sirven para demostrar que NO existe, si dan distinto. Para demostrar que sí, hay que controlar todos.', p: 'La definición habla de todas las direcciones.' },
    { q: '¿Cuál es continua en todo el plano pero no es derivable en ninguna parte?', o: ['$\\overline z$', '$z^2$', '$\\frac1z$', '$z+5i$'], c: 0, e: 'Reflejar no rompe nada (es continua), pero el cociente depende de la dirección.', p: 'Busca la que incluye el conjugado.' },
    { q: '$f(z)=|z|^2$ tiene derivada en $z=0$. ¿Es analítica en $z=0$?', o: ['No, porque no es derivable en una vecindad de 0', 'Sí, porque existe $f\'(0)$', 'Sí, porque es real', 'No, porque $f(0)=0$'], c: 0, e: 'Analítica en un punto quiere decir derivable en ese punto y en todos los de alrededor.', p: 'Relee la segunda parte de la definición 2.1.' }]
});
