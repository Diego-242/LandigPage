'use strict';
GEN.jang = () => { const [t, w] = elige([['0', 0], ['\\frac12', 0], ['i', 90], ['-i', -90], ['\\frac i2', 2 * Math.atan(.5) * 180 / PI], ['\\frac i3', 2 * Math.atan(1 / 3) * 180 / PI]]), V = azar(1, 6) * 500; return { q: `Placas semicirculares: $-${V}$ V abajo y $${V}$ V arriba. ¿Cuánto vale $\\varphi$ en $z=${t}$?`, v: V * w / 90, s: `$w=\\frac{1+z}{1-z}$ tiene ángulo $${num(w, 2)}°$. El voltaje es proporcional al ángulo y llega a $${V}$ en 90°: $\\varphi=${V}\\cdot\\frac{${num(w, 2)}}{90}=${num(V * w / 90, 2)}$ V.` }; };
GEN.jbeta = () => { const p = azar(-6, 0) * 500, q = p + azar(1, 8) * 1000; return { q: `En el ejemplo 2 pones $P_1=${p}$ y $P_2=${q}$ con $\\alpha=\\pi$. ¿Cuánto vale <code>b</code>?`, v: (q - p) / PI, s: `$b=\\frac{P_2-P_1}\\alpha=\\frac{${q}-(${p})}\\pi=${num((q - p) / PI, 2)}$.` }; };
CAP({
  id: 'julia-mapeo-2', parte: 7, cu: 'Cuaderno mapeoconforme-ejemplo2', t: 'Mapeo conforme, ejemplo 2', sub: 'Las placas semicirculares, una plantilla para tu propio mapeo y la chuleta final', fase: ['(1+z)/(1-z)', 1.8],
  labs: { jm2: { k: 'jm2' }, jss: { k: 'jsup', v: { q: 'sem' } } },
  h: String.raw`
<x-idea>El disco se abre como un libro hasta volverse medio plano. Los dos semicírculos quedan rectos, uno hacia arriba y otro hacia abajo, y el problema se vuelve el de las dos placas en ángulo.</x-idea>
<h2>El problema y su mapeo</h2>
<p>Un círculo de radio 1 partido en dos placas: la de abajo a $-3000$ V y la de arriba a $3000$ V. El mapeo es</p>
$$w=\frac{1+z}{1-z}$$
<table><thead><tr><th>En $z$</th><th>En $w$</th><th>Qué es</th></tr></thead><tbody>
<tr><td>$-1$</td><td>$0$</td><td>Donde se juntan las placas, a la izquierda</td></tr>
<tr><td>$i$</td><td>$i$</td><td>La placa de arriba cae en el eje imaginario positivo: ángulo $\frac\pi2$</td></tr>
<tr><td>$-i$</td><td>$-i$</td><td>La de abajo, en el negativo: ángulo $-\frac\pi2$</td></tr>
<tr><td>$1$</td><td>$\infty$</td><td>La otra juntura se va al infinito</td></tr>
<tr><td>$0$</td><td>$1$</td><td>El centro cae a la derecha: el interior va al semiplano derecho</td></tr></tbody></table>
<p>En $w$ las placas forman un ángulo $\alpha=\pi$. Es el ejemplo 3, con las placas completamente abiertas.</p>
<h2>El código</h2>
${JL('La celda principal', [
    ['α = α_numerator * pi / 4', 'Con el control en 4, $\\alpha=\\pi$. <b>Tiene que quedarse en 4</b>; abajo está por qué.'],
    ['w(z) = (1+z)/(1-z)', '<b>El mapeo.</b>'],
    ['A = [1 -α/2; 1 α/2]\nB = [P₁, P₂]\na, b = A \\ B', '$\\varphi=a+b\\theta$ con $\\theta=\\pm\\frac\\alpha2$ en las placas. Da $a=0$ y $b=\\frac{6000}\\pi=1909.9$.'],
    ['Φ(w) = a + b*angle(w) - im*b*log(abs(w))', 'Aquí sí dice <code>log(abs(w))</code>. Es la versión correcta de la línea que estaba mal en el <a href="#julia-polares">ejemplo 3</a>.'],
    ['φ(z) = real(Φ(w(z)))\nψ(z) = imag(Φ(w(z)))', 'La misma cadena de siempre.']])}
${JL('La gráfica en z', [
      ["contour(θs', rs, φ.(rs.*exp.(im*θs')), ylims=(0,1), proj=:polar)", 'La malla polar cubre justo el disco unitario y todo él es zona válida. Por eso aquí no hay <code>f_region</code>.'],
      ["contour!(θs', rs, trim.(ψ.(rs.*exp.(im*θs'))), proj=:polar, linestyle=:dot)", 'A $\\psi$ sí le hace falta <code>trim</code>: se va a $\\pm\\infty$ en $z=\\pm1$. Recorta en 3000.']])}
<x-lab id="jm2"></x-lab>
<x-si q="¿Qué forma tienen las líneas?"><p>Todas son arcos de círculo. Las equipotenciales pasan por $z=-1$ y $z=1$. Las de fuerza cortan a esas a 90° y su centro está sobre el eje real. Möbius manda rectas y círculos a rectas y círculos, y en $w$ eran rayos y semicírculos.</p></x-si>
<x-si q="¿Qué pasa justo en $z=1$?"><p>$\frac{2}{0}$. En Julia, con complejos, da <code>NaN</code>, y la gráfica se salta el punto. Está bien que lo haga: ahí se tocan una placa a $3000$ y otra a $-3000$, y no hay un voltaje único.</p></x-si>
<x-ojo c="el control de α (mapeo, ejemplo 2)">El control deja escoger $\frac\pi4,\frac{2\pi}4,\frac{3\pi}4,\frac{4\pi}4$, pero sólo el último es este problema. El mapeo <b>siempre</b> abre el disco hasta un ángulo de $\pi$; $\alpha$ no aparece en <code>w(z)</code>. Si lo pones en $\frac\pi2$, las líneas se ven iguales pero las placas quedan a $-6000$ y $6000$ V. Lo comprobé ejecutándolo. Se nota sólo en la barra de color.</x-ojo>
<x-ojo c="un detalle (mapeo, ejemplo 2)">En las dos últimas celdas dice <code>proj=:pola</code>, sin la <code>r</code>. Funciona porque las instrucciones siguientes sí dicen <code>:polar</code>. Si copias sólo esa línea, puede fallar.</x-ojo>
<h2>El campo en el disco</h2>
<p>Las flechas nacen otra vez de arcos escritos a mano, con centro en el eje real: <code>(1.13, 0.5)</code>, <code>(1.2, 0.64)</code>, <code>(1.33, 0.85)</code>… No son números al azar. Para que un círculo corte al círculo unitario a 90°, el centro $x_0$ y el radio cumplen</p>
$$R=\sqrt{x_0^2-1}$$
<table><thead><tr><th>Centro $x_0$</th><th>Radio del cuaderno</th><th>$\sqrt{x_0^2-1}$</th></tr></thead><tbody>
<tr><td>1.13</td><td>0.5</td><td>0.526</td></tr><tr><td>1.2</td><td>0.64</td><td>0.663</td></tr><tr><td>1.33</td><td>0.85</td><td>0.877</td></tr><tr><td>1.8</td><td>1.5</td><td>1.497</td></tr><tr><td>2.45</td><td>2.25</td><td>2.237</td></tr><tr><td>60</td><td>60</td><td>59.99</td></tr></tbody></table>
<p>El último, con centro en 60, es casi una recta: así dibuja la línea de fuerza vertical del centro.</p>
<x-lab id="jss"></x-lab>
<h2>Haz el tuyo: una plantilla</h2>
<p>Este programa dibuja <b>cualquier</b> problema de mapeo conforme. No usa polares, así que no necesita PyPlot ni la función de las flechas. Lo ejecuté en Julia y funciona tal como está.</p>
${JL('Plantilla completa', [
        ['using Plots', ''],
        ['w(z) = (1 + z)/(1 - z)', '<b>1. Tu mapeo.</b>'],
        ['a, b = [1 -pi/2; 1 pi/2] \\ [-3000, 3000]\nΦ(w) = a + b*angle(w) - im*b*log(abs(w))', '<b>2. La solución en el plano w.</b> Ésta es la de las placas en ángulo. Si en $w$ te quedan cilindros, usa <code>a*log(w) + b</code>; si te quedan placas paralelas, <code>a*w + b</code>.'],
        ['dentro(z) = abs(z) < 1', '<b>3. Tu región en z.</b> Responde <code>true</code> si el punto vale. Para los cilindros descentrados: <code>abs(z) < 1 && abs(z - 0.4) > 0.4</code>.'],
        ['xs = range(-1.1, stop=1.1, length=400);  ys = xs\nZ = [dentro(x + im*y) ? Φ(w(x + im*y)) : NaN + NaN*im\n     for y in ys, x in xs]', '<b>4. La rejilla.</b> Se lee: «para cada $y$ y cada $x$, si está dentro calcula, si no, <code>NaN</code>».'],
        ['contour(xs, ys, real.(Z), levels=15, aspect_ratio=:equal)\ncontour!(xs, ys, imag.(Z), levels=-5600:800:5600,\n  color=:gray, linestyle=:dot, colorbar_entry=false)', '<b>5. El dibujo.</b> <code>levels</code> dice cuántas líneas, o exactamente cuáles.'],
        ['plot!(cos, sin, 0, 2pi, color=:black, linewidth=2, label=false)', 'El borde.']])}
<x-si q="¿Cómo sé si mi dibujo está bien?"><p>Tres revisiones rápidas. Una: la barra de color tiene que terminar en los voltajes de los electrodos, ni más ni menos. Dos: cada electrodo tiene que ser una equipotencial. Tres: las punteadas tienen que cortar a las de color a 90°. La primera habría descubierto el error del ejemplo 3.</p></x-si>
<h2>Chuleta: qué tocar para cambiar qué</h2>
<table><thead><tr><th>Quiero…</th><th>Cambio…</th></tr></thead><tbody>
<tr><td>Otro mapeo</td><td><code>w(z)</code> o <code>f(z)</code>, y la región</td></tr>
<tr><td>Curvas más suaves</td><td>Más puntos en la lista sin apóstrofo</td></tr>
<tr><td>Más líneas en la malla</td><td>Más puntos en la lista con apóstrofo</td></tr>
<tr><td>Más equipotenciales</td><td><code>contour(…, levels=20)</code></td></tr>
<tr><td>Ver el campo eléctrico real</td><td><code>c = -factor/1000</code></td></tr>
<tr><td>Flechas más largas</td><td>El factor</td></tr>
<tr><td>Que no aparezca una zona</td><td>Que ahí la función devuelva <code>NaN</code></td></tr>
<tr><td>Que los ángulos se vean bien</td><td><code>aspect_ratio=:equal</code></td></tr>
<tr><td>Sólo las líneas de fuerza</td><td><code>contour(xs, ys, imag.(Z))</code></td></tr></tbody></table>
<h2>Errores que te van a salir</h2>
<table><thead><tr><th>Mensaje</th><th>Qué suele ser</th></tr></thead><tbody>
<tr><td><code>DimensionMismatch</code></td><td>Falta un punto o un apóstrofo</td></tr>
<tr><td><code>SingularException</code></td><td>Los dos electrodos están en el mismo sitio, o $r_1=r_2$</td></tr>
<tr><td><code>UndefVarError: θs</code></td><td>Usas un nombre que no existe, o que era <code>local</code> en otra celda</td></tr>
<tr><td><code>Multiple definitions for zs</code></td><td>Pluto no deja definir el mismo nombre en dos celdas. Usa <code>zs2</code>, o <code>let … end</code></td></tr>
<tr><td><code>MethodError … isless(ComplexF64…)</code></td><td>Comparas con <code>&lt;</code> dos números complejos. Quizá querías <code>abs(z)</code></td></tr>
<tr><td>La gráfica sale vacía</td><td>Todo quedó en <code>NaN</code>: revisa el recorte</td></tr></tbody></table>
<x-gen ids="jang,jbeta"></x-gen>`,
  quiz: [
    { q: '¿Por qué hay que dejar $\\alpha=\\pi$ en este cuaderno?', o: ['Porque el mapeo siempre abre las placas a ese ángulo', 'Porque Julia trabaja en radianes', 'Porque el círculo mide $2\\pi$', 'Para que las líneas salgan suaves'], c: 0, e: 'El sistema tiene que usar el ángulo que de verdad hay en $w$.', p: '¿Dónde caen $i$ y $-i$?' },
    { q: 'En $z=0$, ¿cuánto vale $\\varphi$ con placas a $-3000$ y $3000$ V?', o: ['$0$ V', '$3000$ V', '$1909.9$ V', '$-3000$ V'], c: 0, e: '$w=1$, con ángulo 0. Es el promedio de los dos voltajes.', p: 'Calcula $w(0)$ y su ángulo.' },
    { q: 'La barra de color de tu gráfica va de $-6000$ a $6000$ V, pero las placas están a $\\pm3000$. ¿Qué revisas?', o: ['Que el sistema use el ángulo o radio correcto', 'El número de niveles', 'El factor de las flechas', 'El tamaño de la figura'], c: 0, e: 'El potencial nunca puede pasar de los valores del borde (principio del máximo). Si pasa, la fórmula está mal.', p: 'Un potencial interior no puede superar al del borde.' },
    { q: 'En la plantilla, ¿qué cambias para otra región?', o: ['<code>w</code>, <code>Φ</code> y <code>dentro</code>', 'Sólo <code>levels</code>', 'Sólo <code>xs</code>', '<code>contour</code> por <code>surface</code>'], c: 0, e: 'El mapeo, la solución en $w$ y la condición de pertenencia.', p: 'Son los pasos 1, 2 y 3.' },
    { q: 'Una línea de fuerza del disco tiene centro en $x_0=\\frac54$. ¿Su radio?', o: ['$0.75$', '$0.25$', '$1.25$', '$1.60$'], c: 0, e: '$\\sqrt{\\frac{25}{16}-1}=\\frac34$.', p: '$R=\\sqrt{x_0^2-1}$.' }]
});
