'use strict';
/* ===== Laboratorios 1: números complejos, regiones, funciones, derivada, Cauchy-Riemann, elementales ===== */
const GZ = { id: 'z', t: 'Plano z', tono: 'z', ejes: ['x', 'y'], ima: 1 }, GW_ = { id: 'w', t: 'Plano w', tono: 'w', ejes: ['u', 'v'], ima: 1 };
const O = [0, 0];

LAB('aritmetica', {
  t: 'Dos números complejos y una operación', d: 'Arrastra $a$ y $b$, o escribe los números. La cuenta se rehace sola.',
  p: { op: { t: 's', l: 'Operación', v: 'mul', o: [['add', 'Sumar'], ['sub', 'Restar'], ['mul', 'Multiplicar'], ['div', 'Dividir']] }, a: { t: 'c', l: '$a$', v: [2, 1] }, b: { t: 'c', l: '$b$', v: [1, 2] } },
  g: [{ ...GZ, t: 'Plano complejo', s: 7, ar: .85 }],
  run(p, { z: g }) {
    const { a, b, op } = p, w = C[op](a, b); g.malla();
    if (op === 'add' || op === 'sub') { const bb = op === 'add' ? b : C.k(-1, b); g.flecha(a, w, { c: 'g', d: [6, 5] }); g.flecha(O, bb, { c: 'g', a: op === 'sub' ? .5 : 1 }); if (op === 'sub') g.flecha(O, b, { c: 'g' }); }
    else { g.flecha(O, b, { c: 'g' }); const arco = (r, t0, t1, c) => g.ruta(circ(O, r, 40, t0, t1), { c, g: 2 }); arco(.9, 0, C.arg(a), 'z'); arco(1.25, 0, C.arg(b), 'g'); const t1 = op === 'mul' ? C.arg(a) + C.arg(b) : C.arg(a) - C.arg(b); arco(1.6, 0, t1, 'w'); }
    g.flecha(O, a, { c: 'z' }); g.flecha(O, w, { c: 'w', g: 3 }); if (C.ok(w)) g.et(w, 'resultado', { it: 0, z: 14, c: 'ink' }); g.mano('a', a, { c: 'z', l: 'a' }); g.mano('b', b, { c: 'g', l: 'b' });
    const A = pcn(a), B = pcn(b), [x1, y1] = a.map(v => num(v)), [x2, y2] = b.map(v => num(v)), q = v => v[0] === '-' ? `(${v})` : v;
    const T = { add: `$$${A}+${B}=(${x1}+${q(x2)})+(${y1}+${q(y2)})i=\\cw{${cn(w)}}$$<p>Se suman las partes reales por un lado y las imaginarias por otro.</p>`, sub: `$$${A}-${B}=(${x1}-${q(x2)})+(${y1}-${q(y2)})i=\\cw{${cn(w)}}$$<p>El resultado es la flecha que va de $b$ hasta $a$.</p>`,
      mul: `$$\\begin{aligned}&(${x1}\\cdot ${q(x2)}-${q(y1)}\\cdot ${q(y2)})\\\\&+(${x1}\\cdot ${q(y2)}+${q(y1)}\\cdot ${q(x2)})i=\\cw{${cn(w)}}\\end{aligned}$$` + fila(['tamaños', `$${num(C.abs(a))}\\times${num(C.abs(b))}=${num(C.abs(w))}$`], ['ángulos', `$${num(C.arg(a) * 180 / PI, 1)}°+${q(num(C.arg(b) * 180 / PI, 1))}°$`]) + '<p>Los tamaños se multiplican y los ángulos se suman.</p>',
      div: `$$\\frac{${A}${pcn(C.conj(b))}}{${B}${pcn(C.conj(b))}}=\\frac{${cn(C.mul(a, C.conj(b)))}}{${num(b[0] ** 2 + b[1] ** 2)}}=\\cw{${cn(w)}}$$<p>Se multiplica arriba y abajo por el conjugado de $b$ para que abajo quede un número real.</p>` };
    return op === 'div' && C.abs(b) === 0 ? si(false, 'No se puede dividir entre cero: mueve $b$ fuera del origen.') : T[op];
  },
  pre: [['$i\\cdot i$', { op: 'mul', a: [0, 1], b: [0, 1] }], ['$(1+3i)^2$', { op: 'mul', a: [1, 3], b: [1, 3], _s: 11 }], ['$z\\,\\overline z$', { op: 'mul', a: [3, 2], b: [3, -2], _s: 14 }], ['$\\frac{1}{i}$', { op: 'div', a: [1, 0], b: [0, 1] }]],
  retos: [['Pon $b=i$ y multiplica. El resultado es $a$ girado 90° sin cambiar de tamaño.', { op: 'mul', a: [3, 1], b: [0, 1] }], ['Pon $b=-1$: dos giros de 90° son media vuelta. Por eso $i^2=-1$.', { op: 'mul', a: [3, 1], b: [-1, 0] }], ['Pon $b=0.5$. Un real positivo menor que 1 sólo encoge.', { op: 'mul', a: [3, 2], b: [.5, 0] }]]
});

