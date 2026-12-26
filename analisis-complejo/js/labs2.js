'use strict';
/* ===== Laboratorios 2: integrales, Cauchy, series, Laurent, singularidades ===== */

/* busca polos de f en una ventana: celdas donde el ángulo gira al revés */
function polos(f, L, extra = [], n = 64) {
  const m = Math.max(8, Math.round(n * (L.y1 - L.y0) / (L.x1 - L.x0))), dx = (L.x1 - L.x0) / n, dy = (L.y1 - L.y0) / m, ox = dx * .3137, oy = dy * .2718, A = [], out = [];
  for (let j = -1; j <= m; j++) for (let i = -1; i <= n; i++) A.push(C.arg(f([L.x0 + ox + i * dx, L.y0 + oy + j * dy])));
  const w = n + 2, D = (a, b) => { let d = b - a; if (d > PI) d -= TAU; if (d < -PI) d += TAU; return d; };
  for (let j = 0; j <= m; j++) for (let i = 0; i <= n; i++) {
    const q = j * w + i, s = Math.round((D(A[q], A[q + 1]) + D(A[q + 1], A[q + w + 1]) + D(A[q + w + 1], A[q + w]) + D(A[q + w], A[q])) / TAU); if (s >= 0 || Number.isNaN(s)) continue;
    let z = [L.x0 + ox + (i - .5) * dx, L.y0 + oy + (j - .5) * dy]; const g = z => C.div([1, 0], f(z));
    for (let k = 0; k < 60; k++) { const h = 1e-6, a = g(z), d = C.k(1 / (2 * h), C.sub(g([z[0] + h, z[1]]), g([z[0] - h, z[1]]))); if (!C.ok(a) || !C.ok(d) || C.abs(d) < 1e-14) break; const e = C.k(-s, C.div(a, d)); if (C.abs(e) > dx * 2) break; z = C.sub(z, e); if (C.abs(e) < 1e-12) break; }
    z = z.map(v => Math.abs(v * 1e6 - Math.round(v * 1e6)) < 1e-2 || Math.abs(v - Math.round(v * 20) / 20) < 2e-4 ? Math.round(v * 20) / 20 === +v.toFixed(3) ? Math.round(v * 20) / 20 : v : v);
    const a1 = C.abs(f(C.add(z, [3e-3 * dx, 0]))), a2 = C.abs(f(C.add(z, [.03 * dx, 0]))); if (!(a1 > a2 * 3)) continue; if (!out.some(o => C.abs(C.sub(o.z, z)) < dx * .5) && !extra.some(e => C.abs(C.sub(e.z, z)) < dx)) out.push({ z, m: -s });
  }
  return [...extra, ...out];
}
/* residuo numérico en z0, con un círculo que no toque otras singularidades */
function residuo(f, z0, otros = []) { let r = .5; for (const o of otros) { const d = C.abs(C.sub(o.z || o, z0)); if (d > 1e-6) r = Math.min(r, d * .5); } return coefs(f, z0, r, -1, -1, 256)[-1]; }
const lpi = w => { /* escribe w como múltiplo de 2πi si queda bonito */ const q = [w[1] / TAU, -w[0] / TAU]; return cn(w); };

function camino(p) {
  const { z0: a, z1: b } = p; switch (p.tipo) {
    case 'L': return [...seg(a, [b[0], a[1]], 60), ...seg([b[0], a[1]], b, 60).slice(1)];
    case 'L2': return [...seg(a, [a[0], b[1]], 60), ...seg([a[0], b[1]], b, 60).slice(1)];
    case 'arco': { const c = C.k(.5, C.add(a, b)), r = C.abs(C.sub(a, b)) / 2, t = C.arg(C.sub(a, c)); return circ(c, r, 120, t, t + PI); }
    case 'arco2': { const c = C.k(.5, C.add(a, b)), r = C.abs(C.sub(a, b)) / 2, t = C.arg(C.sub(a, c)); return circ(c, r, 120, t, t - PI); }
    case 'circ': { const r = C.abs(C.sub(b, a)), t = C.arg(C.sub(b, a)); return circ(a, r, 240, t, t + TAU); }
    case 'libre': return p.tr.length > 1 ? p.tr : seg(a, b); default: return seg(a, b, 120);
  }
}
/* n+1 puntos sobre una poligonal, a longitud de arco constante */
function reparte(P, n) { const S = [0]; for (let k = 1; k < P.length; k++) S.push(S[k - 1] + C.abs(C.sub(P[k], P[k - 1]))); const T = S.at(-1), o = []; for (let j = 0, k = 1; j <= n; j++) { const s = T * j / n; while (k < P.length - 1 && S[k] < s) k++; const u = (s - S[k - 1]) / ((S[k] - S[k - 1]) || 1); o.push([0, 1].map(i => P[k - 1][i] + (P[k][i] - P[k - 1][i]) * Math.min(1, u))); } return [o, T]; }
LAB('integral', {
  t: 'Integrar es sumar flechitas', d: 'El camino se corta en $n$ pedazos $\\Delta z$. Cada pedazo se multiplica por $f(z)$ y sale una flechita. A la derecha las flechitas se ponen una detrás de otra: donde terminan, ese es el valor de la integral.',
  p: { f: { t: 'f', l: '$f(z)=$', v: 'z^2' }, tipo: { t: 's', lista: 1, l: 'Camino', v: 'recta', o: [['recta', 'Recta de z0 a z1'], ['L', 'Primero horizontal, luego vertical'], ['L2', 'Primero vertical, luego horizontal'], ['arco', 'Media vuelta (antihorario)'], ['arco2', 'Media vuelta (horario)'], ['circ', 'Circunferencia: centro z0, pasa por z1'], ['libre', 'A mano: dibuja con el dedo o el mouse']] }, z0: { t: 'c', l: '$z_0$', v: [0, 0] }, z1: { t: 'c', l: '$z_1$', v: [1, 1] }, n: { t: 'r', l: 'pedazos $n$', min: 1, max: 80, step: 1, v: 8 }, tr: { t: 'h', v: [] } },
  g: [{ ...GZ, s: 2.2 }, { ...GW_, t: 'Suma de f(z)·Δz', s: 1.6, ejes: ['Re', 'Im'] }],
  dib: ['z', (v, e, p, S) => { if (e === 0) { p.tr = [v]; p.tipo = 'libre'; } else if (e === 1) { const u = p.tr.at(-1); if (!u || C.abs(C.sub(u, v)) > S.g.z.s * .012) p.tr.push(v); } }],
  run(p, { z: a, w: b }, F) {
    const f = F.f.f, P = camino(p), [Q, L] = reparte(P, p.n), I = intPoli(f, p.tipo === 'libre' ? P : reparte(P, 400)[0]); a.malla(); a.ruta(P, { c: 'z', g: 3 }); a.sentido(P, { c: 'z', n: 2 }); if (p.n <= 40) Q.forEach(q => a.punto(q, { c: 'z', r: 3 }));
    let s = O, M_ = 0; const T = [O]; for (let k = 1; k < Q.length; k++) { const d = C.sub(Q[k], Q[k - 1]), t = C.mul(f(C.k(.5, C.add(Q[k], Q[k - 1]))), d); s = C.add(s, t); T.push(s); } for (const q of reparte(P, 300)[0]) M_ = Math.max(M_, C.abs(f(q)));
    const mx = Math.max(.4, ...T.filter(C.ok).map(t => Math.max(Math.abs(t[0]), Math.abs(t[1]))), C.ok(I) ? C.abs(I) : 0) * 1.25; if (b.s < mx || b.s > mx * 2.6) b.s = mx; b.malla(); for (let k = 1; k < T.length; k++) b.flecha(T[k - 1], T[k], { c: 'g', g: p.n > 40 ? 1.4 : 2.2 }); if (C.ok(I)) { b.flecha(O, I, { c: 'w', g: 3 }); b.punto(I, { c: 'w', l: 'integral' }); }
    if (p.tipo !== 'libre') { a.mano('z0', p.z0, { c: 'z', l: p.tipo === 'circ' ? 'centro' : 'z_0' }); a.mano('z1', p.z1, { c: 'z', l: p.tipo === 'circ' ? '' : 'z_1' }); }
    return `$$\\int_C ${F.f.tex}\\,dz` + (C.ok(I) ? `\\approx\\cw{${cn(I)}}$$` : '\\;\\text{no existe}$$') + fila(['suma con tus ' + p.n + ' pedazos', `$${cn(s)}$`], ['largo del camino $L$', `$${num(L)}$`], ['máximo de $|f|$ en el camino, $M$', `$${num(M_)}$`], ['cota $ML$', `$${num(M_ * L)}$`], ['$|\\text{integral}|$', `$${num(C.abs(I))}$`]);
  },
  pre: [['$\\int_0^{1+i}z^2dz$', { f: 'z^2', tipo: 'recta', z0: [0, 0], z1: [1, 1] }], ['$\\Re z$ en recta', { f: 're(z)', tipo: 'recta', z0: [0, 0], z1: [1, 2] }], ['$\\Re z$ en L', { f: 're(z)', tipo: 'L', z0: [0, 0], z1: [1, 2] }], ['$\\oint\\frac{dz}{z}$', { f: '1/z', tipo: 'circ', z0: [0, 0], z1: [1, 0], n: 24 }], ['$\\oint\\overline z\\,dz$', { f: 'conj(z)', tipo: 'circ', z0: [0, 0], z1: [1, 0], n: 24 }]],
  retos: [['Sube $n$ de 1 a 80: la suma de flechitas se pega al valor exacto.', { n: 80 }], ['Deja $z^2$ y cambia de recta a L. El resultado no se mueve, porque $z^2$ es analítica.', { f: 'z^2', tipo: 'L', z0: [0, 0], z1: [1, 1] }], ['Dibuja un camino loco a mano con $f=\\Re z$, y luego otro con los mismos extremos. Ahora sí cambia.', { f: 're(z)', tipo: 'L2', z0: [0, 0], z1: [1, 2] }]]
});

