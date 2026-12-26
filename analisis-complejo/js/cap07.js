'use strict';
GEN.intpot = () => { const n = azar(1, 3), b = elige([[1, 1], [0, 1], [2, 1], [1, -1], [0, 2], [-1, 1]]), w = C.k(1 / (n + 1), C.powi(b, n + 1)); return { q: `Calcula $\\displaystyle\\int_0^{${cn(b)}}z${n > 1 ? `^{${n}}` : ''}\\,dz$.`, v: w, s: `Es analítica: usa la primitiva. $\\left.\\frac{z^{${n + 1}}}{${n + 1}}\\right|_0^{${cn(b)}}=\\frac{${cn(C.powi(b, n + 1))}}{${n + 1}}=${cn(w)}$` }; };
GEN.intre = () => { const a = azar(1, 4), b = azarN(-4, 4), q = elige([0, 1, 2]), w = q === 0 ? C.k(a / 2, [a, b]) : q === 1 ? [a * a / 2, a * b] : [a * a / 2, 0]; return { q: `Calcula $\\displaystyle\\int_C\\Re\\{z\\}\\,dz$ de $0$ a $${cn([a, b])}$ ${['por la recta', 'yendo primero en horizontal y luego en vertical', 'yendo primero en vertical y luego en horizontal'][q]}.`, v: w, s: q === 0 ? `$z(t)=(${cn([a, b])})t$, $dz=(${cn([a, b])})dt$, $\\Re z=${a}t$. $\\int_0^1${a}t(${cn([a, b])})dt=\\frac{${a}}2(${cn([a, b])})=${cn(w)}$` : q === 1 ? `Horizontal: $\\int_0^{${a}}x\\,dx=${num(a * a / 2)}$. Vertical: $x$ se queda en ${a} y $dz=i\\,dy$: $${a}\\cdot${b}i$. Total $${cn(w)}$` : `Vertical: $x=0$, aporta 0. Horizontal: $\\int_0^{${a}}x\\,dx=${num(a * a / 2)}$. Total $${cn(w)}$` }; };
GEN.zmint = () => { const m = elige([-1, -1, -2, -3, 0, 1, 2]), k = azarN(-5, 5), s = elige([1, 1, -1]), v = m === -1 ? [0, TAU * k * s] : [0, 0]; return { q: `Calcula $\\displaystyle\\oint_C ${k}(z-z_0)^{${m}}dz$, con $C$ una circunferencia de centro $z_0$ en sentido ${s > 0 ? 'antihorario' : 'horario'}.`, v, s: m === -1 ? `Es el caso especial $m=-1$: $${k}\\cdot2\\pi i${s < 0 ? '\\cdot(-1)' : ''}=${cn(v)}$` : `$m=${m}\\ne-1$, así que da 0.` }; };
CAP({
  id: 'integral-linea', parte: 2, t: 'Integral de línea compleja', sub: 'Sumar por el camino', dia: '57–70', fase: ['1/z', 1.6],
  labs: { int: { k: 'integral' }, zm: { k: 'zm' } },
  h: String.raw`
<x-idea>Entre dos puntos del plano hay infinitos caminos. Integrar es recorrer uno de ellos y sumar $f(z)\,\Delta z$ en cada pasito.</x-idea>
<h2>Qué se está sumando</h2>
<p>En cálculo real, $\int_a^bf(x)\,dx$ es área bajo la curva. Aquí <b>no</b> hay área bajo la curva. Lo que hay es un camino $C$ en el plano, cortado en pedacitos:</p>
<ol><li>Marca puntos $z_0,z_1,\dots,z_n$ sobre el camino.</li><li>Cada tramo es una flechita $\Delta z_m=z_m-z_{m-1}$.</li><li>Multiplica cada flechita por el valor de $f$ en ese tramo. Multiplicar por un complejo es girar y estirar, así que la flechita cambia de dirección y tamaño.</li><li>Suma todas las flechitas transformadas.</li></ol>
$$S_n=\sum_{m=1}^{n}f(z_m^*)\,\Delta z_m\qquad\int_Cf(z)\,dz=\lim_{n\to\infty}S_n$$
<x-lab id="int"></x-lab>
<h3>Vocabulario del camino</h3>
<p>El camino se describe con un parámetro real $t$, como un reloj: $z(t)=x(t)+iy(t)$ con $a\le t\le b$. Su derivada $\dot z(t)$ es la velocidad, y apunta en la dirección en que avanzas.</p>
<ul><li><b>Suave:</b> $\dot z$ es continua y nunca cero. Sin esquinas ni frenadas.</li><li><b>Suave por secciones:</b> pedazos suaves pegados. Un cuadrado lo es. Con esto basta para que la integral exista, si $f$ es continua.</li><li><b>Cerrado:</b> termina donde empezó. Se escribe $\oint$.</li></ul>
<p>Si separas $f=u+iv$ y $dz=dx+i\,dy$, la integral compleja son cuatro integrales reales de línea:</p>
$$\int_Cf\,dz=\int_C(u\,dx-v\,dy)+i\int_C(u\,dy+v\,dx)$$
<h3>Tres propiedades</h3>
<ul><li><b>Lineal:</b> las constantes salen y las sumas se separan.</li><li><b>Al revés cambia el signo:</b> $\int_{z_0}^{Z}=-\int_{Z}^{z_0}$.</li><li><b>Se puede partir:</b> $\int_C=\int_{C_1}+\int_{C_2}$.</li></ul>

<h2>Método 1: con la primitiva</h2>
<x-def t="Teorema 3.1" s="61">Si $f$ es analítica en un dominio <b>simplemente conexo</b> $D$, tiene primitiva $F$ (con $F'=f$) y $$\int_{z_0}^{z_1}f(z)\,dz=F(z_1)-F(z_0)$$ por cualquier camino dentro de $D$.</x-def>
<p>Es la regla de siempre. Lo único nuevo es revisar las dos condiciones: que $f$ sea analítica y que el dominio no tenga agujeros.</p>
<x-ej t="Cuatro integrales directas" s="62">
<x-p>$\displaystyle\int_0^{1+i}z^2dz=\left.\frac{z^3}3\right|_0^{1+i}=\frac{(1+i)^3}3=-\frac23+\frac23i$<small>$(1+i)^2=2i$ y $(1+i)^3=2i(1+i)=-2+2i$.</small></x-p>
<x-p>$\displaystyle\int_{-\pi i}^{\pi i}\cos z\,dz=2\sin(\pi i)=2i\sinh\pi=23.097i$</x-p>
<x-p>$\displaystyle\int_{8+\pi i}^{8-3\pi i}e^{z/2}dz=2e^{z/2}\Big|=2e^4\left(e^{-3\pi i/2}-e^{\pi i/2}\right)=2e^4(i-i)=0$<small>Los dos extremos están a $4\pi i$ de distancia, y ese es el periodo de $e^{z/2}$: la primitiva vale lo mismo en ambos.</small></x-p>
<x-p>$\displaystyle\int_{-i}^{i}\frac{dz}z=\Ln i-\Ln(-i)=\frac{i\pi}2-\left(-\frac{i\pi}2\right)=i\pi$<small>Aquí $D$ es el plano sin el 0 y sin el eje negativo: no tiene agujeros, y el camino debe pasar por la derecha del origen.</small></x-p>
<x-r>Primitiva en el extremo final menos primitiva en el inicial.</x-r></x-ej>
<x-si q="¿Y si en la última integral paso por la izquierda del origen?"><p>Entonces cruzas el corte de rama y el resultado cambia: da $-i\pi$. La diferencia entre los dos caminos es $2\pi i$, que es exactamente dar una vuelta al polo. Compruébalo en el laboratorio con $f=1/z$, $z_0=-i$, $z_1=i$ y las dos medias vueltas.</p></x-si>

<h2>Método 2: con el camino</h2>
<x-def t="Teorema 3.2" s="63">Si $C$ es $z=z(t)$, $a\le t\le b$, y $f$ es continua en $C$: $$\int_Cf(z)\,dz=\int_a^bf[z(t)]\,\dot z(t)\,dt$$</x-def>
<p>Este funciona <b>siempre</b>, aunque $f$ no sea analítica. Es más largo, pero mecánico:</p>
<ol><li>Escribe el camino como $z(t)$.</li><li>Deriva: $\dot z(t)$.</li><li>Cambia toda $z$ de $f$ por $z(t)$.</li><li>Integra en $t$, una integral normal.</li></ol>
<table><thead><tr><th>Camino</th><th>$z(t)$</th><th>$\dot z(t)$</th></tr></thead><tbody>
<tr><td>Recta de $A$ a $B$</td><td>$A+t(B-A)$, $\;0\le t\le1$</td><td>$B-A$</td></tr>
<tr><td>Circunferencia de centro $z_0$, radio $\rho$, antihoraria</td><td>$z_0+\rho e^{it}$, $\;0\le t\le2\pi$</td><td>$i\rho e^{it}$</td></tr>
<tr><td>La misma, horaria</td><td>$z_0+\rho e^{-it}$</td><td>$-i\rho e^{-it}$</td></tr></tbody></table>
<x-ej t="La integral más importante del curso: $\oint\frac{dz}z$" s="65">$C$ es $|z|=1$, sentido antihorario.
<x-p>$z(t)=e^{it}$, con $t$ de 0 a $2\pi$</x-p>
<x-p>$\dot z(t)=ie^{it}$</x-p>
<x-p>$f[z(t)]=\frac{1}{e^{it}}=e^{-it}$</x-p>
<x-p>$\displaystyle\int_0^{2\pi}e^{-it}\,ie^{it}\,dt=i\int_0^{2\pi}dt$<small>Las exponenciales se cancelan. Cada pasito aporta lo mismo: $i\,dt$.</small></x-p>
<x-r>$$\oint_{|z|=1}\frac{dz}z=2\pi i$$</x-r></x-ej>
<p>¿No contradice al teorema 3.1, que diría $F(z_0)-F(z_0)=0$? No: $\frac1z$ falla en $z=0$, y cualquier dominio sin agujeros que contenga al círculo unitario tiene que incluir al 0. El teorema <b>no aplica</b>. La condición «simplemente conexo» no es un adorno.</p>
<x-ej t="Con cualquier potencia" s="67">$\oint_C(z-z_0)^m\,dz$, circunferencia de centro $z_0$ y radio $\rho$.
<x-p>$z-z_0=\rho e^{it}$, $\;dz=i\rho e^{it}dt$</x-p>
<x-p>$\displaystyle\int_0^{2\pi}\rho^me^{imt}\,i\rho e^{it}\,dt=i\rho^{m+1}\int_0^{2\pi}e^{i(m+1)t}\,dt$</x-p>
<x-p>Si $m\ne-1$, se integran senos y cosenos sobre vueltas completas: 0. Si $m=-1$, el exponente desaparece y queda $\int_0^{2\pi}1\,dt=2\pi$.</x-p>
<x-r>$$\oint_C(z-z_0)^m\,dz=\begin{cases}2\pi i&m=-1\\0&m\ne-1,\ m\text{ entero}\end{cases}$$</x-r></x-ej>
<x-lab id="zm"></x-lab>
<p>Guarda este resultado. Toda la teoría de residuos sale de aquí: de una serie completa de potencias, sólo un término sobrevive a la integral.</p>

<h2>Cuando el camino sí importa</h2>
<x-ej t="$f(z)=\Re z$ por dos caminos" s="68">De $0$ a $1+2i$.
<x-p>Recta: $z=t+2it$, $\dot z=1+2i$, $\Re z=t$. $\;\int_0^1t(1+2i)dt=\frac12+i$</x-p>
<x-p>En L, tramo horizontal: $z=t$, $\dot z=1$. $\;\int_0^1t\,dt=\frac12$</x-p>
<x-p>En L, tramo vertical: $z=1+it$, $\dot z=i$, $\Re z=1$. $\;\int_0^2i\,dt=2i$</x-p>
<x-r>Recta: $\frac12+i$. En L: $\frac12+2i$. Distintas, porque $\Re z$ no es analítica.</x-r></x-ej>
<x-ojo s="68">El inciso (a) dice «desde 0 hasta 1». El punto final es $1+2i$, como se ve en la figura.</x-ojo>
<h2>Acotar sin calcular: la desigualdad $ML$</h2>
$$\left|\int_Cf(z)\,dz\right|\le ML$$
<p>$L$ es el largo del camino y $M$ es el valor más grande que toma $|f|$ sobre él. En palabras: si caminas $L$ metros y en cada metro recibes a lo mucho $M$, no puedes terminar con más de $ML$.</p>
<x-ej t="Cota para $\int z^2dz$ de 0 a $1+i$" s="70">
<x-p>$L=\sqrt{1^2+1^2}=\sqrt2$</x-p>
<x-p>$|z^2|=|z|^2$, que es mayor en el extremo: $M=|1+i|^2=2$</x-p>
<x-p>Cota: $ML=2\sqrt2\approx2.828$</x-p>
<x-r>El valor real es $\left|-\frac23+\frac23i\right|=\frac23\sqrt2\approx0.943$. La cota es correcta, aunque generosa.</x-r></x-ej>
<x-si q="Si la cota sale tan grande, ¿para qué sirve?"><p>Para demostrar que algo tiende a cero. Si $M$ baja como $\frac1{R^2}$ y $L$ crece como $\pi R$, entonces $ML=\frac{\pi}{R}\to0$, y la integral se va a cero sin que la calcules. Es lo que haremos con los semicírculos gigantes.</p></x-si>
<x-si q="¿Qué pasa si recorro la circunferencia dos veces?"><p>El resultado se duplica: $\oint\frac{dz}z=4\pi i$. La integral cuenta cuántas vueltas das alrededor del polo.</p></x-si>
<x-si q="¿Importa a qué velocidad recorro el camino?"><p>No. Si usas $z(t)=e^{it^2}$ de $0$ a $\sqrt{2\pi}$, la $\dot z$ compensa y sale lo mismo. Importan el trazo y el sentido, no el reloj.</p></x-si>
<x-gen ids="intpot,intre,zmint"></x-gen>`,
  quiz: [
    { q: '¿Cuándo puedes usar $F(z_1)-F(z_0)$ sin mirar el camino?', o: ['Cuando $f$ es analítica en un dominio sin agujeros que contiene al camino', 'Siempre', 'Sólo si el camino es recto', 'Cuando $f$ es continua'], c: 0, e: 'Son las dos condiciones del teorema 3.1.', p: 'Recuerda qué pasó con $\\Re z$, que es continua.' },
    { q: '$\\oint_{|z|=3}\\dfrac{dz}{z^2}$ vale…', o: ['$0$', '$2\\pi i$', '$6\\pi i$', '$\\frac{2\\pi i}9$'], c: 0, e: 'Es $m=-2\\ne-1$. Da 0 aunque la función no sea analítica en 0.', p: '¿Qué exponente $m$ es?' },
    { q: '¿Cuál es $z(t)$ para el segmento de $i$ a $2$?', o: ['$i+t(2-i),\\ 0\\le t\\le1$', '$2t+i,\\ 0\\le t\\le1$', '$i+2t,\\ 0\\le t\\le1$', '$t(2+i),\\ 0\\le t\\le1$'], c: 0, e: 'En $t=0$ da $i$ y en $t=1$ da $2$. La receta es $A+t(B-A)$.', p: 'Prueba $t=0$ y $t=1$ en cada opción.' },
    { q: '$\\oint_{|z|=1}\\overline z\\,dz=2\\pi i$. ¿Por qué es igual que $\\oint\\frac{dz}{z}$?', o: ['Porque sobre $|z|=1$ se cumple $\\overline z=\\frac1z$', 'Porque las dos son analíticas', 'Es casualidad', 'Porque $\\overline z=z$'], c: 0, e: 'Si $z\\overline z=1$, entonces $\\overline z=1/z$. Con otro radio $\\rho$ ya no coinciden: $\\oint\\overline z\\,dz=2\\pi i\\rho^2$.', p: '¿Cuánto vale $z\\overline z$ en ese círculo?' },
    { q: 'En $|z|=R$ se cumple $|f(z)|\\le\\frac{5}{R^3}$. ¿Qué cota da $ML$ para $\\oint f\\,dz$?', o: ['$\\frac{10\\pi}{R^2}$', '$\\frac{5}{R^3}$', '$\\frac{5\\pi}{R}$', '$10\\pi R$'], c: 0, e: '$L=2\\pi R$, así que $ML=\\frac{5}{R^3}\\cdot2\\pi R=\\frac{10\\pi}{R^2}$, que tiende a 0.', p: '¿Cuánto mide la circunferencia?' }]
});