LAB('polar', {
  t: 'Potencias y raíces en forma polar', d: 'Arrastra $z$. En «Potencias» verás $z, z^2, z^3,\\dots$ En «Raíces» verás todos los números que elevados a la $n$ dan $z$.',
  p: { m: { t: 's', l: 'Qué dibujar', v: 'pot', o: [['pot', 'Potencias'], ['raiz', 'Raíces']] }, z: { t: 'c', l: '$z$', v: [.9, .6] }, n: { t: 'r', l: '$n$', min: 1, max: 12, step: 1, v: 5 } },
  g: [{ ...GZ, t: 'Plano complejo', s: 2.4, ar: .9 }],
  run(p, { z: g }) {
    const { z, n } = p, r = C.abs(z), t = C.arg(z); g.malla(); g.circulo(O, 1, { c: 'eje', d: [5, 5], g: 1.4 });
    let R;
    if (p.m === 'pot') { const L = [[1, 0]]; for (let k = 1; k <= n; k++) L.push(C.pol(r ** k, k * t)); g.ruta(L, { c: 'w', g: 1.6, a: .6 }); L.forEach((q, k) => k > 1 && g.punto(q, { c: 'w', l: k <= 8 ? `z^{${k}}` : '' })); const w = L[n]; R = `$$z^{${n}}=r^{${n}}e^{i${n}\\theta}=${num(r)}^{${n}}\\,e^{i\\,${num(n * t)}}=\\cw{${cn(w)}}$$` + si(true, r > 1.001 ? 'Como $|z|>1$, la espiral se va hacia afuera.' : r < .999 ? 'Como $|z|<1$, la espiral cae hacia el cero.' : 'Como $|z|=1$, sólo gira: nunca cambia de tamaño.'); }
    else { const L = []; for (let k = 0; k < n; k++) L.push(C.pol(r ** (1 / n), (t + TAU * k) / n)); g.circulo(O, r ** (1 / n), { c: 'w', g: 1.5, a: .5 }); g.ruta(L, { cierra: n > 2, c: 'w', g: 1.6 }); L.forEach((q, k) => g.punto(q, { c: 'w', l: `w_${k}` })); R = `$$w_k=${num(r)}^{1/${n}}\\,e^{i\\frac{${num(t)}+2\\pi k}{${n}}}$$` + fila(...L.slice(0, 6).map((q, k) => [`$w_{${k}}$`, `$${cn(q)}$`])) + `<p>Hay exactamente ${n}, repartidas a ${num(360 / n, 1)}° una de otra.</p>`; }
    g.flecha(O, z, { c: 'z' }); g.mano('z', z, { c: 'z', l: 'z' }); return fila(['$r=|z|$', `$${num(r)}$`], ['$\\theta=\\operatorname{Arg}z$', `$${pin(t)}$ rad`]) + R;
  },
  pre: [['Raíces cúbicas de $-1$', { m: 'raiz', z: [-1, 0], n: 3 }], ['Raíces cuartas de 1', { m: 'raiz', z: [1, 0], n: 4 }], ['$\\sqrt{i}$', { m: 'raiz', z: [0, 1], n: 2 }], ['$(1+i)^8$', { m: 'pot', z: [1, 1], n: 8, _s: 18 }]],
  retos: [['Sube $n$ con las raíces de 1: siempre salen los vértices de un polígono regular.', { m: 'raiz', z: [1, 0], n: 6 }], ['Deja $z$ justo sobre el círculo punteado y mira las potencias.', { m: 'pot', z: [.8, .6], n: 12 }]]
});

LAB('region', {
  t: 'Regiones del plano', d: 'Elige una región y arrastra el punto de prueba $z$. El círculo pequeño es su vecindad de radio $\\varepsilon$.',
  p: { tipo: { t: 's', lista: 1, l: 'Región', v: 'coronaA', o: [['discoA', 'Disco abierto |z−a| < ρ'], ['discoC', 'Disco cerrado |z−a| ≤ ρ'], ['ext', 'Exterior |z−a| > ρ'], ['coronaA', 'Corona abierta ρ1 < |z−a| < ρ2'], ['coronaC', 'Corona cerrada ρ1 ≤ |z−a| ≤ ρ2'], ['semi', 'Semiplano derecho Re z > 0'], ['semiS', 'Semiplano superior Im z ≥ 0']] }, a: { t: 'c', l: 'Centro $a$', v: [.5, .5], si: p => !/semi/.test(p.tipo) }, r1: { t: 'r', l: '$\\rho_1$ (radio de adentro)', min: 0, max: 3, step: .05, v: 1, si: p => /corona/.test(p.tipo) }, r2: { t: 'r', l: '$\\rho$ (radio de afuera)', min: .1, max: 3.5, step: .05, v: 2, si: p => !/semi/.test(p.tipo) }, z: { t: 'c', l: 'Punto de prueba $z$', v: [2, 1] }, e: { t: 'r', l: '$\\varepsilon$ de la vecindad', min: .02, max: 1, step: .02, v: .3 } },
  g: [{ ...GZ, s: 3.6, ar: .9 }],
  run(p, { z: g }) {
    const { a, r1, r2, z, e } = p, T = p.tipo, ab = /A$|ext|semi$/.test(T), o = { c: 'z', g: 2.4, d: ab ? [7, 6] : [] }, L = g.lim, D = C.abs(C.sub(z, a)); g.malla(); const x = g.x; x.fillStyle = alfa(PAL.z, .2); const c2 = circ(a, r2), c1 = circ(a, r1).reverse(), sub = (...R) => { x.beginPath(); for (const P of R) { P.forEach((q, i) => x[i ? 'lineTo' : 'moveTo'](g.X(q[0]), g.Y(q[1]))); x.closePath(); } x.fill('evenodd'); }, caja = [[L.x0, L.y0], [L.x1, L.y0], [L.x1, L.y1], [L.x0, L.y1]];
    let d;
    if (/disco/.test(T)) { sub(c2); g.ruta(c2, o); d = r2 - D; } else if (T === 'ext') { sub(caja, c2); g.ruta(c2, o); d = D - r2; } else if (/corona/.test(T)) { if (r1 < r2) sub(c2, c1); g.ruta(c2, o); r1 ? g.ruta(c1, o) : g.punto(a, { c: 'z', hueco: 1 }); d = r1 < r2 ? Math.min(r2 - D, D - r1) : -1; } else if (T === 'semi') { sub([[0, L.y0], [L.x1, L.y0], [L.x1, L.y1], [0, L.y1]]); g.ruta([[0, L.y0], [0, L.y1]], o); d = z[0]; } else { sub([[L.x0, 0], [L.x1, 0], [L.x1, L.y1], [L.x0, L.y1]]); g.ruta([[L.x0, 0], [L.x1, 0]], o); d = z[1]; }
    if (!/semi/.test(T)) g.mano('a', a, { c: 'z', l: 'a' }); g.circulo(z, e, { c: 'w', g: 1.8, f: 'w', fa: .2 }); g.mano('z', z, { c: 'w', l: 'z' });
    const f = Math.abs(d) < 1e-9, dentro = f ? !ab : d > 0, cabe = d >= e - 1e-12;
    return (/corona/.test(T) && r1 >= r2 ? si(false, 'Necesitas $\\rho_1<\\rho_2$; si no, no hay corona.') : '') + (/semi/.test(T) ? '' : fila(['$|z-a|$', `$${num(D)}$`])) + si(dentro, f ? (dentro ? 'Es punto frontera, y sí pertenece (la región es cerrada por ahí).' : 'Es punto frontera, pero no pertenece (borde punteado).') : dentro ? 'El punto está dentro.' : 'El punto está fuera.') + `<p>${f ? 'Por pequeña que hagas la vecindad, siempre tendrá puntos de los dos lados. Eso es ser frontera.' : dentro ? (cabe ? 'Toda la vecindad cabe dentro: es un punto interior.' : `La vecindad se sale, pero basta con hacerla más pequeña que $${num(d)}$ para que quepa. Sigue siendo interior.`) : 'No importa la vecindad: el punto no es de la región.'}</p>` + fila(['¿Abierta?', ab ? 'Sí' : 'No'], ['¿Conexa?', 'Sí, es de una pieza'], ['¿Simplemente conexa?', /corona|ext/.test(T) ? 'No, tiene un agujero' : 'Sí, sin agujeros']);
  },
  pre: [['Circunferencia unitaria', { tipo: 'discoC', a: [0, 0], r2: 1, z: [.6, .8] }], ['$|z+i|<2$', { tipo: 'discoA', a: [0, -1], r2: 2, z: [1, 0] }], ['$0<|z|<1$', { tipo: 'coronaA', a: [0, 0], r1: 0, r2: 1, z: [.1, 0], e: .3 }]],
  retos: [['Coloca $z$ exactamente en el borde y haz $\\varepsilon$ muy pequeño. ¿Deja de tocar los dos lados?', { tipo: 'discoA', a: [0, 0], r2: 2, z: [2, 0], e: .1 }], ['Haz $\\rho_1=0$: queda un disco sin su centro. Sigue teniendo un agujero, aunque sea de un solo punto.', { tipo: 'coronaA', a: [0, 0], r1: 0, r2: 2, z: [1, 0] }]]
});