LAB('zm', {
  t: 'Por qué sólo sobrevive $m=-1$', d: 'Integramos $(z-z_0)^m$ dando una vuelta. Avanza con el deslizador y mira cómo se encadenan las flechitas $f(z)\\,dz$.',
  p: { m: { t: 'r', l: 'exponente $m$', min: -5, max: 4, step: 1, v: -1, duro: 1 }, r: { t: 'r', l: 'radio $\\rho$', min: .4, max: 1.8, step: .1, v: 1 }, t: { t: 'r', l: 'avance de la vuelta (grados)', min: 0, max: 360, step: 5, v: 360 } },
  g: [{ ...GZ, t: 'El camino', s: 2.2, zoom: 0 }, { ...GW_, t: 'Flechitas encadenadas', s: 7, ejes: ['Re', 'Im'] }],
  run(p, { z: a, w: b }) {
    const N = 36, m = p.m, f = z => C.powi(z, m); a.malla(); a.circulo(O, p.r, { c: 'z', a: .35, g: 3 }); a.ruta(circ(O, p.r, 100, 0, p.t * PI / 180), { c: 'z', g: 4 }); a.punto(O, { c: 'w', l: 'z_0' }); const T = [O]; let s = O; const n = Math.round(N * p.t / 360); for (let k = 0; k < N; k++) { const t0 = TAU * k / N, t1 = TAU * (k + 1) / N, z = C.pol(p.r, (t0 + t1) / 2), d = C.sub(C.pol(p.r, t1), C.pol(p.r, t0)), q = C.mul(f(z), d); if (k < n) { s = C.add(s, q); T.push(s); const u = C.k(.42 / C.abs(q), q); a.flecha(z, C.add(z, u), { c: 'g', g: 1.6 }); } }
    const mx = Math.max(...circ(O, 1, 60).map((_, k) => { const M1 = m + 1, t = TAU * k / 60; return m === -1 ? TAU : 2 * p.r ** M1 / Math.abs(M1); })) * 1.15; b.s = mx; b.c = [0, m === -1 ? mx * .45 : 0]; b.malla(); for (let k = 1; k < T.length; k++) b.flecha(T[k - 1], T[k], { c: 'g', g: 2 }); b.punto(s, { c: 'w', l: 'suma', r: 6 }); a.punto(C.pol(p.r, p.t * PI / 180), { c: 'z', r: 6 });
    const ex = m === -1 ? [0, p.t * PI / 180] : C.k(p.r ** (m + 1) / (m + 1), C.sub(C.pol(1, (m + 1) * p.t * PI / 180), [1, 0]));
    return `$$\\oint_C (z-z_0)^{${m}}\\,dz=${m === -1 ? '\\cw{2\\pi i}' : '0'}$$` + fila(['integral hasta donde vas', `$${cn(ex)}$`], ['giro de cada flechita', `$(m+1)\\times$ el ángulo $=${m + 1}\\,t$`]) + si(m === -1, m === -1 ? 'Con $m=-1$ las flechitas no giran: todas apuntan hacia arriba y se acumulan.' : `Con $m=${m}$ las flechitas dan ${Math.abs(m + 1)} vuelta${Math.abs(m + 1) > 1 ? 's completas' : ' completa'} y se cancelan.`);
  },
  retos: [['Con $m=-1$ cambia el radio. El resultado sigue siendo $2\\pi i$: el $\\rho$ se cancela.', { m: -1, r: 1.8, t: 360 }], ['Prueba $m=-2$. Tampoco es analítica en $z_0$, y aun así la integral es 0.', { m: -2, r: 1, t: 360 }], ['Con $m=0$ avanza media vuelta: la suma es el desplazamiento, de $\\rho$ a $-\\rho$.', { m: 0, r: 1, t: 180 }]]
});

const FORMA = [[1.5, 0], [1.05, 1.1], [0, 1.4], [-1.1, 1], [-1.5, 0], [-1.05, -1.1], [0, -1.3], [1.1, -1]];
LAB('contorno', {
  t: 'Contorno elástico', d: 'Estira la curva por sus puntos o arrástrala entera por el centro. Las cruces rosas son las singularidades. Mira cuándo cambia la integral y cuándo no.',
  p: { f: { t: 'f', l: '$f(z)=$', v: '1/z' }, tipo: { t: 's', l: 'Curva', v: 'forma', o: [['forma', 'Elástica'], ['circ', 'Círculo']] }, c: { t: 'c', l: 'centro', v: [0, 0], si: p => p.tipo === 'circ' }, r: { t: 'r', l: 'radio', min: .1, max: 4, step: .05, v: 1, si: p => p.tipo === 'circ' }, sent: { t: 's', l: 'Sentido', v: '1', o: [['1', 'Antihorario'], ['-1', 'Horario']] }, fondo: { t: 'b', l: 'Pintar la fase de $f$', v: false }, P: { t: 'h', v: FORMA } },
  g: [{ ...GZ, s: 3, ar: .9 }],
  mueve(k, v, p) { if (k === 'M') { const c = [0, 1].map(j => p.P.reduce((s, q) => s + q[j], 0) / p.P.length), d = C.sub(v, c); p.P = p.P.map(q => C.add(q, d)); } else if (k === 'R') p.r = +Math.max(.05, C.abs(C.sub(v, p.c))).toFixed(3); else p.P[+k.slice(1)] = v; },
  run(p, { z: g }, F, S) {
    const f = F.f.f; const L = g.lim, key = p.f + g.s; if (S.mem.k !== key) { S.mem.k = key; const e = (S.D.sing || []).filter(s => !s.f || s.f === p.f); S.mem.z = polos(f, { x0: L.x0 - 1, x1: L.x1 + 1, y0: L.y0 - 1, y1: L.y1 + 1 }, e, 90); S.mem.z.forEach(o => { o.r = residuo(f, o.z, S.mem.z); }); }
    let P = p.tipo === 'circ' ? circ(p.c, p.r, 240) : spline(p.P); if (p.sent === '-1') P = P.slice().reverse(); if (p.fondo) g.fase(f); g.malla({ sobre: p.fondo, solo: p.fondo }); g.ruta(P, { c: p.fondo ? '#fff' : 'z', g: 3.4, f: 'z', fa: p.fondo ? .0 : .13 }); g.sentido(P, { c: p.fondo ? '#fff' : 'z', n: 4 });
    const I = intPoli(f, P), dz = S.mem.z.map(o => ({ ...o, i: indice(P, o.z), toca: Math.min(...P.map(q => C.abs(C.sub(q, o.z)))) < g.s * .012 })); dz.forEach(o => g.cruz(o.z, { c: 'w', l: '' })); if (p.tipo === 'circ') { g.mano('c', p.c, { c: 'z', l: 'centro' }); g.mano('R', [p.c[0] + p.r, p.c[1]], { c: 'g' }); } else { p.P.forEach((q, k) => g.mano('P' + k, q, { c: 'z' })); g.mano('M', [0, 1].map(j => p.P.reduce((s, q) => s + q[j], 0) / p.P.length), { c: 'g' }); }
    if (dz.some(o => o.toca)) return si(false, 'La curva pasa por encima de una singularidad: la integral no está definida. Muévela un poco.');
    const de = dz.filter(o => o.i), sum = de.reduce((s, o) => C.add(s, C.k(o.i, o.r)), O), T = C.mul([0, TAU], sum), ig = C.abs(C.sub(T, I)) < 1e-2 * (1 + C.abs(I));
    return `$$\\oint_C ${F.f.tex}\\,dz\\approx\\cw{${cn(I)}}$$` + (dz.length ? `<table class="mini"><thead><tr><th>singularidad</th><th>residuo</th><th>¿adentro?</th></tr></thead><tbody>${dz.slice(0, 7).map(o => `<tr><td>$${cn(o.z, 2)}$</td><td>$${cn(o.r)}$</td><td>${o.i ? `sí${o.i !== 1 ? `, índice ${o.i}` : ''}` : 'no'}</td></tr>`).join('')}</tbody></table>` : '<p>No hay singularidades a la vista.</p>') + (ig ? si(true, de.length ? `$2\\pi i\\,(${cn(sum)})=${cn(T)}$. Coincide.` : 'Nada malo adentro: la integral es 0.') : si(false, 'La integral no sale de los residuos: esta función no es analítica, o la curva cruza un corte de rama.'));
  },
  pre: [['$\\frac1z$', { f: '1/z' }], ['$\\frac{1}{z^2}$', { f: '1/z^2' }], ['$\\frac{z^2+1}{z^2-1}$', { f: '(z^2+1)/(z^2-1)' }], ['$\\frac{1}{z^2+4}$', { f: '1/(z^2+4)' }], ['$e^z$', { f: 'e^z' }], ['$\\overline z$', { f: 'conj(z)' }]],
  retos: [['Estira la curva todo lo que quieras sin pasar por encima de la cruz. La integral ni se entera.'], ['Saca el 0 de la curva. En cuanto lo cruzas, la integral cae a 0 de golpe.', { f: '1/z', tipo: 'circ', c: [1.6, 0], r: 1 }], ['Cambia el sentido: el resultado cambia de signo.', { f: '1/z', sent: '-1' }]]
});

