'use strict';
GEN.jparab = () => { const c = azarN(-4, 4), y = azar(1, 4), m = elige([0, 1]); return m ? { q: `Con $f(z)=z^2$, la recta $x=${c}$ se vuelve una parábola. ¿En qué punto $u$ corta al eje real de $w$?`, v: c * c, s: `$w=(${c}+iy)^2$. En el eje real $v=2(${c})y=0$, o sea $y=0$, y ahí $u=${c}^2=${c * c}$.`.replace(/\(\+?(-\d)\+/, '($1+').replace(/=(-\d)\^2/, '=($1)^2') } : { q: `Con $f(z)=z^2$, ¿a dónde va el punto $${c}+${y}i$ de la malla?`, v: [c * c - y * y, 2 * c * y], s: `$u=x^2-y^2=${c * c}-${y * y}=${c * c - y * y}$ y $v=2xy=2(${c})(${y})=${2 * c * y}$.` }; };
CAP({
  id: 'julia-taller', parte: 7, cu: 'Cuaderno 1intro-mapeo', t: 'El taller de mapeo conforme, resuelto', sub: 'Las cuatro mallas del cuaderno de introducción, con el código completo', fase: ['z^2', 2],
  labs: { jta: { k: 'jtaller' } },
  h: String.raw`
<x-idea>Mapear con la computadora es: hacer una malla de puntos <code>zs</code>, aplicarle $f$ a cada uno, y dibujar las dos mallas lado a lado.</x-idea>
<h2>Qué trae el cuaderno y qué falta</h2>
<p>El archivo <code>1intro-mapeo</code> está <b>incompleto a propósito</b>. Trae la función $f(z)=z^2$, los números de la malla y cuatro títulos: rectas verticales, rectas horizontales, circunferencias concéntricas y ejes radiales. Debajo de cada título hay una línea apagada con <code>#</code> y celdas vacías. No tiene ninguna gráfica: es lo que se llena en clase.</p>
<p>Aquí está lleno. Todo este código lo ejecuté en Julia y funciona.</p>
${JL('Lo que ya viene escrito', [
    ['using Plots\ndefault(size=(400,200))', 'Carga el paquete de gráficas y fija el tamaño de todas las figuras.'],
    ['f(z) = z^2', '<b>El mapeo.</b> Es la única línea que cambias para estudiar otra función.'],
    ['xmin = -2; xmax = 2; xN = 5\nymin = -2; ymax = 2; yN = 5', 'De dónde a dónde va la malla y cuántos puntos tiene.'],
    ['xs = range(xmin, stop=xmax, length=xN)\nys = range(ymin, stop=ymax, length=yN)', 'Las listas: $-2,-1,0,1,2$ para $x$, y lo mismo para $y$.'],
    ['rs = range(.5, stop=1, length=5)\nθs = range(0, stop=2*pi, length=10)', 'Lo mismo en polares: 5 radios entre 0.5 y 1, y 10 ángulos de 0 a $2\\pi$. Como 0 y $2\\pi$ son la misma dirección, en realidad son 9 ángulos distintos.']])}
<h2>Los cuatro dibujos</h2>
${JL('Quita el # y agrega dos líneas', [
      ["# rectas verticales\nzs = xs' .+ im * ys", 'Una columna por cada $x$. En $z$: $x=c$, y se recorre $y$.'],
      ["# rectas horizontales\nzs = xs .+ im * ys'", 'Una columna por cada $y$. En $z$: $y=c$, y se recorre $x$.'],
      ["# circunferencias concéntricas\nzs = rs' .* exp.(θs*im)", '$z=re^{i\\theta}$. Una columna por cada $r$: se recorre el ángulo.'],
      ["# ejes radiales\nzs = rs .* exp.(θs'*im)", 'La misma fórmula. Ahora una columna por cada $\\theta$: se recorre el radio.'],
      ['p1 = plot(zs, title="plano z")', 'Para <b>cualquiera</b> de las cuatro. Si le das números complejos, Plots pone $\\Re z$ en horizontal e $\\Im z$ en vertical.'],
      ['p2 = plot(f.(zs), title="plano w")', '<b>Aquí ocurre el mapeo.</b> Con el punto, $f$ se aplica a cada punto de la malla.'],
      ['plot(p1, p2, layout=(1,2), legend=false, aspect_ratio=:equal)', 'Pone las dos figuras juntas. <code>aspect_ratio=:equal</code> es indispensable: sin eso los ejes tienen escalas distintas y los ángulos de 90° no se ven de 90°.']])}
<x-ojo c="el taller de introducción">Si quitas el <code>#</code> de los cuatro <code>zs = …</code>, Pluto protesta con <b>Multiple definitions for zs</b>: no permite definir el mismo nombre en dos celdas. Ponles nombres distintos (<code>zs1</code>, <code>zs2</code>…) o encierra cada celda entre <code>let</code> y <code>end</code>, que hace privado todo lo que está adentro.</x-ojo>
<x-lab id="jta"></x-lab>
<h2>Por qué salen quebradas</h2>
<p>Si llenas el taller tal como viene, las parábolas parecen dibujadas con regla. No está mal el mapeo. Julia sólo calcula los puntos que le diste y los une con <b>segmentos rectos</b>. Con <code>yN = 5</code>, cada parábola tiene 5 puntos.</p>
<p>La solución es separar dos cosas que en el taller están juntas: <b>cuántas líneas</b> quieres y <b>cuántos puntos</b> tiene cada una.</p>
${JL('La versión con curvas suaves', [
        ['xs = range(-2, stop=2, length=5)', 'Pocas líneas: 5.'],
        ['yf = range(-2, stop=2, length=200)', 'Muchos puntos a lo largo de cada línea: 200. La <code>f</code> es de «fino».'],
        ["zs = xs' .+ im * yf", 'Matriz de 200 filas y 5 columnas: 5 líneas suaves.'],
        ['p1 = plot(zs, title="plano z")\np2 = plot(f.(zs), title="plano w")\nplot(p1, p2, layout=(1,2), legend=false, aspect_ratio=:equal)', 'Igual que antes.']])}
<h2>Comprobar el dibujo con lápiz</h2>
<x-ej t="Una recta vertical con $f(z)=z^2$">¿En qué se convierte $x=c$?
<x-p>$z=c+iy$, con $c$ fijo.</x-p>
<x-p>$w=z^2=\underbrace{c^2-y^2}_{u}+i\,\underbrace{2cy}_{v}$</x-p>
<x-p>De la segunda, $y=\dfrac v{2c}$. Se reemplaza en la primera: $$u=c^2-\frac{v^2}{4c^2}$$</x-p>
<x-r>Es una parábola acostada que abre hacia la izquierda, con la punta en $u=c^2$. Con $c=1$ la punta está en 1; con $c=2$, en 4. Es lo que sale en la gráfica.</x-r></x-ej>
<x-ej t="Una circunferencia con $f(z)=z^2$">¿En qué se convierte $|z|=r$?
<x-p>$z=re^{i\theta}$, con $r$ fijo.</x-p>
<x-p>$w=r^2e^{i2\theta}$</x-p>
<x-r>Otra circunferencia, de radio $r^2$, recorrida <b>dos veces</b>. Los radios $0.5,\ 0.625,\ 0.75,\ 0.875,\ 1$ pasan a $0.25,\ 0.39,\ 0.56,\ 0.77,\ 1$: por eso en $w$ se ven más separadas hacia afuera.</x-r></x-ej>
<x-si q="Dibujé 5 rectas verticales y en $w$ sólo veo 3 curvas. ¿Qué falló?"><p>Nada. $x=2$ y $x=-2$ caen en la misma parábola, porque $(-z)^2=z^2$. Lo mismo $x=1$ y $x=-1$. Y $x=0$ se aplasta sobre el eje real negativo. Quedan 3.</p></x-si>
<x-si q="¿Dónde se ve que es conforme?"><p>Dibuja las verticales y las horizontales juntas. En $z$ se cortan a 90°, y en $w$ las parábolas también. En el laboratorio elige «verticales y horizontales juntas».</p></x-si>
<x-si q="¿Hay algún punto donde no se cumpla?"><p>Sí, $z=0$, porque ahí $f'(z)=2z=0$. La recta $x=0$ y la recta $y=0$ se cortan a 90° en $z$, pero en $w$ caen las dos sobre el eje real, a 180°. El ángulo se duplicó.</p></x-si>
<h2>Con otra función</h2>
<p>Cambias la línea de $f$ y, casi siempre, la región:</p>
<table><thead><tr><th>Escribe</th><th>Región que conviene</th><th>Qué verás en $w$</th></tr></thead><tbody>
<tr><td><code>f(z) = exp(z)</code></td><td>$x$ de $-1$ a $1$, $y$ de $0$ a $\pi$</td><td>Verticales → semicírculos. Horizontales → radios</td></tr>
<tr><td><code>f(z) = sin(z)</code></td><td>$x$ de $-\frac\pi2$ a $\frac\pi2$, $y$ de $-1$ a $1$</td><td>Verticales → hipérbolas. Horizontales → elipses</td></tr>
<tr><td><code>f(z) = 1/z</code></td><td>Que no contenga al 0</td><td>Rectas → circunferencias que pasan por 0</td></tr>
<tr><td><code>f(z) = (z - im)/(z + im)</code></td><td>$y\ge0$ y bien ancha</td><td>El semiplano superior entero cabe en el disco</td></tr>
<tr><td><code>f(z) = conj(z)</code></td><td>Cualquiera</td><td>La malla volteada. Conserva el tamaño del ángulo pero no el sentido: no es conforme</td></tr></tbody></table>
<x-si q="¿Y si la malla pasa justo por un punto donde $f$ se va a infinito?"><p>Con $\frac1z$ y una malla que pasa por 0, Julia calcula <code>NaN</code> en ese punto y la línea se corta ahí. Los vecinos dan números enormes y la gráfica se aleja tanto que no ves nada. Se arregla cambiando los límites: <code>plot(…, xlims=(-3,3), ylims=(-3,3))</code>.</p></x-si>
<x-gen ids="jparab,jforma"></x-gen>`,
  quiz: [
    { q: '¿En qué línea ocurre el mapeo?', o: ['<code>plot(f.(zs))</code>', '<code>zs = xs\' .+ im * ys</code>', '<code>xs = range(…)</code>', '<code>plot(zs)</code>'], c: 0, e: 'Las otras sólo preparan o dibujan la malla del plano $z$.', p: 'Busca dónde aparece $f$.' },
    { q: 'Las curvas en $w$ salen quebradas. ¿Qué cambias?', o: ['Más puntos en la lista <b>sin</b> apóstrofo', 'Más puntos en la lista <b>con</b> apóstrofo', 'El tamaño de la figura', 'La función $f$'], c: 0, e: 'La lista sin apóstrofo es la que se recorre a lo largo de cada línea. Si subes la otra, sólo tendrás más líneas, igual de quebradas.', p: 'Una lista da cuántas líneas hay; la otra, cuántos puntos tiene cada una.' },
    { q: 'Con $f(z)=z^2$, ¿a qué va la recta $x=3$?', o: ['A una parábola con la punta en $u=9$', 'A una parábola con la punta en $u=3$', 'A la recta $u=9$', 'A una circunferencia de radio 9'], c: 0, e: '$u=9-\\frac{v^2}{36}$.', p: 'Pon $z=3+iy$ y eleva al cuadrado.' },
    { q: '¿Para qué sirve <code>aspect_ratio=:equal</code>?', o: ['Para que un ángulo de 90° se vea de 90°', 'Para que las dos figuras midan lo mismo', 'Para calcular más rápido', 'Para que $f$ sea conforme'], c: 0, e: 'Si un eje está más estirado que el otro, los ángulos se deforman en la pantalla aunque el mapeo sea conforme.', p: 'Piensa en una foto estirada a lo ancho.' },
    { q: 'La media circunferencia $|z|=1$, $0\\le\\theta\\le\\pi$, con $f(z)=z^2$ se vuelve…', o: ['Una circunferencia completa', 'Media circunferencia', 'Un cuarto de circunferencia', 'Un segmento'], c: 0, e: 'El ángulo se duplica: de $0$ a $2\\pi$.', p: '$w=e^{2i\\theta}$.' }]
});
