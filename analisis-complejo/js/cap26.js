'use strict';
GEN.jcil = () => { const [r2, R] = elige([[2, '2'], [4, '4'], [Math.E, 'e'], [10, '10']]), V = azar(2, 20) * 10, r = elige([1, r2]); return { q: `Cilindros con $r_1=1$ a 0 V y $r_2=${R}$ a ${V} V. ¿Cuánto vale $|\\nabla\\varphi|=\\frac ar$ en el cilindro de ${r === 1 ? 'adentro' : 'afuera'}?`, v: V / Math.log(r2) / r, s: `$a=\\frac{${V}}{\\ln ${R}}=${num(V / Math.log(r2), 3)}$. En $r=${r === 1 ? 1 : R}$: $\\frac ar=${num(V / Math.log(r2) / r, 3)}$.` }; };
GEN.jarco = () => { const [c, y, R] = elige([[1, 1, 1.41421356], [3, 4, 5], [4, 3, 5], [2, 1.5, 2.5], [1, 2, 2.23606798], [5, 12, 13], [1, .75, 1.25]]); return { q: `Cables en $z=\\pm${c}$. Una línea de fuerza es un círculo con centro en $${y}i$. ¿Cuál es su radio?`, v: R, s: `Pasa por los dos cables: $R=\\sqrt{c^2+y_0^2}=\\sqrt{${c * c}+${y * y}}=${num(R, 4)}$.` }; };
CAP({
  id: 'julia-polares', parte: 7, cu: 'Cuadernos campoelectroestatico-ejemplo2, 3 y 4', t: 'Cilindros, ángulo y cables en polares', sub: 'Los cuadernos de los ejemplos 2, 3 y 4', fase: ['ln((z-1)/(z+1))', 2.2],
  labs: { jfl: { k: 'jflecha' }, jpo: { k: 'jpolar' }, jsp: { k: 'jsup', v: { q: 'cil', f: '1' } } },
  h: String.raw`
<x-idea>Con cilindros y ángulos conviene dibujar en polares. El programa es el mismo del ejemplo 1, con dos cambios: el orden $(\theta,r)$ y una función que arregla las flechas.</x-idea>
<h2>contour en polares</h2>
${JL('Ejemplo 2: cilindros coaxiales', [
    ['using PyPlot: PyPlot\npyplot()', 'Cambia el motor de dibujo. El motor que Plots usa por defecto (GR) da error con este <code>contour</code> en polares; PyPlot sí lo dibuja.'],
    ['A = [log(r₁) 1; log(r₂) 1]\nB = [φ₁, φ₂]\nresp = A \\ B', 'El mismo sistema, porque ahora $\\varphi=a\\ln r+b$. Con $r_1=1,\\ r_2=2$ y $0,110$ V da $a=158.7,\\ b=0$.'],
    ['φ(r,θ) = a * log(r) + b', 'En Julia <code>log</code> es el logaritmo <b>natural</b>. El de base 10 es <code>log10</code>.'],
    ['rs = range(r₁, stop=r₂, length=100)\nθs = range(0, stop=2*pi, length=100)', 'La rejilla va de un cilindro al otro. Por eso no hay que borrar nada.'],
    ["contour(θs', rs, φ.(rs, θs'), proj=:polar)", '<b>Ojo con el orden: primero θ, después r.</b> En una gráfica polar, el eje «horizontal» es el ángulo.']])}
<p>Los números alrededor del círculo (0, 1, 2, 3, 4, 5, 6) son <b>radianes</b>, no grados. El 3 queda a la izquierda porque $\pi\approx3.14$.</p>
<h2>El problema de las flechas</h2>
<p>En cartesianas, <code>quiver!</code> recibe cuánto avanza la flecha en $x$ y en $y$. En polares recibe <b>cuánto cambia el ángulo</b> y cuánto cambia el radio. Pero el campo viene en otra cosa: cuánto apunta hacia afuera ($F_r$) y cuánto de lado ($F_\theta$), medido como distancia.</p>
<p>No es lo mismo avanzar $0.5$ de lado que girar $0.5$ radianes. Lejos del centro, girar medio radián es un viaje largo; cerca, es casi nada. Para eso está esta función:</p>
${JL('F_polar_trasladada', [
      ['Fr = c*F(r,θ)[1]\nFθ = c*F(r,θ)[2]', 'Las dos componentes del campo, ya encogidas.'],
      ['Δr = sqrt((r + Fr)^2 + Fθ^2) - r', 'Pitágoras. Estás a distancia $r$. Avanzas $F_r$ hacia afuera y $F_\\theta$ de lado. Tu nueva distancia es la hipotenusa. Le restas la que tenías.'],
      ['Δθ = atan(Fθ / (r + Fr))', 'El ángulo de ese mismo triángulo: cateto opuesto entre adyacente.']])}
<p>En el cuaderno está todo en una sola línea y por eso asusta, pero es ese triángulo:</p>
$$\Delta r=\sqrt{(r+cF_r)^2+(cF_\theta)^2}-r$$
$$\Delta\theta=\tan^{-1}\frac{cF_\theta}{r+cF_r}$$
<x-lab id="jfl"></x-lab>
${JL('Y luego se usa así', [
        ['VF = F_polar_trasladada.(R, Θ, VF_polar, c)', 'Con el punto: una pareja $(\\Delta r,\\Delta\\theta)$ para cada punto de la malla.'],
        ['U = getindex.(VF,1)\nV = getindex.(VF,2)', 'Separa las parejas: todos los primeros en <code>U</code>, todos los segundos en <code>V</code>.'],
        ['quiver!(p1, vec(Θ), vec(R); quiver=(vec(V), vec(U)), proj=:polar)', '<code>V</code> va primero y <code>U</code> después. No es un error: es el mismo orden $(\\theta,r)$.']])}
<x-si q="¿Por qué los ángulos llegan sólo hasta <code>2*pi-2*pi/θ_points</code>?"><p>Porque 0 y $2\pi$ son el mismo sitio. Si llegara hasta $2\pi$ habría dos flechas encimadas. Así, con 31 puntos, quedan 31 direcciones distintas.</p></x-si>
<x-ojo c="F_polar_trasladada">Usa <code>atan(y/x)</code> con un solo argumento, que sólo da ángulos entre $-\frac\pi2$ y $\frac\pi2$. Si una flecha es tan larga que cruza el origen ($r+cF_r<0$), sale hacia el lado contrario. La versión segura es <code>atan(c*Fθ, r + c*Fr)</code>, con coma en vez de división. Con los valores iniciales no pasa. En el ejemplo 2 sí pasa si pones $r_1=0.2$ y los voltajes al revés (110 y 0): el campo empuja hacia adentro con más fuerza que el espacio que hay.</x-ojo>
<h2>Las superficies en polares</h2>
<p><code>surface</code> no acepta polares, así que el cuaderno convierte cada punto a mano:</p>
${JL('Coordenadas cilíndricas y trim', [
          ['XC(r,θ,z) = r*cos(θ)\nYC(r,θ,z) = r*sin(θ)\nZC(r,θ,z) = z', 'De polares a cartesianas. La altura se queda igual.'],
          ['function trim(x; val=500)\n  abs(x) > val ? NaN : x\nend', 'Recorta: si el valor es muy grande, lo cambia por <code>NaN</code> y ese punto no se dibuja. Hace falta porque $\\ln r\\to-\\infty$ cerca del centro. El signo <code>?</code> se lee «si pasa eso, entonces…, si no…».']])}
<x-lab id="jsp"></x-lab>
<x-si q="En los cilindros, a la izquierda de la gráfica hay muchas líneas punteadas pegadas. ¿Qué son?"><p>No son líneas de fuerza. $\psi=a\Arg z$ salta de $a\pi$ a $-a\pi$ en el eje real negativo. <code>contour</code> no sabe que es un salto: cree que la función baja muy rápido entre dos puntos vecinos, y mete ahí todos los niveles. En la superficie se ve como una pared vertical.</p></x-si>
<h2>Ejemplo 3: región angular</h2>
<p>Dos placas que forman un ángulo $\alpha$. El potencial depende sólo del ángulo: $\varphi=a+b\theta$, con $a=\frac{\varphi_1+\varphi_2}2$ y $b=\frac{\varphi_2-\varphi_1}\alpha$. Con $0,110$ V y $\alpha=\frac{2\pi}3$: $a=55,\ b=52.52$.</p>
<x-ojo c="el cuaderno de campos, ejemplo 3">Este sí cambia el resultado. El código dice <code>Φ(z) = a + b*angle(z) - im*b*log(z)</code>. Pero <code>log(z)</code> complejo ya trae el ángulo adentro: $-ib\,\Ln z=-ib\ln|z|+b\Arg z$. Entonces el ángulo se suma <b>dos veces</b> y queda $\varphi=a+2b\theta$. Las placas salen a $-55$ y $165$ V, en vez de 0 y 110. Míralo en la barra de color de sus gráficas: la primera va de 0 a 110, y las siguientes de $-55$ a $165$.</x-ojo>
<x-mal m="<code>a + b*angle(z) - im*b*log(z)</code>" b="<code>a + b*angle(z) - im*b*log(abs(z))</code>">También sirve la forma corta que está escrita en su propia fórmula: <code>a - im*b*log(z)</code>. Ejecuté las tres: la primera da $-55$ y $165$ V en las placas; las otras dos, 0 y 110.</x-mal>
<p>Las flechas de ese cuaderno sí están bien, porque se calculan aparte con <code>b/abs(z)</code>.</p>
<h2>Ejemplo 4: dos cables</h2>
<p>Cables con cargas opuestas en $z=c$ y $z=-c$:</p>
$$\Phi(z)=k\,\Ln\frac{z-c}{z+c}\qquad\varphi=k\ln\left|\frac{z-c}{z+c}\right|$$
<p>En los cables $\varphi$ se va a infinito, y por eso aquí <code>trim</code> es indispensable (con <code>val=100</code>).</p>
<p>La parte nueva es de dónde salen las flechas. En vez de una rejilla, el profesor escribe una lista de <b>arcos</b>:</p>
${JL('Flechas sobre las líneas de fuerza', [
            ['circunferences = [\n  ((im, 1.4), (-pi/6, pi+pi/6, 15))\n  …\n]', 'Cada renglón es un arco: centro, radio, ángulo inicial, ángulo final y cuántos puntos. El primero tiene centro en $i$ y radio 1.4.'],
            ['for circ in circunferences', 'Repite lo que sigue para cada arco.'],
            ['polar_c = circ_polar.(θs2, center=z₀[1], R=z₀[2])', 'Los puntos del arco: $z_0+Re^{i\\theta}$. La función usa <code>cis(θ)</code>, que es $e^{i\\theta}$.'],
            ['polar_c[circ_region_inside.(polar_c, R=2)]', 'Un filtro. La función responde <code>true</code> o <code>false</code> para cada punto, y los corchetes se quedan sólo con los <code>true</code>: los que están dentro del círculo de radio 2.'],
            ['points = Polar.(…)', 'Pasa cada punto a la pareja $(\\theta,r)$.']])}
<p>¿Por qué arcos de círculo? Porque las líneas de fuerza de dos cables opuestos <b>son</b> círculos que pasan por los dos cables. Si el centro está en $iy_0$, el radio tiene que ser</p>
$$R=\sqrt{c^2+y_0^2}$$
<p>Con $c=1$ y centro en $i$: $\sqrt2=1.41$. El profesor puso 1.4. Con centro en $-1.96i$: $2.20$, y puso 2.15. Están puestos a ojo, y por eso son casi exactos.</p>
<x-lab id="jpo"></x-lab>
<x-ojo c="el cuaderno de campos, ejemplo 4">El control de $c$ mueve los cables, pero los arcos están escritos con números fijos para $c=1$. Si pones $c=2$, las flechas nacen fuera de las líneas de fuerza. Se arregla escribiendo el radio con la fórmula: <code>((y0*im, sqrt(c^2+y0^2)), …)</code>. También el filtro usa <code>R=2</code> fijo, aunque subas <code>R max</code>.</x-ojo>
${JL('El campo con SymPy y lambdify', [
              ['z = r*exp(im*θ)\ndiff(φ(z), r)', 'Deriva con letras respecto a $r$.'],
              ['….rewrite(sin).simplify()', 'Reescribe con senos y simplifica. Es la parte lenta: en la computadora del profesor tardó 15 y 24 segundos. No está colgado.'],
              ['∇φ_P_r = lambdify(∇φ_Polar_Potential[1], (r,θ))', 'Convierte la fórmula de letras en una función de Julia normal, que recibe números. Sin eso no se puede graficar.']])}
<x-gen ids="jcil,jarco"></x-gen>`,
  quiz: [
    { q: 'En <code>contour(θs\', rs, M, proj=:polar)</code>, ¿qué va primero?', o: ['El ángulo', 'El radio', 'La parte real', 'Da igual'], c: 0, e: 'En polares, el eje «horizontal» es $\\theta$.', p: 'Mira el nombre de la primera lista.' },
    { q: 'Un campo apunta sólo hacia afuera ($F_\\theta=0$). ¿Qué devuelve <code>F_polar_trasladada</code>?', o: ['$\\Delta r=cF_r,\\ \\Delta\\theta=0$', '$\\Delta r=0,\\ \\Delta\\theta=cF_r$', '$\\Delta r=r,\\ \\Delta\\theta=0$', '$0,\\ 0$'], c: 0, e: '$\\sqrt{(r+cF_r)^2}-r=cF_r$ y $\\tan^{-1}0=0$.', p: 'Pon $F_\\theta=0$ en las dos fórmulas.' },
    { q: 'En el ejemplo 3, ¿por qué las placas salen a $-55$ y $165$ V?', o: ['Porque <code>log(z)</code> ya incluye el ángulo y se suma dos veces', 'Porque $\\alpha$ está en grados', 'Porque falta <code>trim</code>', 'Porque $b$ está mal calculado'], c: 0, e: '$-ib\\Ln z$ tiene parte real $b\\Arg z$.', p: 'Escribe $\\Ln z=\\ln|z|+i\\Arg z$ y multiplica por $-ib$.' },
    { q: 'Cables en $\\pm1$. ¿Qué radio tiene la línea de fuerza con centro en $\\frac34i$?', o: ['$1.25$', '$1.75$', '$1$', '$0.75$'], c: 0, e: '$\\sqrt{1+\\frac9{16}}=\\frac54$.', p: 'Tiene que pasar por $z=1$.' },
    { q: '¿Para qué sirve <code>lambdify</code>?', o: ['Para volver una fórmula de letras en una función que recibe números', 'Para derivar', 'Para dibujar flechas', 'Para simplificar'], c: 0, e: 'SymPy trabaja con letras; <code>quiver!</code> necesita números.', p: '¿Qué necesita la gráfica: letras o números?' }]
});