const FACT = [1, 1, 2, 6, 24, 120, 720];
LAB('formula', {
  t: 'La fórmula de Cauchy en acción', d: 'Calculamos $\\oint_C\\frac{f(z)}{(z-z_0)^{n+1}}dz$. Arrastra $z_0$ adentro y afuera del círculo.',
  p: { f: { t: 'f', l: '$f(z)=$ (analítica)', v: 'e^z' }, z0: { t: 'c', l: '$z_0$', v: [2, 0] }, n: { t: 'r', l: '$n$ (orden de la derivada)', min: 0, max: 5, step: 1, v: 0, duro: 1 }, c: { t: 'c', l: 'centro de $C$', v: [2, 0] }, r: { t: 'r', l: 'radio de $C$', min: .2, max: 4, step: .05, v: 1.5 } },
  g: [{ ...GZ, s: 4.5, ar: .8 }],
  mueve(k, v, p) { p.r = +Math.max(.1, C.abs(C.sub(v, p.c))).toFixed(3); },
  run(p, { z: g }, F) {
    const f = F.f.f, { z0, n, c, r } = p, P = circ(c, r, 300), d = C.abs(C.sub(z0, c)), I = intPoli(z => C.div(f(z), C.powi(C.sub(z, z0), n + 1)), P); g.malla(); g.ruta(P, { c: 'z', g: 3, f: 'z', fa: .13 }); g.sentido(P, { c: 'z' }); g.mano('c', c, { c: 'z', l: 'C' }); g.mano('R', [c[0] + r, c[1]], { c: 'g' }); g.mano('z0', z0, { c: 'w', l: 'z_0' });
    const a = coefs(f, z0, .4, n, n, 128)[n], fn = C.k(FACT[n], a), R = C.mul([0, TAU], a), den = n ? `(z-z_0)^{${n + 1}}` : 'z-z_0', fp = n ? (n < 4 ? 'f' + "'".repeat(n) : `f^{(${n})}`) : 'f';
    if (Math.abs(d - r) < .02) return si(false, '$z_0$ está justo sobre la curva. Ahí la fórmula no vale: muévelo.');
    return `$$\\oint_C\\frac{${F.f.tex}}{${den}}\\,dz\\approx\\cw{${cn(I)}}$$` + (d < r ? `$$\\frac{2\\pi i}{${n}!}\\,${fp}(z_0)=\\cw{${cn(R)}}$$` + fila([`$${fp}(z_0)$`, `$${cn(fn)}$`]) + si(true, '$z_0$ está adentro: la fórmula y la integral numérica coinciden.') : si(true, '$z_0$ está afuera: el cociente es analítico dentro de $C$ y la integral vale 0.'));
  },
  pre: [['$\\oint\\frac{e^z}{z-2}$', { f: 'e^z', z0: [2, 0], n: 0, c: [2, 0], r: 1.5 }], ['$\\oint\\frac{\\frac12z^3-3}{z-\\frac i2}$', { f: '0.5z^3-3', z0: [0, .5], n: 0, c: [0, 0], r: 1 }], ['$\\oint\\frac{\\cos z}{(z-\\pi i)^2}$', { f: 'cos(z)', z0: [0, PI], n: 1, c: [0, 3], r: 1 }], ['$\\oint\\frac{z^4-3z^2+6}{(z+i)^3}$', { f: 'z^4-3z^2+6', z0: [0, -1], n: 2, c: [0, 0], r: 2 }]],
  retos: [['Saca $z_0$ del círculo: el resultado salta a 0 justo al cruzar.', { f: 'e^z', z0: [3.8, 0], c: [2, 0], r: 1.5, n: 0 }], ['Cambia el radio sin sacar $z_0$. No pasa nada: sólo importa quién está adentro.', { f: 'e^z', z0: [2, 0], c: [2, 0], r: 2.4, n: 0 }], ['Pon $f=1$ y sube $n$: con $n=0$ da $2\\pi i$; con los demás, 0.', { f: '1', z0: [0, 0], c: [0, 0], r: 1, n: 1 }]]
});

/* ---------- sucesiones y series ---------- */
const SUC = { a: ['iⁿ / n', n => C.k(1 / n, C.powi([0, 1], n)), O], b: ['iⁿ', n => C.powi([0, 1], n), null], c: ['(1+i)ⁿ', n => C.powi([1, 1], n), null], d: ['(1−1/n²) + i(2+4/n)', n => [1 - 1 / n ** 2, 2 + 4 / n], [1, 2]], q: ['qⁿ con tu q', null, 'q'] };
LAB('sucesion', {
  t: 'Sucesiones: ¿se asientan o no?', d: 'Cada punto es un término $z_n$. El disco es de radio $\\varepsilon$ alrededor del candidato a límite $c$. Converge si, a partir de algún $N$, todos caen adentro.',
  p: { s: { t: 's', lista: 1, l: 'Sucesión $z_n$', v: 'd', o: Object.entries(SUC).map(([k, v]) => [k, v[0]]) }, q: { t: 'c', l: '$q$', v: [.7, .6], si: p => p.s === 'q' }, N: { t: 'r', l: 'cuántos términos', min: 3, max: 120, step: 1, v: 40 }, e: { t: 'r', l: '$\\varepsilon$', min: .03, max: 2, step: .01, v: .5 }, c: { t: 'c', l: 'candidato $c$', v: [1, 2] } },
  g: [{ ...GZ, s: 4.5, c: [0, 1.4], ar: .85 }],
  run(p, { z: g }) {
    const f = p.s === 'q' ? n => C.powi(p.q, n) : SUC[p.s][1], T = Array.from({ length: p.N }, (_, k) => f(k + 1)); g.malla(); g.circulo(p.c, p.e, { c: 'w', d: [6, 5], f: 'w', fa: .14 }); g.ruta(T, { c: 'z', a: .3, g: 1.2 }); T.forEach((t, k) => g.punto(t, { c: 'z', r: k < 6 ? 5 : 3.5, l: k < 5 ? 'z_' + (k + 1) : '' })); g.mano('c', p.c, { c: 'w', l: 'c' }); if (p.s === 'q') g.mano('q', p.q, { c: 'g', l: 'q' });
    let u = 0; for (let k = 1; k <= 4000; k++) if (!(C.abs(C.sub(f(k), p.c)) < p.e)) u = k; const m = p.s === 'q' ? C.abs(p.q) : 0, li = p.s === 'q' ? (m < 1 ? O : C.abs(C.sub(p.q, [1, 0])) < 1e-9 ? [1, 0] : null) : SUC[p.s][2];
    return fila(['términos dentro del disco', `${T.filter(t => C.abs(C.sub(t, p.c)) < p.e).length} de ${p.N}`], ['a partir de $n>$', u >= 4000 ? 'nunca se quedan' : `$${u}$ ya no sale ninguno`]) + si(!!li, li ? `Converge, y su límite es $${cn(li)}$.` : p.s === 'c' || m > 1 ? 'Diverge: se aleja sin parar.' : 'Diverge: da vueltas y no se decide por ningún punto.') + (li && C.abs(C.sub(li, p.c)) > 1e-9 ? '<p>Pero tu candidato $c$ no es ese. Con $\\varepsilon$ pequeño, el disco se queda vacío.</p>' : '');
  },
  pre: [['Diapositiva 99, la 4', { s: 'd', c: [1, 2] }], ['$i^n/n$', { s: 'a', c: [0, 0], e: .3 }], ['$i^n$', { s: 'b', c: [0, 0], e: .5 }], ['$q^n$', { s: 'q', q: [.7, .6], c: [0, 0], e: .3 }]],
  retos: [['Achica $\\varepsilon$ a 0.05. $N$ crece, pero sigue existiendo: eso es converger.', { s: 'd', c: [1, 2], e: .05, N: 120 }], ['Con $q^n$, arrastra $q$ hasta que $|q|$ pase de 1. La espiral cambia de entrar a salir.', { s: 'q', q: [.8, .65], c: [0, 0] }]]
});

