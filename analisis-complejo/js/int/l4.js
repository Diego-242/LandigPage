'use strict';
CAP({
  id: 'trigonometricas', parte: 3, t: 'Reales 1: seno y coseno de 0 a $2\\pi$', sub: 'Una vuelta al reloj es una vuelta al círculo', dia: '178–179', fase: ['1/(z^2-2.5z+1)', 2.2],
  labs: { t: { k: 'trigreal' }, r: { k: 'resT' } },
  h: String.raw`
<x-idea>Cuando $\theta$ va de 0 a $2\pi$, $z=e^{i\theta}$ recorre el círculo unitario. La integral real era una integral de contorno disfrazada.</x-idea>
<h2>El diccionario</h2>
$$z=e^{i\theta}\qquad d\theta=\frac{dz}{iz}\qquad\cos\theta=\frac12\left(z+\frac1z\right)\qquad\sin\theta=\frac1{2i}\left(z-\frac1z\right)$$
$$\cos n\theta=\frac12\left(z^n+\frac1{z^n}\right)\qquad\sin n\theta=\frac1{2i}\left(z^n-\frac1{z^n}\right)$$
<h2>La receta</h2>
<ol><li>Sustituye todo, incluido $d\theta$.</li><li><b>Limpia:</b> multiplica arriba y abajo por la potencia de $z$ necesaria hasta tener polinomio entre polinomio. Aquí se cometen los errores; ve despacio.</li><li>Factoriza el denominador.</li><li>Quédate con las raíces de módulo menor que 1.</li><li>Residuos, suma, por $2\pi i$, y por el factor que quedó afuera.</li><li><b>Control:</b> el resultado debe ser <b>real</b>. Y si el integrando es siempre positivo, positivo.</li></ol>
<x-ej t="$\displaystyle\int_0^{2\pi}\frac{d\theta}{\sqrt2-\cos\theta}$" s="179">
<x-p>$\displaystyle\oint\frac1{\sqrt2-\frac12\left(z+\frac1z\right)}\cdot\frac{dz}{iz}$</x-p>
<x-p>Multiplica $iz$ por el paréntesis: $iz\sqrt2-\frac i2z^2-\frac i2=-\frac i2\left(z^2-2\sqrt2z+1\right)$</x-p>
<x-p>$\displaystyle-\frac2i\oint\frac{dz}{z^2-2\sqrt2z+1}$. Raíces: $\sqrt2\pm1$. Adentro: $\sqrt2-1\approx0.41$</x-p>
<x-p>$\dfrac1{2z-2\sqrt2}$ en $\sqrt2-1$: $-\dfrac12$</x-p>
<x-r>$-\dfrac2i\cdot2\pi i\cdot\left(-\dfrac12\right)=2\pi$</x-r></x-ej>
<h3>La fórmula que sale de ahí</h3>
<p>Repitiendo la cuenta con letras, para $a>\sqrt{b^2+c^2}$:</p>
$$\int_0^{2\pi}\frac{d\theta}{a+b\cos\theta+c\sin\theta}=\frac{2\pi}{\sqrt{a^2-b^2-c^2}}$$
<p>Úsala para <b>comprobar</b>, no como solución: en el examen piden el procedimiento.</p>
<x-lab id="t"></x-lab>
<h2>Con numerador: cuidado con el polo en 0</h2>
<x-ej t="$\displaystyle\int_0^{2\pi}\frac{\sin^2\theta}{5-4\cos\theta}d\theta$">
<x-p>$\sin^2\theta=-\dfrac14\left(z-\dfrac1z\right)^2=-\dfrac{(z^2-1)^2}{4z^2}$</x-p>
<x-p>$5-4\cos\theta=\dfrac{5z-2z^2-2}z=-\dfrac{(2z-1)(z-2)}z$</x-p>
<x-p>Junta, con $\dfrac{dz}{iz}$: $\;\displaystyle\frac1{4i}\oint\frac{(z^2-1)^2}{z^2(2z-1)(z-2)}dz$</x-p>
<x-p>En $z=\frac12$: $\dfrac{(z^2-1)^2}{2z^2(z-2)}=\dfrac{9/16}{\frac12\cdot\left(-\frac32\right)}=-\dfrac34$</x-p>
<x-p>En $z=0$, <b>doble</b>: derivada de $\dfrac{(z^2-1)^2}{2z^2-5z+2}$ en 0: $\dfrac{0-1\cdot(-5)}{4}=\dfrac54$</x-p>
<x-r>$\dfrac1{4i}\cdot2\pi i\left(\dfrac54-\dfrac34\right)=\dfrac\pi4$</x-r></x-ej>
<x-mal m="Sólo uso $z=\frac12$, porque es la raíz del denominador original" b="También hay un polo en $z=0$">El 0 aparece por los $\frac1z$ de la sustitución. Sale siempre que hay senos o cosenos arriba.</x-mal>
<h2>Sin denominador también sirve</h2>
<x-ej t="$\displaystyle\int_0^{2\pi}\sin^4\theta\,d\theta$">
<x-p>$\sin^4\theta=\dfrac1{16}\left(z-\dfrac1z\right)^4$. El único polo es 0.</x-p>
<x-p>En $\left(z-\frac1z\right)^4\cdot\frac1z$, el coeficiente de $\frac1z$ es el término constante de la potencia: $\binom42=6$</x-p>
<x-r>$2\pi i\cdot\dfrac6{16i}=\dfrac{3\pi}4$</x-r></x-ej>
<x-lab id="r"></x-lab>
<h2>Cuando los límites no son de 0 a $2\pi$</h2>
<ul><li><b>De $-\pi$ a $\pi$:</b> es la misma vuelta. No cambia nada.</li><li><b>De 0 a $\pi$:</b> si el integrando es par respecto a $\theta$ (sólo cosenos, o senos al cuadrado), es la mitad.</li><li><b>De 0 a $\frac\pi2$:</b> con $\cos^2$ y $\sin^2$ solamente, es la cuarta parte. O usa $\cos^2\theta=\frac{1+\cos2\theta}2$ y $\phi=2\theta$.</li></ul>
<x-si q="¿Qué pasa si $a<|b|$ en $\frac1{a+b\cos\theta}$?"><p>El denominador se anula en algún ángulo. Los polos caen <b>sobre</b> $|z|=1$ y la integral diverge.</p></x-si>
<x-si q="¿Por qué siempre hay uno adentro y uno afuera?"><p>El polinomio $z^2+\cdots+1$ tiene producto de raíces 1. Si una mide 0.4, la otra mide 2.5.</p></x-si>
<x-si q="¿Cuánto da $\int_0^{2\pi}\frac{\cos n\theta}{5-4\cos\theta}d\theta$ en general?"><p>$\frac{2\pi}3\cdot\frac1{2^n}$. Truco: en lugar de $\cos n\theta$ usa $z^n$, que es $\cos n\theta+i\sin n\theta$. Así no aparece el polo en 0, y al final tomas la parte real.</p></x-si>
<x-gen ids="trigr"></x-gen>`,
  quiz: [
    { q: 'Después de sustituir, ¿sobre qué curva integras?', o: ['$|z|=1$, antihoraria', 'El eje real', 'Un semicírculo', '$|z|=2\\pi$'], c: 0, e: '$|e^{i\\theta}|=1$.', p: '¿Cuánto mide $e^{i\\theta}$?' },
    { q: '$\\int_0^{2\\pi}\\frac{d\\theta}{13+12\\cos\\theta}$', o: ['$\\dfrac{2\\pi}5$', '$\\dfrac{2\\pi}{25}$', '$\\dfrac{\\pi}5$', '$2\\pi$'], c: 0, e: '$\\sqrt{169-144}=5$.', p: '$\\sqrt{a^2-b^2}$.' },
    { q: 'En $\\oint\\frac{dz}{(3z-1)(z-3)}$ sobre $|z|=1$, el residuo que cuenta es…', o: ['$-\\dfrac18$', '$-\\dfrac38$', '$\\dfrac18$', '$\\dfrac19$'], c: 0, e: '$\\frac1{6z-10}$ en $\\frac13$: $\\frac1{-8}$.', p: 'Usa $p/q\'$ con $q=3z^2-10z+3$.' },
    { q: 'Tu resultado para $\\int_0^{2\\pi}\\frac{d\\theta}{3+\\cos\\theta}$ es $-\\frac{\\pi}{\\sqrt2}$. ¿Qué opinas?', o: ['Está mal: el integrando siempre es positivo', 'Puede estar bien', 'Está bien, pero falta la $i$', 'La integral diverge'], c: 0, e: 'El valor es $\\frac{2\\pi}{\\sqrt8}=\\frac{\\pi}{\\sqrt2}$. Se perdió un signo.', p: '¿El área puede ser negativa?' }]
});

