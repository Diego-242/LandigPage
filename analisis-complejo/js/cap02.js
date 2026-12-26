'use strict';
GEN.gradiente = () => { const a = azarN(-3, 3), b = azar(-4, 4), c = azar(-4, 4), x = azar(-3, 3), y = azar(-3, 3), v = 2 * a * x + b, w = -2 * a * y + c, q = elige([0, 1]); return { q: `Sea $\\varphi=${a === 1 ? '' : a === -1 ? '-' : a}(x^2-y^2)${b ? sg(b) + 'x' : ''}${c ? sg(c) + 'y' : ''}$. ¿Cuánto vale la componente $V_${q + 1}$ del campo $\\vec V=\\nabla\\varphi$ en $(${x},${y})$?`, v: q ? w : v, s: `$V_1=\\varphi_x=${2 * a}x${b ? sg(b) : ''}$ y $V_2=\\varphi_y=${-2 * a}y${c ? sg(c) : ''}$. En $(${x},${y})$: $\\vec V=\\langle${v},\\ ${w}\\rangle$.` }; };
GEN.diverg = () => { const a = azarN(-4, 4), b = azarN(-4, 4), c = azarN(-4, 4), d = elige([-a, azarN(-4, 4)]), q = elige([0, 1]); return { q: `Sea $\\vec V=\\langle ${a}x${sg(b)}y,\\ ${c}x${sg(d)}y\\rangle$. ¿Cuánto vale ${q ? 'el rotacional $\\frac{\\partial V_2}{\\partial x}-\\frac{\\partial V_1}{\\partial y}$' : 'la divergencia $\\frac{\\partial V_1}{\\partial x}+\\frac{\\partial V_2}{\\partial y}$'}?`, v: q ? c - b : a + d, s: q ? `$\\frac{\\partial V_2}{\\partial x}=${c}$ y $\\frac{\\partial V_1}{\\partial y}=${b}$. La resta da $${c - b}$. ${c === b ? 'Es irrotacional.' : 'No es cero, así que no es gradiente de nada.'}` : `$\\frac{\\partial V_1}{\\partial x}=${a}$ y $\\frac{\\partial V_2}{\\partial y}=${d}$. La suma da $${a + d}$. ${a + d ? 'Hay una fuente o un sumidero.' : 'Es incompresible.'}` }; };
CAP({
  id: 'campos', parte: 0, t: 'Para qué sirve: campos y Laplace', sub: 'Por qué un ingeniero termina estudiando $f(z)$', dia: '2–8', fase: ['z^2', 2.2],
  labs: { campo: { k: 'campo' } },
  h: String.raw`
<x-idea>Agua que fluye, calor que se reparte, voltaje entre dos placas: en dos dimensiones, todos obedecen la misma ecuación. Y las funciones complejas la resuelven gratis.</x-idea>
<h2>¿Qué es un campo?</h2>
<p>Un <b>campo escalar</b> pone un número en cada punto del plano: la temperatura en cada lugar de una placa. Un <b>campo vectorial</b> pone una flecha: hacia dónde y con qué fuerza sopla el viento en cada lugar.</p>
<p>Del primero se saca el segundo con el <b>gradiente</b>, que apunta hacia donde más rápido sube el número:</p>
$$\vec F=\nabla f=\left\langle\frac{\partial f}{\partial x},\frac{\partial f}{\partial y}\right\rangle$$
<p>Imagina una montaña. La altura es el campo escalar $f$. En cada punto, la flecha $\nabla f$ te dice por dónde se sube más empinado.</p>
<x-si q="¿Toda colección de flechas es el gradiente de alguna montaña?"><p>No. Piensa en flechas que giran en círculo alrededor de un punto. Si fueran un gradiente, al dar la vuelta siguiéndolas siempre estarías subiendo, y al terminar estarías otra vez en el mismo lugar, pero más alto. Imposible. Los campos gradiente no pueden tener remolinos.</p></x-si>

<h2>Tres palabras: estable, incompresible, irrotacional</h2>
<p>Las diapositivas ordenan los campos de más general a más especial:</p>
<table><thead><tr><th>Campo</th><th>Qué cumple</th><th>En palabras</th></tr></thead><tbody>
<tr><td>Vectorial</td><td>cualquier $\vec F$</td><td>flechas sin condiciones</td></tr>
<tr><td>Gradiente</td><td>$\vec F=\nabla f$, entonces $\nabla\times\vec F=0$</td><td>sin remolinos. Es conservativo: en un viaje cerrado no ganas ni pierdes energía</td></tr>
<tr><td>Potencial</td><td>$\nabla\times\vec F=0$ y además $\nabla\cdot\vec F=0$</td><td>sin remolinos y sin fuentes</td></tr></tbody></table>
<ul>
<li><b>Estable:</b> $\dfrac{\partial\vec V}{\partial t}=0$. Las flechas no cambian con el tiempo. (Ojo: el agua sí se mueve; lo que no cambia es el patrón.)</li>
<li><b>Incompresible:</b> la <b>divergencia</b> es cero, $\nabla\cdot\vec V=\dfrac{\partial V_1}{\partial x}+\dfrac{\partial V_2}{\partial y}=0$. En cualquier cajita entra tanto como sale. No hay llaves abiertas ni desagües.</li>
<li><b>Irrotacional:</b> el <b>rotacional</b> es cero, $\nabla\times\vec V=\dfrac{\partial V_2}{\partial x}-\dfrac{\partial V_1}{\partial y}=0$. Una ruedita de paletas puesta en el agua avanza, pero no gira sobre sí misma.</li></ul>
<x-si q="¿Y un campo que no sea ni una cosa ni la otra?"><p>La <b>descomposición de Helmholtz</b> dice que cualquier campo razonable se parte en dos: $\vec F=-\nabla\phi+\nabla\times\vec A$. La primera parte no tiene remolinos; la segunda no tiene fuentes. Es la base del electromagnetismo y de las ecuaciones de Navier-Stokes. En este curso nos quedamos con el caso más limpio, el que es las dos cosas.</p></x-si>

<h2>Aparece la ecuación de Laplace</h2>
<p>Junta las dos condiciones. Si $\vec V$ no tiene remolinos, es el gradiente de algo: $\vec V=\nabla\varphi$. Si además no tiene fuentes, su divergencia es cero. Sustituye lo primero en lo segundo:</p>
$$\nabla\cdot(\nabla\varphi)=\frac{\partial^2\varphi}{\partial x^2}+\frac{\partial^2\varphi}{\partial y^2}=\nabla^2\varphi=0$$
<p>Esa es la <b>ecuación de Laplace</b>. Dice algo muy sencillo: el valor de $\varphi$ en cada punto es el promedio de los valores que lo rodean. Sin picos ni hoyos. Es una membrana en reposo.</p>
<p>Las integrales de la diapositiva 5 dicen lo mismo en versión «curva cerrada»:</p>
$$\oint_C\vec V\cdot\vec u\,ds=\iint_R\nabla\times\vec V\,dA=0\qquad\oint_C\vec V\cdot\vec n\,ds=\iint_R\nabla\cdot\vec V\,dA=0$$
<p>La primera, con $\vec u$ tangente, es la <b>circulación</b>: cuánto te empuja el campo si recorres $C$. La segunda, con $\vec n$ hacia afuera, es el <b>flujo neto</b>: cuánto sale menos cuánto entra. Las dos dan cero.</p>

<h2>El truco: un potencial complejo</h2>
<p>Resolver $\nabla^2\varphi=0$ a mano es difícil. Pero toda función compleja «buena» (analítica, lo veremos en el capítulo 3) trae escondidas dos soluciones: su parte real y su parte imaginaria.</p>
$$\Phi(z)=\varphi(x,y)+i\,\psi(x,y)$$
<ul><li>$\varphi$ es la <b>función potencial</b>. Las curvas $\varphi=$ cte son las equipotenciales: mismo voltaje, misma temperatura.</li><li>$\psi$ es la <b>función corriente</b>. Las curvas $\psi=$ cte son los caminos por donde viaja el agua o la carga.</li></ul>
<p>Y las dos familias siempre se cortan a 90°. El campo se saca de cualquiera de las dos:</p>
$$\vec V=\left\langle\frac{\partial\varphi}{\partial x},\frac{\partial\varphi}{\partial y}\right\rangle=\left\langle\frac{\partial\psi}{\partial y},-\frac{\partial\psi}{\partial x}\right\rangle$$
<x-ej t="El potencial $\Phi(z)=z^2$" s="7, 8">Encuentra $\varphi$, $\psi$ y el campo. Comprueba que es potencial. Halla el camino de una partícula.
<x-p>Sustituye $z=x+iy$ y expande: $z^2=x^2+2ixy+i^2y^2=(x^2-y^2)+i(2xy)$</x-p>
<x-p>Separa: $\varphi=x^2-y^2$ y $\psi=2xy$<small>Lo que no tiene $i$ es la parte real. Lo que acompaña a la $i$ es la imaginaria.</small></x-p>
<x-p>El campo es el gradiente: $\vec V=\langle\varphi_x,\varphi_y\rangle=\langle2x,-2y\rangle$<small>Al derivar respecto a $x$, la $y$ se trata como constante, y al revés.</small></x-p>
<x-p>Divergencia: $\frac{\partial(2x)}{\partial x}+\frac{\partial(-2y)}{\partial y}=2-2=0$. Rotacional: $\frac{\partial(-2y)}{\partial x}-\frac{\partial(2x)}{\partial y}=0-0=0$</x-p>
<x-p>Una partícula se mueve con la velocidad de la flecha que tiene debajo: $\dot x=2x$, $\dot y=-2y$<small>Dos ecuaciones diferenciales que no se mezclan. Cada una es «la derivada es proporcional a la función»: exponencial.</small></x-p>
<x-p>Solución: $x(t)=C_1e^{2t}$, $y(t)=C_2e^{-2t}$. La $x$ crece y la $y$ se encoge.</x-p>
<x-r>Multiplica las dos: $x\,y=C_1C_2=$ constante. ¡Es $\psi=2xy=$ cte! La partícula viaja exactamente sobre una línea de corriente.</x-r></x-ej>
<x-lab id="campo"></x-lab>
<h2>Preguntas para pensar</h2>
<x-si q="¿Qué pasa en el origen del campo $\langle2x,-2y\rangle$?"><p>La flecha mide cero: es un <b>punto de estancamiento</b>. El agua llega por arriba y por abajo, frena, y se va hacia los lados. Coincide con el punto donde $\Phi'(z)=2z=0$. Más adelante, ese mismo punto será donde el mapeo «no es conforme».</p></x-si>
<x-si q="¿Qué pasa si uso $5z^2$ en vez de $z^2$?"><p>Las curvas son las mismas; las flechas son 5 veces más largas. La partícula recorre el mismo camino pero más rápido: $x=C_1e^{10t}$.</p></x-si>
<x-si q="¿Y $z^2+7$? ¿Y $z^2+7i$?"><p>El campo no cambia nada, porque al derivar la constante desaparece. El potencial se mide siempre respecto a una referencia que tú eliges, igual que decir «tierra = 0 volts».</p></x-si>
<x-si q="¿Qué pasa si tomo $\varphi=x^2+y^2$?"><p>$\varphi_{xx}+\varphi_{yy}=2+2=4\ne0$. No cumple Laplace. El campo $\langle2x,2y\rangle$ apunta hacia afuera en todos lados: hay una fuente repartida por todo el plano. No existe ninguna función analítica con esa parte real.</p></x-si>
<x-si q="¿Esto sirve en tres dimensiones?"><p>La ecuación de Laplace sí, pero el truco de los números complejos no: es exclusivo de dos dimensiones. Por eso en los ejemplos se pide que los cables y placas sean infinitamente largos: así una coordenada sobra y el problema queda en el plano.</p></x-si>
<x-gen ids="gradiente,diverg"></x-gen>`,
  quiz: [
    { q: 'Una ruedita de paletas flotando en el agua avanza pero no gira sobre sí misma. El campo es…', o: ['irrotacional', 'incompresible', 'estable', 'solenoidal'], c: 0, e: 'Que no gire es rotacional cero. Incompresible habla de que no haya fuentes ni desagües.', p: '¿Qué operador mide el giro?' },
    { q: 'Si $\\Phi(z)=3z$, ¿cómo es el campo $\\vec V$?', o: ['$\\langle3,0\\rangle$ en todos lados', '$\\langle3x,3y\\rangle$', '$\\langle0,3\\rangle$ en todos lados', '$\\langle3x,-3y\\rangle$'], c: 0, e: '$\\varphi=3x$, así que $\\nabla\\varphi=\\langle3,0\\rangle$. Es una corriente uniforme hacia la derecha.', p: 'Separa $3z=3x+3iy$ y toma el gradiente de la parte real.' },
    { q: '¿Cuál de estas funciones puede ser el potencial de un campo sin fuentes ni remolinos?', o: ['$x^2-y^2+3x$', '$x^2+y^2$', '$x^2$', '$x^2y^2$'], c: 0, e: '$\\varphi_{xx}+\\varphi_{yy}=2-2=0$. En las otras la suma no da cero.', p: 'Prueba la ecuación de Laplace en cada una.' },
    { q: '¿Qué relación hay entre las curvas $\\varphi=$ cte y $\\psi=$ cte?', o: ['Se cortan en ángulo recto', 'Son paralelas', 'Son iguales', 'Ninguna en especial'], c: 0, e: 'Es consecuencia de $\\vec V=\\langle\\psi_y,-\\psi_x\\rangle$: los gradientes son perpendiculares. Sólo falla donde el campo es cero.', p: 'Calcula $\\nabla\\varphi\\cdot\\nabla\\psi$ con $\\varphi=x^2-y^2$ y $\\psi=2xy$.' }]
});