const SER = {
  geo: ['Geométrica Σ qⁿ (desde n=0)', (n, q) => C.powi(q, n), 0, q => C.abs(q) < 1 ? ['abs', `$|q|=${num(C.abs(q))}<1$. Suma: $\\frac{1}{1-q}=${cn(C.div([1, 0], C.sub([1, 0], q)))}$`] : ['div', `$|q|=${num(C.abs(q))}\\ge1$`], 1],
  s107: ['Σ (1+i)ⁿ/3ⁿ (diap. 107)', n => C.powi([1 / 3, 1 / 3], n), 1, () => ['abs', '$|z_n|=(\\sqrt2/3)^n$, geométrica con $q=0.471$']],
  s108: ['Σ iⁿ/n (diap. 108)', n => C.k(1 / n, C.powi([0, 1], n)), 1, () => ['cond', 'La suma es $-\\frac12\\ln2+\\frac{\\pi}{4}i$, pero $\\sum\\frac1n$ diverge']],
  s109: ['Σ iⁿ/(n²+3) (diap. 109)', n => C.k(1 / (n * n + 3), C.powi([0, 1], n)), 1, () => ['abs', 'Comparación: $\\frac{1}{n^2+3}\\le\\frac1{n^2}$']],
  s111: ['Σ (100+75i)ⁿ/n! (diap. 111)', n => { let l = 0; for (let k = 2; k <= n; k++) l += Math.log(k); return C.exp([n * Math.log(125) - l, n * Math.atan2(75, 100)]); }, 0, () => ['abs', 'Razón: $\\frac{125}{n+1}\\to0$']],
  s112: ['1 + i/2 + i²/6 + i³/12 + … (diap. 112)', n => C.k(1 / (2 ** Math.ceil(n / 2) * 3 ** Math.floor(n / 2)), C.powi([0, 1], n)), 0, () => ['abs', 'La razón salta entre $\\frac12$ y $\\frac13$: nunca pasa de $\\frac12$']],
  s114: ['Σ (−1)ⁿ(4−i)ⁿ/(4ⁿ+3) (diap. 114)', n => C.k(1 / (4 ** n + 3), C.powi([-4, 1], n)), 0, () => ['div', 'Raíz: $L=\\frac{\\sqrt{17}}4=1.031>1$']],
  s115: ['Σ (½+(iⁿ+(−i)ⁿ)/8)ⁿ e^{inπ/3} (diap. 115)', n => C.pol((.5 + Math.cos(n * PI / 2) / 4) ** n, n * PI / 3), 1, () => ['abs', 'La raíz salta entre $\\frac12,\\frac34,\\frac14$: nunca pasa de $\\frac34$']],
  p1: ['Σ zⁿ/n', (n, q) => C.k(1 / n, C.powi(q, n)), 1, q => { const m = C.abs(q); return m < .9999999 ? ['abs', '$|z|<1$'] : m > 1.0000001 ? ['div', '$|z|>1$'] : C.abs(C.sub(q, [1, 0])) < 1e-6 ? ['div', 'en $z=1$ es la armónica'] : ['cond', 'en el borde, fuera de $z=1$']; }, 1],
  p2: ['Σ zⁿ/n²', (n, q) => C.k(1 / n ** 2, C.powi(q, n)), 1, q => C.abs(q) <= 1.0000001 ? ['abs', '$|z|\\le1$: comparación con $\\sum\\frac1{n^2}$'] : ['div', '$|z|>1$'], 1],
  ex: ['Σ zⁿ/n!', (n, q) => { let r = [1, 0]; for (let k = 1; k <= n; k++) r = C.k(1 / k, C.mul(r, q)); return r; }, 0, q => ['abs', `Siempre. Suma: $e^z=${cn(C.exp(q))}$`], 1],
  fa: ['Σ n! zⁿ', (n, q) => { let r = [1, 0]; for (let k = 1; k <= n; k++) r = C.k(k, C.mul(r, q)); return r; }, 0, q => C.abs(q) < 1e-9 ? ['abs', 'en $z=0$ sólo queda el 1'] : ['div', 'la razón $(n+1)|z|\\to\\infty$'], 1],
};
LAB('serie', {
  t: 'Sumas parciales, razón y raíz', d: 'A la izquierda, cada sumando es un paso y el recorrido son las sumas parciales $s_n$. A la derecha, las dos pruebas: la razón (azul) y la raíz (rosa). La línea que decide es el 1.',
  p: { s: { t: 's', lista: 1, l: 'Serie', v: 'geo', o: Object.entries(SER).map(([k, v]) => [k, v[0]]) }, q: { t: 'c', l: '$q$ o $z$', v: [.6, .5], si: p => SER[p.s][4] }, N: { t: 'r', l: 'términos', min: 2, max: 100, step: 1, v: 30 } },
  g: [{ ...GZ, t: 'Sumas parciales', s: 2.4 }, { id: 'r', t: 'Razón (azul) y raíz (rosa)', ejes: ['n', ''], c: [15, 1], s: 17, sy: 1.12, zoom: 0 }],
  run(p, { z: g, r: h }) {
    const [, f, n0, ver, usa] = SER[p.s], T = [], S = [O]; let s = O; for (let n = n0; n < n0 + p.N; n++) { const t = f(n, p.q); T.push(t); s = C.add(s, t); S.push(s); }
    const ok = S.filter(C.ok), mx = Math.max(1.2, ...ok.map(t => Math.max(Math.abs(t[0]), Math.abs(t[1])))) * 1.12, tope = ver(p.q)[0] === 'div' ? Math.min(mx, 12) : mx; if (!usa || tope > g.s || tope < g.s / 3) g.s = tope; g.malla(); if (usa) g.circulo(O, 1, { c: 'eje', d: [5, 5], g: 1.4 }); if (S.length < 60) for (let k = 1; k < S.length; k++) g.flecha(S[k - 1], S[k], { c: 'g', g: 1.8 }); else g.ruta(S, { c: 'g', g: 1.6 }); S.slice(1, 60).forEach(q => g.punto(q, { c: 'z', r: 3 })); g.punto(s, { c: 'w', r: 6.5, l: 's_n' }); if (usa) g.mano('q', p.q, { c: 'z', l: p.s === 'geo' ? 'q' : 'z' });
    h.c = [p.N / 2, 1]; h.s = p.N / 2 + 1; h.malla(); h.ruta([[0, 1], [p.N + 2, 1]], { c: 'ink', d: [6, 5], g: 1.6 }); const R = [], Q = []; for (let k = 0; k < T.length; k++) { const n = n0 + k, a = C.abs(T[k]); if (k + 1 < T.length && a > 0) R.push([n, C.abs(T[k + 1]) / a]); if (n > 0) Q.push([n, a ** (1 / n)]); } const cp = L => L.map(q => [q[0], Math.min(2.1, q[1])]); h.ruta(cp(R), { c: 'z', g: 2 }); h.ruta(cp(Q), { c: 'w', g: 2 }); if (p.N < 45) { cp(R).forEach(q => h.punto(q, { c: 'z', r: 3 })); cp(Q).forEach(q => h.punto(q, { c: 'w', r: 3 })); }
    const [v, w] = ver(p.q), V = { abs: 'Converge absolutamente.', cond: 'Converge, pero sólo condicionalmente.', div: 'Diverge.' }[v]; return fila(['$s_n$ con ' + p.N + ' términos', `$${cn(s)}$`], ['último sumando, $|z_n|$', `$${num(C.abs(T.at(-1)), 5)}$`], ['última razón', `$${num(R.at(-1)?.[1] ?? NaN)}$`], ['última raíz', `$${num(Q.at(-1)?.[1] ?? NaN)}$`]) + si(v !== 'div', `${V} ${w}.`);
  },
  pre: [['Geométrica', { s: 'geo', q: [.6, .5] }], ['$q=i$', { s: 'geo', q: [0, 1] }], ['$\\frac{i^n}{n}$', { s: 's108', N: 60 }], ['$\\frac{(100+75i)^n}{n!}$', { s: 's111', N: 100 }], ['diverge por poco', { s: 's114', N: 100 }]],
  retos: [['Geométrica con $|q|=0.95$: sigue convergiendo, pero necesita muchos más términos.', { s: 'geo', q: [.6, .74], N: 100 }], ['$\\frac{(100+75i)^n}{n!}$: con 100 términos la razón sigue arriba de 1. Recién a partir de $n=125$ baja. Los primeros términos engañan.', { s: 's111', N: 100 }], ['En $\\sum\\frac{z^n}{n}$ pon $z=-1$ y después $z=1$. Mismo radio, resultado opuesto.', { s: 'p1', q: [-1, 0], N: 60 }]]
});