const grad = (u, z, h = 1e-4) => [(u([z[0] + h, z[1]]) - u([z[0] - h, z[1]])) / (2 * h), (u([z[0], z[1] + h]) - u([z[0], z[1] - h])) / (2 * h)];
const lapl = (u, z, h = 1e-3) => (u([z[0] + h, z[1]]) + u([z[0] - h, z[1]]) + u([z[0], z[1] + h]) + u([z[0], z[1] - h]) - 4 * u(z)) / (h * h);
LAB('campo', {
  t: 'Un campo que sale de una función compleja', d: 'Escribe un potencial complejo $\\Phi(z)$. Las flechas son $\\vec V=\\nabla\\varphi$. Arrastra la partícula para ver por dónde se la lleva la corriente.',
  p: { F: { t: 'f', l: '$\\Phi(z)=$', v: 'z^2' }, q: { t: 'c', l: 'Partícula', v: [.4, 2.5] }, e: { t: 'b', l: 'Equipotenciales $\\varphi=$ cte (azul)', v: true }, c: { t: 'b', l: 'Líneas de corriente $\\psi=$ cte (rosa)', v: true } },
  g: [{ ...GZ, t: 'Campo V', s: 3, ar: .95 }],
  run(p, { z: g }, F) {
    const f = F.F.f, u = z => f(z)[0], v = z => f(z)[1], V = z => grad(u, z); g.malla({ solo: 1 }); const L = g.lim, pasos = (h, m) => { const S = []; for (let k = 0; k < 400; k++) S.push(h([L.x0 + Math.random() * (L.x1 - L.x0), L.y0 + Math.random() * (L.y1 - L.y0)])); const q = S.filter(Number.isFinite).sort((a, b) => a - b), a = q[q.length * .08 | 0], b = q[q.length * .92 | 0]; let d = (b - a) / m, e = 10 ** Math.floor(Math.log10(d || 1)); d = [1, 2, 5, 10].map(k => k * e).find(k => k >= d) || 1; const o = []; for (let t = Math.ceil(a / d) * d; t <= b && o.length < 40; t += d) o.push(t); return [o, d]; };
    if (p.e) { const [o, d] = pasos(u, 13); g.niveles(u, o, { c: 'z', a: .55, g: 1.3, salto: d * 14 }); } if (p.c) { const [o, d] = pasos(v, 13); g.niveles(v, o, { c: 'w', a: .55, g: 1.3, salto: d * 14 }); }
    const n = 15, h = (L.x1 - L.x0) / n; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const z = [L.x0 + (i + .5) * h, L.y0 + (j + .5) * h]; if (z[1] > L.y1) continue; const q = V(z), m = C.abs(q); if (!(m > 1e-9) || !Number.isFinite(m)) continue; const l = h * .72 * Math.min(1, .35 + .65 * Math.log1p(m) / 2.2) / m; g.flecha(C.sub(z, C.k(l / 2, q)), C.add(z, C.k(l / 2, q)), { c: 'mute', g: 1.5 }); }
    for (const s of [1, -1]) { let z = p.q, P = [z]; for (let k = 0; k < 500; k++) { const st = q => { const a = V(q), m = C.abs(a); return m > 1e-7 ? C.k(s * .035 * g.s / 3 / m, a) : O; }; const a = st(z), b = st(C.add(z, C.k(.5, a))); z = C.add(z, b); if (!C.ok(z) || Math.abs(z[0]) > L.x1 * 1.3 + 1 || Math.abs(z[1]) > L.y1 * 1.3 + 1) break; P.push(z); } g.ruta(P, { c: 'g', g: 3, d: s < 0 ? [3, 6] : [] }); }
    g.mano('q', p.q, { c: 'g', l: 'partícula' }); const q = V(p.q), lu = lapl(u, p.q), an = Math.abs(lu) < 1e-2 * (1 + C.abs(q));
    return `$$\\Phi(z)=${F.F.tex}$$` + fila(['$\\varphi$ aquí', `$${num(u(p.q))}$`], ['$\\psi$ aquí', `$${num(v(p.q))}$`], ['$\\vec V$ aquí', `$\\langle ${num(q[0])},\\,${num(q[1])}\\rangle$`], ['divergencia $\\nabla\\cdot\\vec V=\\nabla^2\\varphi$', `$${num(an ? 0 : lu, 2)}$`], ['rotacional $\\nabla\\times\\vec V$', '$0$']) + si(an, an ? 'Divergencia y rotacional cero: es un campo potencial.' : 'La divergencia no es cero: $\\Phi$ no es analítica y esto no es un campo potencial.');
  },
  pre: [['$z^2$ (diapositiva 7)', { F: 'z^2', q: [.4, 2.5] }], ['$z$ flujo uniforme', { F: 'z', q: [-2, 1] }], ['$\\operatorname{Ln}z$ fuente', { F: 'ln z', q: [.6, .4] }], ['$z+\\frac1z$ cilindro', { F: 'z+1/z', q: [-2.6, .5] }], ['$z\\,\\overline z$ no analítica', { F: 'z conj(z)', q: [.6, .4] }]],
  retos: [['Cambia $z^2$ por $-z^2$. Todas las flechas se dan la vuelta: la partícula recorre la misma curva al revés.', { F: '-z^2' }], ['Multiplica por $i$: $i z^2$. Equipotenciales y corrientes giran 45°.', { F: 'i z^2' }], ['Prueba $z^3$. Ahora hay seis sectores alrededor del origen en vez de cuatro.', { F: 'z^3', q: [.5, 1.6] }]]
});