CAP({
  id: 'impropias', parte: 3, t: 'Reales 2: de $-\\infty$ a $\\infty$', sub: 'Cerrar el camino con un semicírculo gigante', dia: '180–183', fase: ['1/(z^4+1)', 2],
  labs: { s: { k: 'semi', v: { k_: 'a' } }, r: { k: 'resI' } },
  h: String.raw`
<x-idea>La recta real no es una curva cerrada. Ciérrala por arriba con un arco enorme que no aporte nada, y cuenta los polos encerrados.</x-idea>
<h2>Las condiciones</h2>
<ol><li>$f$ es un cociente de polinomios.</li><li>El denominador <b>no se anula en ningún $x$ real</b>. (Si se anula, lección 15.)</li><li>El grado de abajo le gana al de arriba por <b>2 o más</b>.</li></ol>
$$\int_{-\infty}^\infty f(x)\,dx=2\pi i\sum_{\Im z>0}\Res f$$
<x-ojo s="181 y 182">Está escrito que el grado del denominador debe ser «$\ge2\times$» el del numerador. Lo correcto es «al menos 2 <b>más</b>». Con la regla del doble, $\frac{x}{x^2+1}$ pasaría, y su integral diverge; y $\frac{x^4}{x^6+1}$ no pasaría, aunque sí converge.</x-ojo>
<h2>Por qué funciona, en tres renglones</h2>
<ol><li>Camino cerrado: de $-R$ a $R$ por el eje, y de vuelta por el arco $S$. $\;\int_{-R}^R+\int_S=2\pi i\sum\Res$</li><li>En el arco $|f|\le\frac k{R^2}$, y mide $\pi R$. Por $ML$: $\left|\int_S\right|\le\frac{k\pi}R\to0$</li><li>Cuando $R\to\infty$, el arco desaparece y la suma ya incluye todos los polos de arriba.</li></ol>
<x-lab id="s"></x-lab>
<h2>Ejemplos</h2>
<x-ej t="Polo simple: $\displaystyle\int_{-\infty}^\infty\frac{dx}{x^2+a^2}$, con $a>0$"><x-p>Arriba: $ai$. $\;\Res=\dfrac1{2ai}$</x-p><x-r>$2\pi i\cdot\dfrac1{2ai}=\dfrac\pi a$. Coincide con la arcotangente.</x-r></x-ej>
<x-ej t="Raíces complejas: $\displaystyle\int_{-\infty}^\infty\frac{dx}{x^2+4x+13}$"><x-p>$x=\dfrac{-4\pm\sqrt{16-52}}2=-2\pm3i$. Arriba: $-2+3i$</x-p><x-p>$\dfrac1{2z+4}$ en $-2+3i$: $\dfrac1{6i}$</x-p><x-r>$\dfrac\pi3$</x-r></x-ej>
<x-ej t="Polo doble: $\displaystyle\int_{-\infty}^\infty\frac{x^2}{(x^2+1)^2}dx$"><x-p>Grados 2 y 4 ✓. Arriba: $i$, doble.</x-p><x-p>$\left(\dfrac{z^2}{(z+i)^2}\right)'=\dfrac{2iz}{(z+i)^3}$. En $i$: $\dfrac{-2}{-8i}=\dfrac1{4i}$</x-p><x-r>$2\pi i\cdot\dfrac1{4i}=\dfrac\pi2$</x-r></x-ej>
<x-ej t="Raíces de grado 4: $\displaystyle\int_0^\infty\frac{dx}{1+x^4}$" s="183">
<x-p>$z^4=-1$: $\;e^{i\pi/4},e^{3i\pi/4}$ arriba; $e^{-i\pi/4},e^{-3i\pi/4}$ abajo.</x-p>
<x-p>Truco: $\dfrac1{4z^3}=\dfrac z{4z^4}=-\dfrac z4$, porque $z^4=-1$</x-p>
<x-p>Suma: $-\frac14\left(e^{i\pi/4}+e^{3i\pi/4}\right)=-\frac{i\sqrt2}4$</x-p>
<x-p>Completa: $2\pi i\left(-\frac{i\sqrt2}4\right)=\dfrac\pi{\sqrt2}$</x-p>
<x-r>Es par: de 0 a $\infty$ es la mitad, $\dfrac\pi{2\sqrt2}$</x-r></x-ej>
<x-mal m="De 0 a $\infty$ es la mitad, siempre" b="Sólo si $f$ es par">$\int_0^\infty\frac{x}{x^4+1}dx=\frac\pi4$, pero la integral completa es 0, porque es impar. Comprueba $f(-x)=f(x)$ antes de dividir entre 2.</x-mal>
<x-lab id="r"></x-lab>
<h2>Valor principal, por primera vez</h2>
<p>El método calcula $\lim_{R\to\infty}\int_{-R}^R$, con los dos extremos al mismo paso. Eso se llama <b>valor principal de Cauchy</b>. La integral impropia normal pide que cada extremo se vaya por su lado.</p>
<p>Con diferencia de grados 2 o más, la integral normal existe y las dos coinciden. Con $\int x\,dx$, el valor principal es 0 y la integral normal no existe (diap. 180).</p>
<x-si q="¿Puedo cerrar por abajo?"><p>Sí. El recorrido queda horario, así que usas $-2\pi i$ y los polos de abajo. Da lo mismo. Conviene si abajo hay menos polos.</p></x-si>
<x-si q="¿Por qué los polos de abajo no cuentan? También son polos de $f$."><p>Porque el contorno no los encierra. Si los sumaras todos, daría 0: la suma de todos los residuos de una función que baja como $\frac1{z^2}$ siempre es 0.</p></x-si>
<x-si q="¿Qué hago con $\int_0^\infty\frac{dx}{1+x^3}$? No es par."><p>El semicírculo no sirve. Se usa una cuña de 120°: en el rayo $z=xe^{2\pi i/3}$, $z^3$ vuelve a ser $x^3$. Encierra un solo polo, $e^{i\pi/3}$, y sale $\frac{2\pi}{3\sqrt3}$. En general: $\int_0^\infty\frac{dx}{1+x^n}=\frac{\pi/n}{\sin(\pi/n)}$.</p></x-si>
<x-gen ids="impropia"></x-gen>`,
  quiz: [
    { q: '¿A cuál se le puede aplicar el método?', o: ['$\\dfrac{x^2+1}{x^4+x^2+1}$', '$\\dfrac{x^3}{x^4+1}$', '$\\dfrac{1}{x^2-4}$', '$\\dfrac{x^2}{x^2+1}$'], c: 0, e: 'Grados 2 y 4, sin raíces reales. La segunda sólo gana por 1; la tercera tiene polos en $\\pm2$; la cuarta no baja.', p: 'Revisa grados y raíces reales.' },
    { q: '$\\int_{-\\infty}^\\infty\\frac{dx}{(x^2+1)(x^2+4)}$', o: ['$\\dfrac\\pi6$', '$\\dfrac\\pi3$', '$\\dfrac\\pi2$', '$\\dfrac\\pi{12}$'], c: 0, e: '$\\frac1{2i\\cdot3}+\\frac1{-3\\cdot4i}=\\frac1{6i}-\\frac1{12i}=\\frac1{12i}$, por $2\\pi i$.', p: 'Dos residuos: en $i$ y en $2i$.' },
    { q: 'La integral de una función positiva te dio $-\\frac\\pi4$. Causa más probable…', o: ['Un signo en un residuo, o usaste polos de abajo', 'Es correcto', 'Faltó la mitad', 'No converge'], c: 0, e: 'Los polos de abajo dan justo el signo contrario.', p: '¿Qué cambia el signo?' },
    { q: 'En el arco, $|f|\\le\\frac{5}{R^2}$. La integral sobre el arco es a lo mucho…', o: ['$\\dfrac{5\\pi}R$', '$\\dfrac5{R^2}$', '$5\\pi R$', '$\\dfrac{5\\pi}{R^2}$'], c: 0, e: 'Por $L=\\pi R$.', p: 'Multiplica por el largo del arco.' }]
});

