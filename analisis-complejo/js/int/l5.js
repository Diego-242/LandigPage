'use strict';
CAP({
  id: 'estrategia', parte: 4, t: 'Estrategia y errores típicos', sub: 'Elegir el método antes de escribir', dia: '', fase: ['(z^2+1)/(z^3-1)', 2.2],
  labs: { r: { k: 'resC', t: 'Una misma integral, tres maneras', d: 'Resuélvela a mano por fracciones parciales, por fórmula de Cauchy y por residuos. Aquí compruebas que las tres coinciden.', v: { f: '(z+2)/(z^2(z-1))', c: [0, 0], r: 2 }, pre: [['todos adentro', { c: [0, 0], r: 2 }], ['sólo el 0', { c: [0, 0], r: .5 }], ['sólo el 1', { c: [1, 0], r: .5 }]] } },
  h: String.raw`
<x-idea>Los puntos se pierden menos por no saber integrar que por elegir mal el método o por un descuido que se repite siempre.</x-idea>
<h2>Las tres preguntas</h2>
<ol><li><b>¿Es compleja o real?</b> Si es real, mira los límites: 0 a $2\pi$, o $-\infty$ a $\infty$.</li><li><b>¿El camino es cerrado?</b> Si es abierto: primitiva si $f$ es analítica, parámetro si no.</li><li><b>¿Quién está adentro?</b> Nadie: 0. Alguien: residuos.</li></ol>
<table><thead><tr><th>Ves esto</th><th>Haz esto</th><th>Porque</th></tr></thead><tbody>
<tr><td>$\overline z,\ \Re z,\ \Im z,\ |z|$</td><td>parámetro; o $\overline z=\frac{\rho^2}z$ si es un círculo centrado en 0</td><td>no hay primitiva ni Cauchy</td></tr>
<tr><td>función entera, camino abierto</td><td>$F(z_1)-F(z_0)$</td><td>el camino no importa</td></tr>
<tr><td>$\frac1z$, camino abierto</td><td>regla del ángulo</td><td>evita el corte del logaritmo</td></tr>
<tr><td>curva cerrada rara (cuadrado, elipse)</td><td>sólo averigua qué encierra</td><td>se deforma en círculos</td></tr>
<tr><td>$\frac{f(z)}{z-z_0}$</td><td>tapar y evaluar</td><td>polo simple</td></tr>
<tr><td>$\frac{\sin z}{z^{8}},\ \frac{e^z}{z^{5}}$</td><td>serie, busca un coeficiente</td><td>derivar 7 veces es un castigo</td></tr>
<tr><td>$e^{1/z},\ \sin\frac1z$</td><td>serie, obligatorio</td><td>singularidad esencial</td></tr>
<tr><td>denominador $z^n+a$, con $n$ grande</td><td>$\frac p{q'}$ y simplifica con $z^n=-a$</td><td>evita factorizar</td></tr>
<tr><td>todos los polos adentro</td><td>mira los grados</td><td>puede ser 0 al instante</td></tr>
<tr><td>«demuestra que tiende a 0»</td><td>$ML$; si hay $e^{iz}$ y no alcanza, Jordan</td><td>no se pide el valor</td></tr></tbody></table>
<h2>Una integral, tres caminos</h2>
<x-ej t="$\displaystyle\oint_{|z|=2}\frac{z+2}{z^2(z-1)}dz$">
<x-p><b>Fracciones parciales:</b> $\dfrac{z+2}{z^2(z-1)}=-\dfrac3z-\dfrac2{z^2}+\dfrac3{z-1}$. Aportan $-3$, $0$ y $3$.</x-p>
<x-p><b>Residuos:</b> en 1, $\dfrac31=3$. En 0 (doble), $\left(\dfrac{z+2}{z-1}\right)'=\dfrac{-3}{(z-1)^2}\to-3$.</x-p>
<x-p><b>Grados:</b> todos los polos adentro, y $3-1=2$. Cero, sin calcular nada.</x-p>
<x-r>$0$ por los tres. En el examen escribe el que te pidan, y usa otro para comprobar.</x-r></x-ej>
<x-lab id="r"></x-lab>
<h2>Los doce descuidos que más cuestan</h2>
<x-mal m="$dz=dy$ en un tramo vertical" b="$dz=i\,dy$">Subir es moverse en la dirección de $i$.</x-mal>
<x-mal m="$\overline{2+it}=2+it$" b="$\overline{2+it}=2-it$">El conjugado cambia el signo de la $i$ aunque haya una $t$ al lado.</x-mal>
<x-mal m="$\oint_{|z|=2}\frac{e^z}{2z-1}dz=2\pi ie^{1/2}$" b="$\pi i\,e^{1/2}$">El 2 de $2z$ divide.</x-mal>
<x-mal m="$(2z-1)^3=2\left(z-\frac12\right)^3$" b="$8\left(z-\frac12\right)^3$">El coeficiente también se eleva.</x-mal>
<x-mal m="$\frac{f}{(z-z_0)^3}$: tres derivadas" b="Dos derivadas, entre $2!$">Exponente menos uno.</x-mal>
<x-mal m="Sumar residuos de afuera" b="Primero dibuja, luego calcula">Mide $|z_k-c|$ contra el radio, no contra 0.</x-mal>
<x-mal m="$\pm\frac\pi2$ está dentro de $|z|=1.5$" b="$\frac\pi2\approx1.571$: afuera">Ten los decimales a la mano. A los profesores les encanta el radio $\frac32$.</x-mal>
<x-mal m="$\frac{\sin z}{z^2}$ tiene un polo doble en 0" b="Es simple, con residuo 1">El seno también se anula ahí.</x-mal>
<x-mal m="$\frac1i=i$" b="$\frac1i=-i$">Multiplica arriba y abajo por $i$.</x-mal>
<x-mal m="Sentido horario, mismo resultado" b="Cambia el signo">Lee la palabra «horario» en el enunciado. La ponen a propósito.</x-mal>
<x-mal m="Olvidar el polo en $z=0$ en las de seno y coseno" b="Aparece siempre que hay senos o cosenos arriba">Sale de $\cos\theta=\frac12\left(z+\frac1z\right)$.</x-mal>
<x-mal m="Usar $\cos z$ en lugar de $e^{iz}$" b="$e^{iz}$ y luego parte real">El coseno explota en el arco.</x-mal>
<h2>Cómo comprobar sin rehacer todo</h2>
<ul><li><b>Integral real:</b> el resultado no puede tener $i$. Si el integrando es positivo, el resultado es positivo.</li><li><b>Tamaño:</b> compara con $ML$. Si tu respuesta es mayor, está mal.</li><li><b>Todos los polos adentro:</b> usa la regla de los grados.</li><li><b>Simetría:</b> una función impar en un intervalo simétrico da 0.</li><li><b>Laplace:</b> revisa $f(0)=\lim_{s\to\infty}s\hat f(s)$.</li><li><b>Con números:</b> pásala por el <a href="#resolver">resolvedor</a>.</li></ul>
<h2>Cómo escribirla en el examen</h2>
<ol><li>Un dibujo del contorno con los puntos marcados, los de adentro y los de afuera.</li><li>Una frase con el teorema y por qué aplica: «$f$ es analítica en y dentro de $C$, salvo en…».</li><li>Cada residuo en su renglón, diciendo de qué orden es el polo.</li><li>La suma, el $2\pi i$ y el resultado en un recuadro.</li></ol>
<p>Con ese orden, aunque falle una cuenta, casi todos los puntos del procedimiento son tuyos.</p>
<x-si q="¿Qué hago si no reconozco el tipo?"><p>Usa el asistente de la portada. Y recuerda que el parámetro siempre funciona en un camino concreto; sólo es más largo.</p></x-si>
<x-si q="¿Por dónde empiezo a estudiar si tengo poco tiempo?"><p>Lecciones 6, 8, 10 y 11, en ese orden: cubren casi todas las integrales cerradas. Después 13 y 12. Y diez ejercicios del banco, de nivel medio, sin mirar la solución.</p></x-si>
<x-gen ids="teores,fcauchy,fderiv,trigr,impropia,four,pvg,intre,intpot"></x-gen>`,
  quiz: [
    { q: '$\\int_C\\overline z\\,z\\,dz$ por un segmento. ¿Método?', o: ['Parámetro', 'Primitiva', 'Residuos', 'Cauchy'], c: 0, e: 'Es $|z|^2$: no es analítica y el camino es abierto.', p: '¿Es analítica?' },
    { q: '$\\oint_{|z|=1}\\dfrac{\\cosh z}{z^{7}}dz$. ¿Lo más rápido?', o: ['Leer el coeficiente de $z^6$ en la serie de $\\cosh$', 'Derivar 6 veces', 'Parametrizar', 'Fracciones parciales'], c: 0, e: '$\\frac1{6!}$, y la integral es $\\frac{2\\pi i}{720}$.', p: '¿Conoces la serie de $\\cosh$?' },
    { q: '$\\int_{-\\infty}^\\infty\\frac{x\\cos x}{(x-1)(x^2+4)}dx$. ¿Qué polos usas?', o: ['$2i$ entero y $1$ a la mitad', '$2i$ y $1$, enteros', 'Sólo $2i$', '$\\pm2i$ y $1$'], c: 0, e: 'Uno arriba y uno en el eje.', p: '¿Dónde está cada polo?' },
    { q: '$\\oint_{|z|=10}\\dfrac{z^2+5}{z^5-z+3}dz$', o: ['$0$, por los grados', '$2\\pi i$', '$10\\pi i$', 'Hay que hallar 5 raíces'], c: 0, e: 'Todas las raíces miden menos de 2, y $5-2=3\\ge2$.', p: '¿Están todos los polos adentro?' },
    { q: 'En una integral de contorno obtienes $5\\pi$, pero $ML=12$. ¿Qué concluyes?', o: ['Hay un error: $5\\pi\\approx15.7>12$', 'Está bien', 'La cota está mal usada siempre', 'Falta una $i$'], c: 0, e: 'El módulo de la integral no puede pasar de $ML$.', p: 'Compara los tamaños.' },
    { q: '$\\oint\\dfrac{z-2}{z^2-4}dz$ sobre $|z-2|=1$', o: ['$0$', '$2\\pi i$', '$\\dfrac{\\pi i}2$', '$\\pi i$'], c: 0, e: 'Se simplifica a $\\frac1{z+2}$. En 2 no hay polo.', p: 'Simplifica primero.' }]
});
