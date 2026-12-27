'use strict';
/* ============================================================
   core.js — aritmética compleja, lector de fórmulas, integración
   numérica y gráficas interactivas (canvas) con puntos arrastrables
   Un número complejo se guarda como [parte real, parte imaginaria]
   ============================================================ */
const PI = Math.PI, TAU = 2 * Math.PI;
const C = {
  add: (a, b) => [a[0] + b[0], a[1] + b[1]],
  sub: (a, b) => [a[0] - b[0], a[1] - b[1]],
  mul: (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]],
  div: (a, b) => { const d = b[0] * b[0] + b[1] * b[1]; return [(a[0] * b[0] + a[1] * b[1]) / d, (a[1] * b[0] - a[0] * b[1]) / d]; },
  k: (k, a) => [k * a[0], k * a[1]],
  abs: a => Math.hypot(a[0], a[1]),
  arg: a => Math.atan2(a[1], a[0]),
  conj: a => [a[0], -a[1]],
  pol: (r, t) => [r * Math.cos(t), r * Math.sin(t)],
  exp: a => { const r = Math.exp(a[0]); return [r * Math.cos(a[1]), r * Math.sin(a[1])]; },
  ln: a => [Math.log(Math.hypot(a[0], a[1])), Math.atan2(a[1], a[0])],
  powi: (a, n) => { if (n < 0) return C.div([1, 0], C.powi(a, -n)); let r = [1, 0], b = a; while (n) { if (n & 1) r = C.mul(r, b); b = C.mul(b, b); n >>= 1; } return r; },
  pow: (a, b) => (b[1] === 0 && Number.isInteger(b[0]) && Math.abs(b[0]) < 200) ? C.powi(a, b[0]) : (a[0] === 0 && a[1] === 0) ? [0, 0] : C.exp(C.mul(b, C.ln(a))),
  sqrt: a => { const r = Math.sqrt(C.abs(a)), t = C.arg(a) / 2; return [r * Math.cos(t), r * Math.sin(t)]; },
  sin: a => [Math.sin(a[0]) * Math.cosh(a[1]), Math.cos(a[0]) * Math.sinh(a[1])],
  cos: a => [Math.cos(a[0]) * Math.cosh(a[1]), -Math.sin(a[0]) * Math.sinh(a[1])],
  tan: a => { if (Math.abs(a[1]) > 20) return [0, Math.sign(a[1])]; return C.div(C.sin(a), C.cos(a)); },
  sinh: a => [Math.sinh(a[0]) * Math.cos(a[1]), Math.cosh(a[0]) * Math.sin(a[1])],
  cosh: a => [Math.cosh(a[0]) * Math.cos(a[1]), Math.sinh(a[0]) * Math.sin(a[1])],
  tanh: a => { if (Math.abs(a[0]) > 20) return [Math.sign(a[0]), 0]; return C.div(C.sinh(a), C.cosh(a)); },
  atan: a => { const iz = [-a[1], a[0]], l = C.sub(C.ln([1 + iz[0], iz[1]]), C.ln([1 - iz[0], -iz[1]])); return [l[1] / 2, -l[0] / 2]; },
  ok: a => Number.isFinite(a[0]) && Number.isFinite(a[1]),
};

/* ---------- formato de números ---------- */
function num(x, d = 3) {
  if (!Number.isFinite(x)) return x > 0 ? '\\infty' : x < 0 ? '-\\infty' : '\\text{no existe}';
  const a = Math.abs(x);
  if (a < 0.5 * 10 ** -d) return a < 1e-12 || a < 0.5 * 10 ** -(d + 1) ? '0' : x.toFixed(d + 1);
  if (a >= 1e6) { const e = Math.floor(Math.log10(a)); return `${(x / 10 ** e).toFixed(2)}\\times10^{${e}}`; }
  return String(+x.toFixed(a >= 1000 ? 1 : d));
}
/* complejo en TeX: 3-2i */
function cn(z, d = 3) {
  if (!C.ok(z)) return '\\infty';
  const a = num(z[0], d), b = num(z[1], d);
  if (b === '0') return a;
  const s = z[1] < 0 ? '-' : '+', m = num(Math.abs(z[1]), d), im = (m === '1' ? '' : m) + 'i';
  if (a === '0') return (z[1] < 0 ? '-' : '') + im;
  return a + s + im;
}
const pcn = (z, d) => { const s = cn(z, d); return /^-|[^e]\+|.-/.test(s) || /[+-]/.test(s) ? `(${s})` : s; };
/* múltiplos bonitos de pi */
function pin(x, d = 3) {
  const q = x / PI;
  for (const den of [1, 2, 3, 4, 6, 8]) {
    const n = Math.round(q * den);
    if (Math.abs(q * den - n) < 1e-6) {
      if (n === 0) return '0';
      const s = n < 0 ? '-' : '', a = Math.abs(n), t = (a === 1 ? '' : a) + '\\pi';
      return den === 1 ? s + t : `${s}\\frac{${t}}{${den}}`;
    }
  }
  return num(x, d);
}
const plano = s => String(s).replace(/\\times10\^\{(-?\d+)\}/g, 'e$1').replace(/\\infty/g, '∞').replace(/\\text\{([^}]*)\}/g, '$1');

