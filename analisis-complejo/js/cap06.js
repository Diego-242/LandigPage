'use strict';
GEN.lnp = () => { const [z, T, t] = elige([[[-1, 0], '-1', PI], [[0, 1], 'i', PI / 2], [[0, -1], '-i', -PI / 2], [[1, 1], '1+i', PI / 4], [[-1, 1], '-1+i', 3 * PI / 4], [[-1, -1], '-1-i', -3 * PI / 4], [[-Math.E, 0], '-e', PI], [[0, 5], '5i', PI / 2], [[-3, 0], '-3', PI]]), w = C.ln(z); return { q: `Calcula el valor principal $\\operatorname{Ln}(${T})$.`, v: w, s: `$|z|=${num(C.abs(z))}$ y $\\operatorname{Arg}z=${pin(t)}$. Entonces $\\operatorname{Ln}z=\\ln(${num(C.abs(z))})+${pin(t)}\\,i=${cn(w)}$.` }; };
GEN.lnn = () => { const n = azar(1, 3), r = azar(2, 9); return { q: `Los valores de $\\ln(${r}i)$ son $\\ln ${r}+i\\left(\\frac\\pi2+2n\\pi\\right)$. ¿Cuál es la parte imaginaria cuando $n=${-n}$?`, v: PI / 2 - TAU * n, s: `$\\frac\\pi2-${2 * n}\\pi=-\\frac{${4 * n - 1}\\pi}{2}=${num(PI / 2 - TAU * n)}$` }; };
GEN.potp = () => { const L = [['i^{i}', [0, 1], [0, 1], 'e^{i\\cdot\\frac{\\pi}{2}i}=e^{-\\pi/2}'], ['(-1)^{i}', [-1, 0], [0, 1], 'e^{i\\cdot\\pi i}=e^{-\\pi}'], ['i^{2i}', [0, 1], [0, 2], 'e^{2i\\cdot\\frac\\pi2i}=e^{-\\pi}'], ['(-i)^{i}', [0, -1], [0, 1], 'e^{i\\cdot(-\\frac\\pi2i)}=e^{\\pi/2}'], ['i^{1/2}', [0, 1], [.5, 0], 'e^{\\frac12\\cdot\\frac\\pi2i}=e^{i\\pi/4}'], ['(-8)^{1/3}', [-8, 0], [1 / 3, 0], 'e^{\\frac13(\\ln8+\\pi i)}=2e^{i\\pi/3}'], ['1^{i}', [1, 0], [0, 1], 'e^{i\\cdot0}=1'], ['(-1)^{1/2}', [-1, 0], [.5, 0], 'e^{\\frac12\\pi i}=i'], ['e^{\\pi i}', [Math.E, 0], [0, PI], 'e^{\\pi i}=-1']], q = elige(L), w = C.exp(C.mul(q[2], C.ln(q[1]))); return { q: `Calcula el valor principal de $${q[0]}$.`, v: w, s: `$z^c=e^{c\\operatorname{Ln}z}$. Aquí: $${q[3]}=${cn(w, 4)}$` }; };
CAP({
  id: 'logaritmo', parte: 1, t: 'Logaritmo y potencias generales', sub: 'Una pregunta con infinitas respuestas', dia: '46–55', fase: ['ln(z)', 3],
  labs: { ln: { k: 'logaritmo' }, po: { k: 'potencia' } },
  h: String.raw`
<x-idea>El logaritmo pregunta «¿a qué exponente llego a $z$?». Como la exponencial da vueltas y se repite, hay infinitos exponentes que sirven.</x-idea>
<h2>De dónde sale la fórmula</h2>
<p>$w=\ln z$ significa $e^w=z$. Con $z=0$ es imposible, porque la exponencial nunca vale 0. Con cualquier otro $z$, escribe $w=u+iv$ y $z=re^{i\theta}$:</p>
$$e^{u}e^{iv}=re^{i\theta}$$
<p>Iguala tamaños: $e^u=r$, o sea $u=\ln r$ (el logaritmo real de siempre). Iguala ángulos: $v=\theta$, más las vueltas que quieras.</p>
$$\boxed{\ln z=\ln|z|+i\arg z=\ln|z|+i(\theta\pm2n\pi)}$$
<p>La parte real dice qué tan lejos está $z$. La parte imaginaria dice en qué dirección, contando las vueltas.</p>
<h3>Valor principal</h3>
<p>Para tener una sola respuesta se elige el ángulo principal, $-\pi<\Arg z\le\pi$, y se escribe con mayúscula:</p>
$$\Ln z=\ln|z|+i\Arg z\qquad\ln z=\Ln z\pm2n\pi i$$
<ul><li>Si $z$ es real positivo, $\Arg z=0$ y $\Ln z$ es el logaritmo de tu calculadora.</li><li>Si $z$ es real negativo, $\Arg z=\pi$ y $\Ln z=\ln|z|+\pi i$. El logaritmo de un negativo sí existe; sólo que no es real.</li></ul>
<table><thead><tr><th>$z$</th><th>$|z|$</th><th>$\Arg z$</th><th>$\Ln z$</th><th>Todos los valores</th></tr></thead><tbody>
<tr><td>$1$</td><td>1</td><td>0</td><td>$0$</td><td>$0,\pm2\pi i,\pm4\pi i,\dots$</td></tr>
<tr><td>$4$</td><td>4</td><td>0</td><td>$1.386$</td><td>$1.386\pm2n\pi i$</td></tr>
<tr><td>$-1$</td><td>1</td><td>$\pi$</td><td>$\pi i$</td><td>$\pm\pi i,\pm3\pi i,\dots$</td></tr>
<tr><td>$-4$</td><td>4</td><td>$\pi$</td><td>$1.386+\pi i$</td><td>$1.386\pm(2n+1)\pi i$</td></tr>
<tr><td>$i$</td><td>1</td><td>$\frac\pi2$</td><td>$\frac\pi2i$</td><td>$\frac{\pi}{2}i,-\frac{3\pi}2i,\frac{5\pi}2i,\dots$</td></tr>
<tr><td>$-4i$</td><td>4</td><td>$-\frac\pi2$</td><td>$1.386-\frac\pi2i$</td><td>$1.386-\frac\pi2i\pm2n\pi i$</td></tr>
<tr><td>$3-4i$</td><td>5</td><td>$-0.927$</td><td>$1.609-0.927i$</td><td>$1.609-0.927i\pm2n\pi i$</td></tr></tbody></table>
<x-ojo s="48 y 49">Para $\ln(3-4i)$ aparece $-0.924295i$. El valor correcto es $-0.927295i$, como sí está escrito en la columna del valor principal. Además, en $\ln(i)$ falta la $i$ en $-\frac{3\pi}2$ y $\frac{5\pi}2$.</x-ojo>
<x-lab id="ln"></x-lab>
<h2>Las propiedades, con trampa</h2>
$$\ln(z_1z_2)=\ln z_1+\ln z_2\qquad\ln\frac{z_1}{z_2}=\ln z_1-\ln z_2$$
<p>Son ciertas <b>para los conjuntos completos de valores</b>: dado un valor del lado izquierdo, siempre hay valores del derecho que lo cumplen. Con el valor principal pueden fallar.</p>
<x-ej t="El contraejemplo" s="50">Sea $z_1=z_2=-1$.
<x-p>$\Ln(-1)+\Ln(-1)=\pi i+\pi i=2\pi i$</x-p>
<x-p>$\Ln\big((-1)(-1)\big)=\Ln1=0$</x-p>
<x-r>$2\pi i\ne0$. Pero $2\pi i$ sí es uno de los valores de $\ln1$. La suma de ángulos se pasó de $\pi$ y el valor principal la regresó una vuelta.</x-r></x-ej>
<ul><li>$e^{\ln z}=z$ siempre, sin problemas.</li><li>$\ln(e^z)=z\pm2n\pi i$: al revés aparecen todas las vueltas.</li></ul>
<h2>¿Dónde es analítico?</h2>
<x-def t="Teorema 2.4" s="51">Cada elección de $n$ da una función analítica en todo el plano, menos el 0 y el eje real negativo. Su derivada es $$(\ln z)'=\frac1z$$</x-def>
<p>¿Por qué falla en el eje negativo? Justo arriba del eje el ángulo es casi $+\pi$; justo abajo es casi $-\pi$. Al cruzar hay un salto de $2\pi$. Una función con un salto no es continua, y menos derivable.</p>
<p>Piensa en un <b>estacionamiento en espiral</b>. Cada vuelta alrededor del origen te sube un piso. Cada piso es una <b>rama</b>. El piso $n=0$ es la <b>rama principal</b>. La línea donde decidiste cortar para no subir es el <b>corte de rama</b>: aquí, el eje real negativo.</p>
<x-ej t="Comprobar la derivada" s="51, 52">
<x-p>$u=\frac12\ln(x^2+y^2)$, $\;v=\tan^{-1}\frac yx+c$<small>La constante $c=2n\pi$ elige el piso. Al derivar, desaparece: todas las ramas tienen la misma derivada.</small></x-p>
<x-p>$u_x=\dfrac{x}{x^2+y^2}$, $\;v_x=\dfrac{1}{1+(y/x)^2}\cdot\left(-\dfrac{y}{x^2}\right)=\dfrac{-y}{x^2+y^2}$</x-p>
<x-p>$f'=u_x+iv_x=\dfrac{x-iy}{x^2+y^2}=\dfrac{\overline z}{z\,\overline z}$</x-p>
<x-r>$(\ln z)'=\dfrac1z$</x-r></x-ej>
<x-si q="¿El corte tiene que estar en el eje negativo?"><p>No. Es una convención. Puedes cortar por cualquier rayo que salga del origen, o incluso por una curva. Lo que no puedes es no cortar: si se puede dar una vuelta entera al 0, el logaritmo no puede ser una sola función continua.</p></x-si>

<h2>Potencias generales</h2>
<p>¿Qué significa $i^i$? Multiplicar $i$ por sí mismo «$i$ veces» no tiene sentido. Se define pasando por el logaritmo:</p>
$$\boxed{z^c=e^{c\ln z}}\qquad\text{valor principal: }e^{c\Ln z}$$
<table><thead><tr><th>Exponente $c$</th><th>¿Cuántos valores?</th><th>¿Por qué?</th></tr></thead><tbody>
<tr><td>entero</td><td>uno</td><td>$c\cdot2n\pi i$ es un número entero de vueltas: no se nota</td></tr>
<tr><td>$\frac1n$</td><td>$n$</td><td>son las raíces $n$-ésimas</td></tr>
<tr><td>irracional o complejo</td><td>infinitos</td><td>las vueltas nunca vuelven a coincidir</td></tr></tbody></table>
<x-ej t="$i^i$" s="54">
<x-p>$\ln i=\frac\pi2i\pm2n\pi i$</x-p>
<x-p>Multiplica por $i$: $\;i\left(\frac\pi2i\pm2n\pi i\right)=-\frac\pi2\mp2n\pi$<small>$i\cdot i=-1$: todo se volvió real.</small></x-p>
<x-r>$i^i=e^{-\pi/2\mp2n\pi}$. El principal es $e^{-\pi/2}\approx0.2079$. ¡Un número real!</x-r></x-ej>
<x-ej t="$(1+i)^{2-i}$" s="54">
<x-p>$\ln(1+i)=\ln\sqrt2+i\left(\frac\pi4\pm2n\pi\right)$</x-p>
<x-p>Multiplica por $2-i$ y agrupa. Parte real: $2\ln\sqrt2+\frac\pi4\pm2n\pi$. Parte imaginaria: $\frac\pi2-\ln\sqrt2\pm4n\pi$</x-p>
<x-p>$e^{2\ln\sqrt2}=2$ y el $\pm4n\pi$ son vueltas completas. Y $\cos(\frac\pi2-a)=\sin a$, $\sin(\frac\pi2-a)=\cos a$.</x-p>
<x-r>$2e^{\pi/4\pm2n\pi}\left[\sin\left(\tfrac12\ln2\right)+i\cos\left(\tfrac12\ln2\right)\right]$. Principal: $1.490+4.126i$</x-r></x-ej>
<x-lab id="po"></x-lab>
<h2>Preguntas para pensar</h2>
<x-si q="Mi calculadora dice que $(-8)^{1/3}=-2$. ¿Está mal?"><p>Da la raíz real, que es una de las tres. El <b>valor principal</b> es otro: $e^{\frac13(\ln8+i\pi)}=2e^{i\pi/3}=1+1.732i$. Ninguna está mal; responden preguntas distintas. En este curso, «principal» es siempre la segunda.</p></x-si>
<x-si q="¿$(z^a)^b=z^{ab}$?"><p>No siempre. $\big((-1)^2\big)^{1/2}=1^{1/2}=1$, pero $(-1)^{2\cdot\frac12}=-1$. Las reglas de exponentes se escriben con cuidado cuando la base no es real positiva.</p></x-si>
<x-si q="¿Qué pasa con $1^i$?"><p>El principal es 1, porque $\Ln1=0$. Pero también valen $e^{\mp2\pi},e^{\mp4\pi},\dots$ Hasta el 1 tiene infinitas potencias complejas.</p></x-si>
<x-si q="Entonces $e^z$, ¿también tiene infinitos valores?"><p>Con la definición general, $e^c=e^{c\ln e}$ los tendría. Por convención se toma siempre $\ln e=1$, así que $e^z$ es la función de un solo valor del capítulo anterior.</p></x-si>
<x-si q="¿Dónde es analítica $\Ln(z-3)$?"><p>El corte se mueve con el centro: falla donde $z-3$ es real negativo o cero, o sea en $z=x\le3$. Para encontrar el corte, pregúntate siempre cuándo lo de adentro es $\le0$.</p></x-si>
<x-gen ids="lnp,lnn,potp"></x-gen>`,
  quiz: [
    { q: '¿Cuánto vale $\\operatorname{Ln}(-5)$?', o: ['$\\ln5+\\pi i$', 'No existe', '$-\\ln5$', '$\\ln5-\\pi i$'], c: 0, e: 'Módulo 5, ángulo principal $\\pi$. El $-\\pi$ no se permite, porque el intervalo es $(-\\pi,\\pi]$.', p: '¿Qué módulo y qué ángulo tiene $-5$?' },
    { q: '¿Para qué $z$ no existe $\\ln z$?', o: ['Sólo $z=0$', 'Los reales negativos', '$z=0$ y los negativos', 'Los imaginarios puros'], c: 0, e: 'El valor existe para todo $z\\ne0$. En los negativos lo que falla es la analiticidad de la rama principal, no la existencia.', p: 'Una cosa es que exista y otra que sea analítica.' },
    { q: 'Das una vuelta antihoraria completa al origen siguiendo $\\ln z$ sin saltos. ¿Cuánto cambió?', o: ['$+2\\pi i$', 'Nada', '$+2\\pi$', '$-2\\pi i$'], c: 0, e: 'El módulo volvió al mismo; el ángulo ganó $2\\pi$. Ese $2\\pi i$ es exactamente $\\oint\\frac{dz}z$.', p: 'La parte imaginaria es el ángulo.' },
    { q: '¿Cuántos valores distintos tiene $z^{3/4}$?', o: ['4', '3', '1', 'Infinitos'], c: 0, e: 'Con $n=4$ la vuelta extra es $\\frac34\\cdot8\\pi=6\\pi$: vuelta completa, se repite. Cuenta el denominador.', p: '¿Cuántas vueltas hay que dar para que $\\frac34\\cdot2n\\pi$ sea múltiplo de $2\\pi$?' },
    { q: 'El valor principal de $i^i$ es…', o: ['real', 'imaginario puro', 'igual a $-1$', 'no existe'], c: 0, e: '$e^{-\\pi/2}\\approx0.208$.', p: 'Calcula $i\\cdot\\operatorname{Ln}i$.' }]
});
