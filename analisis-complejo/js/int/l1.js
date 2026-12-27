'use strict';
CAP({
  id: 'que-es', parte: 0, t: 'Qué significa integrar en el plano', sub: 'No es un área: es una caminata', dia: '57–60', fase: ['z^2', 2],
  labs: { i: { k: 'integral' }, c: { k: 'integral', t: 'Compara caminos', d: 'Mismos extremos, distinto recorrido. Con $z^2$ no pasa nada; con $\\Re z$ el resultado cambia.', v: { f: 're(z)', tipo: 'recta', z0: [0, 0], z1: [1, 2], n: 12 }, pre: [['$\\Re z$ recta', { f: 're(z)', tipo: 'recta' }], ['$\\Re z$ en L', { f: 're(z)', tipo: 'L' }], ['$z^2$ recta', { f: 'z^2', tipo: 'recta' }], ['$z^2$ en L', { f: 'z^2', tipo: 'L' }]], retos: null } },
  h: String.raw`
<x-idea>En la recta, para ir de 2 a 5 sólo hay un camino. En el plano hay infinitos. Por eso una integral compleja necesita tres datos: qué función, desde dónde hasta dónde, y <b>por qué camino</b>.</x-idea>
<h2>Olvida el área bajo la curva</h2>
<p>La integral que ya conoces, $\int_a^bf(x)\,dx$, se dibuja como un área. Esa imagen aquí no funciona: $f(z)$ es un número complejo, no una altura. Hay que volver a la idea de fondo, que es más simple:</p>
<p><b>Integrar es partir algo en pedacitos, multiplicar cada pedacito por un número, y sumar.</b></p>
<table><thead><tr><th></th><th>Integral real</th><th>Integral compleja</th></tr></thead><tbody>
<tr><td>Lo que se parte</td><td>un intervalo del eje $x$</td><td>un camino $C$ en el plano</td></tr>
<tr><td>Cada pedacito</td><td>$\Delta x$, un largo</td><td>$\Delta z$, una <b>flechita</b> con dirección</td></tr>
<tr><td>Se multiplica por</td><td>$f(x)$, estira</td><td>$f(z)$, estira <b>y gira</b></td></tr>
<tr><td>Se suman</td><td>números</td><td>flechas, una detrás de otra</td></tr>
<tr><td>El resultado es</td><td>un número real</td><td>un número complejo: dónde terminó la última flecha</td></tr></tbody></table>
<h2>La definición, despacio</h2>
<ol><li>Pon puntos sobre el camino: $z_0,z_1,z_2,\dots,z_n$.</li><li>Une cada uno con el siguiente: $\Delta z_m=z_m-z_{m-1}$. Son flechitas que siguen el camino.</li><li>En cada tramo elige un punto $z_m^*$ y calcula $f(z_m^*)$.</li><li>Multiplica y suma: $$S_n=\sum_{m=1}^nf(z_m^*)\,\Delta z_m$$</li><li>Usa cada vez más puntos. Si $S_n$ se acerca a un número fijo, ese número es la integral: $$\int_Cf(z)\,dz=\lim_{n\to\infty}S_n$$</li></ol>
<p>¿Siempre existe el límite? Sí, si $f$ es continua en el camino y el camino es <b>suave por secciones</b>: pedazos sin esquinas, pegados uno tras otro. Un cuadrado cumple. Una curva infinitamente quebrada, no.</p>
<x-ej t="A mano, con sólo dos pedazos">Aproxima $\displaystyle\int_0^{1+i}z\,dz$ por la recta, con $n=2$ y puntos medios.
<x-p>Puntos: $0$, $\frac{1+i}2$, $1+i$. Las dos flechitas son iguales: $\Delta z=\frac{1+i}2$</x-p>
<x-p>Puntos medios: $z_1^*=\frac{1+i}4$, $z_2^*=\frac{3(1+i)}4$</x-p>
<x-p>Suma: $\left(\frac{1+i}4+\frac{3(1+i)}4\right)\cdot\frac{1+i}2=(1+i)\cdot\frac{1+i}2=\frac{(1+i)^2}2$</x-p>
<x-r>$\frac{2i}2=i$. Y el valor exacto es $\left.\frac{z^2}2\right|_0^{1+i}=i$. Con funciones de grado 1, el punto medio ya es exacto.</x-r></x-ej>
<x-lab id="i"></x-lab>
<h2>Una integral compleja son dos reales</h2>
<p>Escribe $f=u+iv$ y $dz=dx+i\,dy$ y multiplica:</p>
$$\int_Cf\,dz=\int_C(u\,dx-v\,dy)\;+\;i\int_C(v\,dx+u\,dy)$$
<p>Si recuerdas las integrales de línea de cálculo vectorial, las reconoces. Con el campo $\vec V=\langle u,-v\rangle$:</p>
<ul><li>La <b>parte real</b> es el trabajo que hace $\vec V$ al recorrer $C$: cuánto te empuja.</li><li>La <b>parte imaginaria</b> es el flujo de $\vec V$ a través de $C$: cuánto lo cruza.</li></ul>
<p>No hace falta usarlo para calcular. Sirve para saber que la integral mide algo físico.</p>
<h2>Tres propiedades que usarás todo el tiempo</h2>
<ul><li><b>Es lineal:</b> $\int(k_1f_1+k_2f_2)\,dz=k_1\int f_1\,dz+k_2\int f_2\,dz$. Las constantes salen, incluso si son complejas.</li><li><b>Al revés cambia el signo:</b> si recorres $C$ en sentido contrario, cada flechita se voltea.</li><li><b>Se puede partir:</b> $\int_C=\int_{C_1}+\int_{C_2}$, si $C$ es $C_1$ seguido de $C_2$.</li></ul>
<x-mal m="$\displaystyle\int(f\cdot g)\,dz=\int f\,dz\cdot\int g\,dz$" b="No hay regla para el producto">Igual que en cálculo real. Prueba con $f=g=1$ de 0 a 2: saldría $2=4$.</x-mal>
<h2>¿Importa el camino?</h2>
<x-lab id="c"></x-lab>
<p>A veces sí y a veces no, y esa es la gran pregunta del tema. La respuesta corta, que iremos justificando:</p>
<ul><li>Si $f$ es <b>analítica</b> y entre los dos caminos no hay puntos malos, <b>no importa</b>.</li><li>Si $f$ no es analítica, <b>sí importa</b>.</li><li>Si es analítica pero hay un punto malo entre los caminos, los resultados difieren en algo muy preciso: $2\pi i$ por el residuo.</li></ul>
<x-si q="¿Qué da $\int_C dz$, con $f=1$?"><p>La suma de las flechitas sin transformar: el desplazamiento total, $z_{\text{final}}-z_{\text{inicial}}$. Si la curva es cerrada, 0. Si te confundes con una integral, prueba primero con $f=1$ para ver si entendiste el recorrido.</p></x-si>
<x-si q="¿Y $\int_C|dz|$?"><p>Suma los <b>largos</b> de las flechitas, sin dirección: es la longitud del camino. No es lo mismo que $\left|\int dz\right|$. En una vuelta completa, el largo es $2\pi\rho$ y el desplazamiento es 0.</p></x-si>
<x-si q="¿La integral de una función real por un camino complejo es real?"><p>No necesariamente. $\Re z$ es real en cada punto, pero $\int_C\Re z\,dz$ dio $\frac12+i$ en el laboratorio: las flechitas $\Delta z$ son complejas.</p></x-si>
<x-si q="¿Puede dar 0 una integral con $f\ne0$ en todo el camino?"><p>Sí, y es lo normal en curvas cerradas: las flechitas se cancelan. $\oint_{|z|=1}z\,dz=0$, aunque $|z|=1$ en todos los puntos.</p></x-si>`,
  quiz: [
    { q: '¿Qué hace el factor $f(z)$ con cada flechita $\\Delta z$?', o: ['La estira y la gira', 'Sólo la estira', 'Sólo la gira', 'Le suma un número'], c: 0, e: 'Multiplicar por un complejo de módulo $r$ y ángulo $\\theta$ estira por $r$ y gira $\\theta$.', p: 'Recuerda qué hace multiplicar por un número complejo.' },
    { q: '$\\int_C f\\,dz=3-2i$. ¿Cuánto vale si recorres $C$ al revés?', o: ['$-3+2i$', '$3+2i$', '$3-2i$', '$-3-2i$'], c: 0, e: 'Todas las flechitas cambian de signo, y con ellas la suma completa.', p: 'No es el conjugado.' },
    { q: '¿Cuánto vale $\\int_C dz$ si $C$ va de $1+i$ a $4-i$ dando muchas vueltas?', o: ['$3-2i$', '$0$', 'Depende de las vueltas', '$5$'], c: 0, e: 'Es el desplazamiento: final menos inicio.', p: 'Suma de flechitas puestas una tras otra.' },
    { q: '¿Qué condición basta para que la integral exista?', o: ['$f$ continua y $C$ suave por secciones', '$f$ analítica', '$C$ cerrada', '$C$ una recta'], c: 0, e: 'No hace falta que $f$ sea analítica. $\\overline z$ se integra sin problema.', p: 'Piensa en $\\overline z$: ¿se puede integrar?' }]
});