/* ---------- lector de fórmulas ---------- */
const FN = {
  sin: C.sin, sen: C.sin, cos: C.cos, tan: C.tan, tg: C.tan, exp: C.exp, ln: C.ln, log: C.ln, sqrt: C.sqrt, raiz: C.sqrt,
  sinh: C.sinh, senh: C.sinh, cosh: C.cosh, tanh: C.tanh, atan: C.atan, arctan: C.atan, conj: C.conj,
  sec: a => C.div([1, 0], C.cos(a)), csc: a => C.div([1, 0], C.sin(a)), cot: a => C.div(C.cos(a), C.sin(a)),
  re: a => [a[0], 0], im: a => [a[1], 0], abs: a => [C.abs(a), 0], arg: a => [C.arg(a), 0],
};
const FTEX = { sen: '\\sin', sin: '\\sin', cos: '\\cos', tan: '\\tan', tg: '\\tan', exp: '\\exp', ln: '\\operatorname{Ln}', log: '\\operatorname{Ln}', sinh: '\\sinh', senh: '\\sinh', cosh: '\\cosh', tanh: '\\tanh', atan: '\\tan^{-1}', arctan: '\\tan^{-1}', sec: '\\sec', csc: '\\csc', cot: '\\cot', re: '\\Re', im: '\\Im', arg: '\\operatorname{Arg}' };
function leer(src) {
  let s = String(src).toLowerCase().replace(/\s+/g, '').replace(/·|×/g, '*').replace(/−|–/g, '-').replace(/π/g, 'pi').replace(/²/g, '^2').replace(/³/g, '^3').replace(/\*\*/g, '^').replace(/\[/g, '(').replace(/\]/g, ')');
  if (!s) throw Error('Escribe una fórmula, por ejemplo z^2+1');
  const T = [], re = /(\d+\.?\d*|\.\d+)|([a-z]+)|([-+*/^()|])|(.)/g; let m;
  while ((m = re.exec(s))) {
    if (m[4]) throw Error(`No entiendo el símbolo "${m[4]}"`);
    if (m[1]) T.push({ t: 'n', v: +m[1] });
    else if (m[2]) {
      let w = m[2];
      while (w) {
        const k = Object.keys(FN).concat('pi').filter(k => w.startsWith(k)).sort((a, b) => b.length - a.length)[0];
        if (k && k !== 'pi') { T.push({ t: 'f', v: k }); w = w.slice(k.length); }
        else if (k === 'pi') { T.push({ t: 'v', v: 'pi' }); w = w.slice(2); }
        else if ('zixyew'.includes(w[0])) { T.push({ t: 'v', v: w[0] === 'w' ? 'z' : w[0] }); w = w.slice(1); }
        else throw Error(`No conozco "${w}". Usa z, i, e, pi, x, y y funciones como sin, exp, ln`);
      }
    } else T.push({ t: m[3] });
  }
  let p = 0; const at = () => T[p] && T[p].t;
  const expr = () => { let a = term(); while (at() === '+' || at() === '-') { const o = T[p++].t; a = { o, a, b: term() }; } return a; };
  const starts = () => ['n', 'v', 'f', '('].includes(at());
  const term = () => { if (at() === '-') { p++; return { o: 'neg', a: term() }; } let a = una(); for (;;) { if (at() === '*' || at() === '/') { const o = T[p++].t; a = { o, a, b: una() }; } else if (starts()) a = { o: '*', a, b: pot(), imp: 1 }; else return a; } };
  const una = () => { if (at() === '-') { p++; return { o: 'neg', a: una() }; } if (at() === '+') { p++; return una(); } return pot(); };
  const pot = () => { const a = atom(); if (at() === '^') { p++; return { o: '^', a, b: una() }; } return a; };
  const atom = () => {
    const k = T[p++]; if (!k) throw Error('La fórmula está incompleta');
    if (k.t === 'n' || k.t === 'v') return k;
    if (k.t === 'f') { let pw = null; if (at() === '^') { p++; pw = atom(); } let a; if (at() === '(') { p++; a = expr(); if (T[p++]?.t !== ')') throw Error('Falta cerrar un paréntesis )'); } else { a = pot(); if (a.t === 'n' && at() === 'v') a = { o: '*', a, b: pot(), imp: 1 }; } const f = { o: 'f', f: k.v, a }; return pw ? { o: '^', a: f, b: pw } : f; }
    if (k.t === '(') { const a = expr(); if (T[p++]?.t !== ')') throw Error('Falta cerrar un paréntesis )'); return a; }
    if (k.t === '|') { const a = expr(); if (T[p++]?.t !== '|') throw Error('Falta cerrar la barra |'); return { o: 'f', f: 'abs', a }; }
    throw Error('Hay un símbolo fuera de lugar: ' + k.t);
  };
  const ast = expr(); if (p < T.length) throw Error('Sobra algo al final de la fórmula');
  return { f: comp(ast), tex: tex(ast), ast };
}
function esConst(n) { return n.t === 'n' || n.t === 'k' || (n.t === 'v' && 'iepi'.includes(n.v)) || (n.o && (n.o === 'f' || n.o === 'neg' ? esConst(n.a) : esConst(n.a) && esConst(n.b))); }
function comp(n) {
  if (n.t === 'k') { const v = n.v; return () => v; } /* constante compleja ya calculada, con su texto en n.x */
  if (n.t === 'n') { const v = [n.v, 0]; return () => v; }
  if (n.t === 'v') { if (n.v === 'z') return z => z; if (n.v === 'x') return z => [z[0], 0]; if (n.v === 'y') return z => [z[1], 0]; const v = n.v === 'i' ? [0, 1] : n.v === 'e' ? [Math.E, 0] : [PI, 0]; return () => v; }
  if (esConst(n) && !n._c) { n._c = 1; const v = comp(n)([0, 0]); return () => v; }
  const a = comp(n.a);
  if (n.o === 'neg') return z => { const v = a(z); return [-v[0], -v[1]]; };
  if (n.o === 'f') { const g = FN[n.f]; return z => g(a(z)); }
  if (n.o === '^' && n.a.v === 'e') { const b = comp(n.b); return z => C.exp(b(z)); }
  const b = comp(n.b), g = { '+': C.add, '-': C.sub, '*': C.mul, '/': C.div, '^': C.pow }[n.o];
  return z => g(a(z), b(z));
}
function tex(n, q = 0) {
  if (n.t === 'n') return String(n.v);
  if (n.t === 'k') return q >= 2 && /.[+-]/.test(n.x) ? `\\left(${n.x}\\right)` : n.x;
  if (n.t === 'v') return n.v === 'pi' ? '\\pi' : n.v;
  const w = (s, l) => l < q ? `\\left(${s}\\right)` : s;
  if (n.o === 'neg') return w('-' + tex(n.a, 2), 1);
  if (n.o === '+') return w(tex(n.a, 1) + '+' + tex(n.b, 1), 1);
  if (n.o === '-') return w(tex(n.a, 1) + '-' + tex(n.b, 2), 1);
  if (n.o === '*') { const l = tex(n.a, 2), r = tex(n.b, 2); return w(/\d$/.test(l) && /^\d/.test(r) ? l + '\\cdot ' + r : l + '\\,' + r, 2); }
  if (n.o === '/') return `\\frac{${tex(n.a)}}{${tex(n.b)}}`;
  if (n.o === '^') return `${n.a.o ? `\\left(${tex(n.a)}\\right)` : tex(n.a)}^{${tex(n.b)}}`;
  if (n.f === 'conj') return `\\overline{${tex(n.a)}}`;
  if (n.f === 'abs') return `\\left|${tex(n.a)}\\right|`;
  if (n.f === 'sqrt' || n.f === 'raiz') return `\\sqrt{${tex(n.a)}}`;
  return `${FTEX[n.f]}\\left(${tex(n.a)}\\right)`;
}