LAB('evaluar', {
  t: 'Una función, dos planos', d: 'Arrastra $z$ en el plano azul y mira a dónde va $w=f(z)$ en el rosa. Escribe la función que quieras.',
  p: { f: { t: 'f', l: '$f(z)=$', v: 'z^2+3z' }, z: { t: 'c', l: '$z$', v: [1, 3] } },
  g: [{ ...GZ, s: 4 }, { ...GW_, s: 20 }],
  run(p, { z: a, w: b }, F) {
    const w = F.f.f(p.z); a.malla(); b.malla(); a.flecha(O, p.z, { c: 'z' }); a.ruta([[p.z[0], 0], p.z, [0, p.z[1]]], { c: 'z', d: [4, 4], g: 1.3 }); a.mano('z', p.z, { c: 'z', l: 'z' }); if (C.ok(w)) { b.flecha(O, w, { c: 'w' }); b.ruta([[w[0], 0], w, [0, w[1]]], { c: 'w', d: [4, 4], g: 1.3 }); b.punto(w, { c: 'w', l: 'w', r: 6.5 }); }
    return `$$w=${F.f.tex}$$` + fila(['$z$', `$\\cz{${cn(p.z)}}$`], ['$w=f(z)$', `$\\cw{${cn(w)}}$`], ['$u=\\Re w$', `$${num(w[0])}$`], ['$v=\\Im w$', `$${num(w[1])}$`]) + (C.ok(w) && C.abs(w) > b.s * 1.2 ? '<p>El punto $w$ quedó fuera de la vista: aleja el plano rosa con el botón −.</p>' : '');
  },
  pre: [['Diapositiva 14', { f: 'z^2+3z', z: [1, 3] }], ['Diapositiva 15', { f: '2i z+6conj(z)', z: [.5, 4] }], ['$1/z$', { f: '1/z', z: [1, 1] }], ['$z^3$', { f: 'z^3', z: [1, 1] }]],
  retos: [['Con $z^2$, pon $z=1+i$ y luego $z=-1-i$. ¡Dan lo mismo! Dos puntos distintos pueden tener la misma imagen.', { f: 'z^2', z: [-1, -1] }], ['Con $1/z$ acerca $z$ al origen: $w$ sale disparado hacia el infinito.', { f: '1/z', z: [.1, .05] }]]
});

LAB('epsdelta', {
  t: 'El juego de épsilon y delta', d: 'Tu rival elige $\\varepsilon$ (qué tan cerca de $L=0$ quiere que caigas). Tú eliges $\\delta$ (qué tan cerca de $z_0=0$ te pones). Ganas si todo el disco azul cae dentro del rosa.',
  p: { e: { t: 'r', l: '$\\varepsilon$ del rival', min: .1, max: 3, step: .05, v: 1.6 }, d: { t: 'r', l: 'tu $\\delta$', min: .02, max: 3, step: .01, v: .4 }, z: { t: 'c', l: '$z$', v: [.25, .15] } },
  g: [{ ...GZ, s: 2.4 }, { ...GW_, s: 2.4 }],
  run(p, { z: a, w: b }) {
    const f = z => { const [x, y] = z, r = x * x + y * y; return r ? [(x ** 3 - y ** 3) / r, (x ** 3 + y ** 3) / r] : O; }, w = f(p.z); a.malla(); b.malla(); a.circulo(O, p.d, { c: 'z', d: [6, 5], f: 'z', fa: .2 }); b.circulo(O, p.e, { c: 'w', d: [6, 5], f: 'w', fa: .13 }); b.ruta(circ(O, p.d, 160).map(f), { c: 'z', f: 'z', fa: .25 });
    a.mano('z', p.z, { c: 'z', l: 'z' }); b.punto(w, { c: 'w', l: 'f(z)' }); a.et([p.d * .7, -p.d * .7], 'δ', { c: 'ink' }); b.et([p.e * .7, -p.e * .7], 'ε'); const m = Math.SQRT2 * p.d, g = m <= p.e + 1e-9;
    return si(g, g ? 'Ganas: la imagen de todo tu disco cabe dentro de $\\varepsilon$.' : 'Pierdes: parte de la imagen se sale. Achica tu $\\delta$.') + fila(['$\\delta=\\varepsilon/4$ (la de la diapositiva)', `$${num(p.e / 4)}$`], ['el mayor $\\delta$ que sirve, $\\varepsilon/\\sqrt2$', `$${num(p.e / Math.SQRT2)}$`], ['$|z|$', `$${num(C.abs(p.z))}$`], ['$|f(z)|$', `$${num(C.abs(w))}$`]) + '<p>No hace falta encontrar el mejor $\\delta$. Basta con uno que siempre funcione.</p>';
  },
  pre: [['Usa $\\delta=\\varepsilon/4$', { e: 1.6, d: .4 }], ['$\\delta=\\varepsilon$ (falla)', { e: 1.6, d: 1.6 }]],
  retos: [['Baja $\\varepsilon$ a 0.4 sin tocar $\\delta$. ¿Sigues ganando? ¿Qué $\\delta$ necesitas ahora?', { e: .4, d: .4 }]]
});