const TAY = { geo: ['1/(1−z)', '1/(1-z)', [[1, 0]]], exp: ['e^z', 'e^z', []], sin: ['sin z', 'sin(z)', []], cos: ['cos z', 'cos(z)', []], tan: ['tan z', 'tan(z)', [-3, -1, 1, 3].map(k => [k * PI / 2, 0])], ln1: ['Ln(1+z)', 'ln(1+z)', [[-1, 0]]], ln: ['Ln z', 'ln(z)', [[0, 0]]], at: ['arctan z', 'arctan(z)', [[0, 1], [0, -1]]], c2: ['1/(1+z²)', '1/(1+z^2)', [[0, 1], [0, -1]]], bin: ['(2z²+9z+5)/(z³+z²−8z−12)', '(2z^2+9z+5)/(z^3+z^2-8z-12)', [[-2, 0], [3, 0]]] };
LAB('taylor', {
  t: 'Taylor: hasta dónde llega la copia', d: 'El fondo mide el error entre $f$ y su polinomio de Taylor de grado $N$: oscuro es casi perfecto, claro es malo. Arrastra el centro $z_0$ y el punto $z$.',
  p: { f: { t: 's', lista: 1, l: 'Función', v: 'geo', o: Object.entries(TAY).map(([k, v]) => [k, v[0]]) }, z0: { t: 'c', l: 'centro $z_0$', v: [0, 0] }, N: { t: 'r', l: 'grado $N$', min: 0, max: 30, step: 1, v: 6, duro: 1 }, z: { t: 'c', l: 'punto $z$', v: [.5, .4] } },
  g: [{ ...GZ, s: 2.6 }, { ...GW_, t: 'Sumas parciales hacia f(z)', s: 2.6 }],
  run(p, { z: g, w: h }) {
    const [, e, S] = TAY[p.f], f = leer(e).f, R = S.length ? Math.min(...S.map(s => C.abs(C.sub(s, p.z0)))) : Infinity; g.malla({ solo: 1 }); if (R < 1e-6) { g.mano('z0', p.z0, { c: 'z', l: 'z_0' }); return si(false, 'El centro está encima de una singularidad: ahí no hay serie de Taylor.'); }
    const a = coefs(f, p.z0, R === Infinity ? 1.5 : R * .6, 0, p.N, 256), sum = (z, n) => { const d = C.sub(z, p.z0); let s = O; for (let k = n; k >= 0; k--) s = C.add(C.mul(s, d), a[k]); return s; }; g.calor(z => { const v = Math.log10(1e-6 + C.abs(C.sub(f(z), sum(z, p.N)))); return Number.isFinite(v) ? v : 2; }, -5, 1, 4); g.malla({ sobre: 1, solo: 1 }); if (R < 60) g.circulo(p.z0, R, { c: '#fff', d: [7, 6], g: 2.4 }); S.forEach(s => g.cruz(s, { c: 'w' })); g.mano('z0', p.z0, { c: 'z', l: 'z_0' }); g.mano('z', p.z, { c: 'g', l: 'z' });
    const T = [], w = f(p.z); for (let n = 0; n <= p.N; n++) T.push(sum(p.z, n)); const de = C.abs(C.sub(p.z, p.z0)) < R, mx = Math.max(1, C.abs(w), ...T.slice(0, 4).map(C.abs)) * 1.3; h.s = Math.min(Math.max(mx, .8), 12); h.malla(); h.ruta(T, { c: 'g', g: 1.8 }); T.forEach((t, k) => h.punto(t, { c: 'g', r: 4, l: k < 3 ? 's_' + k : '', dy: 20 })); if (C.ok(w)) h.punto(w, { c: 'w', r: 7, l: 'f(z)' });
    const cen = C.abs(p.z0) < 1e-9 ? 'z' : `(z${(s => s[0] === '-' ? s : '+' + s)(cn(C.k(-1, p.z0)))})`; let ser = ''; for (let k = 0; k <= Math.min(p.N, 4); k++) { const c = cn(a[k]); if (c === '0') continue; const mul = k === 0 ? '' : cen + (k > 1 ? `^{${k}}` : ''); let t = k && c === '1' ? '' : k && c === '-1' ? '-' : /.[+-]/.test(c) && k ? `(${c})` : c; ser += (ser && t[0] !== '-' ? '+' : '') + t + mul; }
    return `$$${ser || '0'}+\\cdots$$` + fila(['radio de convergencia $R$', `$${num(R)}$`], ['$|z-z_0|$', `$${num(C.abs(C.sub(p.z, p.z0)))}$`], ['$f(z)$', `$${cn(w, 4)}$`], [`$s_{${p.N}}(z)$`, `$${cn(T.at(-1), 4)}$`], ['error', `$${num(C.abs(C.sub(w, T.at(-1))), 6)}$`]) + si(de, de ? '$z$ está dentro del círculo: con más términos el error baja a 0.' : '$z$ está fuera del círculo: con más términos el error empeora.');
  },
  pre: [['$\\frac1{1-z}$', { f: 'geo', z0: [0, 0], z: [.5, .4] }], ['$\\frac1{1+z^2}$', { f: 'c2', z0: [0, 0], z: [.6, 0], N: 12 }], ['$\\operatorname{Ln}z$ en $-1+i$', { f: 'ln', z0: [-1, 1], z: [-1.5, 1.4], N: 12 }], ['diap. 142', { f: 'bin', z0: [1, 0], z: [1.8, .6], N: 10, _s: 4 }], ['$\\sin z$', { f: 'sin', z0: [0, 0], z: [2, .5], N: 7, _s: 4 }]],
  retos: [['Pasa $z$ del otro lado del círculo punteado y sube $N$. En vez de mejorar, explota.', { f: 'geo', z0: [0, 0], z: [1.1, .6], N: 12 }], ['Mueve el centro lejos de la cruz: el círculo crece hasta tocarla. Siempre la toca.', { f: 'geo', z0: [-1, 0], N: 10 }], ['En $\\frac{1}{1+z^2}$ sobre el eje real no hay ningún problema, y aun así $R=1$. La culpa la tienen $\\pm i$.', { f: 'c2', z0: [0, 0], z: [1.2, 0], N: 16 }]]
});