/* ---------- integración numérica ---------- */
const GX = [0.1834346424956498, 0.525532409916329, 0.7966664774136267, 0.9602898564975363], GW = [0.362683783378362, 0.3137066458778873, 0.2223810344533745, 0.1012285362903763];
/* integral de f(z)dz a lo largo de una poligonal */
function intPoli(f, P) {
  let r = 0, s = 0;
  for (let k = 1; k < P.length; k++) {
    const a = P[k - 1], b = P[k], hx = (b[0] - a[0]) / 2, hy = (b[1] - a[1]) / 2, mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
    let u = 0, v = 0;
    for (let j = 0; j < 4; j++) for (const g of [-GX[j], GX[j]]) { const w = f([mx + g * hx, my + g * hy]); u += GW[j] * w[0]; v += GW[j] * w[1]; }
    r += u * hx - v * hy; s += u * hy + v * hx;
  }
  return [r, s];
}
/* integral real de g(x) en [a,b] con n paneles */
function intR(g, a, b, n = 60) { let s = 0; const h = (b - a) / n; for (let k = 0; k < n; k++) { const m = a + (k + .5) * h; for (let j = 0; j < 4; j++) s += GW[j] * (g(m - GX[j] * h / 2) + g(m + GX[j] * h / 2)); } return s * h / 2; }
const circ = (c, r, n = 180, t0 = 0, t1 = TAU) => Array.from({ length: n + 1 }, (_, k) => { const t = t0 + (t1 - t0) * k / n; return [c[0] + r * Math.cos(t), c[1] + r * Math.sin(t)]; });
const seg = (a, b, n = 60) => Array.from({ length: n + 1 }, (_, k) => [a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n]);
function indice(P, z) { let s = 0; for (let k = 1; k < P.length; k++) { let d = Math.atan2(P[k][1] - z[1], P[k][0] - z[0]) - Math.atan2(P[k - 1][1] - z[1], P[k - 1][0] - z[0]); if (d > PI) d -= TAU; if (d < -PI) d += TAU; s += d; } return Math.round(s / TAU); }
/* coeficiente a_n de Taylor/Laurent alrededor de z0, con un círculo de radio r */
function coefs(f, z0, r, n0, n1, N = 512) {
  const v = []; for (let k = 0; k < N; k++) v.push(f([z0[0] + r * Math.cos(TAU * k / N), z0[1] + r * Math.sin(TAU * k / N)]));
  const out = {}; for (let n = n0; n <= n1; n++) { let a = 0, b = 0; for (let k = 0; k < N; k++) { const t = -TAU * k * n / N, c = Math.cos(t), s = Math.sin(t); a += v[k][0] * c - v[k][1] * s; b += v[k][0] * s + v[k][1] * c; } const q = N * r ** n; out[n] = [a / q, b / q]; } return out;
}
const deriv = (f, z, h = 1e-4) => C.k(1 / (2 * h), C.sub(f([z[0] + h, z[1]]), f([z[0] - h, z[1]])));
const derivY = (f, z, h = 1e-4) => C.k(1 / (2 * h), C.sub(f([z[0], z[1] + h]), f([z[0], z[1] - h])));
function spline(P, n = 26) { const L = P.length, o = []; for (let i = 0; i < L; i++) { const a = P[(i + L - 1) % L], b = P[i], c = P[(i + 1) % L], d = P[(i + 2) % L]; for (let k = 0; k < n; k++) { const t = k / n, t2 = t * t, t3 = t2 * t; o.push([0, 1].map(j => .5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t2 + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t3))); } } o.push(o[0]); return o; }

