'use strict';
/* ============================================================
   app.js — capítulos, ejemplos paso a paso, laboratorios,
   preguntas, prácticas, examen y navegación
   ============================================================ */
/* CURSO (opcional, en otro archivo) cambia título, partes, inicio y páginas extra: así dos páginas usan este mismo motor */
const CU = typeof CURSO === 'undefined' ? {} : CURSO, TITULO = CU.titulo || 'Análisis complejo', CLAVE = CU.clave || 'analisis-complejo';
const CAPS = [], LABS = {}, GEN = {}, ERRATAS = [];
const CAP = o => CAPS.push(o), LAB = (id, o) => { LABS[id] = o; };
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ---------- matemáticas ---------- */
const MAC = { '\\cz': '\\htmlClass{mz}{#1}', '\\cw': '\\htmlClass{mw}{#1}', '\\cg': '\\htmlClass{mg}{#1}', '\\Res': '\\operatorname*{Res}', '\\Ln': '\\operatorname{Ln}', '\\Arg': '\\operatorname{Arg}', '\\C': '\\mathbb{C}', '\\R': '\\mathbb{R}', '\\dd': '\\,d', '\\pv': '\\operatorname{pr.v.}' };
const KC = new Map(); const KERR = [];
function K(t, D) {
  const k = (D ? '1' : '0') + t; let h = KC.get(k); if (h) return h;
  try { h = katex.renderToString(t, { displayMode: D, throwOnError: true, strict: false, trust: true, macros: { ...MAC } }); } catch (e) { KERR.push(t + ' → ' + e.message); h = `<code>${esc(t)}</code>`; }
  if (KC.size > 4000) KC.clear(); KC.set(k, h); return h;
}
const RM = /\$\$([\s\S]+?)\$\$|\$([^$]+?)\$/g;
const M = s => String(s).replace(RM, (_, a, b) => a !== undefined ? `<div class="dm">${K(a, true)}</div>` : K(b, false));
/* convierte texto con $...$ y etiquetas x-* en la página final */
function construir(html, cap) {
  const T = []; const h = html.replace(RM, (_, a, b) => { T.push(a !== undefined ? `<div class="dm">${K(a, true)}</div>` : K(b, false)); return `\u0001${T.length - 1}\u0002`; });
  const d = document.createElement('div'); d.innerHTML = h;
  const sl = s => s ? `<span class="dia">Diapositiva${/[-,–y]/.test(s) ? 's' : ''} ${s}</span>` : '';
  $$('x-ej', d).forEach(e => { const p = $$(':scope>x-p', e), r = $(':scope>x-r', e); p.forEach(x => x.remove()); r && r.remove(); const n = document.createElement('section'); n.className = 'ej'; n.innerHTML = `<h3>${e.getAttribute('t')}</h3>${sl(e.getAttribute('s'))}<div class="en">${e.innerHTML}</div><ol>${p.map(x => `<li>${x.innerHTML}</li>`).join('')}</ol>${r ? `<div class="res">${r.innerHTML}</div>` : ''}<div class="pasos"><button type="button" class="b" data-a="sig">Siguiente paso</button><button type="button" class="b sec" data-a="todo">Ver todo</button></div>`; e.replaceWith(n); });
  $$('x-si', d).forEach(e => { const n = document.createElement('details'); n.className = 'si'; n.innerHTML = `<summary>${e.getAttribute('q')}</summary><div>${e.innerHTML}</div>`; e.replaceWith(n); });
  $$('x-ojo', d).forEach(e => { const n = document.createElement('aside'); n.className = 'ojo'; n.innerHTML = `<b>Ojo con ${e.hasAttribute('c') ? e.getAttribute('c') : 'la diapositiva ' + e.getAttribute('s')}</b><div>${e.innerHTML}</div>`; e.replaceWith(n); });
  $$('x-idea', d).forEach(e => { const n = document.createElement('div'); n.className = 'idea'; n.innerHTML = e.innerHTML; e.replaceWith(n); });
  $$('x-def', d).forEach(e => { const n = document.createElement('div'); n.className = 'def'; n.innerHTML = `<b>${e.getAttribute('t')}</b>${sl(e.getAttribute('s'))}<div>${e.innerHTML}</div>`; e.replaceWith(n); });
  $$('x-mal', d).forEach(e => { const n = document.createElement('div'); n.className = 'mal'; n.innerHTML = `<div class="no"><b>Mal</b> ${e.getAttribute('m')}</div><div class="bi"><b>Bien</b> ${e.getAttribute('b')}</div><p>${e.innerHTML}</p>`; e.replaceWith(n); });
  $$('table', d).forEach(t => { const w = document.createElement('div'); w.className = 'scroll'; t.replaceWith(w); w.append(t); });
  $$('x-lab', d).forEach(e => { const n = document.createElement('section'); n.className = 'lab'; n.id = e.id; n.dataset.lab = e.id; e.replaceWith(n); });
  $$('x-gen', d).forEach(e => { const n = document.createElement('section'); n.className = 'gen'; n.dataset.gen = e.getAttribute('ids'); e.replaceWith(n); });
  const w = document.createTreeWalker(d, NodeFilter.SHOW_TEXT), L = []; while (w.nextNode()) if (w.currentNode.data.includes('\u0001')) L.push(w.currentNode);
  for (const t of L) { const f = document.createElement('template'); f.innerHTML = esc(t.data).replace(/\u0001(\d+)\u0002/g, (_, i) => T[+i]); t.replaceWith(f.content); }
  return d;
}