LAB('geo', {
  t: 'Desarrollar $\\frac{1}{c-z}$ alrededor de $z_0$', d: 'Es el truco más usado de todo el capítulo. Cambia $c$ y $z_0$ y mira cómo se reescribe la serie.',
  p: { c: { t: 'c', l: 'punto malo $c$', v: [3, 0] }, z0: { t: 'c', l: 'centro $z_0$', v: [1, 1] }, z: { t: 'c', l: '$z$', v: [.2, 1.4] } },
  g: [{ ...GZ, s: 4, ar: .85 }],
  run(p, { z: g }) {
    const k = C.sub(p.c, p.z0), R = C.abs(k), q = C.div(C.sub(p.z, p.z0), k); g.malla(); g.circulo(p.z0, R, { c: 'z', d: [6, 5], f: 'z', fa: .16 }); g.cruz(p.c, { c: 'w' }); g.mano('c', p.c, { c: 'w', l: 'c' }); g.mano('z0', p.z0, { c: 'z', l: 'z_0' }); g.mano('z', p.z, { c: 'g', l: 'z' }); if (R < 1e-9) return si(false, 'Si $z_0=c$, el centro es el punto malo y no hay serie de Taylor.');
    let s = O, t = [1, 0]; for (let n = 0; n < 60; n++) { s = C.add(s, t); t = C.mul(t, q); } s = C.div(s, k); const K1 = pcn(k), u = C.abs(p.z0) < 1e-9 ? 'z' : `z${(s => s[0] === '-' ? s : '+' + s)(cn(C.k(-1, p.z0)))}`;
    return `$$\\begin{aligned}\\frac{1}{${cn(p.c)}-z}&=\\frac{1}{${K1}-(${u})}\\\\&=\\frac{1}{${K1}}\\cdot\\frac{1}{1-\\frac{${u}}{${cn(k)}}}\\\\&=\\sum_{n=0}^{\\infty}\\frac{(${u})^n}{${K1}^{n+1}}\\end{aligned}$$` + fila(['converge si', `$|${u}|<${num(R)}$`], ['$|q|$ en tu $z$', `$${num(C.abs(q))}$`], ['valor exacto', `$${cn(C.div([1, 0], C.sub(p.c, p.z)))}$`], ['suma de 60 términos', C.abs(q) < 1 ? `$${cn(s)}$` : 'no converge']) + si(C.abs(q) < 1, C.abs(q) < 1 ? 'Tu $z$ está dentro del disco.' : 'Tu $z$ está fuera del disco: para él hace falta Laurent.');
  },
  pre: [['$c=1,\\ z_0=0$', { c: [1, 0], z0: [0, 0], z: [.3, .3] }], ['$c=i,\\ z_0=1$', { c: [0, 1], z0: [1, 0], z: [1.3, .4] }]]
});

/* ---------- Laurent ---------- */
const LAU = { a: ['(−2z+3)/(z²−3z+2) (diap. 151)', '(-2z+3)/(z^2-3z+2)'], b: ['1/(z³−z⁴) (diap. 150)', '1/(z^3-z^4)'], c: ['sin(z)/z⁵ (diap. 148)', 'sin(z)/z^5'], d: ['z² e^(1/z) (diap. 149)', 'z^2 e^(1/z)', [{ z: O, m: 99 }]], e: ['1/(1−z)', '1/(1-z)'], f: ['1/(z²+1)', '1/(z^2+1)'], g: ['e^z/(z−1)²', 'e^z/(z-1)^2'], x: ['Escribe la tuya', ''] };
LAB('laurent', {
  t: 'Una función, varias series', d: 'Arrastra $z$. El anillo donde cae decide qué serie de Laurent funciona. Las barras son los coeficientes de cada potencia: a la izquierda del 0, las potencias negativas.',
  p: { k: { t: 's', lista: 1, l: 'Función', v: 'a', o: Object.entries(LAU).map(([k, v]) => [k, v[0]]) }, f: { t: 'f', l: '$f(z)=$', v: '1/(z(z-2))', si: p => p.k === 'x' }, z0: { t: 'c', l: 'centro $z_0$', v: [0, 0] }, z: { t: 'c', l: '$z$', v: [.4, .5] }, M: { t: 'r', l: 'términos a cada lado', min: 1, max: 25, step: 1, v: 12 } },
  g: [{ ...GZ, s: 3.2 }, { id: 'b', t: 'Coeficientes', ejes: ['n', ''], c: [0, 0], s: 8.5, sy: 2.4, zoom: 0 }],
  run(p, { z: g, b: h }, F, S) {
    const f = p.k === 'x' ? F.f.f : leer(LAU[p.k][1]).f, key = p.k + (p.k === 'x' ? p.f : ''); if (S.mem.k !== key) { S.mem.k = key; S.mem.s = polos(f, { x0: -7.1, x1: 7.2, y0: -7.1, y1: 7.2 }, LAU[p.k][2] || [], 120); } const Z = S.mem.s, D = [...new Set(Z.map(s => +C.abs(C.sub(s.z, p.z0)).toFixed(4)))].sort((a, b) => a - b), RR = D[0] === 0 ? D : [0, ...D]; RR.push(Infinity); const d = C.abs(C.sub(p.z, p.z0)); let i = 0; while (i < RR.length - 2 && d > RR[i + 1]) i++; const r0 = RR[i], r1 = RR[i + 1], lm = g.lim, big = 40;
    g.malla(); RR.slice(1).forEach((r, j) => { const a = RR[j], x = g.x; x.beginPath(); const X = g.X(p.z0[0]), Y = g.Y(p.z0[1]), u = g.W / 2 / g.s; x.arc(X, Y, Math.min(r, big) * u, 0, TAU); x.arc(X, Y, a * u, 0, TAU, true); x.fillStyle = alfa(PAL.z, j === i ? .3 : .07); x.fill(); if (r < big) g.circulo(p.z0, r, { c: 'z', d: [6, 5], g: 1.6 }); }); Z.forEach(s => g.cruz(s.z, { c: 'w' })); g.mano('z0', p.z0, { c: 'z', l: 'z_0' }); g.mano('z', p.z, { c: 'g', l: 'z' });
    if (D.some(q => q > 0 && Math.abs(q - d) < 1e-3)) return si(false, 'El punto está justo en la frontera entre dos anillos: ahí ninguna serie está garantizada.');
    const rr = r1 === Infinity ? (r0 ? r0 * 1.6 : 1) : r0 ? Math.sqrt(r0 * r1) : r1 * .55, N = p.M, a = coefs(f, p.z0, rr, -Math.max(N, 8), Math.max(N, 8), 512); let s = O; const w0 = C.sub(p.z, p.z0); for (let n = -N; n <= N; n++) s = C.add(s, C.mul(a[n], C.powi(w0, n))); const lim = 1e-9 * Math.max(1, ...Object.values(a).map(C.abs)); for (const n in a) if (C.abs(a[n]) < lim || C.abs(a[n]) * rr ** n < 1e-11) a[n] = O;
    const mx = Math.max(.2, ...Object.keys(a).filter(n => Math.abs(n) <= 8).map(n => C.abs(a[n]))) * 1.25; h.sy = mx; h.malla(); for (let n = -8; n <= 8; n++) { const v = a[n], real = Math.abs(v[1]) < 1e-8, val = real ? v[0] : C.abs(v); if (!val) continue; const x = h.x, X = h.X(n), Y0 = h.Y(0), Y = h.Y(val), W = h.W / 17 * .62; x.fillStyle = n < 0 ? PAL.w : PAL.z; x.beginPath(); x.roundRect(X - W / 2, Math.min(Y, Y0), W, Math.max(1.5, Math.abs(Y - Y0)), val > 0 ? [4, 4, 0, 0] : [0, 0, 4, 4]); x.fill(); }
    const u = C.abs(p.z0) < 1e-9 ? 'z' : `(z${(s => s[0] === '-' ? s : '+' + s)(cn(C.k(-1, p.z0)))})`, ter = []; for (let n = -N; n <= 25 && ter.length < 7; n++) { if (!(n in a)) continue; let c = cn(a[n]); if (c === '0') continue; ter.push([n, c]); } const neg = Object.keys(a).filter(n => n < 0 && C.abs(a[n]) > 0).map(Number), inf = neg.includes(-Math.max(N, 8)) || neg.length > 6; const ord = inf ? [-1, -2, -3, -4, 0, 1].filter(n => C.abs(a[n]) > 0).sort((x, y) => y - x).map(n => [n, cn(a[n])]) : ter.slice(0, 6); let ser = ''; for (const [n, c] of ord) { const pw = n === 0 ? '' : n > 0 ? u + (n > 1 ? `^{${n}}` : '') : ''; let c1 = /.[+-]/.test(c) ? `(${c})` : c, t = n < 0 ? `\\frac{${c1.replace(/^-/, '')}}{${u}${n < -1 ? `^{${-n}}` : ''}}` : n === 0 ? c1 : (c1 === '1' ? '' : c1 === '-1' ? '' : c1.replace(/^-/, '')) + pw; if (n === 0) t = t.replace(/^-/, ''); ser += (c1[0] === '-' ? '-' : ser ? '+' : '') + t; }
    const con = r1 === Infinity ? (r0 ? `|${u}|>${num(r0)}` : D[0] === 0 ? `|${u}|>0` : '\\text{todo el plano}') : r0 ? `${num(r0)}<|${u}|<${num(r1)}` : D[0] === 0 ? `0<|${u}|<${num(r1)}` : `|${u}|<${num(r1)}`; const ex = f(p.z);
    return fila(['anillo donde está $z$', `$${con}$`], ['anillos en total', `${RR.length - 1}`]) + `$$f(z)=${ser}${inf ? '\\;\\cdots' : '+\\cdots'}$$` + fila(['valor exacto $f(z)$', `$${cn(ex, 4)}$`], [`suma de $-${N}$ a $${N}$`, `$${cn(s, 4)}$`], ['coeficiente $b_1$ de $\\frac1{z-z_0}$', `$${cn(a[-1])}$`]) + si(true, !neg.length ? 'No hay potencias negativas: en este disco la serie es de Taylor.' : inf ? 'Infinitas potencias negativas.' : `${neg.length === 1 ? 'Una potencia negativa' : neg.length + ' potencias negativas'}.`);
  },
  pre: [['diap. 151, región I', { k: 'a', z0: [0, 0], z: [.4, .5] }], ['región II', { k: 'a', z0: [0, 0], z: [1.1, 1] }], ['región III', { k: 'a', z0: [0, 0], z: [1.6, 2] }], ['$\\frac{1}{z^3-z^4}$', { k: 'b', z0: [0, 0], z: [.5, .3] }], ['$z^2e^{1/z}$', { k: 'd', z0: [0, 0], z: [.8, .4] }], ['$\\frac{\\sin z}{z^5}$', { k: 'c', z0: [0, 0], z: [.8, .4] }]],
  retos: [['Cruza $z$ de un anillo a otro. Las barras cambian por completo, aunque la función es la misma.', { k: 'a', z0: [0, 0], z: [1.4, 1] }], ['Pon el centro en $z_0=1$, uno de los polos. Ahora hay una sola potencia negativa.', { k: 'a', z0: [1, 0], z: [1.3, .4] }], ['Pon el centro en un punto sin nada raro, como $z_0=i$. Aparecen tres regiones distintas.', { k: 'a', z0: [0, 1], z: [0, 1.6] }]]
});