CAP({
  id: 'fourier', parte: 3, t: 'Reales 3: integrales de Fourier', sub: 'Con $\\cos sx$ y $\\sin sx$', dia: '184–185', fase: ['e^(i z)/(z^2+1)', 3],
  labs: { s: { k: 'semi', v: { k_: 'c', s: 1, k: 1 } }, j: { k: 'jordan' }, r: { k: 'resI', v: { F: 'x sin(x)/(x^2+4)' } } },
  h: String.raw`
<x-idea>No integres el coseno. Integra $e^{isz}$, que se apaga hacia arriba, y al final quédate con la mitad que te piden.</x-idea>
$$\int_{-\infty}^\infty f(x)\,e^{isx}dx=2\pi i\sum_{\Im z>0}\Res\left[f(z)\,e^{isz}\right]\qquad(s>0)$$
<p>Como $e^{isx}=\cos sx+i\sin sx$:</p>
<ul><li>la <b>parte real</b> del resultado es $\int f(x)\cos sx\,dx$;</li><li>la <b>parte imaginaria</b> es $\int f(x)\sin sx\,dx$.</li></ul>
<h2>¿Por qué no usar $\cos sz$ directamente?</h2>
<p>Porque $\cos z=\frac{e^{iz}+e^{-iz}}2$, y $|e^{-iz}|=e^{y}$ <b>explota</b> al subir. El arco no se apagaría. En cambio $|e^{isz}|=e^{-sy}$ se hace chiquito arriba.</p>
<x-mal m="$2\pi i\Res\dfrac{\cos z}{z^2+1}\Big|_{i}=\pi\cosh1$" b="$2\pi i\Res\dfrac{e^{iz}}{z^2+1}\Big|_i=\pi e^{-1}$">Usar el coseno da 4.85 en lugar de 1.16. El área bajo $\frac{\cos x}{x^2+1}$ no puede pasar de $\pi$.</x-mal>
<h2>Ejemplos</h2>
<x-ej t="La básica: $\displaystyle\int_{-\infty}^\infty\frac{\cos sx}{x^2+k^2}dx$" s="185"><x-p>$\dfrac{e^{isz}}{2z}$ en $ik$: $\dfrac{e^{-sk}}{2ik}$</x-p><x-p>Por $2\pi i$: $\dfrac\pi ke^{-ks}$, que es real.</x-p><x-r>Coseno: $\dfrac\pi ke^{-ks}$. Seno: 0 (lógico, es impar).</x-r></x-ej>
<x-ej t="Con $x$ arriba: $\displaystyle\int_{-\infty}^\infty\frac{x\sin x}{x^2+4}dx$"><x-p>Ahora el grado gana sólo por 1. Alcanza, gracias a Jordan (abajo).</x-p><x-p>$\dfrac{z\,e^{iz}}{2z}=\dfrac{e^{iz}}2$ en $2i$: $\dfrac{e^{-2}}2$</x-p><x-p>Por $2\pi i$: $\pi e^{-2}\,i$. Parte imaginaria.</x-p><x-r>$\pi e^{-2}\approx0.425$</x-r></x-ej>
<x-ej t="Polo doble: $\displaystyle\int_{-\infty}^\infty\frac{\cos x}{(x^2+1)^2}dx$"><x-p>$g(z)=\dfrac{e^{iz}}{(z+i)^2}$. Derivada: $e^{iz}\,\dfrac{i(z+i)-2}{(z+i)^3}$</x-p><x-p>En $i$: $e^{-1}\,\dfrac{-2-2}{-8i}=\dfrac{e^{-1}}{2i}$</x-p><x-r>$\dfrac\pi e$</x-r></x-ej>
<x-ej t="Polo fuera del eje: $\displaystyle\int_{-\infty}^\infty\frac{\sin x}{x^2+2x+2}dx$"><x-p>Arriba: $-1+i$. $\;\Res=\dfrac{e^{i(-1+i)}}{2i}=\dfrac{e^{-1}e^{-i}}{2i}$</x-p><x-p>Por $2\pi i$: $\pi e^{-1}(\cos1-i\sin1)$</x-p><x-r>Seno: $-\pi e^{-1}\sin1\approx-0.973$. De regalo, coseno: $\pi e^{-1}\cos1\approx0.624$.</x-r></x-ej>
<x-lab id="s"></x-lab>
<h2>Con seno o coseno, basta que el grado gane por 1</h2>
<p>Si $f$ baja como $\frac1R$, la cota $ML$ da un número fijo y no demuestra nada. Pero $e^{isz}$ ayuda: en casi todo el arco es diminuta. Sólo en las orillas, cerca del eje, vale casi 1. Hay que medir ese detalle:</p>
<x-ej t="La desigualdad de Jordan" s="193">
<x-p>En el arco, $|e^{iz}|=e^{-R\sin\theta}$. Por simetría, $\int_0^\pi=2\int_0^{\pi/2}$</x-p>
<x-p>Entre 0 y $\frac\pi2$ el seno está arriba de su cuerda: $\sin\theta\ge\dfrac{2\theta}\pi$. Entonces $e^{-R\sin\theta}\le e^{-2R\theta/\pi}$</x-p>
<x-p>Esa última sí se integra: $2\cdot\dfrac{\pi}{2R}\left(1-e^{-R}\right)$</x-p>
<x-r>$\displaystyle\int_0^\pi e^{-R\sin\theta}d\theta\le\frac\pi R\left(1-e^{-R}\right)\to0$. Ese $\frac1R$ extra es el que faltaba.</x-r></x-ej>
<x-lab id="j"></x-lab>
<h2>Si $s$ es negativo</h2>
<p>$e^{isz}$ crece hacia arriba. Tres opciones: cierra por abajo con $-2\pi i$; o usa $\cos(-sx)=\cos sx$ y $\sin(-sx)=-\sin sx$ para volver a $s>0$; o recuerda que en la respuesta aparece $|s|$: $\frac\pi ke^{-k|s|}$.</p>
<x-lab id="r"></x-lab>
<x-si q="¿Qué hago con $\cos^2x$ o $\sin^2x$?"><p>Baja la potencia: $\cos^2x=\frac{1+\cos2x}2$. Quedan una integral sin coseno y una con $\cos2x$. Por ejemplo $\int\frac{\cos^2x}{x^2+1}dx=\frac\pi2+\frac\pi2e^{-2}$.</p></x-si>
<x-si q="¿Por qué al subir $s$ el resultado baja tan rápido?"><p>El coseno oscila más y las áreas positivas y negativas se cancelan mejor. $e^{-ks}$ mide qué tan bien. Es la transformada de Fourier: funciones suaves tienen poca alta frecuencia.</p></x-si>
<x-si q="¿Puedo tomar la parte real de cada residuo antes de sumar?"><p>No. Primero $2\pi i\sum\Res$, y <b>al final</b> la parte real. Si la tomas antes, el $i$ de $2\pi i$ mezcla todo.</p></x-si>
<x-gen ids="four"></x-gen>`,
  quiz: [
    { q: '$2\\pi i\\Res=\\pi e^{-2}(\\cos3+i\\sin3)$. ¿Cuánto vale la integral con seno?', o: ['$\\pi e^{-2}\\sin3$', '$\\pi e^{-2}\\cos3$', '$\\pi e^{-2}$', '$i\\pi e^{-2}\\sin3$'], c: 0, e: 'La parte imaginaria, sin la $i$.', p: '¿Qué parte corresponde al seno?' },
    { q: 'Para $\\int\\frac{x^3\\sin x}{x^4+1}dx$, ¿converge?', o: ['Sí, por Jordan: el grado gana por 1', 'No, hace falta ganar por 2', 'Sólo en valor principal', 'No se puede saber'], c: 0, e: 'La oscilación del seno compensa.', p: '¿Cuánto debe ganar el grado cuando hay seno?' },
    { q: '$\\int_{-\\infty}^\\infty\\frac{\\cos5x}{x^2+1}dx$', o: ['$\\pi e^{-5}$', '$5\\pi e^{-1}$', '$\\pi\\cos5$', '$\\frac\\pi5e^{-1}$'], c: 0, e: '$k=1$, $s=5$.', p: '$\\frac\\pi ke^{-ks}$.' },
    { q: '¿Cuánto mide $|e^{2iz}|$ en $z=3+4i$?', o: ['$e^{-8}$', '$e^{8}$', '$e^{6}$', '$1$'], c: 0, e: '$e^{-sy}$ con $s=2$, $y=4$.', p: 'Sólo importa la parte imaginaria de $z$.' }]
});