/* ---------- memoria (sólo en este navegador) ---------- */
const MEM = { prog: {}, modo: 'leer', labs: {} };
try { Object.assign(MEM, JSON.parse(localStorage.getItem(CLAVE) || '{}')); } catch { }
const guarda = () => { try { localStorage.setItem(CLAVE, JSON.stringify(MEM)); } catch { } };

/* ---------- laboratorio ---------- */
let LID = 0;
class Lab {
  constructor(host, id, o, key) {
    const D = this.D = { ...LABS[id], ...o, p: { ...LABS[id].p } }; this.key = key; this.host = host; this.mem = {}; this.p = {}; this.vivo = true;
    const v0 = this.v0 = {}; for (const k in D.p) v0[k] = o.v && k in o.v ? o.v[k] : D.p[k].v;
    if (o.rango) for (const k in o.rango) D.p[k] = { ...D.p[k], ...o.rango[k] };
    const oculta = o.oculta || []; Object.assign(this.p, structuredClone(v0), MEM.labs[key] || {});
    const uid = 'L' + (++LID);
    host.innerHTML = `<div class="in"><h3>${M(D.t)}</h3>${D.d ? `<p class="ld">${M(D.d)}</p>` : ''}<div class="cuerpo">${D.ancho === 2 ? '<div class="izq">' : ''}<div class="gr g${D.g.length}"></div>${D.ancho === 2 ? '<div class="anch" aria-live="polite"></div></div>' : ''}<div class="lado"><div class="ctl"></div><div class="lee" aria-live="polite"></div></div></div>${D.ancho && D.ancho !== 2 ? '<div class="anch" aria-live="polite"></div>' : ''}${D.pre ? `<div class="chips"><b>Prueba con</b>${D.pre.map((x, i) => `<button type="button" class="chip" data-i="${i}">${M(x[0])}</button>`).join('')}</div>` : ''}${D.retos ? `<div class="retos"><b>¿Y si lo muevo?</b><ul>${D.retos.map((x, i) => `<li>${x[1] ? `<button type="button" class="b sec" data-r="${i}">Hazlo</button>` : ''}<span>${M(x[0])}</span></li>`).join('')}</ul></div>` : ''}</div>`;
    const gr = $('.gr', host), ctl = $('.ctl', host); this.lee = $('.lee', host);
    this.g = {}; for (const q of D.g) { const P = this.g[q.id] = new Plot(gr, { ...q, ...(o.g_ && o.g_[q.id]), t: q.t }); P.redraw = () => this.pinta(); P.mueve = (k, v) => this.mueve(k, v); if (D.clic) P.clic = v => { D.clic(v, this.p, q.id, this); this.sinc(); this.pinta(); }; if (D.dib && D.dib[0] === q.id) P.dib = (v, e) => { D.dib[1](v, e, this.p, this); this.sinc(); this.pinta(); }; }
    this.set = {};
    for (const k in D.p) {
      const q = D.p[k]; if (oculta.includes(k) || q.t === 'h') continue; const e = document.createElement('div'); e.className = 'c c-' + q.t; const I = `${uid}-${k}`, l = M(q.l || k); let put;
      const camb = () => { this.chk && this.chk(); this.save(); this.pinta(); };
      if (q.t === 'r') { e.innerHTML = `<label for="${I}">${l}</label><input id="${I}" type="range" min="${q.min}" max="${q.max}" step="${q.step || 'any'}"><input type="number" inputmode="decimal" step="${q.step || 'any'}" aria-label="valor">`; const [a, b] = $$('input', e); put = v => { a.value = v; if (document.activeElement !== b) b.value = +(+v).toFixed(4); }; a.oninput = () => { this.p[k] = +a.value; put(this.p[k]); camb(); }; b.oninput = () => { if (b.value !== '' && Number.isFinite(+b.value)) { this.p[k] = q.duro ? Math.min(q.max, Math.max(q.min, +b.value)) : +b.value; a.value = this.p[k]; camb(); } }; }
      if (q.t === 'c') { e.innerHTML = `<label for="${I}">${l}</label><span class="cc"><input id="${I}" type="number" inputmode="decimal" step="0.1" aria-label="parte real"><i>+</i><input type="number" inputmode="decimal" step="0.1" aria-label="parte imaginaria"><i>i</i></span>`; const [a, b] = $$('input', e); put = v => { if (document.activeElement !== a) a.value = +(+v[0]).toFixed(3); if (document.activeElement !== b) b.value = +(+v[1]).toFixed(3); }; const f = () => { if (a.value !== '' && b.value !== '') { this.p[k] = [+a.value, +b.value]; camb(); } }; a.oninput = b.oninput = f; }
      if (q.t === 's') { e.innerHTML = q.o.length <= 4 && !q.lista ? `<span class="et">${l}</span><span class="seg" role="group">${q.o.map(x => `<button type="button" data-v="${esc(x[0])}">${M(x[1])}</button>`).join('')}</span>` : `<label for="${I}">${l}</label><select id="${I}">${q.o.map(x => `<option value="${esc(x[0])}">${esc(x[1])}</option>`).join('')}</select>`; const s = $('select', e); if (s) { put = v => { s.value = v; }; s.onchange = () => { this.p[k] = s.value; camb(); }; } else { put = v => $$('button', e).forEach(b => b.setAttribute('aria-pressed', b.dataset.v === String(v))); e.onclick = x => { const b = x.target.closest('button'); if (b) { this.p[k] = b.dataset.v; put(this.p[k]); camb(); } }; } }
      if (q.t === 'b') { e.innerHTML = `<label for="${I}"><input id="${I}" type="checkbox">${l}</label>`; const a = $('input', e); put = v => { a.checked = !!v; }; a.onchange = () => { this.p[k] = a.checked; camb(); }; }
      if (q.t === 'f') { e.innerHTML = `<label for="${I}">${l}</label><input id="${I}" type="text" autocomplete="off" autocapitalize="off" spellcheck="false"><span class="err" role="status"></span>`; const a = $('input', e), er = $('.err', e); put = v => { if (document.activeElement !== a) a.value = v; er.textContent = this.err && this.err[k] || ''; }; a.oninput = () => { this.p[k] = a.value; this.lee_(k); er.textContent = this.err[k] || ''; if (!this.err[k]) camb(); }; }
      if (q.t === 'tx') { e.innerHTML = `<label for="${I}">${l}</label><input id="${I}" type="text" autocomplete="off" autocapitalize="off" spellcheck="false">`; const a = $('input', e); put = v => { if (document.activeElement !== a) a.value = v; }; a.oninput = () => { this.p[k] = a.value; camb(); }; }
      if (q.t === 'x') { e.innerHTML = `<button type="button" class="b">${l}</button>`; $('button', e).onclick = () => { q.f(this.p, this); this.sinc(); this.save(); this.pinta(); }; put = () => { }; }
      if (q.si) e.dataset.si = 1; this.set[k] = [put, e, q]; ctl.append(e);
    }
    const rb = document.createElement('button'); rb.type = 'button'; rb.className = 'b sec re'; rb.textContent = 'Restablecer'; rb.onclick = () => this.pon({}, true); ctl.append(rb);
    host.addEventListener('click', x => { const c = x.target.closest('[data-i]'), r = x.target.closest('[data-r]'); if (c) this.pon(D.pre[+c.dataset.i][1]); if (r) { this.pon(D.retos[+r.dataset.r][1]); $('.gr', host).scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } });
    this.F = {}; this.err = {}; for (const k in D.p) if (D.p[k].t === 'f') this.lee_(k); this.sinc(); this.pinta();
  }
  lee_(k) { try { const r = leer(this.p[k]); this.F[k] = r; delete this.err[k]; } catch (e) { this.err[k] = e.message; if (!this.F[k]) this.F[k] = leer('z'); } }
  pon(v, todo) { if (todo) { this.p = structuredClone(this.v0); this.mem = {}; for (const P of Object.values(this.g)) { P.s = P.s0; P.sy = P.sy0; } } Object.assign(this.p, structuredClone(v)); for (const k in this.D.p) if (this.D.p[k].t === 'f') this.lee_(k); for (const k in v) if (k === '_s') for (const P of Object.values(this.g)) P.s = v._s; this.D.alPoner && this.D.alPoner(this.p, this); this.sinc(); this.save(); this.pinta(); }
  mueve(k, v) { if (k in this.p && !(this.D.mueve && this.D.mueve[k])) this.p[k] = v; else if (typeof this.D.mueve === 'function') this.D.mueve(k, v, this.p, this); else if (this.D.mueve && this.D.mueve[k]) this.D.mueve[k](v, this.p, this); this.sinc(); this.save(); this.pinta(); }
  sinc() { for (const k in this.set) { const [f, e, q] = this.set[k]; f(this.p[k]); if (q.si) e.hidden = !q.si(this.p); } }
  chk() { for (const k in this.set) { const [, e, q] = this.set[k]; if (q.si) e.hidden = !q.si(this.p); } }
  save() { MEM.labs[this.key] = this.p; clearTimeout(this.ts); this.ts = setTimeout(guarda, 400); }
  pinta() { if (this.pend) return; this.pend = true; requestAnimationFrame(() => { this.pend = false; if (this.vivo) this.ya(); }); }
  ya() { for (const P of Object.values(this.g)) P.limpia(); let r; try { r = this.D.run(this.p, this.g, this.F, this); } catch (e) { console.error(this.key, e); r = 'Con esos valores el cálculo no se puede hacer. Pulsa Restablecer.'; } if (r && r.a !== undefined) { $('.anch', this.host).innerHTML = M(r.a); r = r.l; } if (typeof r === 'string') this.lee.innerHTML = M(r); }
  fin() { this.vivo = false; for (const P of Object.values(this.g)) P.ro.disconnect(); this.D.fin && this.D.fin(this); }
}
let VIVOS = [];
/* fila de lectura: etiqueta + valor */
const fila = (...r) => `<dl>${r.filter(Boolean).map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>`;
const si = (ok, t) => `<p class="ver ${ok ? 'ok' : 'ko'}">${t}</p>`;

