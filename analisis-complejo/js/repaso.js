'use strict';
const FORMULAS = String.raw`
<h1>Formulario</h1>
<p>Todo el curso en una página. A la derecha, cuándo usar cada cosa.</p>
<h2>Números complejos</h2>
<table><tbody>
<tr><td>$z=x+iy=re^{i\theta}$, $\;r=\sqrt{x^2+y^2}$</td><td>Suma y resta en cartesianas; producto, potencia y raíz en polar</td></tr>
<tr><td>$\dfrac{z_1}{z_2}=\dfrac{z_1\overline{z_2}}{|z_2|^2}$</td><td>Para dividir, multiplica por el conjugado de abajo</td></tr>
<tr><td>$\sqrt[n]z=\sqrt[n]r\,e^{i(\theta+2k\pi)/n}$, $k=0..n-1$</td><td>Siempre son $n$ raíces</td></tr></tbody></table>
<h2>Derivada y analiticidad</h2>
<table><tbody>
<tr><td>$u_x=v_y,\quad u_y=-v_x$</td><td>Cauchy-Riemann: ¿es analítica?</td></tr>
<tr><td>$u_r=\frac1rv_\theta,\quad u_\theta=-rv_r$</td><td>Lo mismo en polares</td></tr>
<tr><td>$f'=u_x+iv_x=v_y-iu_y$</td><td>Derivar sin volver a $z$</td></tr>
<tr><td>$\nabla^2u=u_{xx}+u_{yy}=0$</td><td>¿Es armónica? Si no, no hay conjugada</td></tr></tbody></table>
<h2>Funciones elementales</h2>
<table><tbody>
<tr><td>$e^z=e^x(\cos y+i\sin y)$</td><td>$|e^z|=e^x$, ángulo $y$, periodo $2\pi i$</td></tr>
<tr><td>$\cos z=\cos x\cosh y-i\sin x\sinh y$</td><td>$|\cos z|^2=\cos^2x+\sinh^2y$</td></tr>
<tr><td>$\sin z=\sin x\cosh y+i\cos x\sinh y$</td><td>$|\sin z|^2=\sin^2x+\sinh^2y$</td></tr>
<tr><td>$\cos iz=\cosh z,\quad\sin iz=i\sinh z$</td><td>Pasar de trigonométricas a hiperbólicas</td></tr>
<tr><td>$\ln z=\ln|z|+i(\Arg z\pm2n\pi)$</td><td>Principal: $n=0$, con $-\pi<\Arg z\le\pi$</td></tr>
<tr><td>$z^c=e^{c\ln z}$</td><td>Cualquier potencia</td></tr></tbody></table>
<h2>Integrales</h2>
<table><tbody>
<tr><td>$\int_Cf\,dz=\int_a^bf(z(t))\dot z(t)\,dt$</td><td>Siempre sirve, aunque $f$ no sea analítica</td></tr>
<tr><td>$\int_{z_0}^{z_1}f\,dz=F(z_1)-F(z_0)$</td><td>$f$ analítica en un dominio sin agujeros</td></tr>
<tr><td>$\left|\int_Cf\,dz\right|\le ML$</td><td>Para demostrar que algo tiende a 0</td></tr>
<tr><td>$\oint(z-z_0)^mdz=2\pi i$ si $m=-1$; si no, 0</td><td>La base de todo lo demás</td></tr>
<tr><td>$\oint f\,dz=0$</td><td>Nada malo adentro (Cauchy)</td></tr>
<tr><td>$\oint\dfrac{f(z)}{z-z_0}dz=2\pi if(z_0)$</td><td>Un solo polo simple adentro</td></tr>
<tr><td>$\oint\dfrac{f(z)}{(z-z_0)^{n+1}}dz=\dfrac{2\pi i}{n!}f^{(n)}(z_0)$</td><td>Un polo de orden $n+1$</td></tr></tbody></table>
<h2>Series</h2>
<table><tbody>
<tr><td>$\dfrac1{1-q}=\sum q^n$, $|q|<1$</td><td>Disfraza de geométrica todo lo que puedas</td></tr>
<tr><td>$L=\lim\left|\frac{z_{n+1}}{z_n}\right|$ o $\lim\sqrt[n]{|z_n|}$</td><td>$L<1$ converge, $L>1$ diverge, $L=1$ no dice nada</td></tr>
<tr><td>$R=\lim\left|\frac{a_n}{a_{n+1}}\right|$</td><td>O la distancia a la singularidad más cercana</td></tr>
<tr><td>$a_n=\dfrac{f^{(n)}(z_0)}{n!}$</td><td>Taylor. Intenta sustituir antes de derivar</td></tr>
<tr><td>$\dfrac1{c-z}=\sum\dfrac{(z-z_0)^n}{(c-z_0)^{n+1}}$</td><td>$|z-z_0|<|c-z_0|$: potencias positivas</td></tr>
<tr><td>$\dfrac1{c-z}=-\sum\dfrac{(c-z_0)^n}{(z-z_0)^{n+1}}$</td><td>$|z-z_0|>|c-z_0|$: potencias negativas</td></tr></tbody></table>
<h2>Residuos</h2>
<table><tbody>
<tr><td>$\oint f\,dz=2\pi i\sum\Res f$</td><td>Suma sólo los de adentro</td></tr>
<tr><td>$\lim(z-z_0)f(z)$, o $\dfrac{p(z_0)}{q'(z_0)}$</td><td>Polo simple</td></tr>
<tr><td>$\dfrac1{(m-1)!}\lim\dfrac{d^{m-1}}{dz^{m-1}}\left[(z-z_0)^mf\right]$</td><td>Polo de orden $m$</td></tr>
<tr><td>Coeficiente de $\dfrac1{z-z_0}$ en Laurent</td><td>Singularidad esencial, o numerador que se anula</td></tr></tbody></table>
<h2>Integrales reales</h2>
<table><tbody>
<tr><td>$\cos\theta=\frac12\left(z+\frac1z\right)$, $\sin\theta=\frac1{2i}\left(z-\frac1z\right)$, $d\theta=\frac{dz}{iz}$</td><td>De 0 a $2\pi$: polos dentro de $|z|=1$</td></tr>
<tr><td>$\int_{-\infty}^\infty f\,dx=2\pi i\sum_{\text{arriba}}\Res f$</td><td>Grado de abajo al menos 2 más que el de arriba</td></tr>
<tr><td>$\int_{-\infty}^\infty f(x)e^{isx}dx=2\pi i\sum_{\text{arriba}}\Res\left[fe^{isz}\right]$</td><td>Coseno: parte real. Seno: parte imaginaria</td></tr>
<tr><td>$\;+\,\pi i\sum_{\text{eje}}\Res f$</td><td>Se agrega si hay polos simples en el eje real</td></tr>
<tr><td>$f(t)=\sum\Res\left[\hat f(s)e^{st}\right]$</td><td>Laplace inversa</td></tr></tbody></table>
<h2>Mapeos</h2>
<table><tbody>
<tr><td>$w=Az+B$</td><td>Gira $\Arg A$, estira $|A|$, mueve $B$</td></tr>
<tr><td>$w=\frac1z$</td><td>Círculos y rectas en círculos y rectas. Si pasa por 0, sale recta</td></tr>
<tr><td>$w=z^n$</td><td>Multiplica ángulos por $n$: abre cuñas</td></tr>
<tr><td>$w=e^z$</td><td>Verticales en círculos, horizontales en rayos</td></tr>
<tr><td>$w=\sin z$</td><td>Verticales en hipérbolas, horizontales en elipses</td></tr>
<tr><td>$w=z+\frac1z$</td><td>Círculos en elipses o perfiles de ala</td></tr>
<tr><td>$\dfrac{w-w_1}{w-w_3}\cdot\dfrac{w_2-w_3}{w_2-w_1}=\dfrac{z-z_1}{z-z_3}\cdot\dfrac{z_2-z_3}{z_2-z_1}$</td><td>Möbius por tres puntos</td></tr>
<tr><td>$w=\dfrac{z-i}{z+i}$</td><td>Semiplano superior al disco</td></tr>
<tr><td>$w=\dfrac{1+z}{1-z}$</td><td>Disco al semiplano derecho</td></tr>
<tr><td>$w=\dfrac{z-z_0}{\overline{z_0}z-1}$</td><td>Disco en disco, con $z_0$ al centro</td></tr></tbody></table>
<h2>Potencial</h2>
<table><tbody>
<tr><td>$\Phi=az+b$</td><td>Placas paralelas</td></tr>
<tr><td>$\Phi=a\Ln z+b$</td><td>Cilindros coaxiales</td></tr>
<tr><td>$\Phi=a-ib\Ln z$</td><td>Placas en ángulo</td></tr>
<tr><td>$\Phi=K\left[\Ln(z-c)-\Ln(z+c)\right]$</td><td>Dos cables opuestos</td></tr>
<tr><td>$\varphi=a_0+\sum\left(\frac rR\right)^n(a_n\cos n\theta+b_n\sin n\theta)$</td><td>Disco con el borde conocido: Fourier del borde por $\left(\frac rR\right)^n$</td></tr></tbody></table>
<h2>¿Qué método uso para esta integral?</h2>
<ol><li>¿El camino es cerrado? Si no, busca una primitiva. Si $f$ tiene $\overline z$, $\Re z$ o $|z|$, parametriza.</li><li>Si es cerrado, marca las singularidades de adentro.</li><li>¿Ninguna? Da 0.</li><li>¿Una sola, y es un polo? Fórmula de Cauchy.</li><li>¿Varias, o una esencial? Residuos.</li><li>¿Va en sentido horario? Cambia el signo al final.</li></ol>`;

