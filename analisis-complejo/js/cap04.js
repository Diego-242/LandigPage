'use strict';
GEN.crder = () => { const a = azarN(-3, 3), b = azarN(-3, 3), x = azar(-2, 2), y = azar(-2, 2), q = elige([0, 1]), v = q ? 2 * a * y + b : 2 * a * x; return { q: `La función $f=${a}(x^2-y^2)${sg(-b)}y+i(${2 * a}xy${sg(b)}x)$ es analítica. Usa $f'(z)=u_x+iv_x$ para calcular $f'(${cn([x, y])})$.`, v: [2 * a * x, 2 * a * y + b], s: `$u_x=${2 * a}x$ y $v_x=${2 * a}y${sg(b)}$. En $x=${x},\\ y=${y}$: $f'=${cn([2 * a * x, 2 * a * y + b])}$.` }; };
GEN.armo = () => { const a = azarN(-4, 4), b = elige([1, 2, 3, 4]); return { q: `¿Qué valor de $k$ hace que $u=${a}x^2+k\\,y^2${sg(b)}xy$ sea armónica?`, v: -a, s: `$u_{xx}=${2 * a}$, $u_{yy}=2k$. La suma es 0 cuando $k=${-a}$. El término $xy$ no estorba: sus segundas derivadas puras son 0.` }; };
GEN.conjarm = () => { const a = azarN(-3, 3), c = azarN(-4, 4), d = azarN(-4, 4), x = azar(1, 3), y = azar(1, 3), v = 2 * a * x * y + c * y - d * x; return { q: `Sea $u=${a}(x^2-y^2)${sg(c)}x${sg(d)}y$. Encuentra su conjugada armónica $v$ con $v(0,0)=0$ y da su valor en $(${x},${y})$.`, v, s: `$v_y=u_x=${2 * a}x${sg(c)}\\Rightarrow v=${2 * a}xy${sg(c)}y+h(x)$. $v_x=${2 * a}y+h'=-u_y=${2 * a}y${sg(-d)}\\Rightarrow h=${-d}x$. Queda $v=${2 * a}xy${sg(c)}y${sg(-d)}x$, y $v(${x},${y})=${v}$.` }; };
CAP({
  id: 'cauchy-riemann', parte: 1, t: 'Ecuaciones de Cauchy-Riemann', sub: 'El examen rápido para saber si una función es analítica', dia: '23–34', fase: ['z^3-1', 1.9],
  labs: { cr: { k: 'cr' }, con: { k: 'conjugada' } },
  h: String.raw`
<x-idea>Probar todas las direcciones es imposible. Cauchy y Riemann descubrieron que basta con dos: la horizontal y la vertical.</x-idea>
<h2>Las dos ecuaciones</h2>
$$\boxed{u_x=v_y}\qquad\boxed{u_y=-v_x}$$
<p>donde $f=u+iv$ y $u_x$ significa «la derivada de $u$ respecto a $x$, dejando $y$ quieta». Para recordarlas: <b>las cruzadas llevan el signo menos</b>. La primera empareja $u$ con $x$ y $v$ con $y$, en orden; la segunda va al revés y paga con un signo.</p>
<x-def t="Los dos teoremas" s="23, 26"><p><b>Teorema 2.1 (ida):</b> si $f$ es analítica en $D$, entonces se cumplen las dos ecuaciones en todo $D$.</p><p><b>Teorema 2.2 (vuelta):</b> si $u$ y $v$ tienen primeras derivadas <b>continuas</b> y cumplen las dos ecuaciones en $D$, entonces $f$ es analítica en $D$.</p></x-def>
<p>El primero sirve para descartar: si fallan, no hay nada que hacer. El segundo sirve para confirmar.</p>
<h2>¿De dónde salen?</h2>
<x-ej t="Demostración" s="24">Suponemos que $f'(z)$ existe y nos acercamos por dos caminos.
<x-p>Camino I, horizontal: $\Delta y=0$, así que $\Delta z=\Delta x$. El cociente se vuelve la derivada respecto a $x$: $$f'(z)=u_x+iv_x$$</x-p>
<x-p>Camino II, vertical: $\Delta x=0$, así que $\Delta z=i\Delta y$. Ahora hay una $i$ dividiendo: $$f'(z)=\frac{u_y+iv_y}{i}=v_y-iu_y$$<small>Recuerda que $\frac1i=-i$. Entonces $\frac{u_y}{i}=-iu_y$ y $\frac{iv_y}{i}=v_y$.</small></x-p>
<x-p>La derivada es una sola, así que los dos resultados tienen que ser iguales: $u_x+iv_x=v_y-iu_y$</x-p>
<x-r>Iguala partes reales: $u_x=v_y$. Iguala partes imaginarias: $v_x=-u_y$.</x-r></x-ej>
<p>De paso quedan dos fórmulas muy cómodas para calcular la derivada sin pasar por $z$:</p>
$$f'(z)=u_x+iv_x\qquad f'(z)=v_y-iu_y$$
<h2>Los ejemplos</h2>
<x-ej t="Ejemplo 1: $z^2$ y $\overline z$" s="26">
<x-p>$z^2=x^2-y^2+2ixy$: $\;u_x=2x=v_y$ ✓ $\;u_y=-2y=-v_x$ ✓</x-p>
<x-p>$\overline z=x-iy$: $\;u_x=1$ pero $v_y=-1$ ✗</x-p>
<x-r>$z^2$ es analítica en todo el plano. $\overline z$, en ninguna parte.</x-r></x-ej>
<x-ej t="Ejemplo 2: ¿$z^3$ es analítica?" s="27">
<x-p>Expande con el binomio: $(x+iy)^3=x^3+3x^2(iy)+3x(iy)^2+(iy)^3$</x-p>
<x-p>Usa $i^2=-1$, $i^3=-i$: $\;u=x^3-3xy^2$, $\;v=3x^2y-y^3$</x-p>
<x-p>$u_x=3x^2-3y^2$ y $v_y=3x^2-3y^2$ ✓</x-p>
<x-p>$u_y=-6xy$ y $-v_x=-6xy$ ✓</x-p>
<x-r>Sí, en todo el plano. Y $f'=u_x+iv_x=3(x^2-y^2)+6ixy=3z^2$, como esperabas.</x-r></x-ej>
<x-lab id="cr"></x-lab>
<h3>¿Qué significan geométricamente?</h3>
<p>Cerca de un punto, cualquier función suave se comporta como una matriz, el <b>jacobiano</b>. Cauchy-Riemann obliga a que tenga esta forma:</p>
$$\begin{pmatrix}u_x&u_y\\v_x&v_y\end{pmatrix}=\begin{pmatrix}a&-b\\b&a\end{pmatrix}$$
<p>Esa es exactamente la matriz de «girar y estirar parejo», o sea, de multiplicar por el número complejo $a+ib$. Una matriz cualquiera podría aplastar un cuadrado en un rombo; esta no. Por eso, en el laboratorio, el cuadradito sigue siendo cuadrado.</p>
<h3>Forma polar</h3>
<p>Si la función está en términos de $r$ y $\theta$ (como $\ln z$ o $z^n$), conviene esta versión, para $r>0$:</p>
$$u_r=\frac1r\,v_\theta\qquad u_\theta=-r\,v_r$$
<x-si q="¿Cómo verifico que $\ln r+i\theta$ es analítica?"><p>$u=\ln r$, $v=\theta$. Entonces $u_r=\frac1r$ y $\frac1rv_\theta=\frac1r\cdot1$ ✓. Y $u_\theta=0$, $-rv_r=0$ ✓. En dos líneas. En cartesianas habría que derivar $\tan^{-1}(y/x)$.</p></x-si>
<x-ej t="Ejemplo 4: módulo constante implica función constante" s="29">Si $f$ es analítica en $D$ y $|f(z)|=k$, entonces $f$ no se mueve.
<x-p>$u^2+v^2=k^2$. Deriva respecto a $x$ y a $y$: $\;uu_x+vv_x=0$, $\;uu_y+vv_y=0$</x-p>
<x-p>Usa Cauchy-Riemann para dejar sólo derivadas de $u$: $\;uu_x-vu_y=0$, $\;uu_y+vu_x=0$</x-p>
<x-p>Multiplica la primera por $u$, la segunda por $v$ y suma: $(u^2+v^2)u_x=0$. Con la otra combinación: $(u^2+v^2)u_y=0$</x-p>
<x-p>Si $k=0$, entonces $u=v=0$. Si $k\ne0$, entonces $u_x=u_y=0$, y por Cauchy-Riemann $v_x=v_y=0$.</x-p>
<x-r>Todas las derivadas son cero: $f$ es constante.</x-r></x-ej>
<x-ojo s="29">Hay erratas de signo y de letra: la segunda ecuación es $uu_y+vu_x=0$ (en una línea aparece con menos), y la penúltima línea debe concluir $u_x=u_y=0$, no «$u_x=v_y=0$» repetido.</x-ojo>
<p>Moraleja: una función analítica no puede moverse sólo sobre un círculo, ni sólo sobre una recta. O se queda quieta o llena una zona.</p>

<h2>Laplace y las funciones armónicas</h2>
<x-def t="Teorema 2.3" s="32">Si $f=u+iv$ es analítica, entonces $u$ y $v$ cumplen la ecuación de Laplace: $$u_{xx}+u_{yy}=0\qquad v_{xx}+v_{yy}=0$$</x-def>
<p>La demostración son dos renglones. Deriva $u_x=v_y$ respecto a $x$ y $u_y=-v_x$ respecto a $y$: queda $u_{xx}=v_{yx}$ y $u_{yy}=-v_{xy}$. Como el orden de las derivadas no importa, al sumar se cancelan.</p>
<p>Las funciones que cumplen Laplace (con segundas derivadas continuas) se llaman <b>armónicas</b>. Y si $u$ y $v$ son armónicas y además cumplen Cauchy-Riemann entre ellas, $v$ es la <b>armónica conjugada</b> de $u$. Son como dos piezas que encajan para formar una función analítica.</p>
<x-mal m="$u=x$, $v=-y$ son armónicas, luego $u+iv$ es analítica" b="Las dos son armónicas, pero no son conjugadas: $x-iy=\overline z$">No basta con que cada una sea armónica por su lado. Tienen que cumplir Cauchy-Riemann juntas.</x-mal>
<h3>Receta para encontrar la conjugada</h3>
<ol><li>Comprueba que $u_{xx}+u_{yy}=0$. Si no da cero, no sigas: no existe $v$.</li><li>Escribe $v_y=u_x$ e integra respecto a $y$. En lugar de «$+C$» va «$+h(x)$», porque una función de $x$ desaparece al derivar respecto a $y$.</li><li>Deriva eso respecto a $x$ e iguálalo a $-u_y$. Se despeja $h'(x)$.</li><li>Integra $h'(x)$. Ahora sí aparece una constante $k$.</li></ol>
<p>Señal de alarma: si en el paso 3 te queda $h'(x)$ con alguna $y$, te equivocaste antes, o $u$ no era armónica.</p>
<x-ej t="Ejemplo: $u=x^2-y^2-y$" s="34">Comprueba que es armónica y encuentra $v$ y $f(z)$.
<x-p>$u_{xx}=2$, $u_{yy}=-2$. Suma 0: es armónica.</x-p>
<x-p>$v_y=u_x=2x$. Integra en $y$: $v=2xy+h(x)$</x-p>
<x-p>$v_x=2y+h'(x)$ debe ser $-u_y=2y+1$. Entonces $h'(x)=1$ y $h=x+k$</x-p>
<x-p>$v=2xy+x+k$</x-p>
<x-p>Arma $f=x^2-y^2-y+i(2xy+x+k)$. El grupo $x^2-y^2+2ixy$ es $z^2$, y $-y+ix=i(x+iy)=iz$<small>Atajo: pon $y=0$ en $u+iv$ y cambia $x$ por $z$. Sale $x^2+ix+ik\to z^2+iz+ik$.</small></x-p>
<x-r>$f(z)=z^2+iz+ik$, con $k$ real cualquiera.</x-r></x-ej>
<x-ej t="Ejemplo 3: $u=x^2-y^2-x$" s="28">Encuentra la función analítica más general con esa parte real.
<x-p>$v_y=u_x=2x-1\Rightarrow v=2xy-y+k(x)$</x-p>
<x-p>$v_x=2y+k'(x)=-u_y=2y\Rightarrow k'=0$</x-p>
<x-r>$f(z)=z^2-z+ik$</x-r></x-ej>
<x-lab id="con"></x-lab>
<h2>Preguntas para pensar</h2>
<x-si q="¿Por qué la constante sale $ik$ y no $k$?"><p>Porque $u$ ya está dada y no se puede tocar. Lo único libre es $v$, y $v$ va multiplicada por $i$. Si te dieran $v$ y buscaras $u$, la constante sería real.</p></x-si>
<x-si q="Si $v$ es la conjugada de $u$, ¿$u$ es la conjugada de $v$?"><p>No, falta un signo. La conjugada de $v$ es $-u$. Se ve multiplicando por $-i$: $-i(u+iv)=v-iu$, que es analítica y tiene parte real $v$ y parte imaginaria $-u$.</p></x-si>
<x-si q="¿Qué pasa si las ecuaciones se cumplen sólo en una recta, como en $x^2+iy^2$?"><p>$u_x=2x$ y $v_y=2y$ son iguales sólo cuando $x=y$. Hay derivada en los puntos de esa recta, pero ninguna vecindad cabe dentro de una recta. Entonces no es analítica en ningún punto.</p></x-si>
<x-si q="¿Por qué el teorema 2.2 pide derivadas continuas?"><p>Porque hay funciones tramposas. La del capítulo anterior, $u=\frac{x^3-y^3}{x^2+y^2}$, $v=\frac{x^3+y^3}{x^2+y^2}$ con $f(0)=0$, cumple Cauchy-Riemann en el origen ($u_x=1=v_y$, $u_y=-1=-v_x$) y aun así no tiene derivada ahí: por la diagonal $y=x$ el cociente da $\frac{1+i}{2}$, no $1+i$. Las derivadas parciales no son continuas en 0.</p></x-si>
<x-si q="¿Qué otra función tiene parte real $e^x\cos y$?"><p>Receta: $v_y=e^x\cos y\Rightarrow v=e^x\sin y+h(x)$; $v_x=e^x\sin y+h'=-u_y=e^x\sin y$, así que $h'=0$. Sale $e^x(\cos y+i\sin y)$. Acabas de descubrir $e^z$, el tema del siguiente capítulo.</p></x-si>
<x-gen ids="crder,armo,conjarm"></x-gen>`,
  quiz: [
    { q: 'Si $u_x=3$ y $u_y=2$ en un punto donde $f$ es analítica, ¿cuánto vale $f\'$ ahí?', o: ['$3-2i$', '$3+2i$', '$2+3i$', '$5$'], c: 0, e: '$f\'=u_x+iv_x$ y $v_x=-u_y=-2$. Queda $3-2i$.', p: 'Necesitas $v_x$. ¿Qué ecuación lo relaciona con $u_y$?' },
    { q: '¿Para qué valor de $a$ es analítica $f=2x+i\\,a\\,y$?', o: ['$2$', '$-2$', '$1$', 'Para ninguno'], c: 0, e: '$u_x=2$ debe ser $v_y=a$. Con $a=2$, $f=2z$.', p: 'Usa $u_x=v_y$.' },
    { q: '¿Cuál NO puede ser la parte real de una función analítica?', o: ['$x^2+y^2$', '$xy$', '$e^x\\cos y$', '$x^3-3xy^2$'], c: 0, e: '$u_{xx}+u_{yy}=4$. No es armónica. Las demás sí.', p: 'Comprueba Laplace en cada una.' },
    { q: '$f$ es analítica y siempre da valores reales en un dominio. ¿Qué puedes decir?', o: ['$f$ es constante', '$f=x$', '$f$ es un polinomio', 'Nada'], c: 0, e: '$v=0$, entonces $u_x=v_y=0$ y $u_y=-v_x=0$. No se puede mover.', p: 'Pon $v=0$ en las dos ecuaciones.' },
    { q: 'Al buscar $v$ te queda $h\'(x)=2y+1$. ¿Qué significa?', o: ['Hay un error, o $u$ no es armónica', '$h=2xy+x$', '$h=y^2+y$', 'Que $v$ no depende de $y$'], c: 0, e: '$h$ es función sólo de $x$. No puede aparecer una $y$ en su derivada.', p: '¿De qué variable depende $h$?' }]
});