CAP({
  id: 'polos-eje', parte: 3, t: 'Reales 4: polos sobre el eje', sub: 'Media vuelta, medio residuo', dia: '186–195', fase: ['e^(i z)/z', 3],
  labs: { p: { k: 'pvlab' }, m: { k: 'medio' }, s: { k: 'semi', v: { k_: 'e', R: 5 } }, r: { k: 'resI', v: { F: '1/((x^2-3x+2)(x^2+1))' } } },
  h: String.raw`
<x-idea>Si el camino choca con un polo, se le saca la vuelta con un semicirculito. Un polo rodeado a medias aporta la mitad.</x-idea>
<h2>¿Qué significa integrar encima de un polo?</h2>
<p>$\int_{-1}^2\frac{dx}x$ no existe como integral normal: explota en 0 por los dos lados. Pero los infinitos tienen signos opuestos, y si te acercas a 0 <b>al mismo paso</b> por ambos lados, se cancelan. Eso es el valor principal:</p>
$$\pv\int_A^Bf(x)\,dx=\lim_{\epsilon\to0}\left[\int_A^{a-\epsilon}f\,dx+\int_{a+\epsilon}^Bf\,dx\right]$$
<x-lab id="p"></x-lab>
<h2>El teorema del medio residuo</h2>
<x-def t="Teorema 5.7" s="187">Si $f$ tiene un <b>polo simple</b> en $a$, el semicirculito antihorario $C_r$ cumple $$\lim_{r\to0}\int_{C_r}f(z)\,dz=\pi i\Res_{z=a}f$$</x-def>
<p>Cerca de $a$, $f\approx\frac{b_1}{z-a}$. Con $z=a+re^{i\theta}$, el integrando se vuelve $ib_1\,d\theta$, y de 0 a $\pi$ da $\pi ib_1$. El resto de la función es acotado y el camino mide $\pi r\to0$, así que no aporta. En general, un arco de ángulo $\alpha$ da $\alpha i\Res$.</p>
<x-lab id="m"></x-lab>
<h2>La fórmula final</h2>
<p>El contorno recorre el eje, salta cada polo por arriba (en sentido <b>horario</b>, por eso resta) y regresa por el arco grande. Al despejar:</p>
$$\pv\int_{-\infty}^\infty f(x)\,dx=2\pi i\sum_{\text{arriba}}\Res f+\pi i\sum_{\text{en el eje}}\Res f$$
<x-ej t="$\displaystyle\pv\int_{-\infty}^\infty\frac{dx}{(x^2-3x+2)(x^2+1)}$" s="189">
<x-p>En el eje: 1 y 2. Arriba: $i$.</x-p>
<x-p>En 1: $\dfrac1{(-1)(2)}=-\dfrac12$. $\;$En 2: $\dfrac1{(1)(5)}=\dfrac15$</x-p>
<x-p>En $i$: $\dfrac1{(1-3i)(2i)}=\dfrac1{6+2i}=\dfrac{3-i}{20}$<small>$i^2-3i+2=1-3i$.</small></x-p>
<x-p>$2\pi i\,\dfrac{3-i}{20}+\pi i\left(-\dfrac3{10}\right)=\dfrac{3\pi i}{10}+\dfrac\pi{10}-\dfrac{3\pi i}{10}$</x-p>
<x-r>$\dfrac\pi{10}$. Las $i$ se cancelan: buena señal.</x-r></x-ej>
<x-ej t="$\displaystyle\pv\int_{-\infty}^\infty\frac{\cos x}{x^2-a^2}dx$, con $a>0$"><x-p>Arriba no hay polos. En el eje: $\pm a$, con $\dfrac{e^{iz}}{2z}$: $\dfrac{e^{ia}}{2a}$ y $-\dfrac{e^{-ia}}{2a}$</x-p><x-p>Suma: $\dfrac{e^{ia}-e^{-ia}}{2a}=\dfrac{i\sin a}a$</x-p><x-r>$\pi i\cdot\dfrac{i\sin a}a=-\dfrac{\pi\sin a}a$</x-r></x-ej>
<h2>La joya: $\displaystyle\int_{-\infty}^\infty\frac{\sin x}xdx=\pi$</h2>
<x-ej t="Con la fórmula, en cuatro renglones" s="190–195">
<x-p>$\dfrac{\sin x}x$ no tiene problema en 0. Pero para cerrar por arriba usamos $\dfrac{e^{iz}}z$, que <b>sí</b> tiene un polo simple en 0.</x-p>
<x-p>Residuo en 0: $e^0=1$. Arriba, ninguno.</x-p>
<x-p>$\pi i\cdot1=\pi i$. La parte imaginaria es la del seno.</x-p>
<x-r>$\displaystyle\int_{-\infty}^\infty\frac{\sin x}xdx=\pi$ y, por ser par, $\displaystyle\int_0^\infty\frac{\sin x}xdx=\frac\pi2$</x-r></x-ej>
<x-ej t="Versión larga, como en las diapositivas" s="190–195">
<x-p>Contorno sin polos adentro: $\displaystyle\int_{-R}^{-r}+\int_{C_r}+\int_r^R+\int_{C_R}=0$</x-p>
<x-p>En el primer tramo cambia $x\to-x$ y junta con el tercero: $\displaystyle\int_r^R\frac{e^{ix}-e^{-ix}}xdx=2i\int_r^R\frac{\sin x}xdx$</x-p>
<x-p>$C_r$, horario: tiende a $-\pi i$</x-p>
<x-p>$C_R$: Jordan lo manda a 0</x-p>
<x-p>$2i\displaystyle\int_0^\infty\frac{\sin x}xdx-\pi i=0$</x-p>
<x-r>$\dfrac\pi2$. Y converge de verdad, no sólo en valor principal: integrando por partes, $\int_\pi^\infty\frac{\cos x}{x^2}dx$ converge por comparación con $\frac1{x^2}$ (diap. 195).</x-r></x-ej>
<x-lab id="s"></x-lab>
<x-lab id="r"></x-lab>
<x-si q="¿Y si salto el polo por abajo?"><p>Entonces queda dentro del contorno y cuenta entero, $2\pi i\Res$, pero el semicirculito va antihorario y resta $\pi i\Res$. Total: $\pi i\Res$. Lo mismo.</p></x-si>
<x-si q="¿Y un polo doble en el eje?"><p>El semicirculito aporta algo como $\frac{2}{r}$, que explota. $\int\frac{dx}{x^2}$ no existe ni en valor principal: los dos infinitos tienen el mismo signo y no se cancelan.</p></x-si>
<x-si q="¿Cuánto da $\int_{-\infty}^\infty\frac{1-\cos x}{x^2}dx$?"><p>$\pi$. Usa $\frac{1-e^{iz}}{z^2}=\frac{-iz+\frac{z^2}2-\cdots}{z^2}$: polo <b>simple</b> en 0 con residuo $-i$. $\pi i(-i)=\pi$. Mira cómo el 1 convirtió un polo doble en simple.</p></x-si>
<x-gen ids="pvg"></x-gen>`,
  quiz: [
    { q: '$\\operatorname{pr.v.}\\int_{-\\infty}^\\infty\\frac{dx}{x(x^2+1)}$', o: ['$0$', '$\\pi$', '$\\pi i$', '$2\\pi$'], c: 0, e: 'Es impar. También: $2\\pi i\\left(-\\frac12\\right)+\\pi i(1)=0$.', p: '¿Es par o impar?' },
    { q: 'Un cuarto de vuelta alrededor de un polo simple con residuo 4 tiende a…', o: ['$2\\pi i$', '$8\\pi i$', '$4\\pi i$', '$\\pi i$'], c: 0, e: '$\\alpha i\\Res=\\frac\\pi2\\cdot i\\cdot4$.', p: 'Ángulo por $i$ por residuo.' },
    { q: '$\\int_{-\\infty}^\\infty\\frac{\\sin7x}{x}dx$', o: ['$\\pi$', '$7\\pi$', '$\\frac\\pi7$', '$0$'], c: 0, e: 'El residuo de $\\frac{e^{7iz}}z$ en 0 es 1, igual que con cualquier $s>0$.', p: '¿Cuánto vale $e^{7i\\cdot0}$?' },
    { q: 'El teorema del medio residuo vale para…', o: ['polos simples', 'cualquier polo', 'polos de orden par', 'singularidades esenciales'], c: 0, e: 'Con orden 2 o mayor el semicirculito puede explotar.', p: 'Prueba $\\frac1{z^2}$ en el laboratorio.' }]
});