CAP({
  id: 'caminos', parte: 0, t: 'Describir el camino', sub: 'Convertir un dibujo en una fórmula $z(t)$', dia: '57–64', fase: ['z', 2.2],
  labs: { ca: { k: 'caminos' } },
  h: String.raw`
<x-idea>Un camino es una película: $t$ es el reloj y $z(t)$ dice dónde estás en cada instante.</x-idea>
<h2>Los cinco caminos que piden siempre</h2>
<table><thead><tr><th>Dibujo</th><th>$z(t)$</th><th>Límites</th><th>$\dot z(t)$</th></tr></thead><tbody>
<tr><td>Segmento de $A$ a $B$</td><td>$A+t(B-A)$</td><td>$0$ a $1$</td><td>$B-A$</td></tr>
<tr><td>Circunferencia antihoraria, centro $c$, radio $\rho$</td><td>$c+\rho e^{it}$</td><td>$0$ a $2\pi$</td><td>$i\rho e^{it}$</td></tr>
<tr><td>La misma, horaria</td><td>$c+\rho e^{-it}$</td><td>$0$ a $2\pi$</td><td>$-i\rho e^{-it}$</td></tr>
<tr><td>Arco de $\theta_0$ a $\theta_1$</td><td>$c+\rho e^{it}$</td><td>$\theta_0$ a $\theta_1$</td><td>$i\rho e^{it}$</td></tr>
<tr><td>Curva $y=g(x)$</td><td>$t+i\,g(t)$</td><td>$x_0$ a $x_1$</td><td>$1+i\,g'(t)$</td></tr></tbody></table>
<x-lab id="ca"></x-lab>
<h2>Cómo no equivocarse con el segmento</h2>
<x-ej t="De $2-i$ a $-1+3i$">
<x-p>Final menos inicio: $B-A=(-1+3i)-(2-i)=-3+4i$<small>Siempre en ese orden. Al revés, caminas para el otro lado.</small></x-p>
<x-p>$z(t)=2-i+t(-3+4i)$. Si quieres $x$ y $y$: $x=2-3t$, $\;y=-1+4t$</x-p>
<x-p><b>Compruébalo:</b> en $t=0$ da $2-i$ ✓. En $t=1$ da $-1+3i$ ✓</x-p>
<x-r>$z(t)=2-i+(-3+4i)t$, $\;\dot z=-3+4i$, $\;0\le t\le1$</x-r></x-ej>
<p>En segmentos horizontales y verticales hay un atajo: usa la propia coordenada como parámetro.</p>
<ul><li>Horizontal a altura $k$: $z=x+ik$, $\;dz=dx$.</li><li>Vertical en $x=c$: $z=c+iy$, $\;dz=i\,dy$. <b>La $i$ no se olvida.</b></li></ul>
<x-mal m="Tramo vertical: $dz=dy$" b="Tramo vertical: $dz=i\,dy$">Si subes, la flechita apunta hacia arriba, y «arriba» es la dirección de $i$. Es el error número uno en los caminos en L.</x-mal>
<h2>Polígonos: un tramo a la vez</h2>
<x-ej t="El triángulo $0\to1\to1+i\to0$">Escribe los tres tramos.
<x-p>$C_1$: $z=x$, $\;0\le x\le1$, $\;dz=dx$</x-p>
<x-p>$C_2$: $z=1+iy$, $\;0\le y\le1$, $\;dz=i\,dy$</x-p>
<x-p>$C_3$: de $1+i$ a $0$: $z=(1+i)(1-t)$, $\;0\le t\le1$, $\;dz=-(1+i)dt$<small>Dos opciones válidas: esta, o usar $z=(1+i)t$ y poner los límites de 1 a 0.</small></x-p>
<x-r>La integral cerrada es la suma de los tres.</x-r></x-ej>
<h2>Horario y antihorario</h2>
<p>El sentido <b>antihorario</b> se llama <b>positivo</b>, y es el que se supone si no dicen nada. Regla para reconocerlo: al caminar por la curva, lo de adentro queda a tu <b>izquierda</b>.</p>
<x-si q="¿Qué cambia si uso $z(t)=e^{2\pi it}$ con $0\le t\le1$ en vez de $e^{it}$ con $0\le t\le2\pi$?"><p>Nada en el resultado. Recorres lo mismo, sólo que el reloj va más rápido, y $\dot z=2\pi ie^{2\pi it}$ lo compensa. Usa el que te resulte más cómodo.</p></x-si>
<x-si q="¿Y si recorro el círculo con $0\le t\le4\pi$?"><p>Das dos vueltas y la integral sale el doble. Los límites de $t$ dicen cuántas vueltas das.</p></x-si>
<x-si q="Me dan $|z-2+i|=3$. ¿Cuál es el centro?"><p>$|z-(2-i)|=3$: centro $2-i$, radio 3. Entonces $z(t)=2-i+3e^{it}$. Cambia los dos signos de lo que acompaña a $z$.</p></x-si>
<x-si q="Me dan $4x^2+y^2=4$. ¿Cómo la parametrizo?"><p>Divide entre 4: $x^2+\frac{y^2}4=1$. Es una elipse con semieje 1 en $x$ y 2 en $y$: $z=\cos t+2i\sin t$. Pero antes de parametrizar, piensa si puedes deformarla en un círculo (lección 7).</p></x-si>
<x-gen ids="camino"></x-gen>`,
  quiz: [
    { q: '¿Cuál recorre la mitad <b>inferior</b> de $|z|=1$ de $-1$ a $1$?', o: ['$e^{it}$ con $t$ de $\\pi$ a $2\\pi$', '$e^{it}$ con $t$ de $0$ a $\\pi$', '$e^{-it}$ con $t$ de $\\pi$ a $2\\pi$', '$e^{it}$ con $t$ de $\\pi$ a $0$'], c: 0, e: 'Empieza en $e^{i\\pi}=-1$, pasa por $e^{3\\pi i/2}=-i$ y llega a $1$. La última opción va por arriba.', p: 'Revisa el punto de en medio: debe ser $-i$.' },
    { q: 'En el tramo vertical de $2$ a $2+3i$, $dz$ es…', o: ['$i\\,dy$', '$dy$', '$2\\,dy$', '$dx+dy$'], c: 0, e: '$z=2+iy$, y al derivar respecto a $y$ queda $i$.', p: 'Escribe $z=2+iy$ y deriva.' },
    { q: 'Centro y radio de $|z+1-2i|=5$', o: ['$-1+2i$ y 5', '$1-2i$ y 5', '$-1-2i$ y 5', '$1+2i$ y 25'], c: 0, e: '$|z-(-1+2i)|$.', p: 'Escríbelo como $|z-c|$.' },
    { q: 'La velocidad $\\dot z$ en una circunferencia es…', o: ['tangente a la curva', 'hacia el centro', 'siempre real', 'cero'], c: 0, e: '$i\\rho e^{it}$ es el radio girado 90°.', p: 'Multiplicar por $i$ gira 90°.' }]
});