const SIN = { p1: ['1/z', '1/z', 'polo', 1], p2: ['1/z²', '1/z^2', 'polo', 2], sz: ['sin(z)/z', 'sin(z)/z', 'rem', 0], s5: ['sin(z)/z⁵', 'sin(z)/z^5', 'polo', 4], e: ['e^(1/z)', 'e^(1/z)', 'es', 0], s1: ['sin(1/z)', 'sin(1/z)', 'es', 0], t1: ['tan(1/z)', 'tan(1/z)', 'no', 0] };
LAB('singular', {
  t: 'Lupa sobre una singularidad', d: 'Todas tienen problemas en $z=0$, pero problemas distintos. Acércate con el zoom y elige por qué dirección llegas a 0.',
  p: { k: { t: 's', lista: 1, l: 'Función', v: 'e', o: Object.entries(SIN).map(([k, v]) => [k, v[0]]) }, zo: { t: 'r', l: 'zoom', min: 0, max: 3, step: .05, v: .4 }, t: { t: 'r', l: 'dirección de llegada (grados)', min: 0, max: 360, step: 1, v: 0 } },
  g: [{ ...GZ, t: 'Retrato de fase alrededor de 0', s: 1, zoom: 0 }, { id: 'm', t: '|f| al acercarse a 0', ejes: ['r', '|f|'], c: [.5, 5], s: .56, sy: 5.6, zoom: 0 }],
  run(p, { z: g, m: h }) {
    const [nom, e, tipo, m] = SIN[p.k], f = leer(e).f; g.s = 10 ** -p.zo * 1.4; const T = p.t * PI / 180; g.fase(f); g.malla({ sobre: 1, solo: 1 }); g.flecha(C.pol(g.s * .92, T), C.pol(g.s * .05, T), { c: '#fff', g: 3 }); h.malla(); const P = []; for (let k = 1; k <= 900; k++) { const r = (k / 900) ** 2; P.push([r, C.abs(f(C.pol(r, T)))]); } h.ruta(P.map(q => [q[0], Math.min(q[1], 40)]), { c: 'w', g: 2.2 }); if (h.c[1] > 5) h.c[1] = 5;
    const V = [.3, .1, .03, .01].map(r => [r, f(C.pol(r, T))]); const txt = { polo: `Polo de orden ${m}: $|f|\\to\\infty$ sin importar la dirección.`, rem: 'Removible: $f$ tiende a 1 por todos lados. Se arregla poniendo $f(0)=1$.', es: 'Esencial: cada dirección cuenta una historia distinta.', no: 'No aislada: hay infinitos polos amontonándose hacia el 0.' }[tipo];
    return `<table class="mini"><thead><tr><th>$r$</th><th>$f(re^{i\\theta})$</th><th>$|f|$</th></tr></thead><tbody>${V.map(([r, w]) => `<tr><td>$${r}$</td><td>$${cn(w, 2)}$</td><td>$${num(C.abs(w), 2)}$</td></tr>`).join('')}</tbody></table>` + si(tipo === 'rem', txt);
  },
  pre: [['$e^{1/z}$ por la derecha', { k: 'e', t: 0 }], ['por la izquierda', { k: 'e', t: 180 }], ['por arriba', { k: 'e', t: 90 }], ['$1/z^2$', { k: 'p2', t: 40 }], ['$\\sin z/z$', { k: 'sz', t: 40 }], ['$\\tan(1/z)$', { k: 't1', t: 0, zo: .6 }]],
  retos: [['En $1/z^2$ cuenta cuántas veces se repite cada color al rodear el 0: dos, el orden del polo.', { k: 'p2', zo: .5 }], ['En $e^{1/z}$ sube el zoom. Nunca se simplifica: siempre aparecen todos los colores apretados.', { k: 'e', zo: 1.6 }]]
});

LAB('picard', {
  t: 'Pídele cualquier número a $e^{1/z}$', d: 'Elige un valor $c\\ne0$. Estos son puntos $z$ donde $e^{1/z}=c$ exactamente, cada vez más cerca de 0.',
  p: { c: { t: 'c', l: 'valor que quieres, $c$', v: [2, 3] }, n: { t: 'r', l: '$n$', min: -12, max: 12, step: 1, v: 1 } },
  g: [{ ...GZ, t: 'Plano z, cerca de 0', s: .42, ar: .8 }],
  run(p, { z: g }) { const f = z => C.exp(C.div([1, 0], z)); g.fase(f); g.malla({ sobre: 1, solo: 1 }); if (!C.abs(p.c)) return si(false, 'El 0 es la única excepción. $e^{1/z}$ nunca vale 0: ese es el «valor exceptuado» de Picard.'); const L = C.ln(p.c), z = n => C.div([1, 0], [L[0], L[1] + TAU * n]); for (let n = -40; n <= 40; n++) g.punto(z(n), { c: '#fff', r: 3.5 }); const q = z(p.n); g.punto(q, { c: 'w', r: 8, l: 'z_n' }); return `$$\\frac1z=\\ln c+2n\\pi i\\;\\Rightarrow\\;z=\\frac{1}{${cn([L[0], L[1] + TAU * p.n])}}$$` + fila([`$z$ con $n=${p.n}$`, `$${cn(q, 4)}$`], ['distancia a 0', `$${num(C.abs(q), 4)}$`], ['comprobación $e^{1/z}$', `$${cn(f(q))}$`]) + '<p>Sube $n$: el punto se acerca a 0 y el valor sigue siendo exactamente $c$.</p>'; },
  pre: [['$c=2+3i$', { c: [2, 3] }], ['$c=-1000$', { c: [-1000, 0] }], ['$c=0$', { c: [0, 0] }]]
});

