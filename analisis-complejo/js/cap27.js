'use strict';
GEN.jr0 = () => { const [r, a, b, c] = elige([[.4, .5, 2, '2/5'], [.3, 1 / 3, 3, '3/10'], [4 / 17, .25, 4, '4/17'], [5 / 26, .2, 5, '5/26'], [6 / 13, 2 / 3, 1.5, '6/13']]); return { q: `Cilindro de adentro con $\\alpha=r_2=${c.replace(/(\d+)\/(\d+)/, '\\frac{$1}{$2}')}$. ¿Cuánto vale $r_0$?`, v: a, s: `$r_2r_0^2-r_0+r_2=0$, así que $r_0=\\frac{1\\pm\\sqrt{1-4r_2^2}}{2r_2}$. Las raíces son ${num(b, 3)} y ${num(a, 4)}. Se toma la menor que 1: ${num(a, 4)}. Fíjate en que su producto es 1.` }; };
GEN.jaw = () => { const U = azar(4, 30) * 10, r = elige([.5, .25, .2]); return { q: `En el plano $w$ el anillo va de $r_0=${r}$ (a ${U} V) hasta 1 (a 0 V). ¿Cuánto vale $a$ en $\\varphi=a\\ln|w|+b$?`, v: U / Math.log(r), s: `En $|w|=1$: $b=0$. En $|w|=${r}$: $a=\\frac{${U}}{\\ln ${r}}=${num(U / Math.log(r), 3)}$. Sale negativo porque $\\ln ${r}<0$.` }; };
CAP({
  id: 'julia-mapeo-1', parte: 7, cu: 'Cuaderno mapeoconforme-ejemplo1', t: 'Mapeo conforme, ejemplo 1', sub: 'Cómo grafica el profesor los cilindros descentrados', fase: ['(2z-1)/(z-2)', 1.6],
  labs: { jm1: { k: 'jm1' }, jsm: { k: 'jsup', v: { q: 'exc' } } },
  h: String.raw`
<x-idea>El programa nunca resuelve el problema difícil. Lleva cada punto $z$ al plano $w$, lee ahí el voltaje fácil y lo pinta de vuelta en $z$.</x-idea>
<h2>El plan completo en una línea</h2>
$$z\;\xrightarrow{\;w(z)\;}\;w\;\xrightarrow{\;\Phi(w)=a\Ln w+b\;}\;\Phi\;\xrightarrow{\;\Re\;}\;\varphi(z)$$
<p>En el código, esa cadena es literalmente esto:</p>
<pre>φ(z) = real(Φ(w(z)))</pre>
<p>Se lee de adentro hacia afuera: mapea, evalúa el potencial, quédate con la parte real. <b>Todo el mapeo conforme del cuaderno está en esa línea.</b> Lo demás es buscar los números y limpiar el dibujo.</p>
<h2>El problema</h2>
<p>Un tubo de radio $r_1=1$ a 0 V. Adentro, otro tubo de radio $r_2=\frac25$ a 110 V, pero corrido: su centro está en $\alpha=\frac25$. No son concéntricos, así que $a\ln r+b$ no sirve directamente. El mapeo que los centra es</p>
$$w=\frac{z-r_0}{r_0z-1}$$
<x-ej t="De dónde sale r₀" s="278–281">Queremos que los dos extremos del tubo chico caigan simétricos: $0\mapsto r_0$ y $2r_2\mapsto-r_0$.
<x-p>Primera condición: $w(0)=\dfrac{0-b}{0-1}=b$. Entonces $b=r_0$.</x-p>
<x-p>Segunda: $\dfrac{2r_2-r_0}{2r_2r_0-1}=-r_0$</x-p>
<x-p>Multiplica: $2r_2-r_0=-2r_2r_0^2+r_0$</x-p>
<x-p>Ordena y divide para 2: $r_2r_0^2-r_0+r_2=0$<small>Es la ecuación en el recuadro del cuaderno, con $\alpha=r_2$ y todos los signos cambiados.</small></x-p>
<x-p>Con $r_2=0.4$: $r_0=\dfrac{1\pm\sqrt{1-0.64}}{0.8}=\dfrac{1\pm0.6}{0.8}$, o sea $2$ y $0.5$.</x-p>
<x-r>$r_0=0.5$, y $w=\dfrac{z-0.5}{0.5z-1}=\dfrac{2z-1}{z-2}$, igual que en las diapositivas.</x-r></x-ej>
<x-si q="¿Por qué se descarta el 2?"><p>El producto de las raíces es $\frac{r_2}{r_2}=1$, así que una es siempre la inversa de la otra. La que mide más de 1 pondría el tubo chico <b>afuera</b> del grande. Por eso el código escribe <code>minimum(…)</code>: toma la menor.</p></x-si>
<h2>El cálculo, línea por línea</h2>
${JL('La celda principal', [
    ['α = α_numerator / 5\nr₂ = α\nr₁ = 1', 'El control mueve el numerador, y se divide para 5. <code>r₂ = α</code> obliga a que el tubo chico pase siempre por el origen.'],
    ['function quadratic(a, b, c)\n  discr = b^2 - 4*a*c\n  sq = (discr > 0) ? sqrt(discr) : sqrt(discr + 0im)\n  return [(-b - sq)/(2a), (-b + sq)/(2a)]\nend', 'La fórmula general de segundo grado. Si el discriminante no es positivo, le suma <code>0im</code> para que Julia acepte sacar la raíz compleja.'],
    ['r₀ = minimum(quadratic(-r₂, r₂^2-α^2+1, -r₂))', 'Las dos raíces, y se queda con la menor: $0.5$.'],
    ['w(z) = (z - r₀) / (r₀*z - 1)', '<b>El mapeo.</b>'],
    ['A = [log(r₁) 1; log(r₀) 1]\nB = [U₁, U₂]\na, b = A \\ B', 'El sistema de los cilindros <b>concéntricos</b>, con radios 1 y $r_0$. Da $a=-158.7,\\ b=0$.'],
    ['Ln(z) = log(abs(z)) + im*angle(z)\nΦ(w) = a*Ln(w) + b', 'El potencial complejo en $w$.'],
    ['φ(z) = real(Φ(w(z)))\nψ(z) = imag(Φ(w(z)))', '<b>El regreso a $z$.</b> No hace falta despejar $z$ en función de $w$.']])}
<p>Compruébalo a mano en dos bordes: en $z=1$, $w=\frac{0.5}{-0.5}=-1$, $|w|=1$, $\varphi=0$ V. En $z=0$, $w=0.5$, $\varphi=-158.7\ln0.5=110$ V. Correcto.</p>
<h2>Los filtros</h2>
<p>La rejilla polar cubre <b>todo</b> el disco, también el interior del tubo chico, donde el potencial calculado no significa nada. El cuaderno usa tres filtros para borrar lo que sobra:</p>
${JL('trim, trim_min_max y f_region', [
      ['trim(x; val=110) = abs(x) > val ? NaN : x', 'Borra por <b>valor</b>: si pasa de 110, fuera.'],
      ['trim_min_max(x; min=0, max=110) = ((x >= min) & (x <= max)) ? x : NaN', 'Se queda sólo con lo que está entre 0 y 110.'],
      ['function f_region(z, f; α=α, R=r₂)\n  if abs(z-α) >= R\n    return f(z)\n  else\n    return NaN\n  end\nend', 'Borra por <b>posición</b>: si $z$ está dentro del tubo chico, $|z-\\alpha|<r_2$, fuera. Recibe la función $f$ como un dato más, y así sirve para $\\varphi$ y para $\\psi$.']])}
${JL('La gráfica final', [
        ["contour(θs', rs, trim.(f_region.(rs.*exp.(im*θs'), φ)), proj=:polar)", 'De adentro hacia afuera: la malla del taller → calcula $\\varphi$ sólo donde vale → recorta → dibuja niveles.'],
        ["contour!(θs', rs, trim_min_max.(f_region.(…, ψ)), linestyle=:dot)", 'Encima, las líneas de fuerza con $\\psi$ entre 0 y 110: la mitad de arriba de la figura.'],
        ["contour!(θs', rs, trim_min_max.(-f_region.(…, ψ)), linestyle=:dot)", 'Lo mismo con $-\\psi$: la otra mitad. Lo parte en dos para no pasar por el salto de $\\Arg$.'],
        ['scatter!([0], [α], label="…")\nannotate!([-.2], [α], text("α"))', 'Los tres puntos marcados y sus nombres. En polares: primero ángulo, después radio.']])}
<x-lab id="jm1"></x-lab>
<x-si q="¿Por qué en la gráfica del profesor no hay líneas de fuerza del lado derecho?"><p>Porque $\psi$ va de $-498.6$ a $498.6$ (es $a\cdot\Arg w$, y $158.7\,\pi=498.6$), pero <code>trim_min_max</code> sólo deja pasar hasta 110. Lo probé: con <code>max=500</code> aparecen las del lado derecho.</p></x-si>
<x-ojo c="el recorte en 110 (mapeo, ejemplo 1)">El 110 está escrito fijo dentro de <code>trim</code>. Si subes $U_2$ a 200 V con el control, el programa borra toda la zona entre 110 y 200 V y el hueco sale más grande que el tubo. Se arregla recortando según los datos: <code>trim_min_max.(…; min=min(U₁,U₂), max=max(U₁,U₂))</code>.</x-ojo>
<x-ojo c="el límite de α (mapeo, ejemplo 1)">El control llega a $2.25/5=0.45$. Si lo amplías a $2.5/5$, el tubo chico toca al grande, el discriminante es 0 y el código se cae con <code>MethodError</code>: la condición es <code>discr &gt; 0</code>, así que con 0 devuelve complejos, y <code>minimum</code> no sabe comparar complejos. Además $r_0=1$ y habría que dividir para $\ln1=0$. No es sólo un error de programa: dos conductores a distinto voltaje no pueden tocarse.</x-ojo>
<x-si q="¿Puedo separar α de r₂, para un tubo que no pase por el origen?"><p>No basta con cambiar <code>r₂</code>. El código usa $b=r_0$, y eso sólo es cierto cuando $\alpha=r_2$. En general hay que usar la otra fórmula del cuaderno, $b=\frac{(\alpha-r_2)+r_0}{r_0(\alpha-r_2)+1}$. El laboratorio de <a href="#uso-mapeo">Resolver potenciales con mapeo conforme</a> sí trae el caso general.</p></x-si>
<h2>La misma gráfica en el plano w</h2>
<p>Es el ejemplo 2 otra vez. La rejilla va de $r_0$ a 1, no hay nada que filtrar y las líneas de fuerza son radios:</p>
<pre>rs = range(r₀, stop=r₁, length=100)
Φs_w = reim(Φ.(rs .* exp.(im .* θs')))
contour(θs', rs, Φs_w[1], proj=:polar)                   ${cod('# φ')}
contour!(θs', rs, Φs_w[2], proj=:polar, linestyle=:dot)  ${cod('# ψ')}</pre>
<p>Compara las dos figuras: son los <b>mismos voltajes</b> en las mismas líneas, sólo que en una están centradas y en la otra corridas. Eso es lo que significa resolver con mapeo conforme.</p>
<x-lab id="jsm"></x-lab>
<h2>El campo en z, y un atajo</h2>
<p>El profesor deriva $\varphi(z)$ con SymPy, simplifica y la vuelve función con <code>lambdify</code>. En su computadora esas dos celdas tardaron 25 y <b>135 segundos</b>. Hay un camino de una línea, con la regla de la cadena:</p>
$$\nabla\varphi=\overline{\Phi'(z)}=\overline{\frac{a}{w(z)}\,w'(z)}\qquad w'(z)=\frac{r_0^2-1}{(r_0z-1)^2}$$
<p>La barra es el conjugado: $\Phi'=\varphi_x+i\psi_x=\varphi_x-i\varphi_y$, y al conjugar queda $\varphi_x+i\varphi_y$, que es el vector.</p>
<p>Los puntos donde nacen las flechas son otra lista de arcos puestos a ojo, como en los cables. También se pueden calcular: este mapeo tiene una propiedad muy cómoda.</p>
<x-def t="Este mapeo es su propia inversa">Si despejas $z$ de $w=\frac{z-r_0}{r_0z-1}$ obtienes $z=\frac{w-r_0}{r_0w-1}$. Es la misma fórmula: <code>w(w(z))</code> te devuelve $z$.</x-def>
<p>Entonces los radios del plano $w$, que son las líneas de fuerza fáciles, pasados otra vez por <code>w</code> dan las líneas de fuerza de $z$:</p>
${JL('Flechas y líneas de fuerza exactas (código completo, probado)', [
          ['using Plots\nimport PyPlot; pyplot()\nr₂ = 0.4;  α = r₂;  r₀ = 0.5\nw(z)  = (z - r₀) / (r₀*z - 1)\ndw(z) = (r₀^2 - 1) / (r₀*z - 1)^2\na, b = [log(1) 1; log(r₀) 1] \\ [0, 110]\nφ(z) = a * log(abs(w(z))) + b\n∇φ(z) = conj(a / w(z) * dw(z))', 'Datos, mapeo, su derivada y el campo como un número complejo.'],
          ["f_region(z) = abs(z - α) >= r₂ ? φ(z) : NaN\nrs = range(0, stop=1, length=100)\nθs = range(0, stop=2*pi, length=200)\np = contour(θs', rs, f_region.(rs .* exp.(im*θs')), proj=:polar, ylims=(0,1))", 'Las equipotenciales, con el filtro por posición.'],
          ["ρ = range(r₀, stop=1, length=60)\nβ = range(0, stop=2*pi, length=25)[1:24]\nL = w.(ρ .* exp.(im*β'))\nplot!(p, angle.(L), abs.(L), color=:gray, linestyle=:dot, proj=:polar, label=false)", '24 radios en $w$, llevados a $z$. Es la malla de «ejes radiales» del taller. Salen completas, sin recortes ni saltos.'],
          ["B = w.(range(r₀, stop=1, length=5) .* exp.(im*β'))\nP = B .+ 0.0004 .* ∇φ.(B)", 'Las bases de las flechas, sobre esas líneas, y sus puntas.'],
          ['quiver!(p, vec(angle.(B)), vec(abs.(B));\n  quiver=(vec(angle.(P ./ B)), vec(abs.(P) .- abs.(B))),\n  color=:cyan, proj=:polar)', '$\\Delta\\theta$ es el ángulo de $\\frac PB$ y $\\Delta r=|P|-|B|$. Con números complejos ya no hace falta <code>F_polar_trasladada</code>.']])}
<x-si q="¿Dónde es más fuerte el campo?"><p>Del lado derecho, donde los tubos casi se tocan: hay 110 V en apenas $0.2$ de distancia. Ahí las flechas salen mucho más largas. En el laboratorio marca «flechas» y compara.</p></x-si>
<x-gen ids="jr0,jaw"></x-gen>`,
  quiz: [
    { q: '¿Qué hace <code>φ(z) = real(Φ(w(z)))</code>?', o: ['Lleva $z$ al plano $w$ y lee ahí el voltaje', 'Resuelve la ecuación de Laplace en $z$', 'Dibuja el plano $w$', 'Calcula la inversa de $w$'], c: 0, e: 'Por eso no hace falta despejar $z$.', p: 'Léelo de adentro hacia afuera.' },
    { q: 'Con $r_2=0.4$ las raíces son 0.5 y 2. ¿Por qué se usa 0.5?', o: ['Con 2, el tubo de adentro quedaría afuera del grande', 'Porque 2 no cumple la ecuación', 'Porque es más fácil', 'Da igual cuál'], c: 0, e: 'El tubo chico tiene que caer dentro de $|w|=1$.', p: '$|w|=r_0$ es la imagen del tubo de adentro.' },
    { q: '¿Cuál es la diferencia entre <code>trim</code> y <code>f_region</code>?', o: ['<code>trim</code> borra por valor; <code>f_region</code>, por posición', 'Ninguna', '<code>trim</code> es para $\\psi$ y <code>f_region</code> para $\\varphi$', '<code>f_region</code> es más lenta'], c: 0, e: 'La segunda no depende de los voltajes.', p: 'Una mira el voltaje; la otra, dónde está el punto.' },
    { q: 'Pones $U_2=200$ y el hueco blanco crece. ¿Qué pasó?', o: ['<code>trim</code> borra todo lo que pasa de 110', 'El tubo es más grande', 'El mapeo cambió', '$r_0$ cambió'], c: 0, e: 'El mapeo depende sólo de la geometría, no de los voltajes.', p: '¿Qué número está escrito fijo en el código?' },
    { q: 'En $z=0.8$, ¿cuánto vale $w=\\frac{2z-1}{z-2}$?', o: ['$-0.5$', '$0.5$', '$-1$', '$0$'], c: 0, e: '$\\frac{0.6}{-1.2}=-0.5$. Es $-r_0$: el otro extremo del tubo chico.', p: 'Sustituye con calma.' }]
});
