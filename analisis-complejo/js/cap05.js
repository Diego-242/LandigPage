'use strict';
GEN.expz = () => { const x = elige([0, 1, 2, -1]), [y, c, T] = elige([[PI / 2, [0, 1], '\\frac{\\pi}{2}'], [PI, [-1, 0], '\\pi'], [-PI / 2, [0, -1], '-\\frac{\\pi}{2}'], [PI / 4, [Math.SQRT1_2, Math.SQRT1_2], '\\frac{\\pi}{4}'], [PI / 3, [.5, Math.sqrt(3) / 2], '\\frac{\\pi}{3}']]), k = azar(0, 1); const w = C.k(Math.exp(x), c); return { q: `Calcula $e^{${x ? x + '+' : ''}i\\left(${T}${k ? '+2\\pi' : ''}\\right)}$. Puedes escribir la respuesta con <code>e</code>, por ejemplo <code>e^2 i</code>.`, v: w, s: `${k ? 'El $2\\pi$ extra no cambia nada: quítalo. ' : ''}$e^{${x}}\\left[\\cos ${T}+i\\sin ${T}\\right]=${num(Math.exp(x))}\\,(${cn(c)})=${cn(w)}$` }; };
GEN.modexp = () => { const x = azar(-2, 3), y = azarN(-9, 9), q = elige([0, 1]); return q ? { q: `¿Cuánto vale $\\left|e^{${cn([x, y])}}\\right|$?`, v: Math.exp(x), s: `Sólo cuenta la parte real: $e^{${x}}=${num(Math.exp(x))}$. La parte imaginaria $${y}$ sólo gira.` } : (() => { let t = y; while (t > PI) t -= TAU; while (t <= -PI) t += TAU; return { q: `¿Cuánto vale $\\operatorname{Arg}\\left(e^{${cn([x, y])}}\\right)$? (entre $-\\pi$ y $\\pi$)`, v: t, s: `El argumento es $${y}$, pero hay que traerlo a $(-\\pi,\\pi]$ con vueltas de $2\\pi$: $${num(t, 4)}$.` }; })(); };
GEN.trigi = () => { const y = azar(1, 3), q = azar(0, 3), L = [[`\\cos(${y}i)`, [Math.cosh(y), 0], `\\cos(iy)=\\cosh y=\\cosh ${y}`], [`\\sin(${y}i)`, [0, Math.sinh(y)], `\\sin(iy)=i\\sinh y=i\\sinh ${y}`], [`\\cos(\\pi+${y}i)`, [-Math.cosh(y), 0], `\\cos\\pi\\cosh ${y}-i\\sin\\pi\\sinh ${y}=-\\cosh ${y}`], [`\\sin\\left(\\tfrac{\\pi}{2}+${y}i\\right)`, [Math.cosh(y), 0], `\\sin\\tfrac\\pi2\\cosh ${y}+i\\cos\\tfrac\\pi2\\sinh ${y}=\\cosh ${y}`]][q]; return { q: `Calcula $${L[0]}$. Puedes escribir <code>cosh(${y})</code> o <code>i sinh(${y})</code>.`, v: L[1], s: `$${L[2]}=${cn(L[1])}$` }; };
CAP({
  id: 'exponencial', parte: 1, t: 'Exponencial, seno y coseno', sub: 'Las funciones de siempre, con comportamientos nuevos', dia: '36–45', fase: ['e^z', 3.6],
  labs: { ex: { k: 'exponencial' }, ec: { k: 'eccos' } },
  h: String.raw`
<x-idea>En el plano complejo, la exponencial también da vueltas, y el seno y el coseno son exponenciales disfrazadas.</x-idea>
<h2>La exponencial compleja</h2>
<p>Queremos una función que coincida con la $e^x$ de siempre y que además sea analítica. Sólo hay una:</p>
$$e^z=e^{x+iy}=e^x\,(\cos y+i\sin y)$$
<p>Léela como una instrucción en forma polar: «ponte a distancia $e^x$ del origen, en la dirección $y$».</p>
$$|e^z|=e^x\qquad\arg(e^z)=y\pm2n\pi$$
<p>Es decir: <b>la parte real decide el tamaño y la parte imaginaria decide el ángulo</b>. Con esa frase se responden la mitad de las preguntas del capítulo.</p>
<x-ej t="¿Es analítica? ¿Cuál es su derivada?" s="36">
<x-p>$u=e^x\cos y$, $\;v=e^x\sin y$</x-p>
<x-p>$u_x=e^x\cos y=v_y$ ✓ $\quad u_y=-e^x\sin y=-v_x$ ✓</x-p>
<x-p>$f'=u_x+iv_x=e^x\cos y+ie^x\sin y$</x-p>
<x-r>Es analítica en todo el plano (por eso se llama <b>entera</b>) y $(e^z)'=e^z$, como siempre.</x-r></x-ej>
<x-ojo s="36">En la segunda ecuación está escrito $-v_x=-e^x\cos(y)$. Debe ser $-e^x\sin(y)$, porque $v=e^x\sin y$. La conclusión no cambia.</x-ojo>
<h3>Propiedades</h3>
<ul>
<li>$e^{z_1+z_2}=e^{z_1}e^{z_2}$, igual que en los reales.</li>
<li><b>Nunca vale 0</b>: su tamaño es $e^x$, que siempre es positivo.</li>
<li>Fórmula de Euler: $e^{iy}=\cos y+i\sin y$. Con exponente imaginario puro siempre estás en el círculo unitario: $|e^{iy}|=1$.</li>
<li>Valores que conviene saber de memoria: $e^{i\pi/2}=i$, $\;e^{i\pi}=-1$, $\;e^{-i\pi/2}=-i$, $\;e^{2\pi i}=1$.</li>
<li><b>Es periódica</b> con periodo $2\pi i$: $e^{z+2\pi i}=e^z$. Subir $2\pi$ en vertical es dar una vuelta completa.</li></ul>
<p>Por la periodicidad, todo lo que $e^z$ puede hacer ya lo hizo en la banda $-\pi<y\le\pi$. Esa es su <b>región fundamental</b>. El resto del plano son copias.</p>
<x-lab id="ex"></x-lab>
<x-ej t="Resolver $e^z=3+4i$" s="39">
<x-p>Tamaño: $|e^z|=e^x=|3+4i|=5$, entonces $x=\ln5=1.609$</x-p>
<x-p>Ángulo: $y=\arg(3+4i)=\tan^{-1}\frac43=0.927$<small>$3+4i$ está en el primer cuadrante, así que aquí $\tan^{-1}$ no engaña. También se ve de $\cos y=\frac35$, $\sin y=\frac45$.</small></x-p>
<x-p>Y como sumar $2\pi$ no cambia nada, hay infinitas soluciones.</x-p>
<x-r>$z=1.609+0.927i\pm2n\pi i$. Están en la recta vertical $x=1.609$, separadas $2\pi$.</x-r></x-ej>
<x-ojo s="39">Dice $|e^z|=e^5=5$. Debe decir $|e^z|=e^x=5$.</x-ojo>
<x-ej t="Calcular $e^{1.4-0.6i}$" s="39">
<x-p>$e^{1.4}=4.055$. Es el módulo.</x-p>
<x-p>El ángulo es $-0.6$: $\cos(-0.6)=0.825$, $\sin(-0.6)=-0.565$<small>El coseno no nota el signo; el seno sí.</small></x-p>
<x-r>$4.055\,(0.825-0.565i)=3.347-2.290i$</x-r></x-ej>
<x-ojo s="39">La primera línea escribe $\cos(0.6)+i\sin(0.6)$ y la segunda ya tiene el signo correcto. Debe ser $\cos(0.6)-i\sin(0.6)$.</x-ojo>

<h2>Seno y coseno complejos</h2>
<p>Suma y resta $e^{ix}=\cos x+i\sin x$ con $e^{-ix}=\cos x-i\sin x$ y despeja. Quedan escritos con exponenciales, y entonces nada impide poner una $z$:</p>
$$\cos z=\frac{e^{iz}+e^{-iz}}{2}\qquad\sin z=\frac{e^{iz}-e^{-iz}}{2i}$$
<p>Las derivadas y las identidades son las de siempre: $(\sin z)'=\cos z$, $(\cos z)'=-\sin z$, $(\tan z)'=\sec^2z$, $\cos^2z+\sin^2z=1$, y las fórmulas de suma de ángulos.</p>
<p>Y con un número imaginario adentro se convierten en <b>hiperbólicas</b>:</p>
$$\cos(iy)=\cosh y\qquad\sin(iy)=i\sinh y$$
$$\cosh z=\frac{e^z+e^{-z}}2\qquad\sinh z=\frac{e^z-e^{-z}}2$$
<x-ej t="Partes real e imaginaria del coseno" s="41">
<x-p>Usa la suma de ángulos: $\cos(x+iy)=\cos x\cos(iy)-\sin x\sin(iy)$</x-p>
<x-p>Cambia por hiperbólicas: $\cos z=\cos x\cosh y-i\sin x\sinh y$</x-p>
<x-p>Módulo al cuadrado: $\cos^2x\cosh^2y+\sin^2x\sinh^2y$. Con $\cosh^2y=1+\sinh^2y$ se simplifica a $\cos^2x+\sinh^2y$</x-p>
<x-r>$\cos z=\cos x\cosh y-i\sin x\sinh y$ $\qquad|\cos z|^2=\cos^2x+\sinh^2y$</x-r></x-ej>
<p>Del mismo modo, $\sin z=\sin x\cosh y+i\cos x\sinh y$ y $|\sin z|^2=\sin^2x+\sinh^2y$. Por ejemplo, $\cos(2+3i)=-4.190-9.109i$. Sí: un coseno mayor que 1 en tamaño.</p>
<x-mal m="$|\cos z|\le1$ siempre" b="$|\cos z|\le1$ sólo es seguro si $z$ es real">Si te alejas del eje real, $\sinh y$ crece como una exponencial y el coseno se va al infinito.</x-mal>
<x-ej t="Resolver $\cos z=5$" s="42">En los reales no tiene solución. Aquí sí.
<x-p>Pon la definición: $\frac12(e^{iz}+e^{-iz})=5$. Multiplica por $2e^{iz}$: $\;e^{2iz}-10e^{iz}+1=0$</x-p>
<x-p>Es una ecuación de segundo grado en $e^{iz}$: $\;e^{iz}=5\pm\sqrt{24}\approx9.899$ o $0.101$</x-p>
<x-p>Pero $e^{iz}=e^{-y+ix}$, con tamaño $e^{-y}$ y ángulo $x$. Los dos números son reales positivos, así que $x=\pm2n\pi$</x-p>
<x-p>Tamaño: $-y=\ln9.899=2.292$ o $-y=\ln0.101=-2.292$</x-p>
<x-r>$z=\pm2n\pi\pm2.292i$</x-r></x-ej>
<x-ojo s="42">Dice $\ln(9.899)=2.922$. Es $2.292$ (se cruzaron dos dígitos). La respuesta final sí está bien.</x-ojo>
<x-ej t="Ceros de coseno y seno" s="43">¿Aparecen ceros nuevos fuera del eje real?
<x-p>$|\cos z|^2=\cos^2x+\sinh^2y=0$. Una suma de cuadrados sólo es cero si los dos son cero: $\cos x=0$ y $\sinh y=0$</x-p>
<x-p>$\sinh y=0$ obliga a $y=0$: los ceros están en el eje real.</x-p>
<x-r>$\cos z=0$ en $z=\pm\frac{(2n+1)\pi}2$, y $\sin z=0$ en $z=\pm n\pi$. Los mismos de siempre.</x-r></x-ej>
<x-ojo s="43">Para el seno está escrito $z=\pm2n\pi$. Faltan la mitad de los ceros: $\sin\pi=0$ también. Lo correcto es $z=\pm n\pi$. (En la tabla de la diapositiva 160 aparece bien: $0,\pm\pi,\pm2\pi,\dots$)</x-ojo>
<x-lab id="ec"></x-lab>
<h2>Preguntas para pensar</h2>
<x-si q="¿Qué pasa si $x$ es muy negativo?"><p>$|e^z|=e^x$ es casi cero, pero sigue girando con $y$. Todo el lado izquierdo del plano cae dentro del círculo unitario; todo el derecho, afuera.</p></x-si>
<x-si q="¿$e^{\overline z}$ es analítica?"><p>No. $e^{x-iy}=e^x\cos y-ie^x\sin y$: $u_x=e^x\cos y$ pero $v_y=-e^x\cos y$. Aparece $\overline z$ y se acabó.</p></x-si>
<x-si q="Si $e^{z_1}=e^{z_2}$, ¿entonces $z_1=z_2$?"><p>En los reales sí; aquí no. Sólo sabes que $z_1=z_2+2n\pi i$. Cancelar exponenciales complejas sin acordarse de esto es un error muy común.</p></x-si>
<x-si q="¿Qué pasa con $\cos z=0.5$?"><p>El discriminante cambia de signo: $e^{iz}=0.5\pm\sqrt{0.25-1}=0.5\pm0.866i$. Esos números tienen tamaño 1, así que $y=0$: las soluciones son reales, $z=\pm\frac\pi3+2n\pi$. La fórmula compleja recupera la de siempre.</p></x-si>
<x-si q="¿$\sin z$ y $\sinh z$ son «la misma» función?"><p>Casi: $\sinh z=-i\sin(iz)$. Gira el plano 90°, aplica seno y gira de regreso. Por eso las hiperbólicas también son periódicas, pero en vertical: $\cosh(z+2\pi i)=\cosh z$.</p></x-si>
<x-gen ids="expz,modexp,trigi"></x-gen>`,
  quiz: [
    { q: '¿Cuánto vale $|e^{3+100i}|$?', o: ['$e^3$', '$e^{103}$', '$e^{\\sqrt{10009}}$', '$100e^3$'], c: 0, e: 'Sólo la parte real decide el tamaño. El 100 sólo gira.', p: '$|e^z|=e^x$.' },
    { q: '¿Cuántas soluciones tiene $e^z=0$?', o: ['Ninguna', 'Una', 'Infinitas', 'Dos'], c: 0, e: '$|e^z|=e^x>0$ siempre. El 0 es el único valor que la exponencial nunca toma.', p: '¿Puede $e^x$ ser 0?' },
    { q: '$\\sin(iy)$ con $y$ real es…', o: ['imaginario puro', 'real', 'siempre menor que 1 en módulo', 'igual a $\\sin y$'], c: 0, e: '$\\sin(iy)=i\\sinh y$.', p: 'Sustituye $z=iy$ en $\\frac{e^{iz}-e^{-iz}}{2i}$.' },
    { q: '¿Cuál es el periodo de $e^z$?', o: ['$2\\pi i$', '$2\\pi$', '$\\pi i$', 'No es periódica'], c: 0, e: '$e^{z+2\\pi i}=e^ze^{2\\pi i}=e^z$. En la dirección horizontal no se repite.', p: '¿En qué dirección hay que moverse para dar una vuelta?' },
    { q: 'Una solución de $e^z=-1$ es $z=\\pi i$. ¿Cuál otra lo es?', o: ['$-\\pi i$', '$2\\pi i$', '$-1$', '$0$'], c: 0, e: '$\\pi i-2\\pi i=-\\pi i$. Todas son $\\pi i+2n\\pi i$.', p: 'Suma o resta un periodo.' }]
});