/* ---------- colores ---------- */
let PAL = {};
function leerPaleta() { const s = getComputedStyle(document.documentElement), g = k => { const d = document.createElement('i'); d.style.color = `var(--${k})`; document.body.append(d); const c = getComputedStyle(d).color; d.remove(); return c; }; for (const k of ['ink', 'mute', 'plot', 'grid', 'eje', 'z', 'w', 'g', 'y']) PAL[k] = g(k); PAL.dark = s.colorScheme.includes('dark') && !s.colorScheme.includes('light') || (s.colorScheme === 'light dark' && matchMedia('(prefers-color-scheme:dark)').matches); }
const alfa = (c, a) => { if (c[0] === '#') { const h = c.length < 5 ? c.slice(1).replace(/./g, '$&$&') : c.slice(1); c = [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16)).join(); } const m = c.match(/[\d.]+/g); return `rgba(${m[0]},${m[1]},${m[2]},${a})`; };
/* rueda de fase: tono = argumento, claridad = módulo */
const NH = 720, LUTF = (() => { const o = new Uint8Array(NH * 16 * 3); const cl = x => Math.max(0, Math.min(255, Math.round(255 * (x <= .0031308 ? 12.92 * x : 1.055 * x ** (1 / 2.4) - .055)))); for (let h = 0; h < NH; h++) for (let l = 0; l < 16; l++) { const L = .60 + .23 * l / 15, Cc = .155, t = TAU * h / NH + .45, a = Cc * Math.cos(t), b = Cc * Math.sin(t); const l_ = (L + .3963377774 * a + .2158037573 * b) ** 3, m_ = (L - .1055613458 * a - .0638541728 * b) ** 3, s_ = (L - .0894841775 * a - 1.291485548 * b) ** 3; const k = (h * 16 + l) * 3; o[k] = cl(4.0767416621 * l_ - 3.3077115913 * m_ + .2309699292 * s_); o[k + 1] = cl(-1.2684380046 * l_ + 2.6097574011 * m_ - .3413193965 * s_); o[k + 2] = cl(-.0041960863 * l_ - .7034186147 * m_ + 1.707614701 * s_); } return o; })();
function fasePix(D, k, w) {
  const m = Math.hypot(w[0], w[1]);
  if (!(m > 0) || !Number.isFinite(m)) { const v = m === 0 ? 0 : 255; D[k] = D[k + 1] = D[k + 2] = v; D[k + 3] = 255; return; }
  let h = Math.floor((Math.atan2(w[1], w[0]) / TAU + 1) * NH) % NH; const lg = Math.log2(m); let l = Math.floor((lg - Math.floor(lg)) * 16) & 15; const q = (h * 16 + l) * 3;
  let mix = 0, to = 0; if (lg < -2.2) { mix = Math.min(1, (-2.2 - lg) / 5); to = 0; } else if (lg > 4) { mix = Math.min(1, (lg - 4) / 5); to = 255; }
  D[k] = LUTF[q] + (to - LUTF[q]) * mix; D[k + 1] = LUTF[q + 1] + (to - LUTF[q + 1]) * mix; D[k + 2] = LUTF[q + 2] + (to - LUTF[q + 2]) * mix; D[k + 3] = 255;
}
/* rampa secuencial para potenciales y mapas de calor (morado → rosa → amarillo claro) */
const RAMP = [[28, 16, 68], [79, 18, 123], [129, 37, 129], [181, 54, 122], [229, 80, 100], [251, 135, 97], [254, 194, 135], [252, 253, 191]];
const rampa = t => { t = Math.max(0, Math.min(.9999, t)) * 7; const i = t | 0, u = t - i; return [0, 1, 2].map(j => RAMP[i][j] + (RAMP[i + 1][j] - RAMP[i][j]) * u); };

