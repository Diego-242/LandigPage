'use strict';
const FORMULAS = String.raw`
<h1>Formulario de integrales</h1>
<h2>Caminos</h2>
<table><tbody>
<tr><td>$z=A+t(B-A)$, $\;0\le t\le1$</td><td>Segmento de $A$ a $B$. $\dot z=B-A$</td></tr>
<tr><td>$z=c+\rho e^{it}$, $\;0\le t\le2\pi$</td><td>Circunferencia antihoraria. $\dot z=i\rho e^{it}$</td></tr>
<tr><td>$z=c+\rho e^{-it}$</td><td>Circunferencia horaria</td></tr>
<tr><td>$z=t+i\,g(t)$</td><td>Curva $y=g(x)$</td></tr>
<tr><td>$\overline z=\dfrac{\rho^2}z$</td><td>Sólo sobre $|z|=\rho$. Quita el conjugado</td></tr></tbody></table>
<h2>Cálculo directo</h2>
<table><tbody>
<tr><td>$\int_Cf\,dz=\int_a^bf(z(t))\,\dot z(t)\,dt$</td><td>Siempre sirve</td></tr>
<tr><td>$\int_{z_0}^{z_1}f\,dz=F(z_1)-F(z_0)$</td><td>$f$ analítica en una región sin hoyos que contiene al camino</td></tr>
<tr><td>$\int_C\frac{dz}{z-a}=\ln\frac{|z_1-a|}{|z_0-a|}+i\,\Delta\theta$</td><td>$\Delta\theta$: ángulo barrido alrededor de $a$, de corrido</td></tr>
<tr><td>$\left|\int_Cf\,dz\right|\le ML$</td><td>$M$: máximo de $|f|$; $L$: largo del camino</td></tr>
<tr><td>$|a+b|\ge\big||a|-|b|\big|$</td><td>Para acotar denominadores por abajo</td></tr>
<tr><td>$\oint\overline z\,dz=2i\cdot$ área</td><td>Curva cerrada antihoraria</td></tr></tbody></table>
<h2>Curvas cerradas</h2>
<table><tbody>
<tr><td>$\oint(z-z_0)^mdz=\begin{cases}2\pi i&m=-1\\0&\text{otro entero}\end{cases}$</td><td>La base de todo</td></tr>
<tr><td>$\oint f\,dz=0$</td><td>Sin puntos malos adentro (Cauchy)</td></tr>
<tr><td>$\oint\dfrac{f(z)}{z-z_0}dz=2\pi i\,f(z_0)$</td><td>Fórmula integral de Cauchy</td></tr>
<tr><td>$\oint\dfrac{f(z)}{(z-z_0)^{n+1}}dz=\dfrac{2\pi i}{n!}f^{(n)}(z_0)$</td><td>Derivadas: una menos que el exponente</td></tr>
<tr><td>$\oint f\,dz=2\pi i\sum\Res f$</td><td>Teorema del residuo, sólo los de adentro</td></tr>
<tr><td>Todos los polos adentro</td><td>Grado gana por 2 o más: 0. Por 1: $2\pi i\frac{a}{b}$, con los coeficientes principales</td></tr></tbody></table>
<h2>Residuos</h2>
<table><tbody>
<tr><td>$\lim\limits_{z\to z_0}(z-z_0)f(z)$</td><td>Polo simple, factorizado</td></tr>
<tr><td>$\dfrac{p(z_0)}{q'(z_0)}$</td><td>Polo simple, sin factorizar</td></tr>
<tr><td>$\dfrac1{(m-1)!}\lim\limits_{z\to z_0}\dfrac{d^{m-1}}{dz^{m-1}}\left[(z-z_0)^mf\right]$</td><td>Polo de orden $m$</td></tr>
<tr><td>Coeficiente de $\dfrac1{z-z_0}$</td><td>Serie: esencial, orden alto o numerador que se anula</td></tr>
<tr><td>$0$</td><td>En $z=0$, si $f$ es par</td></tr></tbody></table>
<h2>Series para tener a la mano</h2>
<table><tbody>
<tr><td>$e^z=1+z+\frac{z^2}{2!}+\frac{z^3}{3!}+\cdots$</td><td>$e^{1/z}$: cambia $z$ por $\frac1z$</td></tr>
<tr><td>$\sin z=z-\frac{z^3}{3!}+\frac{z^5}{5!}-\cdots$</td><td>sólo impares</td></tr>
<tr><td>$\cos z=1-\frac{z^2}{2!}+\frac{z^4}{4!}-\cdots$</td><td>sólo pares</td></tr>
<tr><td>$\frac1{1-q}=1+q+q^2+\cdots$</td><td>$|q|<1$</td></tr></tbody></table>
<h2>Integrales reales</h2>
<table><tbody>
<tr><td>$z=e^{i\theta}$, $d\theta=\frac{dz}{iz}$, $\cos\theta=\frac12\left(z+\frac1z\right)$, $\sin\theta=\frac1{2i}\left(z-\frac1z\right)$</td><td>De 0 a $2\pi$, sobre $|z|=1$</td></tr>
<tr><td>$\int_0^{2\pi}\frac{d\theta}{a+b\cos\theta+c\sin\theta}=\frac{2\pi}{\sqrt{a^2-b^2-c^2}}$</td><td>Para comprobar</td></tr>
<tr><td>$\int_{-\infty}^\infty f\,dx=2\pi i\sum_{\text{arriba}}\Res f$</td><td>El grado gana por 2 o más</td></tr>
<tr><td>$\int_{-\infty}^\infty f\,e^{isx}dx=2\pi i\sum_{\text{arriba}}\Res\left[fe^{isz}\right]$</td><td>$s>0$, el grado gana por 1 o más. Coseno: real. Seno: imaginaria</td></tr>
<tr><td>$+\;\pi i\sum_{\text{eje}}\Res f$</td><td>Polos simples sobre el eje (valor principal)</td></tr>
<tr><td>$\int_0^\pi e^{-R\sin\theta}d\theta\le\frac\pi R$</td><td>Jordan</td></tr>
<tr><td>$f(t)=\sum\Res\left[\hat f(s)e^{st}\right]$</td><td>Laplace inversa, todos los polos</td></tr></tbody></table>
<h2>Resultados famosos</h2>
<table><tbody>
<tr><td>$\int_{-\infty}^\infty\frac{dx}{x^2+a^2}=\frac\pi a$</td><td>$\int_{-\infty}^\infty\frac{dx}{(x^2+a^2)^2}=\frac\pi{2a^3}$</td></tr>
<tr><td>$\int_{-\infty}^\infty\frac{\cos sx}{x^2+a^2}dx=\frac\pi ae^{-a|s|}$</td><td>$\int_{-\infty}^\infty\frac{x\sin sx}{x^2+a^2}dx=\pi e^{-as}$, $s>0$</td></tr>
<tr><td>$\int_{-\infty}^\infty\frac{\sin sx}xdx=\pi$, $s>0$</td><td>$\int_0^\infty\frac{dx}{1+x^n}=\frac{\pi/n}{\sin(\pi/n)}$</td></tr></tbody></table>`;
const LIBRE = { h: '', labs: {} };