const LIBRE = {
  h: String.raw`<h1>Laboratorio libre</h1><p>Escribe la función que quieras y estúdiala con cuatro herramientas. Usa <code>z</code>, <code>i</code>, <code>e</code>, <code>pi</code>, <code>x</code>, <code>y</code>, <code>conj(z)</code>, <code>abs(z)</code>, <code>re(z)</code>, <code>im(z)</code>, <code>sin</code>, <code>cos</code>, <code>tan</code>, <code>exp</code>, <code>ln</code>, <code>sqrt</code>, <code>sinh</code>, <code>cosh</code>. Las potencias van con <code>^</code>.</p>
<x-lab id="fase"></x-lab><x-lab id="mapa"></x-lab><x-lab id="cr"></x-lab><x-lab id="cont"></x-lab><x-lab id="clas"></x-lab>`,
  labs: { fase: { k: 'retrato' }, mapa: { k: 'mapeo' }, cr: { k: 'cr' }, cont: { k: 'contorno' }, clas: { k: 'clasifica' } }
};
LAB('retrato', {
  t: 'Retrato de fase', d: 'El color es el ángulo de $f(z)$ y las bandas son su tamaño: cada banda es el doble de la anterior. Donde se juntan todos los colores hay un cero (oscuro) o un polo (claro).',
  p: { f: { t: 'f', l: '$f(z)=$', v: '(z^2-1)(z-2-i)^2/(z^2+2+2i)' }, z: { t: 'c', l: '$z$', v: [.5, .5] } }, g: [{ ...GZ, s: 3, ar: .85 }],
  run(p, { z: g }, F) { const f = F.f.f; g.fase(f); g.malla({ sobre: 1, solo: 1 }); g.mano('z', p.z, { c: 'z', l: 'z' }); const w = f(p.z); return `$$f(z)=${F.f.tex}$$` + fila(['$f(z)$', `$${cn(w)}$`], ['$|f(z)|$', `$${num(C.abs(w))}$`], ['$\\arg f(z)$', `$${num(C.arg(w) * 180 / PI, 1)}°$`]) + '<p>Rodea un cero en sentido antihorario y cuenta cuántas veces pasa cada color: ese es su orden. En un polo los colores van en el orden contrario.</p>'; },
  pre: [['Ceros y polos', { f: '(z^2-1)(z-2-i)^2/(z^2+2+2i)' }], ['$z^3$', { f: 'z^3' }], ['$\\frac1{z^2}$', { f: '1/z^2' }], ['$\\sin z$', { f: 'sin(z)' }], ['$e^{1/z}$', { f: 'e^(1/z)', _s: 1 }], ['$\\operatorname{Ln}z$', { f: 'ln(z)' }], ['$\\overline z$', { f: 'conj(z)' }]]
});