/* ---------- gráfica interactiva ---------- */
class Plot {
  constructor(host, o) {
    Object.assign(this, { c: [0, 0], s: 3, ar: 1, sy: null, tono: 'z', ejes: ['x', 'y'], zoom: 1, man: [], act: null }, o);
    this.s0 = this.s; this.sy0 = this.sy;
    this.fig = document.createElement('figure');
    this.fig.innerHTML = `<figcaption>${this.t || ''}<output></output></figcaption><canvas tabindex="0" role="img" aria-label="${plano(this.alt || this.t || 'gráfica')}"></canvas>${this.zoom ? '<div class="zm"><button type="button" aria-label="Acercar">+</button><button type="button" aria-label="Alejar">−</button></div>' : ''}`;
    host.append(this.fig); this.cv = this.fig.querySelector('canvas'); this.out = this.fig.querySelector('output'); this.x = this.cv.getContext('2d');
    if (this.zoom) { const [a, b] = this.fig.querySelectorAll('.zm button'); a.onclick = () => this.esc(.75); b.onclick = () => this.esc(1 / .75); }
    this.ro = new ResizeObserver(() => { const w = this.cv.clientWidth; if (w && w !== this.W) { this.size(); this.redraw && this.redraw(); } }); this.ro.observe(this.cv);
    this.eventos();
  }
  esc(k) { this.s *= k; if (this.sy) this.sy *= k; this.redraw && this.redraw(); }
  size() { const d = Math.min(2, devicePixelRatio || 1); this.W = this.cv.clientWidth || 320; this.H = Math.round(this.W * this.ar); this.d = d; this.cv.style.height = this.H + 'px'; this.cv.width = this.W * d; this.cv.height = this.H * d; }
  X(x) { return this.W / 2 + (x - this.c[0]) / this.s * this.W / 2; }
  Y(y) { return this.sy ? this.H / 2 - (y - this.c[1]) / this.sy * this.H / 2 : this.H / 2 - (y - this.c[1]) / this.s * this.W / 2; }
  inv(px, py) { return [this.c[0] + (px - this.W / 2) * 2 * this.s / this.W, this.sy ? this.c[1] - (py - this.H / 2) * 2 * this.sy / this.H : this.c[1] - (py - this.H / 2) * 2 * this.s / this.W]; }
  get lim() { const a = this.inv(0, this.H), b = this.inv(this.W, 0); return { x0: a[0], x1: b[0], y0: a[1], y1: b[1] }; }
  lim_(k) { const { x0, x1, y0, y1 } = this.lim; return k; }
  limpia() { if (!this.W) this.size(); const x = this.x; x.setTransform(this.d, 0, 0, this.d, 0, 0); x.globalAlpha = 1; x.setLineDash([]); x.fillStyle = PAL.plot; x.fillRect(0, 0, this.W, this.H); this.man = []; return this; }
  col(c) { return PAL[c] || c || PAL.ink; }
  paso(s, L) { const r = s * 2 / (L / 62), e = 10 ** Math.floor(Math.log10(r)), m = r / e; return (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * e; }
  malla(o = {}) {
    const x = this.x, { x0, x1, y0, y1 } = this.lim, px = this.paso(this.s, this.W), py = this.sy ? this.paso(this.sy, this.H) : px, sobre = o.sobre;
    x.lineWidth = 1; x.strokeStyle = sobre ? 'rgba(255,255,255,.22)' : PAL.grid; x.beginPath();
    if (!o.solo) { for (let v = Math.ceil(x0 / px) * px; v <= x1; v += px) { x.moveTo(this.X(v), 0); x.lineTo(this.X(v), this.H); } for (let v = Math.ceil(y0 / py) * py; v <= y1; v += py) { x.moveTo(0, this.Y(v)); x.lineTo(this.W, this.Y(v)); } x.stroke(); }
    x.strokeStyle = sobre ? 'rgba(255,255,255,.85)' : PAL.eje; x.lineWidth = 1.4; x.beginPath(); const ax = this.X(0), ay = this.Y(0); x.moveTo(0, ay); x.lineTo(this.W, ay); x.moveTo(ax, 0); x.lineTo(ax, this.H); x.stroke();
    const f = v => String(+v.toFixed(6)).replace('-', '−'); const yy = Math.min(this.H - 6, Math.max(14, ay + 15)), xx = Math.min(this.W - 26, Math.max(4, ax + 5));
    for (let v = Math.ceil(x0 / px) * px; v <= x1; v += px) if (Math.abs(v) > 1e-9 && this.X(v) > 14 && this.X(v) < this.W - 34) this.txt(f(v), this.X(v), yy, { c: sobre ? '#fff' : 'mute', z: 12, al: 'center', h: sobre ? 'rgba(0,0,0,.55)' : 0 });
    for (let v = Math.ceil(y0 / py) * py; v <= y1; v += py) if (Math.abs(v) > 1e-9 && this.Y(v) > 26 && this.Y(v) < this.H - 10) this.txt(f(v) + (this.ima ? 'i' : ''), xx, this.Y(v) + 4, { c: sobre ? '#fff' : 'mute', z: 12, h: sobre ? 'rgba(0,0,0,.55)' : 0 });
    this.txt(this.ejes[0], this.W - 8, ay < 22 ? ay + 32 : ay - 8, { it: 1, al: 'right', z: 17, c: sobre ? '#fff' : 'ink', h: sobre ? 'rgba(0,0,0,.55)' : undefined }); this.txt(this.ejes[1], ax > this.W - 40 ? ax - 8 : ax + 8, 17, { it: 1, z: 17, al: ax > this.W - 40 ? 'right' : 'left', c: sobre ? '#fff' : 'ink', h: sobre ? 'rgba(0,0,0,.55)' : undefined });
    return this;
  }
  /* texto con subíndices: "z_0" */
  txt(s, X, Y, o = {}) {
    const x = this.x, z = o.z || 15, fam = o.it ? 'KaTeX_Math,serif' : 'Atkinson,system-ui,sans-serif', F = k => `${o.it ? 'italic ' : ''}${o.b ? '700 ' : ''}${k}px ${fam}`; s = String(s);
    const P = []; s.split(/([_^]\{[^}]*\}|[_^].)/).forEach(q => { if (q) P.push(q.length > 1 && '_^'.includes(q[0]) ? [q.replace(/[_^{}]/g, ''), q[0] === '_' ? 1 : -1] : [q, 0]); });
    let w = 0; for (const q of P) { x.font = F(q[1] ? z * .7 : z); q[2] = x.measureText(q[0]).width; w += q[2]; }
    let a = X - (o.al === 'center' ? w / 2 : o.al === 'right' ? w : 0); if (o.cl !== 0) a = Math.max(3, Math.min(this.W - w - 3, a)); x.textBaseline = 'alphabetic';
    const h = o.h === 0 ? null : (o.h || PAL.plot); for (const q of P) { x.font = F(q[1] ? z * .7 : z); if (h) { x.lineWidth = z < 14 ? 2.8 : 4; x.lineJoin = 'round'; x.strokeStyle = h; x.setLineDash([]); x.strokeText(q[0], a, Y + q[1] * z * (q[1] < 0 ? .38 : .25)); } x.fillStyle = this.col(o.c || 'ink'); x.fillText(q[0], a, Y + q[1] * z * (q[1] < 0 ? .38 : .25)); a += q[2]; }
    return this;
  }
  et(z, s, o = {}) { return this.txt(s, this.X(z[0]) + (o.dx ?? 9), this.Y(z[1]) + (o.dy ?? -9), { it: 1, z: 17, ...o }); }
  ruta(P, o = {}) {
    const x = this.x; x.beginPath(); let on = false, lx = 0, ly = 0;
    for (const p of P) { if (!p || !C.ok(p)) { on = false; continue; } const a = this.X(p[0]), b = this.Y(p[1]); if (Math.abs(a) > 1e5 || Math.abs(b) > 1e5) { on = false; continue; } if (on && Math.hypot(a - lx, b - ly) > (o.salto || 1e9)) on = false; on ? x.lineTo(a, b) : x.moveTo(a, b); on = true; lx = a; ly = b; }
    if (o.cierra) x.closePath(); x.setLineDash(o.d || []); x.lineJoin = x.lineCap = 'round';
    if (o.f) { x.fillStyle = o.fa === undefined ? this.col(o.f) : alfa(this.col(o.f), o.fa); x.fill(o.reg || 'nonzero'); }
    if (o.c !== 0) { x.strokeStyle = o.a === undefined ? this.col(o.c || 'ink') : alfa(this.col(o.c || 'ink'), o.a); x.lineWidth = o.g || 2; x.stroke(); } x.setLineDash([]); return this;
  }
  punto(z, o = {}) { if (!C.ok(z)) return this; const x = this.x, r = o.r || 5; x.beginPath(); x.arc(this.X(z[0]), this.Y(z[1]), r, 0, TAU); x.fillStyle = o.hueco ? PAL.plot : this.col(o.c); x.fill(); x.lineWidth = o.hueco ? 2.2 : 2; x.strokeStyle = o.hueco ? this.col(o.c) : PAL.plot; x.stroke(); if (o.l) this.et(z, o.l, { c: o.lc || 'ink', dx: o.dx, dy: o.dy }); return this; }
  cruz(z, o = {}) { const x = this.x, r = o.r || 6, a = this.X(z[0]), b = this.Y(z[1]); for (const [w, c] of [[6, PAL.plot], [2.6, this.col(o.c || 'w')]]) { x.strokeStyle = c; x.lineWidth = w; x.lineCap = 'round'; x.beginPath(); x.moveTo(a - r, b - r); x.lineTo(a + r, b + r); x.moveTo(a + r, b - r); x.lineTo(a - r, b + r); x.stroke(); } if (o.l) this.et(z, o.l, { c: 'ink', dx: o.dx ?? 10, dy: o.dy }); return this; }
  flecha(a, b, o = {}) {
    if (!C.ok(a) || !C.ok(b)) return this; const x = this.x, X0 = this.X(a[0]), Y0 = this.Y(a[1]), X1 = this.X(b[0]), Y1 = this.Y(b[1]), L = Math.hypot(X1 - X0, Y1 - Y0); if (L < .8 || L > 1e5) return this;
    const g = o.g || 2.4, h = Math.min(L * .6, o.h || 5 + g * 2.4), t = Math.atan2(Y1 - Y0, X1 - X0); x.strokeStyle = x.fillStyle = o.a === undefined ? this.col(o.c) : alfa(this.col(o.c), o.a); x.lineWidth = g; x.lineCap = 'butt'; x.setLineDash(o.d || []);
    x.beginPath(); x.moveTo(X0, Y0); x.lineTo(X1 - h * .8 * Math.cos(t), Y1 - h * .8 * Math.sin(t)); x.stroke(); x.setLineDash([]);
    x.beginPath(); x.moveTo(X1, Y1); x.lineTo(X1 - h * Math.cos(t - .42), Y1 - h * Math.sin(t - .42)); x.lineTo(X1 - h * Math.cos(t + .42), Y1 - h * Math.sin(t + .42)); x.fill(); if (o.l) this.txt(o.l, (X0 + X1) / 2 + (o.dx ?? 8), (Y0 + Y1) / 2 + (o.dy ?? -8), { it: 1, z: 17, c: o.lc || 'ink' }); return this;
  }
  /* flechas de sentido sobre una curva */
  sentido(P, o = {}) { const n = o.n || 3; for (let k = 0; k < n; k++) { const i = Math.floor((k + .5) / n * (P.length - 1)), a = P[i], b = P[Math.min(P.length - 1, i + 1)], X = this.X(a[0]), Y = this.Y(a[1]), t = Math.atan2(this.Y(b[1]) - Y, this.X(b[0]) - X), x = this.x; x.fillStyle = this.col(o.c); x.beginPath(); x.moveTo(X + 8 * Math.cos(t), Y + 8 * Math.sin(t)); x.lineTo(X + 8 * Math.cos(t + 2.4), Y + 8 * Math.sin(t + 2.4)); x.lineTo(X + 8 * Math.cos(t - 2.4), Y + 8 * Math.sin(t - 2.4)); x.fill(); } return this; }
  circulo(z, r, o) { return this.ruta(circ(z, r, 120), o); }
  /* pinta pixel a pixel */
  pixeles(fn, res = 3) {
    const w = Math.ceil(this.W / res), h = Math.ceil(this.H / res), cv = this.off || (this.off = document.createElement('canvas')); cv.width = w; cv.height = h; const g = cv.getContext('2d'), I = g.createImageData(w, h), D = I.data;
    for (let j = 0, k = 0; j < h; j++) for (let i = 0; i < w; i++, k += 4) fn(D, k, this.inv((i + .5) * res, (j + .5) * res));
    g.putImageData(I, 0, 0); this.x.imageSmoothingEnabled = true; this.x.drawImage(cv, 0, 0, w * res, h * res); return this;
  }
  fase(f, res) { const px = (D, k, z) => fasePix(D, k, f(z)); clearTimeout(this.fino); if (this.lento) { this.pixeles(px, this.d > 1 ? 1 : 1.25); this.lento = 0; return this; } if (!res) this.fino = setTimeout(() => { this.lento = 1; this.redraw && this.redraw(); }, 260); return this.pixeles(px, res || 3); }
  calor(u, a, b, res = 4) { return this.pixeles((D, k, z) => { const v = u(z); if (!Number.isFinite(v)) { D[k + 3] = 0; return; } const c = rampa((v - a) / (b - a)); D[k] = c[0]; D[k + 1] = c[1]; D[k + 2] = c[2]; D[k + 3] = 255; }, res); }
  /* curvas de nivel u(z)=L (marching squares) */
  niveles(u, L, o = {}) {
    const n = o.n || 70, { x0, x1, y0, y1 } = this.lim, m = Math.max(8, Math.round(n * this.H / this.W)), V = [], dx = (x1 - x0) / n, dy = (y1 - y0) / m, x = this.x;
    for (let j = 0; j <= m; j++) for (let i = 0; i <= n; i++) V.push(u([x0 + i * dx, y0 + j * dy]));
    x.strokeStyle = o.a === undefined ? this.col(o.c) : alfa(this.col(o.c), o.a); x.lineWidth = o.g || 1.5; x.setLineDash(o.d || []); const smax = o.salto || Infinity;
    for (const l of L) { x.beginPath(); for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) { const q = j * (n + 1) + i, a = V[q], b = V[q + 1], c = V[q + n + 2], d = V[q + n + 1]; if (!(Number.isFinite(a) && Number.isFinite(b) && Number.isFinite(c) && Number.isFinite(d))) continue; if (Math.max(a, b, c, d) - Math.min(a, b, c, d) > smax) continue; const P = [], X = x0 + i * dx, Y = y0 + j * dy; if ((a < l) !== (b < l)) P.push([X + dx * (l - a) / (b - a), Y]); if ((b < l) !== (c < l)) P.push([X + dx, Y + dy * (l - b) / (c - b)]); if ((d < l) !== (c < l)) P.push([X + dx * (l - d) / (c - d), Y + dy]); if ((a < l) !== (d < l)) P.push([X, Y + dy * (l - a) / (d - a)]); for (let k = 0; k + 1 < P.length; k += 2) { x.moveTo(this.X(P[k][0]), this.Y(P[k][1])); x.lineTo(this.X(P[k + 1][0]), this.Y(P[k + 1][1])); } } x.stroke(); }
    x.setLineDash([]); return this;
  }
  /* punto que se puede arrastrar */
  mano(k, z, o = {}) { this.man.push({ k, z, ...o }); const x = this.x, X = this.X(z[0]), Y = this.Y(z[1]); if (!o.mudo) { x.beginPath(); x.arc(X, Y, 14, 0, TAU); x.fillStyle = alfa(this.col(o.c || 'z'), this.act === k ? .38 : .2); x.fill(); if (this.act === k && document.activeElement === this.cv) { x.strokeStyle = this.col(o.c || 'z'); x.lineWidth = 1.5; x.stroke(); } } x.beginPath(); x.arc(X, Y, 6.5, 0, TAU); x.fillStyle = this.col(o.c || 'z'); x.fill(); x.strokeStyle = PAL.plot; x.lineWidth = 2; x.stroke(); if (o.l) this.et(z, o.l, { c: 'ink', dx: o.dx ?? 12, dy: o.dy ?? -11, h: o.h }); return this; }
  eventos() {
    const cv = this.cv, pos = e => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    const busca = (p, d) => { let b = null, m = d; for (const h of this.man) { const q = Math.hypot(this.X(h.z[0]) - p[0], this.Y(h.z[1]) - p[1]); if (q < m) { m = q; b = h; } } return b; };
    const red = v => { const q = this.s > 40 ? 1 : this.s > 8 ? .1 : this.s > .8 ? .05 : this.s / 40; const f = x => +(Math.round(x / q) * q).toFixed(6); return [f(v[0]), f(v[1])]; };
    let arr = null;
    cv.addEventListener('touchstart', e => { if (busca(pos(e.touches[0]), 30) || this.dib) e.preventDefault(); }, { passive: false });
    cv.addEventListener('pointerdown', e => { const p = pos(e), h = busca(p, e.pointerType === 'mouse' ? 22 : 32); if (h) { arr = h.k; this.act = h.k; cv.setPointerCapture(e.pointerId); cv.focus({ preventScroll: true }); this.redraw && this.redraw(); } else if (this.dib) { arr = '#'; cv.setPointerCapture(e.pointerId); this.dib(this.inv(...p), 0); } else if (this.clic) this.clic(red(this.inv(...p))); });
    cv.addEventListener('pointermove', e => { const p = pos(e), v = this.inv(...p); this.out.textContent = this.sy ? `${+v[0].toFixed(2)}, ${+v[1].toFixed(2)}` : `${+v[0].toFixed(2)} ${v[1] < 0 ? '−' : '+'} ${Math.abs(+v[1].toFixed(2))}i`; if (arr === '#') this.dib(v, 1); else if (arr !== null) this.mueve && this.mueve(arr, red(v)); else cv.style.cursor = busca(p, 22) ? 'grab' : (this.dib || this.clic) ? 'crosshair' : 'default'; });
    const fin = () => { if (arr === '#') this.dib([0, 0], 2); arr = null; }; cv.addEventListener('pointerup', fin); cv.addEventListener('pointercancel', fin); cv.addEventListener('pointerleave', () => { this.out.textContent = ''; });
    cv.addEventListener('keydown', e => { const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key]; if (!d || !this.man.length) return; const h = this.man.find(h => h.k === this.act) || this.man[0]; e.preventDefault(); this.act = h.k; const q = this.s > 8 ? .5 : this.s > .8 ? .1 : this.s / 20; this.mueve && this.mueve(h.k, [+(h.z[0] + d[0] * q).toFixed(6), +(h.z[1] + d[1] * q).toFixed(6)]); });
  }
}