LAB('derivada', {
  t: 'Acércate desde todas las direcciones', d: 'La derivada es el límite de $\\frac{f(z_0+\\Delta z)-f(z_0)}{\\Delta z}$. A la derecha está ese cociente para 48 direcciones a la vez. Baja $|\\Delta z|$ y mira si todos se juntan en un solo punto.',
  p: { f: { t: 'f', l: '$f(z)=$', v: 'z^2' }, z0: { t: 'c', l: '$z_0$', v: [1, .5] }, h: { t: 'r', l: '$|\\Delta z|$', min: .001, max: 1, step: .001, v: .6 }, t: { t: 'r', l: 'dirección de $\\Delta z$ (grados)', min: 0, max: 360, step: 1, v: 40 } },
  g: [{ ...GZ, s: 2.6 }, { ...GW_, t: 'Plano del cociente', s: 3.4, ejes: ['Re', 'Im'] }],
  run(p, { z: a, w: b }, F) {
    const f = F.f.f, q = t => { const d = C.pol(p.h, t); return C.div(C.sub(f(C.add(p.z0, d)), f(p.z0)), d); }; a.malla(); b.malla(); const L = Array.from({ length: 49 }, (_, k) => q(TAU * k / 48)); for (let k = 0; k < 48; k++) a.flecha(p.z0, C.add(p.z0, C.pol(p.h, TAU * k / 48)), { c: 'z', a: .25, g: 1.2 });
    const T = p.t * PI / 180, d = C.pol(p.h, T); a.flecha(p.z0, C.add(p.z0, d), { c: 'g', g: 3 }); a.mano('z0', p.z0, { c: 'z', l: 'z_0' }); b.ruta(L, { c: 'z', a: .5 }); L.forEach(w => b.punto(w, { c: 'z', r: 3.5 })); const c = q(T); b.punto(c, { c: 'g', r: 7, l: 'cociente' });
    const h = 1e-5, S = [0, PI / 2, .8, 2.3].map(t => { const d = C.pol(h, t); return C.div(C.sub(f(C.add(p.z0, d)), f(p.z0)), d); }), dis = Math.max(...S.map(s => C.abs(C.sub(s, S[0])))), ok = dis < 1e-3 * (1 + C.abs(S[0]));
    return `$$f(z)=${F.f.tex}$$` + fila(['cociente en esa dirección', `$\\cg{${cn(c)}}$`], ['yendo por la horizontal, $\\Delta z\\to0$', `$${cn(S[0], 2)}$`], ['yendo por la vertical, $\\Delta z\\to0$', `$${cn(S[1], 2)}$`]) + si(ok, ok ? `Todas las direcciones dan lo mismo: $f'(z_0)=${cn(S[0], 2)}$.` : 'Cada dirección da un número distinto: no hay derivada en $z_0$.');
  },
  pre: [['$z^2$', { f: 'z^2', h: .6 }], ['$\\overline z$', { f: 'conj(z)', h: .6 }], ['$|z|^2$', { f: 'z conj(z)', h: .4, z0: [1, .5] }], ['$e^z$', { f: 'e^z', h: .6, z0: [.5, .5] }], ['$1/z$', { f: '1/z', h: .4, z0: [1, .5] }]],
  retos: [['Con $z^2$, lleva $|\\Delta z|$ casi a cero. El anillo se cierra sobre $2z_0$.', { f: 'z^2', z0: [1, .5], h: .02 }], ['Con $\\overline z$, haz lo mismo. El anillo no se encoge nunca: siempre es el círculo de radio 1.', { f: 'conj(z)', h: .02 }], ['Con $|z|^2$ mueve $z_0$ al origen exacto. Ahí, y sólo ahí, sí hay derivada.', { f: 'z conj(z)', z0: [0, 0], h: .05 }]]
});

LAB('cr', {
  t: 'Detector de Cauchy-Riemann', d: 'El fondo mide cuánto fallan las dos ecuaciones en cada punto: oscuro es que se cumplen, claro es que fallan. A la derecha, lo que $f$ le hace a un cuadradito puesto en $z$.',
  p: { f: { t: 'f', l: '$f(z)=$ (puedes usar $x$, $y$)', v: 'z^3' }, z: { t: 'c', l: '$z$', v: [1, .6] } },
  g: [{ ...GZ, s: 2.2 }, { ...GW_, t: 'El cuadradito, después de f', s: 2.2, ejes: ['', ''], zoom: 0 }],
  run(p, { z: a, w: b }, F) {
    const f = F.f.f, E = z => { const x = deriv(f, z), y = derivY(f, z); return Math.abs(x[0] - y[1]) + Math.abs(y[0] + x[1]); }; a.calor(z => Math.log10(1e-4 + E(z)), -4, .8, 5); a.malla({ sobre: 1, solo: 1 }); const X = deriv(f, p.z), Y = derivY(f, p.z), [ux, vx] = X, [uy, vy] = Y; a.mano('z', p.z, { c: 'z', l: 'z' });
    const m = Math.max(C.abs(X), C.abs(Y), 1e-9), k = 1.35 / m, A = C.k(k, X), B = C.k(k, Y); b.malla({ solo: 1 }); b.ruta([O, A, C.add(A, B), B], { cierra: 1, c: 'eje', f: 'w', fa: .22 }); b.flecha(O, A, { c: 'z', g: 3 }); b.flecha(O, B, { c: 'g', g: 3 }); b.et(A, 'lado x', { it: 0, z: 14 }); b.et(B, 'lado y', { it: 0, z: 14 });
    const tol = 1e-3 * (1 + m), o1 = Math.abs(ux - vy) < tol, o2 = Math.abs(uy + vx) < tol;
    return `$$f=${F.f.tex}$$` + fila(['$u_x$ y $v_y$', `$${num(ux)}\\;${o1 ? '=' : '\\neq'}\\;${num(vy)}$`], ['$u_y$ y $-v_x$', `$${num(uy)}\\;${o2 ? '=' : '\\neq'}\\;${num(-vx)}$`]) + si(o1 && o2, o1 && o2 ? `Se cumplen aquí. $f'(z)=u_x+iv_x=${cn(X)}$` : 'Fallan aquí: no hay derivada en este punto.') + `<p>${o1 && o2 ? (m < 1e-3 ? 'El cuadradito se aplasta a un punto porque la derivada es 0.' : 'El cuadradito sigue siendo un cuadrado: sólo giró y cambió de tamaño.') : 'El cuadradito se deformó o se volteó. Eso no lo hace una multiplicación por un número complejo.'}</p>`;
  },
  pre: [['$z^2$', { f: 'z^2' }], ['$z^3$', { f: 'z^3' }], ['$\\overline z$', { f: 'conj(z)' }], ['$|z|^2$', { f: 'x^2+y^2' }], ['$x^2+iy^2$', { f: 'x^2+i y^2' }], ['$e^x\\cos y+ie^x\\sin y$', { f: 'exp(x)cos(y)+i exp(x) sin(y)' }]],
  retos: [['Prueba $x^2+iy^2$: se cumplen sólo sobre la recta $y=x$. Hay derivada ahí, pero la función no es analítica en ningún lado.', { f: 'x^2+i y^2', z: [1, 1] }], ['Cambia un signo en $z^2$: escribe $x^2-y^2-2ixy$. Un solo signo la arruina por completo.', { f: 'x^2-y^2-2i xy', z: [1, .5] }], ['Escribe $2x+3iy$. Las derivadas son constantes, pero $2\\ne3$.', { f: '2x+3i y' }]]
});