CAP({
  id: 'parametro', parte: 0, t: 'Método 1: el parámetro', sub: 'Largo, pero funciona siempre', dia: '63–68', fase: ['conj(z)', 2],
  labs: { zm: { k: 'zm' }, ar: { k: 'areaconj' }, re: { k: 'resL', t: 'Pruébalo con tus números', d: 'Cambia la función, los extremos o el camino. La solución se vuelve a escribir sola.' } },
  h: String.raw`
<x-idea>Cambia $z$ por $z(t)$, cambia $dz$ por $\dot z\,dt$, y te queda una integral de primer semestre.</x-idea>
<h2>Los cuatro pasos</h2>
$$\int_Cf(z)\,dz=\int_a^bf\big(z(t)\big)\,\dot z(t)\,dt$$
<ol><li><b>Escribe</b> $z(t)$ con sus límites.</li><li><b>Deriva:</b> $\dot z(t)$.</li><li><b>Sustituye</b> $z(t)$ en cada $z$ de $f$. Ojo con el conjugado: $\overline{z(t)}$ cambia el signo de todas las $i$.</li><li><b>Integra</b> respecto a $t$, tratando a la $i$ como una constante cualquiera.</li></ol>
<p>¿Cuándo es obligatorio? Cuando la función <b>no es analítica</b>: aparece $\overline z$, $\Re z$, $\Im z$ o $|z|$. Para las demás casi siempre hay algo más corto.</p>
<h2>Ejemplos, de menos a más</h2>
<x-ej t="1. $\int_Cz^2dz$ por la recta de $0$ a $1+i$">
<x-p>$z=(1+i)t$, $\;\dot z=1+i$</x-p>
<x-p>$z^2=(1+i)^2t^2=2it^2$</x-p>
<x-p>$\displaystyle\int_0^12it^2(1+i)\,dt=2i(1+i)\cdot\frac13$</x-p>
<x-r>$\frac23(i-1)=-\frac23+\frac23i$. Con primitiva sale en un renglón, pero sirve para ver que coinciden.</x-r></x-ej>
<x-ej t="2. $\int_C\Re z\,dz$ de $0$ a $1+2i$, por dos caminos" s="68">
<x-p><b>Recta:</b> $z=(1+2i)t$, $\Re z=t$. $\;\int_0^1t(1+2i)dt=\frac12+i$</x-p>
<x-p><b>En L, horizontal:</b> $z=x$, $\Re z=x$, $dz=dx$. $\;\int_0^1x\,dx=\frac12$</x-p>
<x-p><b>En L, vertical:</b> $z=1+iy$, $\Re z=1$ (no cambia), $dz=i\,dy$. $\;\int_0^2i\,dy=2i$</x-p>
<x-r>$\frac12+i$ contra $\frac12+2i$. El camino importa.</x-r></x-ej>
<x-ojo s="68">El inciso (a) dice «desde 0 hasta 1», pero el punto final es $1+2i$, como se ve en la figura y en la solución.</x-ojo>
<x-ej t="3. La estrella: $\oint_{|z|=\rho}\dfrac{dz}z$" s="65">
<x-p>$z=\rho e^{it}$, $\;\dot z=i\rho e^{it}$</x-p>
<x-p>$\dfrac1z\,\dot z=\dfrac{i\rho e^{it}}{\rho e^{it}}=i$<small>Se cancela todo: el radio y la exponencial.</small></x-p>
<x-p>$\displaystyle\int_0^{2\pi}i\,dt$</x-p>
<x-r>$2\pi i$, con cualquier radio.</x-r></x-ej>
<x-ej t="4. Todas las potencias: $\oint(z-z_0)^mdz$" s="67">
<x-p>$z-z_0=\rho e^{it}$, $\;dz=i\rho e^{it}dt$</x-p>
<x-p>$\displaystyle i\rho^{m+1}\int_0^{2\pi}e^{i(m+1)t}dt$</x-p>
<x-p>Si $m+1\ne0$, la exponencial da vueltas completas y se cancela: 0. Si $m+1=0$, queda $\int_0^{2\pi}1\,dt$.</x-p>
<x-r>$2\pi i$ si $m=-1$. Cero para cualquier otro entero.</x-r></x-ej>
<x-lab id="zm"></x-lab>
<p>Este resultado es <b>la piedra sobre la que se construye todo</b>. Cauchy, residuos, integrales reales: todo termina aquí.</p>
<x-ej t="5. $\oint_{|z|=2}|z|^2dz$ y $\oint_{|z|=2}\overline z\,dz$">
<x-p>Sobre el círculo $|z|=2$ es constante: $|z|^2=4$. $\;\oint4\,dz=0$, porque el desplazamiento de una vuelta es 0.</x-p>
<x-p>$\overline z=2e^{-it}$, $dz=2ie^{it}dt$. El producto es $4i$, y $\int_0^{2\pi}4i\,dt=8\pi i$</x-p>
<x-r>$0$ y $8\pi i$. No por ser «no analítica» la integral tiene que ser distinta de 0.</x-r></x-ej>
<x-lab id="ar"></x-lab>
<h2>El truco del círculo para $\overline z$</h2>
<p>Si el camino es la circunferencia $|z|=\rho$, entonces $z\,\overline z=\rho^2$ y puedes escribir:</p>
$$\overline z=\frac{\rho^2}z\qquad\Re z=\frac12\left(z+\frac{\rho^2}z\right)\qquad\Im z=\frac1{2i}\left(z-\frac{\rho^2}z\right)$$
<p>La función deja de tener conjugados y ya puedes usar residuos. Vale <b>sólo sobre ese círculo</b>, pero la integral sólo mira ese círculo.</p>
<x-ej t="$\oint_{|z|=1}\Re z\,dz$ en dos renglones">
<x-p>$\Re z=\frac12\left(z+\frac1z\right)$</x-p>
<x-p>$\frac12\oint z\,dz+\frac12\oint\frac{dz}z=0+\frac12\cdot2\pi i$</x-p>
<x-r>$\pi i$</x-r></x-ej>
<x-lab id="re"></x-lab>
<x-si q="¿Qué hago si $f$ tiene pedazos, como $|z|$ sobre un camino que cruza varios cuadrantes?"><p>Parte el camino donde la fórmula cambia. Por ejemplo, sobre el eje real $|z|=x$ si $x>0$ y $-x$ si $x<0$: dos integrales.</p></x-si>
<x-si q="¿Puedo integrar primero y sustituir después?"><p>Sólo si $f$ tiene primitiva, es decir, si es analítica. «$\int\overline z\,dz=\frac{\overline z^2}2$» es falso: $\overline z$ no tiene primitiva.</p></x-si>
<x-si q="¿Cómo integro $e^{int}$ respecto a $t$?"><p>Igual que siempre: $\frac{e^{int}}{in}$. Entre 0 y $2\pi$ da $\frac{1-1}{in}=0$, si $n\ne0$. Es la cuenta que hace desaparecer casi todo.</p></x-si>
<x-gen ids="intre,conjr,zmint"></x-gen>`,
  quiz: [
    { q: 'Si $z(t)=2e^{it}$, ¿cuánto es $\\overline{z(t)}\\,\\dot z(t)$?', o: ['$4i$', '$4ie^{2it}$', '$2i$', '$4$'], c: 0, e: '$2e^{-it}\\cdot2ie^{it}=4i$.', p: 'Conjuga: el exponente cambia de signo.' },
    { q: '¿Cuál de estas <b>obliga</b> a usar el parámetro en un segmento?', o: ['$z+\\overline z$', '$z^3e^z$', '$\\frac1{z-9}$', '$\\cos z$'], c: 0, e: 'Es $2\\Re z$: no es analítica y no tiene primitiva.', p: 'Busca un conjugado.' },
    { q: '$\\oint_{|z|=3}\\overline z\\,dz$', o: ['$18\\pi i$', '$6\\pi i$', '$2\\pi i$', '$0$'], c: 0, e: '$\\overline z=\\frac9z$, y $9\\cdot2\\pi i=18\\pi i$. También es $2i$ por el área $9\\pi$.', p: 'Usa $z\\overline z=9$.' },
    { q: '$\\oint_{|z|=5}\\dfrac{3}{z^4}dz$', o: ['$0$', '$6\\pi i$', '$\\frac{6\\pi i}{625}$', '$\\frac{3}{5^4}$'], c: 0, e: '$m=-4\\ne-1$.', p: '¿Es la potencia $-1$?' }]
});

