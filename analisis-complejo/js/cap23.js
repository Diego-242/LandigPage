'use strict';
GEN.jforma = () => { const a = azar(3, 12), b = azar(3, 200), m = elige([0, 1, 2]); return m === 0 ? { q: `<code>xs</code> tiene ${a} puntos e <code>ys</code> tiene ${b}. ¿Cuántas líneas dibuja <code>plot(xs' .+ im * ys)</code>?`, v: a, s: `El apóstrofo está en <code>xs</code>, así que hay una columna por cada $x$: ${a} rectas verticales. Los ${b} puntos de <code>ys</code> van a lo largo de cada una.` } : m === 1 ? { q: `<code>xs</code> tiene ${b} puntos e <code>ys</code> tiene ${a}. ¿Cuántas líneas dibuja <code>plot(xs .+ im * ys')</code>?`, v: a, s: `Ahora el apóstrofo está en <code>ys</code>: una columna por cada $y$, o sea ${a} rectas horizontales.` } : { q: `<code>rs</code> tiene ${a} puntos y <code>θs</code> tiene ${b}. ¿Cuántos números hay en la matriz <code>rs' .* exp.(θs*im)</code>?`, v: a * b, s: `Son ${b} filas por ${a} columnas: $${b}\\cdot${a}=${a * b}$ números complejos.` }; };
GEN.jrango = () => { const a = azar(-4, 0), n = azar(3, 6), h = elige([.5, 1, 2]), k = azar(2, n), b = a + h * (n - 1); return { q: `¿Qué número está en la posición ${k} de <code>range(${a}, stop=${b}, length=${n})</code>?`, v: a + h * (k - 1), s: `Son ${n} puntos, o sea ${n - 1} saltos. Cada salto mide $\\frac{${b}-(${a})}{${n - 1}}=${h}$. La posición ${k} es $${a}+${k - 1}\\cdot${h}=${a + h * (k - 1)}$. En Julia se cuenta desde 1.` }; };
CAP({
  id: 'julia-leer', parte: 7, cu: 'Para los siete cuadernos', t: 'Leer Julia sin saber programar', sub: 'Los diez símbolos que hacen falta para entender los cuadernos', fase: ['z^3-1', 2],
  labs: { jma: { k: 'jmalla' } },
  h: String.raw`
<x-idea>Todos los cuadernos del profesor hacen lo mismo: crean muchos puntos, les aplican una fórmula y los dibujan. Si entiendes esas tres cosas, puedes leer cualquiera.</x-idea>
<h2>Qué es un cuaderno de Pluto</h2>
<p>Pluto es el programa donde están escritos los cuadernos. Una página de Pluto está hecha de <b>celdas</b>: cajitas con código. Cuatro cosas que confunden al principio:</p>
<ul>
<li><b>El resultado aparece arriba del código</b>, no abajo.</li>
<li><b>El orden no importa.</b> Una celda puede usar algo que se define más abajo. Pluto averigua quién depende de quién.</li>
<li><b>Todo se recalcula solo.</b> Si cambias un número, se vuelven a ejecutar todas las celdas que lo usan.</li>
<li><b>Los archivos HTML que tienes son una foto.</b> Ves el resultado con los valores iniciales, pero los controles no mueven nada mientras no lo abras en Pluto.</li>
</ul>
${JL('Cómo abrir un cuaderno de verdad', [
    ['import Pkg', 'Se hace una sola vez, después de instalar Julia. <code>Pkg</code> es el instalador de paquetes.'],
    ['Pkg.add("Pluto")', 'Descarga Pluto.'],
    ['using Pluto\nPluto.run()', 'Esto sí se escribe cada vez. Se abre una pestaña en el navegador. En el HTML del profesor, el botón <b>Edit or run this notebook</b> te deja bajar el archivo <code>.jl</code>; ese es el que abres desde Pluto.']])}
<p>La primera vez tarda varios minutos, porque descarga y compila los paquetes de gráficas. No está colgado.</p>
<h2>Los símbolos, uno por uno</h2>
<table><thead><tr><th>En Julia</th><th>Qué significa</th></tr></thead><tbody>
<tr><td><code>im</code></td><td>La unidad imaginaria $i$. El número $3+2i$ se escribe <code>3 + 2im</code>.</td></tr>
<tr><td><code>f(z) = z^2</code></td><td>Define una función. Igual que en el papel.</td></tr>
<tr><td><code>range(a, stop=b, length=n)</code></td><td>$n$ números repartidos por igual entre $a$ y $b$, contando los dos extremos.</td></tr>
<tr><td><code>.</code> (un punto pegado)</td><td>«Hazlo con cada elemento de la lista». Es el símbolo más importante de todos.</td></tr>
<tr><td><code>'</code> (apóstrofo)</td><td>Voltea una columna y la vuelve fila.</td></tr>
<tr><td><code>real(z)</code>, <code>imag(z)</code>, <code>reim(z)</code></td><td>$\Re z$, $\Im z$, y las dos juntas.</td></tr>
<tr><td><code>abs(z)</code>, <code>angle(z)</code></td><td>$|z|$ y $\Arg z$, en radianes entre $-\pi$ y $\pi$.</td></tr>
<tr><td><code>A \ B</code></td><td>Resuelve el sistema $A\vec x=B$. Es la diagonal invertida, no una división.</td></tr>
<tr><td><code>plot(…)</code> y <code>plot!(…)</code></td><td>Sin <code>!</code>, dibujo nuevo. Con <code>!</code>, <b>agrega</b> al dibujo que ya está.</td></tr>
<tr><td><code>NaN</code></td><td>«No es un número». Las gráficas se saltan esos puntos. Sirve para borrar zonas.</td></tr>
<tr><td><code>begin … end</code></td><td>Junta varias líneas en una sola celda. No hace nada más.</td></tr>
<tr><td><code>local p1 = …</code></td><td>Un nombre que sólo vale dentro de esa celda. Así dos celdas pueden usar <code>p1</code> sin pelearse.</td></tr></tbody></table>
<p>Las letras griegas se escriben con diagonal y tabulador: <code>\theta</code> y luego <b>Tab</b> da <code>θ</code>. Los subíndices igual: <code>r\_2</code> + <b>Tab</b> da <code>r₂</code>.</p>
<h2>El punto: hazlo con todos</h2>
<p>Tienes una lista de números y quieres elevar cada uno al cuadrado. En Julia pones un punto entre el nombre de la función y el paréntesis:</p>
${JL('El punto en acción', [
      ['xs = [1, 2, 3]', 'Una lista de tres números.'],
      ['f(x) = x^2', 'Una función para <b>un</b> número.'],
      ['f.(xs)      # [1, 4, 9]', 'Con el punto: la aplica a cada uno.'],
      ['xs .+ 10    # [11, 12, 13]', 'Con los signos, el punto va antes: <code>.+</code>, <code>.*</code>, <code>.^</code>.']])}
<x-mal m="<code>f(zs)</code>" b="<code>f.(zs)</code>">Este error es traicionero. Si <code>zs</code> es una matriz cuadrada y $f(z)=z^2$, sin el punto Julia no se queja: multiplica <b>matrices</b>, que es otra cuenta. Lo probé con la malla del taller: la primera casilla da $30i$ en vez de $8i$. El dibujo sale, pero está mal.</x-mal>
<x-si q="¿Y si la matriz no es cuadrada?"><p>Entonces sí se queja: <code>DimensionMismatch</code>. Si ves esa palabra, casi siempre te falta un punto en algún lado.</p></x-si>
<h2>El apóstrofo: de dos listas a una malla</h2>
<p>Para dibujar una cuadrícula hace falta <b>cada $x$ combinado con cada $y$</b>. El truco es poner una lista acostada (fila) y la otra parada (columna). Al sumarlas con <code>.+</code>, Julia llena la tabla completa:</p>
$$\begin{array}{c|ccc}&\cz{-1}&\cz{0}&\cz{1}\\\hline\cw{0}&-1&0&1\\\cw{1}&-1+i&i&1+i\\\cw{2}&-1+2i&2i&1+2i\end{array}$$
<p>Arriba está <code>xs'</code> (acostada, por el apóstrofo). A la izquierda, <code>ys</code>. Adentro, <code>xs' .+ im * ys</code>.</p>
<p>Y ahora la regla que explica todos los dibujos del taller:</p>
<x-def t="La regla de las columnas"><code>plot(matriz)</code> dibuja <b>una línea por cada columna</b>. Lo que lleva el apóstrofo queda fijo en cada línea; lo que no lo lleva es lo que se recorre.</x-def>
<x-lab id="jma"></x-lab>
<x-si q="En <code>xs' .+ im * ys</code>, ¿qué queda fijo en cada línea?"><p>$x$, porque lleva el apóstrofo. Cada línea tiene un solo $x$ y todos los $y$: es una recta vertical.</p></x-si>
<x-si q="¿Y si le pongo el apóstrofo a los dos?"><p>Quedan dos filas y se suman uno a uno, como si no tuvieran apóstrofo. No sale malla.</p></x-si>
<x-si q="¿Puedo poner el apóstrofo al final, como en <code>exp.(im*θs)'</code>?"><p>Ojo: en números complejos el apóstrofo además <b>conjuga</b>. $e^{i\theta}$ se vuelve $e^{-i\theta}$ y recorres el círculo al revés. Por eso el profesor lo pone sobre <code>θs</code>, que es real: <code>exp.(θs'*im)</code>. Si sólo quieres voltear una lista compleja, usa <code>transpose(…)</code>.</p></x-si>
<h2>Los controles</h2>
${JL('Una barra que cambia un número', [
        ['φ₂: $(@bind φ₂ Scrubbable(-220:10:220, default=110))', '<code>@bind</code> amarra un control a una variable. <code>Scrubbable</code> es un número que se arrastra con el mouse. Aquí va de $-220$ a $220$, de 10 en 10, y empieza en 110.'],
        ['@bind campovectorial CheckBox(default=true)', 'Una casilla. Vale <code>true</code> o <code>false</code>.'],
        ['if campovectorial\n  quiver!(…)\nend', 'Las flechas sólo se dibujan si la casilla está marcada.'],
        ['@bind reset Button("Reset")', 'Un botón. Las celdas de los controles empiezan con la palabra <code>reset</code>: como dependen del botón, al pulsarlo se vuelven a crear con sus valores iniciales.']])}
<x-gen ids="jforma,jrango"></x-gen>`,
  quiz: [
    { q: '¿Qué hace el punto en <code>f.(zs)</code>?', o: ['Aplica $f$ a cada número de <code>zs</code>', 'Multiplica $f$ por <code>zs</code>', 'Deriva $f$', 'Dibuja $f$'], c: 0, e: 'Es el «hazlo con todos».', p: 'Piensa en una lista de números y una función para uno solo.' },
    { q: '<code>xs</code> tiene 7 puntos, <code>ys</code> tiene 100. ¿Qué dibuja <code>plot(xs\' .+ im * ys)</code>?', o: ['7 rectas verticales', '100 rectas verticales', '7 rectas horizontales', '100 rectas horizontales'], c: 0, e: 'El apóstrofo está en <code>xs</code>: hay una línea por cada $x$.', p: 'Lo que lleva apóstrofo queda fijo.' },
    { q: '¿Cuál es la diferencia entre <code>contour</code> y <code>contour!</code>?', o: ['El segundo dibuja encima del dibujo que ya existe', 'El segundo es más rápido', 'El segundo es obligatorio en polares', 'Ninguna'], c: 0, e: 'El signo <code>!</code> avisa que se modifica algo que ya estaba.', p: 'Mira la tabla de símbolos.' },
    { q: 'Quieres que un pedazo de la gráfica no se dibuje. ¿Qué valor le pones a esos puntos?', o: ['<code>NaN</code>', '<code>0</code>', '<code>Inf</code>', '<code>""</code>'], c: 0, e: 'Con <code>NaN</code> la gráfica se los salta. Con 0 los dibujaría a cero volts.', p: 'Tiene que ser algo que no sea un número.' },
    { q: '¿Qué da <code>exp.(im*θs)\'</code>, con el apóstrofo al final?', o: ['$e^{-i\\theta}$ acostado: también conjuga', '$e^{i\\theta}$ acostado', 'Un error', '$e^{i\\theta}$ sin cambios'], c: 0, e: 'En complejos, el apóstrofo es transponer y conjugar.', p: 'Con números reales no pasa nada raro. ¿Y con complejos?' }]
});