LAB('conjugada', {
  t: 'Fábrica de conjugadas armónicas', d: 'Arma $u=a(x^2-y^2)+b\\,xy+c\\,x+d\\,y$ con los controles. El laboratorio encuentra $v$ haciendo los mismos pasos que harías a mano.',
  p: { a: { t: 'r', l: '$a$ (de $x^2-y^2$)', min: -3, max: 3, step: 1, v: 1 }, b: { t: 'r', l: '$b$ (de $xy$)', min: -4, max: 4, step: 1, v: 0 }, c: { t: 'r', l: '$c$ (de $x$)', min: -3, max: 3, step: 1, v: 0 }, d: { t: 'r', l: '$d$ (de $y$)', min: -3, max: 3, step: 1, v: -1 }, e: { t: 'r', l: 'estorbo $e\\,(x^2+y^2)$', min: -1, max: 1, step: .5, v: 0 } },
  g: [{ ...GZ, t: 'u = cte (azul), v = cte (rosa)', s: 3, ar: .8 }],
  run({ a, b, c, d, e }, { z: g }) {
    const u = ([x, y]) => a * (x * x - y * y) + b * x * y + c * x + d * y + e * (x * x + y * y), v = ([x, y]) => 2 * a * x * y + b * (y * y - x * x) / 2 + c * y - d * x; g.malla(); const N = Array.from({ length: 25 }, (_, k) => k - 12); g.niveles(u, N, { c: 'z', g: 1.8 }); if (!e) g.niveles(v, N, { c: 'w', g: 1.8 });
    const T = L => { let s = ''; for (const [k, t] of L) if (k) s += (k < 0 ? '-' : s ? '+' : '') + (Math.abs(k) === 1 && t ? '' : num(Math.abs(k))) + t; return s || '0'; }, U = T([[a + e, 'x^2'], [e - a, 'y^2'], [b, 'xy'], [c, 'x'], [d, 'y']]);
    let R = `$$u=${U}$$` + fila(['$u_{xx}$', `$${num(2 * (a + e))}$`], ['$u_{yy}$', `$${num(2 * (e - a))}$`]); if (e) return R + si(false, `$\\nabla^2u=${num(4 * e)}\\neq0$. No es armónica: no existe ninguna $v$ que la acompañe.`);
    const fz = [a, -b / 2], f1 = [c, -d], co = (z, t) => { const s = cn(z); if (s === '0') return ''; return (s === '1' ? '' : s === '-1' ? '-' : /.[+-]/.test(s) ? `(${s})` : s) + t; }; let f = [co(fz, 'z^2'), co(f1, 'z')].filter(Boolean).join('+').replace(/\+-/g, '-') || '0';
    return R + si(true, '$\\nabla^2u=0$: es armónica.') + `$$\\begin{aligned}v_y&=u_x=${T([[2 * a, 'x'], [b, 'y'], [c, '']])}\\\\v&=${T([[2 * a, 'xy'], [b / 2, 'y^2'], [c, 'y']])}+h(x)\\\\v_x&=-u_y=${T([[2 * a, 'y'], [-b, 'x'], [-d, '']])}\\\\h'(x)&=${T([[-b, 'x'], [-d, '']])}\\\\v&=\\cw{${T([[2 * a, 'xy'], [b / 2, 'y^2'], [-b / 2, 'x^2'], [c, 'y'], [-d, 'x']])}+k}\\\\f(z)&=${f}+ik\\end{aligned}$$`;
  },
  pre: [['Diapositiva 28: $x^2-y^2-x$', { a: 1, b: 0, c: -1, d: 0, e: 0 }], ['Diapositiva 34: $x^2-y^2-y$', { a: 1, b: 0, c: 0, d: -1, e: 0 }], ['$u=xy$', { a: 0, b: 1, c: 0, d: 0, e: 0 }], ['$u=3x$', { a: 0, b: 0, c: 3, d: 0, e: 0 }]],
  retos: [['Mueve el estorbo $e$: con cualquier valor distinto de 0 la suma $u_{xx}+u_{yy}$ deja de dar 0.', { a: 1, b: 0, c: 0, d: -1, e: .5 }], ['Fíjate en los cruces: las curvas azules y rosas siempre se cortan a 90° (menos donde $f\'=0$).', { a: 1, b: 2, c: 0, d: 0, e: 0 }]]
});