CAP({
  id: 'primitiva', parte: 0, t: 'Método 2: la primitiva', sub: 'Final menos inicio, si se cumplen dos condiciones', dia: '61–62, 77–82', fase: ['ln(z)', 2.6],
  labs: { in: { k: 'integral', t: 'El camino y el logaritmo', d: 'Con $f=\\frac1z$ de $-i$ a $i$: por la derecha y por la izquierda dan distinto, porque en medio está el 0.', v: { f: '1/z', tipo: 'arco', z0: [0, -1], z1: [0, 1], n: 16 }, pre: [['por la derecha', { f: '1/z', tipo: 'arco', z0: [0, -1], z1: [0, 1] }], ['por la izquierda', { f: '1/z', tipo: 'arco2', z0: [0, -1], z1: [0, 1] }], ['$\\frac1{z^2}$ derecha', { f: '1/z^2', tipo: 'arco', z0: [0, -1], z1: [0, 1] }], ['$\\frac1{z^2}$ izquierda', { f: '1/z^2', tipo: 'arco2', z0: [0, -1], z1: [0, 1] }]], retos: [['Compara $\\frac1z$ con $\\frac1{z^2}$. Las dos fallan en 0, pero $\\frac1{z^2}$ da lo mismo por los dos lados: su primitiva $-\\frac1z$ no tiene saltos.', { f: '1/z^2', tipo: 'arco2', z0: [0, -1], z1: [0, 1] }]] }, re: { k: 'resL', t: 'El resolvedor busca la primitiva', v: { f: 'z^2-2e^(z)', z0: [0, 0], z1: [1, 3.14159265] } } },
  h: String.raw`
<x-idea>Si la función es analítica y el terreno no tiene hoyos, el camino no importa: sólo cuentan la salida y la llegada.</x-idea>
<x-def t="Teorema 3.1" s="61">Si $f$ es analítica en un dominio <b>simplemente conexo</b> $D$ y $F'=f$, entonces por cualquier camino dentro de $D$: $$\int_{z_0}^{z_1}f(z)\,dz=F(z_1)-F(z_0)$$</x-def>
<p>Antes de usarlo, dos preguntas:</p>
<ol><li><b>¿$f$ es analítica?</b> Sin conjugados ni módulos.</li><li><b>¿Puedo encerrar el camino en una región sin hoyos donde $f$ no falle?</b> Si $f$ es entera, siempre.</li></ol>
<h2>Todas las primitivas que ya sabes, sirven</h2>
<table><thead><tr><th>$f(z)$</th><th>$F(z)$</th><th>Cuidado</th></tr></thead><tbody><tr><td>$z^n$, $n\ne-1$</td><td>$\frac{z^{n+1}}{n+1}$</td><td>si $n<0$, no pases por 0</td></tr><tr><td>$e^{az}$</td><td>$\frac1ae^{az}$</td><td>ninguno</td></tr><tr><td>$\sin az,\ \cos az$</td><td>$-\frac1a\cos az,\ \frac1a\sin az$</td><td>ninguno</td></tr><tr><td>$\sinh z,\ \cosh z$</td><td>$\cosh z,\ \sinh z$</td><td>ninguno</td></tr><tr><td>$\frac1{z-a}$</td><td>$\Ln(z-a)$</td><td><b>corte de rama</b></td></tr><tr><td>$\frac1{(z-a)^2}$</td><td>$-\frac1{z-a}$</td><td>no pases por $a$</td></tr></tbody></table>
<x-ej t="Los de las diapositivas" s="62">
<x-p>$\displaystyle\int_0^{1+i}z^2dz=\frac{(1+i)^3}3=-\frac23+\frac23i$</x-p>
<x-p>$\displaystyle\int_{-\pi i}^{\pi i}\cos z\,dz=2\sin(\pi i)=2i\sinh\pi\approx23.097i$</x-p>
<x-p>$\displaystyle\int_{8+\pi i}^{8-3\pi i}e^{z/2}dz=2e^4\left(e^{-3\pi i/2}-e^{\pi i/2}\right)=2e^4(i-i)=0$</x-p>
<x-r>El tercero da 0 porque los extremos difieren en $4\pi i$, el periodo de $e^{z/2}$.</x-r></x-ej>
<x-ej t="Sustitución: $\displaystyle\int_0^{\sqrt\pi\,i}z\cos(z^2)\,dz$">
<x-p>$w=z^2$, $dw=2z\,dz$. $\;F(z)=\frac12\sin(z^2)$</x-p>
<x-p>En $\sqrt\pi\,i$: $z^2=-\pi$, y $\sin(-\pi)=0$</x-p>
<x-r>$0-0=0$</x-r></x-ej>
<x-ej t="Por partes: $\displaystyle\int_0^{i}z\,e^{\pi z}dz$">
<x-p>$F(z)=\dfrac{z\,e^{\pi z}}\pi-\dfrac{e^{\pi z}}{\pi^2}$</x-p>
<x-p>$e^{\pi i}=-1$: $\;F(i)=-\dfrac i\pi+\dfrac1{\pi^2}$. $\;F(0)=-\dfrac1{\pi^2}$</x-p>
<x-r>$\dfrac2{\pi^2}-\dfrac i\pi$</x-r></x-ej>
<h2>El caso delicado: $\frac1z$ y el logaritmo</h2>
<p>$\Ln z$ tiene un corte en el eje real negativo: al cruzarlo, salta $2\pi i$. Si tu camino lo cruza, $\Ln z_1-\Ln z_0$ <b>da mal</b>.</p>
<x-ej t="$\displaystyle\int\frac{dz}z$ de $-i$ a $i$" s="62">
<x-p><b>Por la derecha</b> no cruza el corte: $\Ln i-\Ln(-i)=\frac{\pi}2i-\left(-\frac\pi2i\right)=\pi i$ ✓</x-p>
<x-p><b>Por la izquierda</b> sí lo cruza. Cuenta el ángulo recorrido: de $-90°$ a $-270°$, son $-180°$.</x-p>
<x-r>Derecha: $\pi i$. Izquierda: $-\pi i$. La diferencia, $2\pi i$, es una vuelta completa al 0.</x-r></x-ej>
<x-def t="La regla del ángulo">Para $\frac1{z-a}$ no hace falta pensar en ramas. Vale siempre: $$\int_C\frac{dz}{z-a}=\ln\frac{|z_1-a|}{|z_0-a|}+i\,(\text{ángulo que barres alrededor de }a)$$ El ángulo se cuenta de corrido, con signo: antihorario positivo.</x-def>
<x-lab id="in"></x-lab>
<x-mal m="$\oint_{|z|=1}\frac{dz}z=\Ln1-\Ln1=0$" b="Es $2\pi i$">El inicio y el final son el mismo punto, pero barriste un ángulo de $2\pi$. Ningún dominio sin hoyos contiene al círculo unitario y evita al 0, así que el teorema no aplica.</x-mal>
<h2>¿Por qué funciona?</h2>
<p>La primitiva se <b>construye</b> integrando: $F(z)=\int_{z_0}^zf(\xi)\,d\xi$. Eso sólo tiene sentido si el resultado no depende del camino, y ahí entra Cauchy. Para ver que $F'=f$ (diap. 80 y 81):</p>
<ol><li>$F(z+\Delta z)-F(z)$ es la integral en el tramito de $z$ a $z+\Delta z$.</li><li>Ahí $f$ casi no cambia: la integral es casi $f(z)\,\Delta z$.</li><li>Divide entre $\Delta z$: queda $f(z)$, más un error que por $ML$ es menor que $\varepsilon$.</li></ol>
<x-lab id="re"></x-lab>
<x-si q="¿La primitiva sirve para curvas cerradas?"><p>Si $F$ es una función de un solo valor en toda la curva, la integral es $F(z_0)-F(z_0)=0$. Por eso $\oint\frac{dz}{z^2}=0$ aunque $\frac1{z^2}$ falle en 0: su primitiva $-\frac1z$ no salta. La de $\frac1z$ sí.</p></x-si>
<x-si q="¿Qué hago con $\int\sqrt z\,dz$?"><p>$F=\frac23z^{3/2}$, pero hay que elegir una rama y que el camino no cruce el corte. Con la principal, de $1$ a $i$ por el arco corto: $\frac23\left(e^{3\pi i/4}-1\right)$.</p></x-si>
<x-si q="¿Toda función analítica tiene primitiva?"><p>En un dominio sin hoyos, sí. Que sepas escribirla es otra cosa: $e^{z^2}$ tiene primitiva en todo $\mathbb C$, pero no con funciones conocidas.</p></x-si>
<x-gen ids="intpot,primexp"></x-gen>`,
  quiz: [
    { q: '$\\int_1^{-1}\\frac{dz}{z}$ por la mitad <b>superior</b> del círculo unitario', o: ['$\\pi i$', '$-\\pi i$', '$0$', 'No existe'], c: 0, e: 'Barres de 0° a 180°, en sentido antihorario.', p: 'Usa la regla del ángulo.' },
    { q: '¿Para cuál puedes usar $F(z_1)-F(z_0)$ sin mirar el camino?', o: ['$z\\sin z$', '$\\frac1{z-1}$', '$|z|$', '$\\overline z$'], c: 0, e: 'Es entera. $\\frac1{z-1}$ depende de por qué lado pases del 1.', p: 'Busca la que es analítica en todo el plano.' },
    { q: '$\\int_0^{2\\pi i}e^z\\,dz$', o: ['$0$', '$2\\pi i$', '$1$', '$e^{2\\pi}$'], c: 0, e: '$e^{2\\pi i}-e^0=1-1$. Los extremos están a un periodo.', p: 'Calcula $e^{2\\pi i}$.' },
    { q: 'Dos caminos de $z_0$ a $z_1$ dan resultados que difieren en $4\\pi i$ para $f=\\frac1z$. ¿Qué pasó?', o: ['Entre los dos se dan 2 vueltas al 0', 'Hay un error de cálculo', 'Uno pasa por el 0', '$f$ no es continua'], c: 0, e: 'Cada vuelta alrededor del 0 aporta $2\\pi i$.', p: '¿Cuánto aporta una vuelta?' }]
});

