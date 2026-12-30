'use strict';
GEN.jsist = () => { const x1 = azar(-3, 0), x2 = x1 + elige([2, 4, 5]), a = azarN(-9, 9) * 5, b = azar(-4, 6) * 10, m = elige([0, 1]); return { q: `Placas en $x_1=${x1}$ y $x_2=${x2}$, a ${a * x1 + b} V y ${a * x2 + b} V. ¿Cuánto da <code>${m ? 'b' : 'a'}</code> en <code>a, b = [x₁ 1; x₂ 1] \\ [φ₁, φ₂]</code>?`, v: m ? b : a, s: `$a=\\frac{\\varphi_2-\\varphi_1}{x_2-x_1}=\\frac{${a * x2 + b}-(${a * x1 + b})}{${x2}-(${x1})}=${a}$ y $b=\\varphi_1-a\\,x_1=${a * x1 + b}-(${a})(${x1})=${b}$.` }; };
GEN.jlargo = () => { const a = azar(2, 20) * 10, k = azar(1, 10); return { q: `El gradiente es $\\langle ${a},0\\rangle$ y el factor del cuaderno está en ${k}. ¿Cuánto mide la flecha en la gráfica?`, v: a * k / 1000, s: `<code>c = factor/1000</code> $=${k / 1000}$. La flecha mide $${k / 1000}\\cdot${a}=${+(a * k / 1000).toFixed(4)}$ en unidades del eje.` }; };
CAP({
  id: 'julia-campo', parte: 7, cu: 'Cuaderno campoelectroestatico-ejemplo1', t: 'Cómo se dibuja un potencial', sub: 'El cuaderno del ejemplo 1: contour, scatter, quiver y surface', fase: ['55z+55', 2.2],
  labs: { jca: { k: 'jcampo' }, jsu: { k: 'jsup', v: { q: 'pla' } } },
  h: String.raw`
<x-idea>Cada gráfica de campo tiene tres capas: líneas donde el voltaje no cambia (<code>contour</code>), puntos (<code>scatter!</code>) y flechas que salen de esos puntos (<code>quiver!</code>).</x-idea>
<p>El ejemplo 1 son dos placas paralelas en $x=x_1$ y $x=x_2$, con voltajes $\varphi_1$ y $\varphi_2$. Es el problema de las diapositivas 260 a 264, ya resuelto en <a href="#electrostatica">Campos electrostáticos</a>. Aquí miramos el programa. Los otros seis cuadernos copian esta misma estructura, así que vale la pena entenderlo bien.</p>
<h2>Paso 1: hallar a y b</h2>
<p>La solución tiene la forma $\varphi=ax+b$. Las dos placas dan dos ecuaciones:</p>
$$\begin{cases}a\,x_1+b=\varphi_1\\a\,x_2+b=\varphi_2\end{cases}\quad\Longleftrightarrow\quad\begin{bmatrix}x_1&1\\x_2&1\end{bmatrix}\begin{bmatrix}a\\b\end{bmatrix}=\begin{bmatrix}\varphi_1\\\varphi_2\end{bmatrix}$$
${JL('El sistema en Julia', [
    ['A = [x₁ 1; x₂ 1]', 'Una matriz. El espacio separa columnas y el punto y coma separa filas.'],
    ['B = [φ₁, φ₂]', 'El lado derecho.'],
    ['a, b = A \\ B', 'Resuelve y reparte la respuesta en dos variables. Con $\\pm1$ y $0,110$ da $a=55,\\ b=55$.'],
    ['a2 = (φ₂-φ₁)/(x₂-x₁)\nb2 = φ₁ - x₁*(φ₂-φ₁)/(x₂-x₁)', 'La misma cuenta hecha a mano. El profesor pone las dos en pantalla, una entre paréntesis, para comprobar que coinciden.']])}
<h2>Paso 2: las líneas de nivel</h2>
${JL('contour', [
      ['φ(x,y) = a*x + b', 'El potencial.'],
      ['xs = range(x₁, stop=x₂, length=100)\nys = range(y₁, stop=y₂, length=100)', '100 puntos en cada dirección. Aquí ya no son líneas: es una rejilla de 10 000 puntos donde se mide el voltaje.'],
      ['contour(xs, ys, φ)', 'Mide $\\varphi$ en toda la rejilla, elige unos 13 voltajes redondos y une los puntos que tienen el mismo. Color oscuro es voltaje bajo; amarillo, alto.']])}
<p>Para la versión compleja, el cuaderno escribe <code>φ.(xs' .+ im*ys)</code>. Es la misma malla del taller. Lo que cambia es para qué se usa:</p>
<table><thead><tr><th></th><th>En el taller</th><th>Aquí</th></tr></thead><tbody>
<tr><td>La matriz tiene</td><td>puntos $z$</td><td>voltajes $\varphi(z)$</td></tr>
<tr><td>Se dibuja con</td><td><code>plot(zs)</code>: une cada columna</td><td><code>contour(xs, ys, matriz)</code>: une valores iguales</td></tr></tbody></table>
<x-si q="¿Por qué <code>xs'</code> y no <code>ys'</code>?"><p>Porque <code>contour(xs, ys, M)</code> espera que cada <b>columna</b> sea un $x$ y cada <b>fila</b> un $y$. Con <code>xs' .+ im*ys</code> sale justo así. Si pones el apóstrofo en el otro lado, el dibujo sale girado, con $x$ e $y$ cambiados.</p></x-si>
<h2>Paso 3: las flechas</h2>
${JL('scatter! y quiver!', [
        ['c = factor / 1000', 'Un encogedor. $|\\nabla\\varphi|=55$, y una flecha de largo 55 se saldría de una gráfica que mide 2.'],
        ['x = range(x₁, x₂; length=x_points)\ny = range(y₁, y₂; length=y_points)', 'Otra rejilla, mucho más rala: $11\\times11$. Una flecha en cada uno de los 10 000 puntos sería una mancha.'],
        ["X, Y = reim(complex.(x', y))", 'Arma la malla compleja y la parte en dos: la matriz de las $x$ y la matriz de las $y$. Es un truco corto para tener las dos.'],
        ["U, V = c*u.(x',y), c*v.(x',y)", 'Cuánto avanza cada flecha en horizontal y en vertical. Aquí $u=a$ y $v=0$, porque $\\nabla\\varphi=\\langle a,0\\rangle$.'],
        ['scatter!(p1, vec(X), vec(Y), color=:gray, markersize=1)', 'Un puntito gris donde nace cada flecha. <code>vec</code> desarma la matriz y la deja como una sola lista.'],
        ['quiver!(p1, vec(X), vec(Y); quiver=(vec(U), vec(V)), color=:cyan)', 'Las flechas celestes: de $(X,Y)$ a $(X+U,\\ Y+V)$.']])}
<x-lab id="jca"></x-lab>
<x-ojo c="las flechas de los cuadernos">Todas las flechas dibujan $\nabla\varphi$, que apunta hacia donde el voltaje <b>sube</b>. El campo eléctrico es $\vec E=-\nabla\varphi$ y apunta al revés: de más voltaje a menos. Si en un examen te piden dibujar $\vec E$, voltea las flechas. En el código basta un signo: <code>c = -factor/1000</code>.</x-ojo>
<h2>Paso 4: el potencial complejo</h2>
${JL("El ejemplo 1' del cuaderno", [
          ['Φ(z) = a.*z .+ b', '$\\Phi(z)=az+b$. Una función analítica que lo tiene todo adentro.'],
          ['φ(z) = real(Φ(z))', 'Su parte real es el voltaje: da las <b>equipotenciales</b>.'],
          ['ψ(z) = imag(Φ(z))', 'Su parte imaginaria da las <b>líneas de fuerza</b>.'],
          ["p = contour(xs, ys, φ.(xs' .+ im*ys))", 'Primero las equipotenciales, a color.'],
          ["contour!(p, xs, ys, ψ.(xs' .+ im*ys), linestyle=:dot, color=:gray)", 'Encima, por el <code>!</code>, las de fuerza: punteadas y grises. Se cortan siempre a 90°.']])}
<p>El campo sale de cualquiera de las dos. Es Cauchy-Riemann:</p>
$$\nabla\varphi=\langle\varphi_x,\varphi_y\rangle=\langle\psi_y,-\psi_x\rangle$$
<p>Por eso el cuaderno hace dos figuras casi iguales, una con cada fórmula. Que salgan idénticas es la comprobación.</p>
<x-ojo c="el cuaderno de campos, ejemplo 1">El título dice $\langle\psi_y,-\psi_x\rangle$, pero el código calcula <code>V = c*ψ_x.(…)</code>, sin el signo menos. No se nota porque aquí $\psi_x=0$. Si copias esa celda para otro problema, las flechas saldrán con la componente vertical volteada. Además, el eje vertical dice $\varphi$ y debería decir $y$.</x-ojo>
<x-ojo c="las flechas de campos, ejemplo 1′">En esa gráfica hay 121 puntos ($11\times11$), pero las flechas se calculan con <code>xs' .+ im*ys</code>, que son 10 000. Las listas no calzan. Se salva porque el campo es igual en todos lados. Con otro campo, cada flecha tomaría el valor de un punto que no le toca. Lo correcto es <code>φ_x.(complex.(x', y))</code>.</x-ojo>
<h2>Paso 5: la superficie</h2>
<p><code>surface(xs, ys, φ)</code> usa la misma rejilla, pero en vez de unir voltajes iguales los pone como <b>altura</b>. En este ejemplo sale un plano inclinado, como una rampa. <code>cam=(50,20)</code> es desde dónde miras: 50° de giro y 20° de altura.</p>
<x-lab id="jsu"></x-lab>
<x-si q="¿Cuál de las dos conviene en un informe?"><p><code>contour</code> para leer valores y ver ángulos. <code>surface</code> para explicar qué es un potencial: una pelota rodaría hacia el voltaje bajo. En 3D siempre hay algo tapado.</p></x-si>
<h2>Paso 6: comprobar con SymPy</h2>
<p>El final de cada cuaderno verifica Cauchy-Riemann con <b>letras</b>, no con números. SymPy es un paquete que deriva como en el papel.</p>
${JL('Cálculo simbólico', [
            ['x, y, a, b = symbols("x y a b", real=true)', 'Estas variables son letras. <code>real=true</code> es importante: sin eso, SymPy no puede separar parte real e imaginaria.'],
            ['f(z) = a*z + b', 'La función a revisar.'],
            ['diff(real(f(x+im*y)), x)', '$u_x$. Da $a$.'],
            ['diff(imag(f(x+im*y)), y)', '$v_y$. También da $a$. Se cumple la primera ecuación.']])}
<p>La versión polar es igual, con <code>f(r*exp(im*θ))</code> y derivando respecto a <code>r</code> y <code>θ</code>.</p>
<x-gen ids="jsist,jlargo"></x-gen>`,
  quiz: [
    { q: '¿Qué hace <code>contour(xs, ys, φ)</code>?', o: ['Une los puntos que tienen el mismo valor de $\\varphi$', 'Dibuja una línea por cada columna', 'Dibuja flechas', 'Dibuja la derivada de $\\varphi$'], c: 0, e: 'Son las equipotenciales.', p: 'Piensa en las curvas de nivel de un mapa.' },
    { q: 'Cambias el factor de 1 a 5. ¿Qué cambia en el problema físico?', o: ['Nada: sólo se dibujan más largas las flechas', 'El campo es 5 veces mayor', 'El voltaje es 5 veces mayor', 'Las placas se alejan'], c: 0, e: 'El factor es sólo de dibujo.', p: '¿El factor aparece en $\\varphi$?' },
    { q: 'La placa izquierda está a 200 V y la derecha a 0 V. ¿Hacia dónde apuntan las flechas del cuaderno?', o: ['A la izquierda', 'A la derecha', 'Hacia arriba', 'No hay flechas'], c: 0, e: '$\\nabla\\varphi$ apunta a donde sube el voltaje. El campo eléctrico apuntaría a la derecha.', p: 'Dibujan $\\nabla\\varphi$, no $\\vec E$.' },
    { q: '¿Qué sale si pones $x_1=x_2$?', o: ['<code>SingularException</code>: el sistema no tiene solución única', '$a=0$', '$a=b$', 'Una sola placa a 110 V'], c: 0, e: 'Las dos filas de la matriz quedan iguales.', p: 'Escribe la matriz $\\begin{bmatrix}x_1&1\\\\x_2&1\\end{bmatrix}$.' },
    { q: 'En $\\Phi=\\varphi+i\\psi$, ¿qué líneas dibuja <code>contour!</code> con <code>linestyle=:dot</code>?', o: ['$\\psi$ constante: líneas de fuerza', '$\\varphi$ constante: equipotenciales', 'El gradiente', 'Los electrodos'], c: 0, e: 'Las punteadas son siempre las de $\\psi$.', p: 'Las equipotenciales van a color.' }]
});