LAB('exponencial', {
  t: 'Qué hace $e^z$', d: 'La parte real de $z$ decide el tamaño de $w$. La parte imaginaria decide el ángulo. Sube $z$ en vertical y mira a $w$ dar vueltas.',
  p: { z: { t: 'c', l: '$z$', v: [1.4, -.6] }, cop: { t: 'b', l: 'Mostrar $z\\pm2\\pi i$', v: true } },
  g: [{ ...GZ, s: 7.5 }, { ...GW_, s: 5 }],
  run(p, { z: a, w: b }) {
    const z = p.z, w = C.exp(z), L = a.lim; a.malla(); b.malla(); a.ruta([[L.x0, -PI], [L.x1, -PI], [L.x1, PI], [L.x0, PI]], { cierra: 1, c: 0, f: 'z', fa: .14 }); a.ruta([[L.x0, PI], [L.x1, PI]], { c: 'z' }); a.ruta([[L.x0, -PI], [L.x1, -PI]], { c: 'z', d: [6, 5] }); a.txt('banda −π < y ≤ π', 8, a.Y(PI) + 18, { z: 13 }); a.ruta([[z[0], L.y0], [z[0], L.y1]], { c: 'g', g: 1.5, d: [4, 4] }); if (p.cop) for (const k of [-2, -1, 1, 2]) a.punto([z[0], z[1] + TAU * k], { c: 'z', hueco: 1 }); a.mano('z', z, { c: 'z', l: 'z' });
    b.circulo(O, Math.exp(z[0]), { c: 'g', g: 1.5, d: [4, 4] }); b.ruta(circ(O, Math.min(.8, Math.exp(z[0]) * .4), 60, 0, Math.max(-60, Math.min(60, z[1]))), { c: 'w', g: 1.5 }); b.flecha(O, w, { c: 'w', g: 3 }); b.punto(w, { c: 'w', l: 'w' }); const [x, y] = z;
    return `$$\\begin{aligned}e^{${cn(z)}}&=e^{${num(x)}}\\left[\\cos(${num(y)})+i\\sin(${num(y)})\\right]\\\\&=${num(Math.exp(x))}\\,\\left(${cn([Math.cos(y), Math.sin(y)])}\\right)\\\\&=\\cw{${cn(w)}}\\end{aligned}$$` + fila(['$|w|=e^x$', `$${num(Math.exp(x))}$`], ['$\\arg w=y$', `$${num(y)}$ rad`], ['$\\operatorname{Arg}w$ (principal)', `$${num(C.arg(w))}$ rad`]);
  },
  pre: [['$e^{1.4-0.6i}$ (diap. 39)', { z: [1.4, -.6] }], ['$e^{\\pi i}$', { z: [0, 3.14159265] }], ['$e^{\\frac{\\pi}{2}i}$', { z: [0, 1.57079633] }], ['$e^{2+i}$', { z: [2, 1], _s: 9 }]],
  retos: [['Pon $x=0$ y mueve sólo $y$: $w$ nunca sale del círculo unitario.', { z: [0, 2] }], ['Suma $2\\pi$ a la parte imaginaria: $w$ no se mueve. Todos los puntos huecos dan el mismo $w$.', { z: [1, 1 + 2 * PI] }], ['Lleva $x$ a $-5$. $w$ casi llega a 0, pero nunca lo toca.', { z: [-5, 1] }]]
});

LAB('eccos', {
  t: 'Resolver $\\cos z=c$ o $\\sin z=c$', d: 'Con números complejos siempre hay solución. El fondo es el retrato de fase de $\\cos z-c$: las soluciones son los puntos donde se juntan todos los colores.',
  p: { fn: { t: 's', l: 'Ecuación', v: 'cos', o: [['cos', '$\\cos z=c$'], ['sin', '$\\sin z=c$']] }, c: { t: 'c', l: '$c$', v: [5, 0] } },
  g: [{ ...GZ, s: 8, ar: .62 }],
  run(p, { z: g }) {
    const { c, fn } = p, h = fn === 'cos' ? C.cos : C.sin; g.fase(z => C.sub(h(z), c)); g.malla({ sobre: 1, solo: 1 }); const ic = fn === 'cos' ? c : C.mul([0, 1], c), rz = C.sqrt(fn === 'cos' ? C.sub(C.mul(c, c), [1, 0]) : C.sub([1, 0], C.mul(c, c))), q = [C.add(ic, rz), C.sub(ic, rz)], S = q.map(q => C.mul([0, -1], C.ln(q))); for (const s of S) for (let n = -4; n <= 4; n++) g.punto([s[0] + TAU * n, s[1]], { c: '#fff', r: 5.5 });
    const P = fn === 'cos' ? `e^{iz}&=c\\pm\\sqrt{c^2-1}` : `e^{iz}&=ic\\pm\\sqrt{1-c^2}`;
    return `$$\\begin{aligned}${P}\\\\e^{iz}&=${cn(q[0])}\\;\\text{ o }\\;${cn(q[1])}\\\\z&=-i\\ln(e^{iz})\\\\z&=\\cz{${cn(S[0])}}+2n\\pi\\\\z&=\\cz{${cn(S[1])}}+2n\\pi\\end{aligned}$$` + fila(['comprobación', `$\\${fn}(${cn(S[0], 2)})=${cn(h(S[0]))}$`]) + (Math.abs(c[1]) < 1e-9 ? `<p>${Math.abs(c[0]) <= 1 ? 'Como $c$ es real y está entre $-1$ y 1, las soluciones caen sobre el eje real, las de siempre.' : 'Como $c$ es real pero pasa de 1, las soluciones se despegan del eje real.'}</p>` : '');
  },
  pre: [['$\\cos z=5$ (diap. 42)', { fn: 'cos', c: [5, 0] }], ['$\\cos z=0$', { fn: 'cos', c: [0, 0] }], ['$\\sin z=0$', { fn: 'sin', c: [0, 0] }], ['$\\sin z=2$', { fn: 'sin', c: [2, 0] }], ['$\\cos z=2i$', { fn: 'cos', c: [0, 2] }]],
  retos: [['Baja $c$ de 5 hasta 1. Las dos filas de soluciones se acercan y chocan en el eje real cuando $c=1$.', { fn: 'cos', c: [1, 0] }], ['Sigue bajando, a $c=0.5$: ahora se separan, pero en horizontal.', { fn: 'cos', c: [.5, 0] }]]
});