/* ---------- preguntas de opción múltiple ---------- */
const baraja = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0;[a[i], a[j]] = [a[j], a[i]]; } return a; };
function quiz(host, qs, alResp) {
  host.innerHTML = qs.map((q, i) => `<fieldset data-q="${i}"><legend>${M(q.q)}</legend>${baraja(q.o.map((t, k) => [t, k])).map(([t, k]) => `<button type="button" data-k="${k}">${M(t)}</button>`).join('')}<div class="exp" role="status"></div></fieldset>`).join('');
  host.onclick = e => { const b = e.target.closest('button[data-k]'); if (!b) return; const f = b.closest('fieldset'), i = +f.dataset.q, q = qs[i]; if (f.dataset.ok) return; const ok = +b.dataset.k === q.c; b.classList.add(ok ? 'ok' : 'ko'); b.disabled = !ok; const pri = !f.dataset.t; f.dataset.t = 1; $('.exp', f).innerHTML = ok ? `<b>Correcto.</b> ${M(q.e)}` : `<b>No es esa.</b> ${q.p ? M(q.p) : 'Vuelve a pensarlo y prueba otra opción.'}`; if (ok) f.dataset.ok = 1; alResp && alResp(i, ok, pri); };
}
/* ---------- práctica infinita ---------- */
/* limpia signos dobles y unos que sobran: 3+-2 → 3-2, 1z → z */
const pule = s => s.replace(/\+-/g, '-').replace(/--/g, '+').replace(/(^|[-+({=$])1(?=(z|x|y|i)(?![a-z])|\\pi)/g, '$1');
function practica(host) {
  const ids = host.dataset.gen.split(',').map(s => s.trim()); let ok = 0, tot = 0, cur; const uid = 'G' + (++LID);
  host.innerHTML = `<h3>Practica sin parar</h3><p class="ld">Cada ejercicio cambia los números. Responde con números o con expresiones como <code>2pi i</code>, <code>-1/3</code>, <code>sqrt(2)</code>, <code>e^(-pi/2)</code> o <code>3-2i</code>.</p><div class="pq"></div><form><label for="${uid}">Tu respuesta</label><input id="${uid}" type="text" autocomplete="off" autocapitalize="off" spellcheck="false"><button class="b">Comprobar</button><button type="button" class="b sec" data-a="sol">Ver solución</button><button type="button" class="b sec" data-a="otro">Otro ejercicio</button></form><div class="pr" role="status"></div><p class="mar"></p>`;
  const inp = $('input', host), pr = $('.pr', host), mar = $('.mar', host); let hecho;
  const nuevo = () => { cur = GEN[ids[Math.random() * ids.length | 0]](); cur.q = pule(cur.q); cur.s = pule(cur.s); hecho = false; $('.pq', host).innerHTML = M(cur.q); inp.value = ''; pr.innerHTML = ''; };
  const sol = () => `<div class="sol">${M(cur.s)}</div>`;
  $('form', host).onsubmit = e => { e.preventDefault(); let v; try { v = leer(inp.value).f([0, 0]); } catch (x) { pr.innerHTML = `<p class="ver ko">${esc(x.message)}</p>`; return; } const t = Array.isArray(cur.v) ? cur.v : [cur.v, 0], bien = C.abs(C.sub(v, t)) <= 0.012 * Math.max(1, C.abs(t)); if (!hecho) { tot++; if (bien) ok++; hecho = true; mar.textContent = `Llevas ${ok} de ${tot} a la primera.`; } pr.innerHTML = bien ? si(true, 'Correcto.') + sol() : si(false, `Escribiste ${K(cn(v))}, y no es eso. Revisa e inténtalo otra vez, o mira la solución.`); };
  host.addEventListener('click', e => { const a = e.target.dataset.a; if (a === 'otro') { nuevo(); } if (a === 'sol') { if (!hecho) { hecho = true; tot++; mar.textContent = `Llevas ${ok} de ${tot} a la primera.`; } pr.innerHTML = sol(); } }); nuevo();
}
const azar = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), azarN = (a, b) => { let v; do v = azar(a, b); while (!v); return v; }, elige = a => a[Math.random() * a.length | 0];
const sg = x => x < 0 ? `-${Math.abs(x)}` : `+${x}`;

/* ---------- páginas ---------- */
const PARTES = CU.partes || [['Antes de empezar', 'Lo que necesitas saber de números complejos y para qué sirve todo esto'], ['Funciones y derivadas', 'Qué es una función compleja, cuándo se puede derivar y las funciones elementales'], ['Integración compleja', 'Integrar por un camino, y los teoremas de Cauchy que te ahorran el trabajo'], ['Series de potencias', 'Escribir funciones como sumas infinitas, y saber dónde esas sumas funcionan'], ['Laurent y residuos', 'Qué pasa junto a un punto malo y cómo sacarle provecho para integrar'], ['Mapeo conforme', 'Funciones que deforman el plano sin romper los ángulos'], ['Teoría del potencial', 'Voltajes y campos eléctricos resueltos con funciones complejas'], ['Los cuadernos de Julia', 'Cómo dibuja el profesor el mapeo conforme y los campos, línea por línea']];
function cabeza(cv, f, s, c = [0, 0]) { const P = { W: cv.clientWidth, H: cv.clientHeight }; if (!P.W) return; const r = 1.6, w = Math.ceil(P.W / r), h = Math.ceil(P.H / r); cv.width = w; cv.height = h; const g = cv.getContext('2d'), I = g.createImageData(w, h), k0 = 2 * s / h; for (let j = 0, k = 0; j < h; j++) for (let i = 0; i < w; i++, k += 4) fasePix(I.data, k, f([c[0] + (i - w * .62) * k0, c[1] - (j - h / 2) * k0])); g.putImageData(I, 0, 0); }
let RH = null;
function limpiarPag() { VIVOS.forEach(l => l.fin()); VIVOS = []; RH && RH.disconnect(); RH = null; PORT = null; }
let PORT = null;
function verCap(c) {
  const i = CAPS.indexOf(c), m = $('main'), F = leer(c.fase[0]).f;
  m.className = 'cap'; m.innerHTML = `<header class="cab"><canvas aria-hidden="true"></canvas><div class="tit"><p>${CU.unidad || 'Capítulo'} ${i + 1} · ${PARTES[c.parte][0]}</p><h1>${M(c.t)}</h1><p>${M(c.sub)}</p></div><p class="pie">El fondo es el retrato de $f$. Color: el ángulo de $f(z)$. Diapositivas ${c.dia}</p></header><nav class="scroll sec" aria-label="Secciones"></nav><article></article>`.replace(/<p class="pie">.*?<\/p>/, () => `<p class="pie">${M(`Fondo: retrato de fase de $f(z)=${leer(c.fase[0]).tex}$${c.dia ? `. Diapositivas ${c.dia}` : c.cu ? `. ${c.cu}` : ''}`)}${CU.titulo ? '' : ' · <a href="#derivada">¿Qué significan los colores?</a>'}</p>`);
  const cv = $('.cab canvas'); PORT = () => cabeza(cv, F, c.fase[1], c.fase[2]); RH = new ResizeObserver(PORT); RH.observe(cv);
  const d = construir(c.h, c), a = $('article'); a.append(...d.childNodes);
  if (c.quiz) { const s = document.createElement('section'); s.className = 'quiz'; s.innerHTML = '<h2>Comprueba si lo entendiste</h2><p class="ld"></p><div></div>'; a.append(s); const pg = MEM.prog[i] || (MEM.prog[i] = {}); const est = () => { $('.ld', s).textContent = pg.q ? `Ya respondiste bien ${Object.keys(pg.q).length} de ${c.quiz.length} preguntas.` : `${c.quiz.length} preguntas. Si fallas, te digo por qué y puedes intentar de nuevo.`; }; est(); quiz($('div', s), c.quiz, (k, ok) => { if (ok) { (pg.q || (pg.q = {}))[k] = 1; est(); guarda(); } }); }
  const p = CAPS[i - 1], n = CAPS[i + 1]; const f = document.createElement('nav'); f.className = 'otros'; f.innerHTML = (p ? `<a href="#${p.id}"><span>Anterior</span>${M(p.t)}</a>` : '<span></span>') + (n ? `<a href="#${n.id}"><span>Siguiente</span>${M(n.t)}</a>` : '<a href="#examen"><span>Siguiente</span>Examen de todo el curso</a>'); a.append(f);
  const hs = $$('article h2'); $('.sec').innerHTML = hs.map((h, k) => { h.id = 's' + k; return `<button type="button" data-s="s${k}">${h.innerHTML}</button>`; }).join('');
  aplicaModo(); $$('.gen').forEach(practica);
  $$('.lab').forEach((e, k) => { const o = (c.labs || {})[e.dataset.lab]; if (!o || !LABS[o.k]) { e.textContent = 'Falta el laboratorio ' + e.dataset.lab; console.error('lab', c.id, e.dataset.lab); return; } VIVOS.push(new Lab(e, o.k, o, c.id + '/' + e.dataset.lab)); });
  document.title = TITULO; (MEM.prog[i] || (MEM.prog[i] = {})).v = 1; MEM.ult = c.id; guarda();
}
function aplicaModo() { const in_ = MEM.modo === 'intentar'; document.body.classList.toggle('intentar', in_); $$('.modo button').forEach(b => b.setAttribute('aria-pressed', b.dataset.m === MEM.modo)); $$('.ej').forEach(e => { const L = $$(':scope>ol>li', e); L.forEach((l, k) => l.hidden = in_); const r = $(':scope>.res', e); if (r) r.hidden = in_; $('.pasos', e).hidden = !in_; }); $$('details.si').forEach(d => d.open = false); }
function verInicio() {
  if (CU.inicio) { CU.inicio($('main')); document.title = TITULO; return; }
  const m = $('main'); m.className = 'ini'; const visto = CAPS.filter((c, i) => (MEM.prog[i] || {}).q).length;
  m.innerHTML = `<section class="hero"><div class="lienzo"></div><div class="htx"><h1>Análisis complejo, desde cero</h1><p>${M('Arrastra los puntos: los blancos son ceros, los negros son polos. El color de cada punto $z$ es el ángulo de $f(z)$, y las bandas marcan su tamaño.')}</p><output></output></div></section>
  <section class="uso"><h2>Cómo estudiar con esto</h2><ol><li><b>Lee la explicación.</b> Cada capítulo empieza con la idea en palabras normales y después pone la fórmula.</li><li><b>Mueve el laboratorio.</b> Todo se puede arrastrar o cambiar: los números, la función, el camino. Los resultados se calculan de verdad.</li><li><b>Haz los ejemplos.</b> Están los de tus diapositivas, paso a paso. En el modo «Intentar primero» los pasos salen de uno en uno.</li><li><b>Responde los «¿qué pasa si…?»</b> Son las preguntas que obligan a entender en vez de memorizar.</li></ol>${MEM.ult ? `<a class="b" href="#${MEM.ult}">Seguir donde ibas</a>` : `<a class="b" href="#${CAPS[0].id}">Empezar por el capítulo 1</a>`}</section>
  ${PARTES.map((p, k) => { const L = CAPS.map((c, i) => [c, i]).filter(([c]) => c.parte === k); return L.length ? `<section class="parte"><div><h2>${p[0]}</h2><p>${p[1]}</p></div><ul>${L.map(([c, i]) => { const q = Object.keys((MEM.prog[i] || {}).q || {}).length; return `<li><a href="#${c.id}"><canvas data-f="${i}" aria-hidden="true"></canvas><span><b>${i + 1}. ${M(c.t)}</b>${M(c.sub)}<small>${q && c.quiz ? `${q} de ${c.quiz.length} preguntas bien` : c.dia ? `Diapositivas ${c.dia}` : c.cu || ''}</small></span></a></li>`; }).join('')}</ul></section>` : ''; }).join('')}
  <section class="parte ext"><div><h2>Para repasar</h2><p>Antes del examen</p></div><ul><li><a href="#formulas"><span><b>Formulario</b>Todas las fórmulas en una página, con cuándo se usa cada una</span></a></li><li><a href="#examen"><span><b>Examen</b>Quince preguntas al azar de todos los capítulos</span></a></li><li><a href="#erratas"><span><b>Erratas de las diapositivas y los cuadernos</b>Lugares donde el PDF tiene un error de signo, de número o de concepto</span></a></li><li><a href="#libre"><span><b>Laboratorio libre</b>Escribe cualquier función y mírala por todos lados</span></a></li></ul></section>`;
  $$('canvas[data-f]').forEach(cv => { const c = CAPS[+cv.dataset.f]; cabezaMini(cv, leer(c.fase[0]).f, c.fase[1], c.fase[2]); }); hero($('.lienzo'), $('.htx output')); document.title = 'Análisis complejo';
}
function cabezaMini(cv, f, s, c = [0, 0]) { const n = 88; cv.width = cv.height = n; const g = cv.getContext('2d'), I = g.createImageData(n, n); for (let j = 0, k = 0; j < n; j++) for (let i = 0; i < n; i++, k += 4) fasePix(I.data, k, f([c[0] + (i - n / 2) * 2 * s / n, c[1] - (j - n / 2) * 2 * s / n])); g.putImageData(I, 0, 0); }
function hero(host, out) {
  const P = new Plot(host, { t: '', alt: 'Retrato de fase con ceros y polos que se pueden arrastrar', s: 4, ar: .5, zoom: 0, ima: 1 }); const pt = { a: [-1.6, .5], b: [1.2, 1.1], c: [.3, -1.0], d: [2.6, -.4] };
  const f = z => C.div(C.mul(C.sub(z, pt.a), C.sub(z, pt.b)), C.mul(C.sub(z, pt.c), C.sub(z, pt.d)));
  P.fig.querySelector('figcaption').remove(); P.size = function () { const d = Math.min(2, devicePixelRatio || 1); this.W = this.cv.clientWidth || 320; this.H = Math.round(Math.min(this.W * .95, Math.max(300, innerHeight * .56))); this.d = d; this.s = this.W > 700 ? 4.4 : 3; this.cv.style.height = this.H + 'px'; this.cv.width = this.W * d; this.cv.height = this.H * d; };
  const pinta = () => { P.limpia(); P.fase(f); for (const [k, neg] of [['a', 0], ['b', 0], ['c', 1], ['d', 1]]) { P.man.push({ k, z: pt[k] }); const x = P.x, X = P.X(pt[k][0]), Y = P.Y(pt[k][1]); x.beginPath(); x.arc(X, Y, 11, 0, TAU); x.fillStyle = neg ? '#000' : '#fff'; x.fill(); x.lineWidth = 3; x.strokeStyle = neg ? '#fff' : '#000'; x.stroke(); } out.innerHTML = K(`f(z)=\\frac{(z${sgc(pt.a)})(z${sgc(pt.b)})}{(z${sgc(pt.c)})(z${sgc(pt.d)})}`, false); };
  const sgc = z => { const s = cn([-z[0], -z[1]], 2); return s[0] === '-' ? s : '+' + s; };
  P.redraw = pinta; P.mueve = (k, v) => { const L = P.lim; pt[k] = [Math.max(L.x0 + .1, Math.min(L.x1 - .1, v[0])), Math.max(L.y0 + .1, Math.min(L.y1 - .1, v[1]))]; pinta(); }; pinta(); VIVOS.push({ fin: () => P.ro.disconnect() });
}
function verExamen() {
  const m = $('main'); m.className = 'cap simple'; const todas = CAPS.flatMap((c, i) => (c.quiz || []).map(q => ({ ...q, cap: i }))), qs = baraja(todas).slice(0, 15); let ok = 0, n = 0;
  m.innerHTML = `<article><h1>Examen</h1><p>Quince preguntas al azar de ${todas.length}. Cuenta sólo tu primer intento. Al final te digo qué capítulos repasar.</p><p class="nota"></p><section class="quiz"><div></div></section><div class="fin"></div><p><button type="button" class="b" id="otroex">Examen nuevo</button></p></article>`;
  const mal = new Set(), nota = $('.nota'); nota.textContent = 'Respondidas: 0 de 15'; quiz($('.quiz div'), qs, (i, b, pri) => { if (!pri) return; n++; if (b) ok++; else mal.add(qs[i].cap); nota.textContent = `Respondidas: ${n} de 15. Bien a la primera: ${ok}`; if (n === 15) $('.fin').innerHTML = `<div class="idea">Sacaste ${ok} de 15${mal.size ? '' : '. No fallaste ninguna'}</div>` + (mal.size ? `<p>Repasa: ${[...mal].sort((a, b) => a - b).map(k => `<a href="#${CAPS[k].id}">${k + 1}. ${M(CAPS[k].t)}</a>`).join(', ')}.</p>` : ''); }); $('#otroex').onclick = () => { verExamen(); scrollTo(0, 0); };
}
function verTexto(h, labs) { const m = $('main'); m.className = 'cap simple'; m.innerHTML = '<article></article>'; $('article').append(...construir(h).childNodes); $$('.lab').forEach(e => VIVOS.push(new Lab(e, labs[e.dataset.lab].k, labs[e.dataset.lab], 'libre/' + e.dataset.lab))); aplicaModo(); }
function verErratas() { verTexto(`<h1>Erratas</h1><p>Mientras preparaba el curso revisé los cálculos del PDF y ejecuté los cuadernos de Julia. En estos lugares el resultado, el razonamiento o el código no es correcto, o se presta a confusión. Vale la pena confirmarlos con tu profesor.</p>` + ERRATAS.map(e => `<x-ojo ${e[0]}>${e[1]}</x-ojo>`).join('')); }
function ruta() {
  const h = decodeURIComponent(location.hash.slice(1)); if (/^s\d+$/.test(h)) return; limpiarPag(); $('#menu').hidden = true; $('#bmenu').setAttribute('aria-expanded', false); const c = CAPS.find(c => c.id === h);
  if (c) verCap(c); else if (CU.rutas && CU.rutas[h]) CU.rutas[h](); else if (h === 'examen') verExamen(); else if (h === 'erratas') verErratas(); else if (h === 'formulas') verTexto(FORMULAS); else if (h === 'libre') verTexto(LIBRE.h, LIBRE.labs); else verInicio();
  $$('.modo button').forEach(b => b.setAttribute('aria-pressed', b.dataset.m === MEM.modo)); scrollTo(0, 0); $$('#menu a').forEach(a => a.setAttribute('aria-current', a.getAttribute('href') === '#' + h ? 'page' : 'false'));
}
function arranca() {
  for (const c of CAPS) for (const m of c.h.matchAll(/<x-ojo ([sc]="[^"]+")>([\s\S]*?)<\/x-ojo>/g)) ERRATAS.push([m[1], m[2]]);
  leerPaleta(); $('#menu').innerHTML = `<div class="in"><a href="#inicio">Inicio</a>${PARTES.map((p, k) => `<div><b>${p[0]}</b>${CAPS.map((c, i) => c.parte === k ? `<a href="#${c.id}">${i + 1}. ${M(c.t)}</a>` : '').join('')}</div>`).join('')}<div><b>${CU.extraT || 'Para repasar'}</b>${(CU.extras || [['formulas', 'Formulario'], ['examen', 'Examen'], ['erratas', 'Erratas del PDF'], ['libre', 'Laboratorio libre']]).map(x => `<a href="#${x[0]}">${x[1]}</a>`).join('')}</div></div>`;
  $('#bmenu').onclick = () => { const m = $('#menu'); m.hidden = !m.hidden; $('#bmenu').setAttribute('aria-expanded', !m.hidden); };
  document.addEventListener('click', e => {
    const a = e.target.closest('#menu a'); if (a) $('#menu').hidden = true;
    const s = e.target.closest('[data-s]'); if (s) document.getElementById(s.dataset.s).scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
    const mo = e.target.closest('.modo button'); if (mo) { MEM.modo = mo.dataset.m; guarda(); aplicaModo(); }
    const b = e.target.closest('.pasos button'); if (b) { const j = b.closest('.ej'), L = $$(':scope>ol>li', j), r = $(':scope>.res', j); if (b.dataset.a === 'todo') { L.forEach(l => l.hidden = false); if (r) r.hidden = false; } else { const n = L.find(l => l.hidden); if (n) n.hidden = false; if (!L.some(l => l.hidden) && r) r.hidden = false; } if (!L.some(l => l.hidden)) $('.pasos', j).hidden = true; }
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') $('#menu').hidden = true; });
  const tema = () => { leerPaleta(); VIVOS.forEach(l => l.pinta && l.pinta()); }; new MutationObserver(tema).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] }); matchMedia('(prefers-color-scheme:dark)').addEventListener('change', tema);
  addEventListener('hashchange', ruta); ruta(); document.fonts.load('italic 16px KaTeX_Math').then(() => VIVOS.forEach(l => l.pinta && l.pinta())).catch(() => { });
  const H = self.claude && self.claude.hot; if (H && H.snapshot) { H.snapshot(() => ({ y: scrollY, labs: MEM.labs })); H.ready && H.ready(d => { if (d && d.y) setTimeout(() => scrollTo(0, d.y), 300); }); }
}
