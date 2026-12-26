'use strict';
GEN.lapinv = () => { const t = azar(1, 2), L = [() => { const a = azarN(-2, 1), k = azar(1, 5); return [`\\frac{${k}}{s${sg(-a)}}`, k * Math.exp(a * t), `Polo simple $s=${a}$: $f(t)=${k}e^{${a}t}$`]; }, () => { const a = azarN(-2, 1); return [`\\frac{1}{(s${sg(-a)})^2}`, t * Math.exp(a * t), `Polo doble: $\\frac{d}{ds}e^{st}=te^{st}$, así que $f(t)=te^{${a}t}$`]; }, () => { const a = 0, b = -azar(1, 3); return [`\\frac{1}{s(s${sg(-b)})}`, (1 - Math.exp(b * t)) / -b, `Residuo en 0: $\\frac1{${-b}}$. En $${b}$: $\\frac{e^{${b}t}}{${b}}$. $f(t)=\\frac{1-e^{${b}t}}{${-b}}$`]; }], q = elige(L)(); return { q: `Sea $\\hat f(s)=${q[0]}$. Usa residuos de $\\hat f(s)e^{st}$ para encontrar $f(t)$ y evalúa en $t=${t}$.`, v: q[1], s: `${q[2]}. En $t=${t}$: $${num(q[1], 4)}$.` }; };
CAP({
  id: 'laplace', parte: 4, t: 'Transformada inversa de Laplace', sub: 'De dónde salen las tablas', dia: '196–199', fase: ['e^z/(z-0.5)', 4],
  labs: { br: { k: 'bromwich' } },
  h: String.raw`
<x-idea>La tabla de transformadas inversas de Laplace es, en el fondo, una lista de residuos ya calculados.</x-idea>
<h2>La fórmula</h2>
<p>Laplace convierte una función del tiempo $f(t)$ en otra $\hat f(s)$, y las ecuaciones diferenciales en álgebra. Para regresar está esta integral (Bromwich):</p>
$$f(t)=\mathcal L^{-1}\{\hat f(s)\}=\frac1{2\pi i}\int_{\gamma-i\infty}^{\gamma+i\infty}\hat f(s)\,e^{st}\,ds\qquad(t\ge0)$$
<p>Es una integral de línea sobre una recta <b>vertical</b> en $\Re s=\gamma$. La única condición es que $\gamma$ esté a la <b>derecha</b> de todos los polos de $\hat f$.</p>
<x-ej t="¿Qué esperamos obtener con $\frac1{s-a}$?" s="196">
<x-p>Resuelve $\dot x=ax$. Aplica Laplace: $s\hat x-x(0)=a\hat x$</x-p>
<x-p>Despeja: $\hat x=\dfrac{x(0)}{s-a}$</x-p>
<x-p>Pero ya sabemos que la solución es $x(t)=x(0)e^{at}$.</x-p>
<x-r>Entonces debe ser $\mathcal L^{-1}\left\{\dfrac1{s-a}\right\}=e^{at}$. Ahora hay que comprobarlo con la integral.</x-r></x-ej>
<h2>La idea: cerrar el contorno por la izquierda</h2>
<p>Toma el tramo vertical $C_1$ de $\gamma-iR$ a $\gamma+iR$. Ciérralo con dos tramos horizontales, $C_+$ y $C_-$, y un gran semicírculo izquierdo $C_R$. Adentro queda el polo $s=a$. Por la fórmula de Cauchy:</p>
$$\frac1{2\pi i}\oint_C\frac{e^{st}}{s-a}\,ds=e^{at}$$
<p>Si demostramos que $C_+$, $C_-$ y $C_R$ se apagan cuando $R\to\infty$, lo único que queda es $C_1$, que es la integral de Bromwich. Y ya está.</p>
<x-ej t="Los tramos horizontales se apagan" s="197">
<x-p>Miden $\gamma$ de largo, siempre lo mismo.</x-p>
<x-p>Sobre ellos $s=x+iR$: $\;|e^{st}|=e^{xt}\le e^{\gamma t}$, y $|s-a|\ge R$<small>La altura es $R$, así que la distancia a $a$ (que está en el eje real) es por lo menos $R$.</small></x-p>
<x-r>Por $ML$: $\dfrac{e^{\gamma t}}R\,\gamma\to0$</x-r></x-ej>
<x-ej t="El semicírculo también, pero cuesta más" s="198, 199">
<x-p>Escribe $s=-Re^{i\theta}$ con $-\frac\pi2\le\theta\le\frac\pi2$. Entonces $|e^{st}|=e^{-Rt\cos\theta}$: a la izquierda, la exponencial se aplasta.</x-p>
<x-p>$ML$ directo no funciona: en los extremos $\cos\theta=0$ y la exponencial vale 1, mientras que el largo crece con $R$.</x-p>
<x-p>Se usa que $|s-a|\ge R-a$ y la cuerda del coseno, $\cos\theta\ge1-\dfrac{2\theta}\pi$ en $[0,\frac\pi2]$. Es el mismo truco de $\frac{\sin x}x$.</x-p>
<x-p>$$\left|\int_{C_R}\right|\le\frac{2R}{R-a}\int_0^{\pi/2}e^{-Rt(1-2\theta/\pi)}d\theta\le\frac{\pi\left(1-e^{-Rt}\right)}{(R-a)\,t}$$</x-p>
<x-r>Tiende a 0 cuando $R\to\infty$, si $t>0$.</x-r></x-ej>
<x-lab id="br"></x-lab>
<h2>La receta general</h2>
$$f(t)=\sum_{\text{polos de }\hat f}\Res\left[\hat f(s)\,e^{st}\right]$$
<table><thead><tr><th>Polo de $\hat f$</th><th>Lo que aparece en $f(t)$</th></tr></thead><tbody>
<tr><td>simple en $a$ real negativo</td><td>$e^{at}$, se apaga</td></tr><tr><td>simple en $a$ real positivo</td><td>$e^{at}$, explota: sistema inestable</td></tr><tr><td>pareja $\pm i\omega$</td><td>oscilación $\cos\omega t,\ \sin\omega t$</td></tr><tr><td>pareja $-\sigma\pm i\omega$</td><td>oscilación que se apaga</td></tr><tr><td>doble en $a$</td><td>$te^{at}$</td></tr></tbody></table>
<p>Por eso en control se dibujan los polos: con mirar dónde están, ya sabes cómo se va a portar el sistema.</p>
<x-ej t="Uno que no está en las diapositivas: $\dfrac1{s^2+\omega^2}$">
<x-p>Polos simples en $\pm i\omega$. Con $p/q'$: $\dfrac{e^{st}}{2s}$</x-p>
<x-p>Suma: $\dfrac{e^{i\omega t}}{2i\omega}-\dfrac{e^{-i\omega t}}{2i\omega}$</x-p>
<x-r>$\dfrac{\sin\omega t}\omega$. Exactamente la entrada de la tabla.</x-r></x-ej>
<x-si q="¿Por qué $\gamma$ debe estar a la derecha de los polos?"><p>Para que al cerrar por la izquierda queden todos adentro. Si pones $\gamma$ a la izquierda de un polo, ese polo no se cuenta y pierdes su pedazo de $f(t)$.</p></x-si>
<x-si q="¿Importa el valor exacto de $\gamma$?"><p>No. Mientras no cruces un polo, puedes mover la recta y la integral no cambia. Es deformación de contornos.</p></x-si>
<x-si q="¿Qué pasa si $t<0$?"><p>$e^{st}$ ahora se apaga hacia la derecha. Se cierra por ese lado, donde no hay polos, y sale 0. La fórmula sabe sola que la señal empieza en $t=0$.</p></x-si>
<x-si q="¿Y en $t=0$ exacto?"><p>Da la mitad del salto. Para $\frac1{s-a}$, en $t=0$ la integral da $\frac12$, el promedio entre 0 (antes) y 1 (después). Por eso la cota de la diapositiva 199 tiene una $t$ dividiendo: no vale en $t=0$.</p></x-si>
<x-gen ids="lapinv"></x-gen>`,
  quiz: [
    { q: '$\\hat f(s)$ tiene polos en $-3$ y $-1\\pm2i$. ¿Qué $\\gamma$ sirve?', o: ['$0$', '$-2$', '$-1$', '$-4$'], c: 0, e: 'Debe estar a la derecha de todos: $\\gamma>-1$.', p: '¿Cuál es la mayor parte real?' },
    { q: 'Con esos mismos polos, ¿cómo se porta $f(t)$ a la larga?', o: ['Oscila y se apaga', 'Explota', 'Oscila sin apagarse', 'Es constante'], c: 0, e: 'Todas las partes reales son negativas: se apaga. La parte imaginaria $\\pm2$ hace que oscile.', p: 'La parte real manda en el crecimiento.' },
    { q: 'Residuo de $\\dfrac{e^{st}}{(s-a)^2}$ en $s=a$', o: ['$te^{at}$', '$e^{at}$', '$\\frac{e^{at}}{2}$', '$ae^{at}$'], c: 0, e: 'Se deriva $e^{st}$ respecto a $s$, y sale la $t$.', p: 'Polo doble: deriva una vez, respecto a $s$.' },
    { q: '¿Por qué se cierra por la izquierda y no por la derecha para $t>0$?', o: ['Porque $|e^{st}|=e^{t\\Re s}$ se apaga hacia la izquierda', 'Porque los polos están a la derecha', 'Es sólo una costumbre', 'Porque $\\gamma>0$'], c: 0, e: 'El arco debe estar donde la exponencial se hace pequeña.', p: 'Mira el tamaño de $e^{st}$.' }]
});