LAB('logaritmo', {
  t: 'El logaritmo y sus pisos', d: 'Arrastra $z$ alrededor del origen. A la derecha están todos los valores de $\\ln z$: el relleno es el principal $\\operatorname{Ln}z$. El cuadrado verde sigue el ángulo sin saltos.',
  p: { z: { t: 'c', l: '$z$', v: [3, -4] } },
  g: [{ ...GZ, s: 6 }, { ...GW_, t: 'Plano w = ln z', s: 10 }],
  run(p, { z: a, w: b }, F, S) {
    const z = p.z, L = a.lim, r = C.abs(z); a.malla(); b.malla(); a.ruta([[L.x0, 0], O], { c: 'w', g: 5, a: .5 }); a.txt('corte de rama', 10, a.Y(0) - 10, { z: 13 }); if (!r) { a.mano('z', z, { c: 'z', l: 'z' }); return si(false, '$\\ln 0$ no existe: ningún exponente hace que $e^w$ sea 0.'); }
    const t = C.arg(z); let c = S.mem.t ?? t; let d = t - c; d -= TAU * Math.round(d / TAU); c += d; S.mem.t = c; const M_ = b.lim; b.ruta([[M_.x0, -PI], [M_.x1, -PI], [M_.x1, PI], [M_.x0, PI]], { cierra: 1, c: 0, f: 'w', fa: .13 }); b.ruta([[Math.log(r), M_.y0], [Math.log(r), M_.y1]], { c: 'eje', d: [4, 4], g: 1.3 });
    a.circulo(O, r, { c: 'eje', d: [4, 4], g: 1.3 }); a.ruta(Array.from({ length: 120 }, (_, k) => { const s = c * k / 119; return C.pol(r * (.25 + .05 * Math.abs(s) / TAU), s); }), { c: 'g', g: 2 }); a.flecha(O, z, { c: 'z' }); a.mano('z', z, { c: 'z', l: 'z' });
    for (let n = -4; n <= 4; n++) if (n) b.punto([Math.log(r), t + TAU * n], { c: 'w', hueco: 1 }); b.punto([Math.log(r), t], { c: 'w', r: 7, l: 'Ln z', dx: 18 }); const x = b.x; x.strokeStyle = PAL.g; x.lineWidth = 3; x.strokeRect(b.X(Math.log(r)) - 11, b.Y(c) - 11, 22, 22); const vu = Math.round((c - t) / TAU);
    return `$$\\begin{aligned}\\ln z&=\\ln|z|+i\\arg z\\\\&=\\ln(${num(r)})+i(${num(t, 4)}\\pm2n\\pi)\\\\&=\\cw{${num(Math.log(r), 4)}${t < 0 ? '-' : '+'}${num(Math.abs(t), 4)}i}\\pm2n\\pi i\\end{aligned}$$` + fila(['valor principal $\\operatorname{Ln}z$', `$${cn([Math.log(r), t], 4)}$`], ['ángulo seguido sin saltos', `$${num(c)}$ rad`], ['vueltas completas dadas', `${vu}`]);
  },
  pre: [['$3-4i$ (diap. 48)', { z: [3, -4] }], ['$-1$', { z: [-1, 0] }], ['$i$', { z: [0, 1] }], ['$-4$', { z: [-4, 0] }], ['$4i$', { z: [0, 4] }]],
  retos: [['Da una vuelta completa al origen con $z$. Vuelves al mismo $z$, pero el cuadrado verde quedó un piso más arriba.', { z: [3, 1] }], ['Cruza el eje real negativo de arriba hacia abajo. El punto relleno salta de $+\\pi$ a $-\\pi$: ahí está el corte.', { z: [-3, .1] }]]
});

LAB('potencia', {
  t: 'Calculadora de $z^c$', d: 'Base y exponente complejos. Se usa siempre la misma receta: $z^c=e^{c\\ln z}$, y como $\\ln z$ tiene muchos valores, $z^c$ también puede tenerlos.',
  p: { z: { t: 'c', l: 'Base $z$', v: [0, 1] }, c: { t: 'c', l: 'Exponente $c$', v: [0, 1] }, N: { t: 'r', l: 'Valores a dibujar, de $-n$ a $n$', min: 0, max: 6, step: 1, v: 2 } },
  g: [{ ...GW_, t: 'Valores de z^c', s: 2.5, ar: .85 }],
  run(p, { w: g }) {
    const { z, c, N } = p, r = C.abs(z); g.malla(); if (!r) { g.mano('z', z, { c: 'z', l: 'z' }); return si(false, 'La base no puede ser 0, porque $\\ln0$ no existe.'); } const L = C.ln(z), V = []; for (let n = -N; n <= N; n++) { const e = C.mul(c, [L[0], L[1] + TAU * n]); V.push([n, C.exp(e), e]); } V.forEach(([n, w]) => n && g.punto(w, { c: 'w', hueco: 1, l: C.abs(w) < g.s * 3 && C.abs(w) > g.s * .04 && N < 4 ? 'n=' + n : '', dy: 22 })); const P = V.find(v => !v[0]); g.punto(P[1], { c: 'w', r: 7, l: 'principal' }); g.mano('z', z, { c: 'z', l: 'z' });
    const ent = c[1] === 0 && Number.isInteger(c[0]); let cl = ent ? 'Exponente entero: todos los valores coinciden. Hay uno solo.' : 'Exponente que no es una fracción: infinitos valores.'; if (!ent && c[1] === 0) for (let q = 2; q < 13; q++) if (Math.abs(c[0] * q - Math.round(c[0] * q)) < 1e-6) { cl = `Exponente $${Math.round(c[0] * q)}/${q}$: hay exactamente ${q} valores.`; break; }
    return `$$\\begin{aligned}z^c&=e^{c\\operatorname{Ln}z}\\\\\\operatorname{Ln}(${cn(z)})&=${cn(L)}\\\\c\\operatorname{Ln}z&=${cn(P[2])}\\\\z^c&=\\cw{${cn(P[1], 4)}}\\end{aligned}$$` + fila(...V.filter(v => v[0]).slice(0, 4).map(([n, w]) => [`con $n=${n}$`, `$${cn(w, 4)}$`])) + `<p class="ver ok">${cl}</p>`;
  },
  pre: [['$i^i$ (diap. 54)', { z: [0, 1], c: [0, 1] }], ['$(1+i)^{2-i}$', { z: [1, 1], c: [2, -1], _s: 6 }], ['$(-8)^{1/3}$', { z: [-8, 0], c: [1 / 3, 0] }], ['$(-1)^{\\sqrt2}$', { z: [-1, 0], c: [Math.SQRT2, 0], N: 6 }], ['$2^i$', { z: [2, 0], c: [0, 1] }]],
  retos: [['Pon exponente 2: por más que cambies $n$, sólo hay un valor.', { z: [1, 1], c: [2, 0] }], ['Pon exponente $0.5$: aparecen dos valores opuestos.', { z: [1, 1], c: [.5, 0] }], ['$i^i$ es un número real. Compruébalo: todos los puntos caen sobre el eje horizontal.', { z: [0, 1], c: [0, 1] }]]
});