LAB('esfera', {
  t: 'La esfera de Riemann', d: 'Una recta sale del polo norte $N$ y pasa por $z$. Donde corta a la esfera está su imagen $P$. Aleja $z$ y mira a $P$ subir hacia $N$: ese es el punto $\\infty$.',
  p: { fig: { t: 's', l: 'Dibujar', v: 'circ', o: [['pt', 'Sólo z'], ['circ', 'Circunferencia'], ['rec', 'Recta']] }, z: { t: 'c', l: '$z$', v: [1.2, .6] }, c: { t: 'c', l: 'centro', v: [0, 0], si: p => p.fig === 'circ' }, r: { t: 'r', l: 'radio', min: .1, max: 3, step: .05, v: 1, si: p => p.fig === 'circ' }, d: { t: 'r', l: 'distancia de la recta al origen', min: 0, max: 2, step: .05, v: .6, si: p => p.fig === 'rec' }, az: { t: 'r', l: 'girar la vista', min: 0, max: 360, step: 2, v: 30 } },
  g: [{ ...GZ, s: 2.4 }, { id: 'e', t: 'La esfera (diámetro 1)', s: 1.75, zoom: 0, c: [0, .25] }],
  run(p, { z: g, e: h }) {
    const T = p.az * PI / 180, el = .42, pr = ([x, y, z]) => { const a = x * Math.cos(T) - y * Math.sin(T), b = x * Math.sin(T) + y * Math.cos(T); return [a, z * Math.cos(el) + b * Math.sin(el), b * Math.cos(el) - z * Math.sin(el)]; }, E = z => { const m = z[0] ** 2 + z[1] ** 2, d = 1 + m; return [z[0] / d, z[1] / d, m / d]; }, d3 = P => P.map(q => pr(q));
    g.malla(); h.limpia(); const man = [-2.2, 2.2]; h.ruta([[man[0], man[0], 0], [man[1], man[0], 0], [man[1], man[1], 0], [man[0], man[1], 0]].map(q => pr(q)), { cierra: 1, c: 'eje', g: 1.2, f: 'z', fa: .07 }); h.ruta([pr([-2.2, 0, 0]), pr([2.2, 0, 0])], { c: 'eje', g: 1.2 }); h.ruta([pr([0, -2.2, 0]), pr([0, 2.2, 0])], { c: 'eje', g: 1.2 });
    const cen = pr([0, 0, .5]), x = h.x, G = x.createRadialGradient(h.X(cen[0]) - 18, h.Y(cen[1]) - 22, 4, h.X(cen[0]), h.Y(cen[1]), .5 / h.s * h.W / 2); G.addColorStop(0, alfa(PAL.z, .12)); G.addColorStop(1, alfa(PAL.z, .42)); x.beginPath(); x.arc(h.X(cen[0]), h.Y(cen[1]), .5 / h.s * h.W / 2, 0, TAU); x.fillStyle = G; x.fill(); x.strokeStyle = PAL.z; x.lineWidth = 1.6; x.stroke();
    const parte = (Q, c, w) => { for (const front of [0, 1]) h.ruta(Q.map(q => { const b = q[2] < pr([0, 0, .5])[2]; return b === !!front ? q : null; }), { c, g: w, a: front ? 1 : .35 }); }; parte(d3(circ(O, 1, 90).map(E)), 'eje', 1.2); const fi = p.fig === 'circ' ? circ(p.c, p.r, 160) : p.fig === 'rec' ? Array.from({ length: 300 }, (_, k) => [Math.tan((k / 299 - .5) * 3.12), p.d]) : [];
    if (fi.length) { g.ruta(fi, { c: 'w', g: 2.6 }); h.ruta(d3(fi.filter(q => Math.abs(q[0]) < 2.2 && Math.abs(q[1]) < 2.2).map(q => [...q, 0])), { c: 'w', g: 2, a: .6, salto: 60 }); parte(d3(fi.map(E)), 'w', 3); } if (p.fig === 'circ') g.mano('c', p.c, { c: 'w' });
    const N = pr([0, 0, 1]), P = E(p.z), zz = pr([...p.z, 0]); h.ruta([N, zz], { c: 'g', g: 2 }); h.punto(N, { c: 'ink', l: 'N' }); h.punto(pr(P), { c: 'g', r: 6.5, l: 'P' }); if (C.abs(p.z) < 2.6) h.punto(zz, { c: 'z', l: 'z' }); g.circulo(O, 1, { c: 'eje', d: [5, 5], g: 1.3 }); g.mano('z', p.z, { c: 'z', l: 'z' }); const m = C.abs(p.z);
    return fila(['$|z|$', `$${num(m)}$`], ['altura de $P$', `$\\frac{|z|^2}{1+|z|^2}=${num(P[2])}$`]) + si(true, Math.abs(m - 1) < .01 ? 'Está en el ecuador: $|z|=1$.' : m < 1 ? 'Hemisferio sur: $|z|<1$.' : 'Hemisferio norte: $|z|>1$.') + (p.fig === 'rec' ? '<p>La recta se vuelve un círculo que pasa por $N$. Por eso se dice que una recta es un círculo que pasa por el infinito.</p>' : p.fig === 'circ' ? '<p>Un círculo del plano es un círculo en la esfera, aunque no esté centrado.</p>' : '');
  },
  pre: [['Círculo unitario', { fig: 'circ', c: [0, 0], r: 1 }], ['Recta por el origen', { fig: 'rec', d: 0 }], ['Recta cualquiera', { fig: 'rec', d: 1 }], ['$z$ muy lejos', { fig: 'pt', z: [2.3, 2.2] }]]
});

LAB('clasifica', {
  t: 'Clasificador de singularidades y residuos', d: 'Escribe una función y un punto $z_0$. El laboratorio calcula los coeficientes de Laurent en un anillo pequeño alrededor de $z_0$ y te dice qué tipo de punto es.',
  p: { f: { t: 'f', l: '$f(z)=$', v: '50z/((z+4)(z-1)^2)' }, z0: { t: 'c', l: '$z_0$', v: [1, 0] }, r: { t: 'r', l: 'radio del círculo de prueba', min: .05, max: 1.5, step: .05, v: .5 } },
  g: [{ ...GZ, t: 'Retrato de fase de f', s: 3, ar: .8 }],
  run(p, { z: g }, F) {
    const f = F.f.f, a = coefs(f, p.z0, p.r, -24, 6, 512), mx = Math.max(...Object.keys(a).map(n => C.abs(a[n]) * p.r ** n)), T = n => C.abs(a[n]) * p.r ** n > 1e-7 * mx; g.fase(f); g.malla({ sobre: 1, solo: 1 }); g.circulo(p.z0, p.r, { c: '#fff', g: 2.5 }); g.mano('z0', p.z0, { c: 'z', l: 'z_0' }); let m = 0; for (let n = -1; n >= -24; n--) if (T(n)) m = -n; const v = f(p.z0); let k = -m; while (k < 6 && !T(k)) k++;
    if (!Number.isFinite(mx)) return si(false, 'El círculo de prueba toca un punto donde $f$ no existe. Cambia el radio.'); const mues = C.sub(f(C.add(p.z0, C.pol(p.r * .5, .7))), (() => { let s = O; for (let n = -24; n <= 6; n++) s = C.add(s, C.mul(a[n], C.powi(C.pol(p.r * .5, .7), n))); return s; })()); const raro = C.abs(mues) > .15 * (1 + C.abs(f(C.add(p.z0, C.pol(p.r * .5, .7))))) && m < 12;
    let t, ok = true; if (raro) { t = 'Dentro del círculo hay más de una singularidad, o la función no es analítica. Achica el radio.'; ok = false; } else if (m >= 12) t = 'Singularidad esencial: la parte principal no se acaba.'; else if (m === 1) t = 'Polo simple.'; else if (m > 1) t = `Polo de orden ${m}.`; else if (!C.ok(v)) t = 'Singularidad removible: no hay potencias negativas.'; else t = k > 0 ? `Punto normal, y además es un cero de orden ${k}.` : 'Punto normal: $f$ es analítica aquí.';
    const L = []; for (let n = Math.max(-m, -5); n <= Math.max(2, -m + 4) && L.length < 7; n++) L.push([n, a[n]]);
    return `$$f(z)=${F.f.tex}$$` + si(ok, t) + `<table class="mini"><thead><tr><th>potencia</th><th>coeficiente</th></tr></thead><tbody>${L.map(([n, c]) => `<tr><td>$(z-z_0)^{${n}}$</td><td>$${n === -1 ? `\\cw{${T(n) ? cn(c, 4) : 0}}` : T(n) ? cn(c, 4) : 0}$</td></tr>`).join('')}</tbody></table>` + (raro ? '' : fila(['$\\operatorname{Res}_{z=z_0}f$', `$\\cw{${T(-1) ? cn(a[-1], 4) : 0}}$`]));
  },
  pre: [['diap. 173', { f: '50z/((z+4)(z-1)^2)', z0: [1, 0], r: .5 }], ['diap. 172', { f: '(9z+i)/(z(z^2+1))', z0: [0, 1], r: .4 }], ['$\\frac{\\sin z}{z^4}$', { f: 'sin(z)/z^4', z0: [0, 0], r: 1 }], ['$\\frac{\\sin z}{z}$', { f: 'sin(z)/z', z0: [0, 0], r: 1 }], ['$ze^{\\pi/z}$', { f: 'z e^(pi/z)', z0: [0, 0], r: 1 }], ['$1-\\cos z$', { f: '1-cos(z)', z0: [0, 0], r: 1 }]],
  retos: [['Agranda el radio hasta encerrar otra singularidad: el clasificador se confunde. Por eso hay que mirar bien cerca de $z_0$.', { f: '1/(z(z-1))', z0: [0, 0], r: 1.4 }], ['Compara $\\frac{1-\\cos z}{z^2}$ con $\\frac{1-\\cos z}{z^3}$: el cero de arriba se come dos órdenes del polo.', { f: '(1-cos(z))/z^3', z0: [0, 0], r: 1 }]]
});