CAP({
  id: 'laplace-inversa', parte: 3, t: 'Laplace inversa', sub: 'La tabla, desde sus residuos', dia: '196–199', fase: ['e^z/(z^2+4)', 5],
  labs: { b: { k: 'bromwich' }, p: { k: 'polost' } },
  h: String.raw`
<x-idea>Para volver de $s$ a $t$: suma los residuos de $\hat f(s)\,e^{st}$. Todos.</x-idea>
$$f(t)=\frac1{2\pi i}\int_{\gamma-i\infty}^{\gamma+i\infty}\hat f(s)\,e^{st}ds=\sum_{\text{todos los polos}}\Res\left[\hat f(s)\,e^{st}\right]\qquad t>0$$
<p>La recta vertical en $\gamma$ debe quedar a la <b>derecha</b> de todos los polos. Se cierra por la izquierda, donde $|e^{st}|=e^{t\Re s}$ se apaga, y así encierra a todos.</p>
<h2>Ejemplos</h2>
<x-ej t="$\dfrac1{s-a}$" s="196"><x-p>Un polo simple en $a$. Tapa $(s-a)$: queda $e^{st}$</x-p><x-r>$e^{at}$</x-r></x-ej>
<x-ej t="$\dfrac{s+3}{s(s+1)}$"><x-p>En 0: $\dfrac{3}{1}e^{0}=3$. $\;$En $-1$: $\dfrac{2}{-1}e^{-t}=-2e^{-t}$</x-p><x-r>$3-2e^{-t}$. Comprueba: en $t=0$ da 1, y $\lim_{s\to\infty}s\hat f(s)=1$ ✓</x-r></x-ej>
<x-ej t="$\dfrac\omega{s^2+\omega^2}$"><x-p>$\dfrac{\omega\,e^{st}}{2s}$ en $\pm i\omega$: $\dfrac{e^{i\omega t}}{2i}$ y $-\dfrac{e^{-i\omega t}}{2i}$</x-p><x-r>$\sin\omega t$</x-r></x-ej>
<x-ej t="Polo doble: $\dfrac1{s(s+2)^2}$"><x-p>En 0: $\dfrac14$</x-p><x-p>En $-2$: $\left(\dfrac{e^{st}}s\right)'=\dfrac{(ts-1)e^{st}}{s^2}$. En $-2$: $-\dfrac{(2t+1)e^{-2t}}4$</x-p><x-r>$\dfrac{1-(1+2t)e^{-2t}}4$. En $t=0$ da 0 ✓</x-r></x-ej>
<p>Fíjate: un polo doble produce una $t$ multiplicando, porque derivas $e^{st}$ respecto a $s$. Uno triple produce $t^2$.</p>
<h2>Atajo para polos conjugados</h2>
<p>Si los coeficientes son reales, los residuos en $a\pm bi$ son conjugados, y su suma es el doble de la parte real. <b>Calcula uno solo:</b> $f(t)=2\,\Re\left\{\Res_{s=a+bi}\right\}$.</p>
<x-ej t="$\dfrac{s}{s^2+2s+5}$"><x-p>Polos: $-1\pm2i$. $\;\dfrac{s\,e^{st}}{2s+2}$ en $-1+2i$: $\dfrac{(-1+2i)e^{-t}e^{2it}}{4i}$</x-p><x-p>$\dfrac{-1+2i}{4i}=\dfrac12+\dfrac i4$. Por $(\cos2t+i\sin2t)$, parte real: $\frac12\cos2t-\frac14\sin2t$</x-p><x-r>El doble: $e^{-t}\left(\cos2t-\frac12\sin2t\right)$</x-r></x-ej>
<h2>Leer la señal en los polos</h2>
<x-lab id="p"></x-lab>
<h2>Comprobar que los demás tramos se apagan</h2>
<p>El contorno tiene la recta $C_1$, dos tramos horizontales $C_\pm$ y el arco $C_R$ (diap. 197 a 199):</p>
<ul><li><b>Horizontales:</b> largo fijo $\gamma$, y $|\hat f|\le\frac1R$ con la exponencial acotada por $e^{\gamma t}$. $ML\le\frac{\gamma e^{\gamma t}}R\to0$.</li><li><b>Arco:</b> $ML$ no alcanza. Se usa Jordan otra vez, ahora con el coseno: $\cos\theta\ge1-\frac{2\theta}\pi$. La cota es $\frac{\pi(1-e^{-Rt})}{|R-a|\,t}\to0$.</li></ul>
<x-lab id="b"></x-lab>
<x-si q="¿Por qué la cota del arco tiene una $t$ abajo?"><p>Porque cerca de $t=0$ la exponencial deja de ayudar. En $t=0$ exacto la integral da la mitad del salto.</p></x-si>
<x-si q="¿Y si $\hat f$ no baja, como $\frac{s}{s+1}$?"><p>Divide: $1-\frac1{s+1}$. El 1 corresponde a un impulso $\delta(t)$ y el resto es $-e^{-t}$. El método de residuos necesita que el grado de abajo sea mayor.</p></x-si>
<x-si q="¿Y si hay un $e^{-3s}$ multiplicando?"><p>Es un retraso. Calcula sin él y luego cambia $t$ por $t-3$, con la señal en 0 antes de $t=3$. Para $t<3$, el producto $e^{s(t-3)}$ se apaga hacia la derecha y la integral da 0.</p></x-si>
<x-gen ids="lapinv"></x-gen>`,
  quiz: [
    { q: '$\\hat f$ tiene polos en $0$ y $-4$, simples. ¿Qué forma tiene $f(t)$?', o: ['$A+Be^{-4t}$', '$A\\cos4t$', '$Ate^{-4t}$', '$A+Be^{4t}$'], c: 0, e: 'Un polo en 0 da una constante; uno en $-4$, $e^{-4t}$.', p: 'Cada polo simple $a$ da $e^{at}$.' },
    { q: 'Residuo de $\\dfrac{e^{st}}{(s-1)^3}$', o: ['$\\dfrac{t^2e^t}2$', '$t^2e^t$', '$\\dfrac{e^t}2$', '$te^t$'], c: 0, e: 'Dos derivadas respecto a $s$: $t^2e^{st}$, entre $2!$.', p: 'Orden 3: dos derivadas y $2!$.' },
    { q: '¿Qué polos se suman?', o: ['Todos los de $\\hat f$', 'Los de arriba', 'Los de parte real positiva', 'Los de dentro del círculo unitario'], c: 0, e: 'Con $\\gamma$ a la derecha de todos, el contorno los encierra a todos.', p: '¿Qué encierra el contorno?' },
    { q: 'Residuo en $s=3i$ de $\\hat f(s)e^{st}$: $\\frac{1}{2}e^{3it}$. Con coeficientes reales, ¿cuánto aportan $\\pm3i$ juntos?', o: ['$\\cos3t$', '$\\frac12\\cos3t$', '$\\sin3t$', '$e^{3it}$'], c: 0, e: '$2\\Re\\left\\{\\frac12e^{3it}\\right\\}=\\cos3t$.', p: 'El doble de la parte real.' }]
});