CAP({
  id: 'cota', parte: 0, t: 'La cota $ML$', sub: 'Saber qué tan grande puede ser, sin calcularla', dia: '69–70', fase: ['1/(z^2+1)', 2.4],
  labs: { co: { k: 'cota' } },
  h: String.raw`
<x-idea>Si caminas $L$ metros y en cada metro ganas a lo mucho $M$, no puedes terminar con más de $M\cdot L$.</x-idea>
$$\left|\int_Cf(z)\,dz\right|\le M\,L$$
<ul><li>$L$ es el <b>largo</b> del camino.</li><li>$M$ es un número tal que $|f(z)|\le M$ en <b>todo</b> el camino. No tiene que ser el máximo exacto; basta con que no se quede corto.</li></ul>
<p>Sale de la desigualdad del triángulo: el largo de una suma de flechas nunca pasa de la suma de los largos (diap. 69).</p>
<h2>Encontrar $L$</h2>
<p>Segmento: $|B-A|$. Arco: radio por ángulo en radianes. Circunferencia: $2\pi\rho$. Semicírculo: $\pi\rho$. Polígono: suma de los lados.</p>
<h2>Encontrar $M$: las dos desigualdades</h2>
<x-def t="Las dos caras del triángulo"><p><b>Para acotar por arriba:</b> $|a+b|\le|a|+|b|$</p><p><b>Para acotar por abajo:</b> $|a+b|\ge\big||a|-|b|\big|$</p></x-def>
<p>En una fracción, el numerador se acota por arriba y el denominador <b>por abajo</b>. Un denominador pequeño hace grande la fracción, así que lo peor que puede pasar es que sea lo más pequeño posible.</p>
<x-mal m="$\left|\frac1{z^2+4}\right|\le\frac1{|z|^2+4}$" b="$\left|\frac1{z^2+4}\right|\le\frac1{|z|^2-4}$">Con $|z|=3$: en $z=3i$ el denominador vale $-9+4=-5$, y $\frac15$ es mucho mayor que $\frac1{13}$. Abajo se <b>resta</b>.</x-mal>
<x-ej t="Ejemplo 1: $\int z^2dz$ en el segmento de 0 a $1+i$" s="70">
<x-p>$L=\sqrt2$</x-p>
<x-p>$|z^2|=|z|^2$ es mayor en el extremo: $M=|1+i|^2=2$</x-p>
<x-r>Cota: $2\sqrt2\approx2.83$. Valor real: $\frac{2\sqrt2}3\approx0.94$. Correcta y holgada.</x-r></x-ej>
<x-ej t="Ejemplo 2: $\displaystyle\oint_{|z|=3}\frac{z+1}{z^2+4}\,dz$">
<x-p>Numerador: $|z+1|\le|z|+1=4$</x-p>
<x-p>Denominador: $|z^2+4|\ge|z|^2-4=5$</x-p>
<x-p>$M=\frac45$, $\;L=6\pi$</x-p>
<x-r>Cota: $\frac{24\pi}5\approx15.1$</x-r></x-ej>
<x-ej t="Ejemplo 3: con exponencial">$\displaystyle\int_C\frac{e^{z}}{z}dz$ en el semicírculo derecho $|z|=2$, $\Re z\ge0$.
<x-p>$|e^z|=e^{x}\le e^2$, porque $x$ llega hasta 2</x-p>
<x-p>$|z|=2$, así que $M=\frac{e^2}2$. $\;L=2\pi$</x-p>
<x-r>Cota: $\pi e^2$</x-r></x-ej>
<h2>Para qué sirve de verdad: arcos que se apagan</h2>
<p>En las integrales reales vamos a cerrar el camino con un semicírculo gigante, y necesitamos que no aporte nada. Se demuestra así:</p>
<x-ej t="$\displaystyle\int_{C_R}\frac{dz}{z^4+1}\to0$">
<x-p>$|z^4+1|\ge R^4-1$, así que $M=\dfrac1{R^4-1}$</x-p>
<x-p>$L=\pi R$</x-p>
<x-r>$\dfrac{\pi R}{R^4-1}\to0$. El largo crece como $R$, pero la función baja como $\frac1{R^4}$.</x-r></x-ej>
<p>Regla general: el arco mide como $R$, así que la función tiene que bajar <b>más rápido que</b> $\frac1R$. Si baja como $\frac1{R^2}$, listo. Si baja justo como $\frac1R$, $ML$ se queda en un número fijo y no demuestra nada.</p>
<x-lab id="co"></x-lab>
<x-si q="Si $ML$ da 5, ¿la integral vale 5?"><p>No. Vale algo de tamaño 5 <b>o menos</b>. Puede ser 0. Es una garantía, no un resultado.</p></x-si>
<x-si q="¿Y si $M$ es difícil de encontrar?"><p>Usa uno más grande que sepas seguro. $M=100$ es válido si $|f|\le7$. La cota será peor, pero cierta. Para probar que algo tiende a 0, eso suele bastar.</p></x-si>
<x-si q="¿Cuándo es exacta?"><p>Cuando $|f|$ es constante y todas las flechitas $f\,dz$ apuntan para el mismo lado. Es el caso de $\oint\frac{dz}z$ en $|z|=\rho$: $M=\frac1\rho$, $L=2\pi\rho$, $ML=2\pi$, y $|2\pi i|=2\pi$.</p></x-si>
<x-gen ids="mlg"></x-gen>`,
  quiz: [
    { q: 'Sobre $|z|=5$, ¿cuál es una cota válida de $\\left|\\frac1{z-2}\\right|$?', o: ['$\\frac13$', '$\\frac17$', '$\\frac15$', '$\\frac12$ es la mejor posible'], c: 0, e: '$|z-2|\\ge5-2=3$. En $z=5$ se alcanza.', p: '¿Cuál es el punto del círculo más cercano a 2?' },
    { q: 'Sobre el arco $|z|=R$, $|f|\\le\\frac{C}{R}$. ¿Qué dice $ML$?', o: ['Que la integral está acotada por $\\pi C$, sin garantizar que tienda a 0', 'Que tiende a 0', 'Que vale $\\pi C$', 'Que diverge'], c: 0, e: '$\\frac CR\\cdot\\pi R=\\pi C$, constante.', p: 'Multiplica por $\\pi R$.' },
    { q: 'En el segmento de $0$ a $3i$, el máximo de $|e^z|$ es…', o: ['$1$', '$e^3$', '$e$', '$0$'], c: 0, e: '$|e^{iy}|=1$ en todo el eje imaginario.', p: '$|e^z|=e^x$. ¿Cuánto vale $x$?' }]
});
