import React, { useState, useRef, useEffect } from "react";
import { createRoot } from "react-dom/client";
import {
  Search,
  Heart,
  UserRound,
  ShoppingBag,
  Truck,
  ArrowRight,
  ArrowLeft,
  ChevronDown,
  X,
  Menu,
  Plus,
  Minus,
  Trash2,
  Package,
  SlidersHorizontal,
  RotateCcw,
  Wallet,
  ChevronRight,
  Flower2,
  CheckCircle2,
} from "lucide-react";
import { products, variants, statuses, shipping } from "../catalog.js";
import "./style.css";

import { portfolioApi, sampleCustomer } from "./portfolio.js";
const showcase = import.meta.env.MODE === "portfolio";
const newRequest = () =>
  Array.from(crypto.getRandomValues(new Uint8Array(20)), (byte) =>
    byte.toString(16).padStart(2, "0"),
  ).join("");
const money = (n) =>
  (n / 100).toLocaleString("es-ES", { style: "currency", currency: "EUR" });
const clean = (s) =>
  s
    .normalize("NFD")
    .replace(/\p{Diacritic}|['’]/gu, "")
    .toLowerCase();
const matches = (p, q) =>
  clean(
    [p.brand, p.name, p.family, p.notes, p.type, p.gender].join(" "),
  ).includes(clean(q.trim()));
const brands = [...new Set(products.map((p) => p.brand))].sort();
const genders = ["Mujer", "Hombre", "Unisex"];
const families = [...new Set(products.map((p) => p.family))].sort();
const slides = [
  [
    "coco",
    "Tu esencia,",
    "tu firma.",
    "Descubre nuestra selección de perfumes exclusivos.",
    "Explorar colección",
    "Perfumes",
    611,
  ],
  [
    "sauvage",
    "Espíritu",
    "indomable.",
    "Aromas frescos, especiados y amaderados.",
    "Explorar hombre",
    "Hombre",
    48100,
  ],
  [
    "libre",
    "Libre de",
    "ser tú.",
    "Flores, cítricos y acordes de vainilla.",
    "Explorar mujer",
    "Mujer",
    56077,
  ],
];
const info = {
  "Envíos y entregas":
    "Enviamos a España peninsular. El envío estándar tarda entre 2 y 4 días laborables y cuesta 4,95 €. A partir de 80 € el envío es gratuito. Consulta el estado en Mis pedidos con la referencia y el correo de compra.",
  "Cambios y devoluciones":
    "Conserva el precinto y el embalaje original. El plazo de devolución previsto es de 14 días naturales desde la entrega. Las compras de demostración no generan entregas ni devoluciones reales.",
  "Formas de pago":
    "Pago contra reembolso. Abona el importe total al transportista cuando recibas tu pedido. No guardamos datos bancarios ni solicitamos tu tarjeta.",
  Privacidad:
    "La bolsa y los favoritos se guardan en este navegador. Si creas una cuenta, guardamos tu nombre, tu correo y una huella de tu contraseña generada mediante scrypt. Los datos de entrega se almacenan junto con cada pedido para poder gestionarlo y consultar su estado. No utilizamos cookies de publicidad.",
};
async function api(path, data, key) {
  if (showcase) return portfolioApi(path, data);
  const res = await fetch("/api/" + path, {
    method: data ? "POST" : "GET",
    headers: {
      "Content-Type": "application/json",
      ...(key ? { Authorization: "Bearer " + key } : {}),
    },
    body: data ? JSON.stringify(data) : undefined,
  });
  const value = await res.json();
  if (!res.ok) throw Error(value.error);
  return value;
}
function useSaved(name, initial) {
  const [value, set] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(name)) ?? initial;
    } catch {
      return initial;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(name, JSON.stringify(value));
    } catch {}
  }, [value]);
  return [value, set];
}
function Icon({ icon: I, label, children, ...props }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className="icon"
      {...props}
    >
      <I />
      {children}
    </button>
  );
}
function Price({ size: s }) {
  return (
    <span className="price">
      {money(s.price)}
      {s.original > s.price && <del>{money(s.original)}</del>}
    </span>
  );
}
function Quantity({ qty, set, max }) {
  return (
    <div className="quantity">
      <Icon
        label="Restar unidad"
        icon={Minus}
        disabled={qty <= 1}
        onClick={() => set(qty - 1)}
      />
      {qty}
      <Icon
        label="Sumar unidad"
        icon={Plus}
        disabled={qty >= max}
        onClick={() => set(qty + 1)}
      />
    </div>
  );
}
function ProductImage({ id }) {
  return (
    <img
      className="bottle"
      src={import.meta.env.BASE_URL + "img/" + id + ".jpg"}
      alt={products.find((p) => p.id === id)?.name}
    />
  );
}
function Hero({ go, detail }) {
  const [index, set] = useState(0);
  const [file, title, em, subtitle, cta, category, id] = slides[index];
  const start = useRef(0);
  const move = (d) => set((i) => (i + d + 3) % 3);
  return (
    <section
      className={"hero " + file}
      aria-label="Colecciones destacadas"
      onTouchStart={(e) => (start.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        let dx = e.changedTouches[0].clientX - start.current;
        if (Math.abs(dx) > 65) move(dx > 0 ? -1 : 1);
      }}
    >
      <button
        className="scene"
        aria-label={
          "Ver " + variants[products.find((p) => p.id === id).sizes[0].sku].name
        }
        onClick={() => detail(id)}
      >
        <img
          key={file}
          src={import.meta.env.BASE_URL + "img/" + file + ".webp"}
          alt=""
        />
      </button>
      <div key={title} className="herocopy">
        <h1>
          {title}
          <br />
          <em>{em}</em>
        </h1>
        <p>{subtitle}</p>
        <button className="solid" onClick={() => go(category)}>
          {cta}
          <ArrowRight />
        </button>
      </div>
      <div className="dots">
        {slides.map((s, i) => (
          <button
            key={i}
            aria-label={"Diapositiva " + (i + 1)}
            aria-current={index === i}
            onClick={() => set(i)}
          />
        ))}
      </div>
      <div className="arrows">
        <Icon label="Anterior" icon={ArrowLeft} onClick={() => move(-1)} />
        <Icon label="Siguiente" icon={ArrowRight} onClick={() => move(1)} />
      </div>
    </section>
  );
}
function Modal({ title, close, kind, children }) {
  const ref = useRef();
  useEffect(() => {
    const el = ref.current;
    el.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      el.close();
      document.body.style.overflow = "";
    };
  }, []);
  return (
    <dialog
      ref={ref}
      className={kind}
      aria-label={title}
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
    >
      <div className="inside">
        <div className="bar">
          {kind !== "detail" && <h2>{title}</h2>}
          <Icon label="Cerrar" icon={X} onClick={close} />
        </div>
        {children}
      </div>
    </dialog>
  );
}
function Field({ label, ...attrs }) {
  return (
    <label>
      {label}
      <input required maxLength={200} {...attrs} />
    </label>
  );
}
function Orders({ orders, admin }) {
  return orders.length ? (
    orders.map((o) => (
      <section key={o.ref} className="order">
        <div className="row">
          <strong>{o.ref}</strong>
          <span>{o.status}</span>
        </div>
        <small>
          {new Date(o.created).toLocaleDateString("es-ES")}{" "}
          {o.demo ? " · Prueba" : ""}
        </small>
        {o.lines.map((l) => (
          <p key={l.sku}>
            {l.qty} × {l.name} · {l.ml} ml
          </p>
        ))}
        <b>{money(o.total)} · Contra reembolso</b>
        {admin && (
          <>
            <p>{Object.values(o.customer).join(" · ")}</p>
            {!statuses.slice(3).includes(o.status) && (
              <form
                className="row"
                onSubmit={(e) => {
                  e.preventDefault();
                  admin({ ref: o.ref, status: e.target.elements.status.value });
                }}
              >
                <select name="status" defaultValue={o.status}>
                  {statuses.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
                <button>Actualizar</button>
              </form>
            )}
          </>
        )}
      </section>
    ))
  ) : (
    <p>Aún no tienes pedidos.</p>
  );
}
function Admin({ update }) {
  const [key, set] = useState(""),
    [data, show] = useState(null),
    [error, fail] = useState("");
  async function load(changes) {
    fail("");
    try {
      if (changes) await api("admin", changes, key);
      const d = await api("admin", null, key);
      show(d);
      update(d.stock);
    } catch (e) {
      fail(e.message);
    }
  }
  return (
    <div className="stack">
      {error && <p className="error">{error}</p>}
      {!data ? (
        <form
          className="stack"
          onSubmit={(e) => {
            e.preventDefault();
            load();
          }}
        >
          <Field
            type="password"
            label="Clave de administración"
            onChange={(e) => set(e.target.value)}
          />
          <button className="solid">Entrar</button>
        </form>
      ) : (
        <>
          <details>
            <summary>Inventario</summary>
            {Object.entries(data.stock).map(([sku, n]) => (
              <form
                className="row inventory"
                key={sku + "-" + n}
                onSubmit={(e) => {
                  e.preventDefault();
                  load({ sku, qty: Number(e.target.elements.qty.value) });
                }}
              >
                {variants[sku].name} {variants[sku].ml} ml
                <input
                  type="number"
                  required
                  min={0}
                  max={9999}
                  defaultValue={n}
                  name="qty"
                />
                <button>Guardar</button>
              </form>
            ))}
          </details>
          <h3>Pedidos</h3>
          <Orders orders={data.orders} admin={load} />
        </>
      )}
    </div>
  );
}
function readRoute() {
  try {
    return decodeURIComponent(location.hash.slice(1));
  } catch {
    return "";
  }
}
function App() {
  const [route, setRoute] = useState(readRoute);
  const [modal, panel] = useState(""),
    [menu, setMenu] = useState(false),
    [slideProduct, select] = useState(products[0]),
    [size, setSize] = useState(0),
    [qty, setQty] = useState(1);
  const [stock, inventory] = useState({}),
    [user, login] = useState(null),
    [demo, setDemo] = useState(true),
    [ready, setReady] = useState(false);
  const [cart, setCart] = useSaved("aurea-bag", {}),
    [favorites, save] = useSaved("aurea-likes", []);
  const [query, search] = useState(""),
    [filters, filter] = useState({}),
    [sort, sortBy] = useState(""),
    [expanded, expand] = useState(false);
  const [busy, wait] = useState(false),
    [error, fail] = useState(""),
    [orders, history] = useState([]),
    [receipt, confirm] = useState(null);
  const [request, setRequest] = useState(() => newRequest());
  const nav = useRef();
  function refresh() {
    api("store")
      .then((d) => {
        inventory(d.stock);
        login(d.user);
        setDemo(d.demo);
        setReady(true);
      })
      .catch(() => setReady(false));
  }
  useEffect(() => {
    refresh();
    const outside = (e) => {
      if (!nav.current?.contains(e.target) || e.key === "Escape")
        setMenu(false);
    };
    const change = () => {
      setRoute(readRoute());
      reset();
      open("");
      window.scrollTo(0, 0);
    };
    addEventListener("hashchange", change);
    addEventListener("pointerdown", outside);
    addEventListener("keydown", outside);
    return () => {
      removeEventListener("hashchange", change);
      removeEventListener("pointerdown", outside);
      removeEventListener("keydown", outside);
    };
  }, []);
  function reset() {
    filter({});
    sortBy("");
    expand(false);
  }
  function open(name) {
    setMenu(false);
    fail("");
    panel(name);
    if (name === "Buscar") search("");
    if (name === "Mis pedidos") history([]);
  }
  function go(name = "") {
    open("");
    reset();
    if (route === name) window.scrollTo(0, 0);
    else location.hash = encodeURIComponent(name);
  }
  function detail(id) {
    const p = products.find((p) => p.id === id);
    select(p);
    setSize(
      Math.max(
        0,
        p.sizes.findIndex((s) => stock[s.sku] > 0),
      ),
    );
    setQty(1);
    open("Detalle");
  }
  function fav(p) {
    const on = favorites.includes(p.id);
    return (
      <Icon
        label={(on ? "Quitar de favoritos " : "Guardar en favoritos ") + p.name}
        icon={Heart}
        aria-pressed={on}
        onClick={() =>
          save(on ? favorites.filter((i) => i !== p.id) : [...favorites, p.id])
        }
      />
    );
  }
  const items = Object.entries(cart)
    .filter(([sku]) => Object.hasOwn(variants, sku))
    .map(([sku, qty]) => ({ ...variants[sku], qty }));
  const count = items.reduce((n, l) => n + l.qty, 0);
  const sum = items.reduce((n, l) => n + l.qty * l.price, 0),
    fee = shipping(sum),
    total = sum + fee;
  const available = ready && items.every((l) => stock[l.sku] >= l.qty);
  function changeCart(sku, n) {
    const next = { ...cart };
    if (n) next[sku] = n;
    else delete next[sku];
    setCart(next);
    setRequest(newRequest());
  }
  function grid(list) {
    return list.length ? (
      <div className="grid">
        {list.map((p, i) => (
          <article key={p.id}>
            <button className="card" onClick={() => detail(p.id)}>
              <div className="picture">
                <ProductImage id={p.id} />
                {p.discount > 0 ? (
                  <span className="badge">−{p.discount}%</span>
                ) : p.fresh ? (
                  <span className="badge new">Nuevo</span>
                ) : null}
                <span className="quick">
                  <Plus /> Ver detalles
                </span>
              </div>
              <div className="brand">{p.brand}</div>
              <h3>{p.name}</h3>
              <p>
                {p.type} · {p.sizes[0].ml} ml
              </p>
              <Price size={p.sizes[0]} />
              {ready && p.sizes.every((s) => !stock[s.sku]) && (
                <small> Agotado</small>
              )}
            </button>
            {fav(p)}
          </article>
        ))}
      </div>
    ) : (
      <Empty
        icon={route === "Favoritos" ? Heart : Flower2}
        text={
          route === "Favoritos"
            ? "Aún no has guardado perfumes."
            : "No hay perfumes con estos filtros."
        }
        action={() => go("Perfumes")}
        label="Ver todos los perfumes"
      />
    );
  }
  const category = route.split("/")[0],
    term = route.slice(category.length + 1);
  const showing = products.filter((p) => {
    if (
      (genders.includes(category) && p.gender !== category) ||
      (category === "Ofertas" && !p.discount) ||
      (category === "Novedades" && !p.fresh) ||
      (category === "Favoritos" && !favorites.includes(p.id)) ||
      (category === "Marca" && p.brand !== term) ||
      (category === "Buscar" && !matches(p, term))
    )
      return false;
    return Object.entries(filters).every(
      ([k, v]) =>
        !v || (k === "max" ? p.sizes[0].price <= Number(v) : p[k] === v),
    );
  });
  if (sort)
    showing.sort((a, b) =>
      sort === "name"
        ? a.name.localeCompare(b.name)
        : (a.sizes[0].price - b.sizes[0].price) * (sort === "asc" ? 1 : -1),
    );
  const p = slideProduct,
    s = p.sizes[size],
    remaining = Math.max(
      0,
      Math.min(10, stock[s.sku] || 0) - (cart[s.sku] || 0),
    );
  const isCart = modal === "Mi bolsa",
    checkout = modal === "Finalizar compra",
    register = modal === "Crear cuenta";
  const kind =
    modal === "Detalle"
      ? "detail"
      : isCart || modal === "Menú" || modal === "Buscar"
        ? "drawer"
        : checkout
          ? "checkout"
          : "small";
  const results = products.filter((p) => matches(p, query)).slice(0, 5);
  async function perform(fn) {
    if (busy) return;
    wait(true);
    fail("");
    try {
      await fn();
    } catch (e) {
      fail(e.message || "No se pudo conectar.");
      refresh();
    } finally {
      wait(false);
    }
  }
  const submit = (fn) => (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    perform(() => fn(data));
  };
  const account = () => open(user ? "Mi cuenta" : "Iniciar sesión");
  const myOrders = () => {
    open("Mis pedidos");
    if (user) perform(async () => history(await api("orders")));
  };
  const summary = (
    <div className="stack summary">
      <div className="row">
        Subtotal<span>{money(sum)}</span>
      </div>
      <div className="row">
        Envío<span>{fee ? money(fee) : "Gratis"}</span>
      </div>
      <div className="row total">
        Total con IVA <b>{money(total)}</b>
      </div>
    </div>
  );
  return (
    <>
      <div className="announcement">
        {showcase ? (
          <>
            <a href="/#proyectos" style={{ color: "inherit" }}>
              Volver al portafolio
            </a>
            <span>·</span> Demo sin cobros
          </>
        ) : (
          <>
            <Truck /> Envío gratis en pedidos desde 80 €
          </>
        )}
      </div>
      <header ref={nav}>
        <nav>
          {genders.map((g) => (
            <button key={g} onClick={() => go(g)}>
              {g}
            </button>
          ))}
          <button onClick={() => setMenu(!menu)} aria-expanded={menu}>
            Marcas <ChevronDown />
          </button>
          <button onClick={() => go("Ofertas")}>Ofertas</button>
        </nav>
        <div className="mobile">
          <Icon label="Menú" icon={Menu} onClick={() => open("Menú")} />
          <Icon label="Buscar" icon={Search} onClick={() => open("Buscar")} />
        </div>
        <button className="logo" onClick={() => go()}>
          AURÉA
        </button>
        <div className="actions">
          <Icon label="Buscar" icon={Search} onClick={() => open("Buscar")} />
          <Icon label="Mi cuenta" icon={UserRound} onClick={account} />
          <Icon label="Favoritos" icon={Heart} onClick={() => go("Favoritos")}>
            {!!favorites.length && <i />}
          </Icon>
          <Icon
            label="Mi bolsa"
            icon={ShoppingBag}
            onClick={() => open("Mi bolsa")}
          >
            <b>{count}</b>
          </Icon>
        </div>
        {menu && (
          <div className="brands">
            {brands.map((b) => (
              <button key={b} onClick={() => go("Marca/" + b)}>
                {b}
              </button>
            ))}
          </div>
        )}
      </header>
      <main>
        {!route ? (
          <>
            <Hero go={go} detail={detail} />
            <section className="wrap">
              <div className="sectionHead">
                <h2>Los más vendidos</h2>
                <button className="link" onClick={() => go("Más vendidos")}>
                  Ver todos <ArrowRight />
                </button>
              </div>
              {grid(products.slice(0, 4))}
            </section>
            <section className="wrap">
              <div className="sectionHead">
                <h2>Novedades</h2>
                <button className="link" onClick={() => go("Novedades")}>
                  Ver todas <ArrowRight />
                </button>
              </div>
              {grid(products.filter((p) => p.fresh))}
            </section>
            <button className="outline more" onClick={() => go("Perfumes")}>
              Ver todos los perfumes <ArrowRight />
            </button>
          </>
        ) : !showcase && route === "admin" ? (
          <section className="wrap">
            <h2>Administración</h2>
            <Admin update={inventory} />
          </section>
        ) : (
          <section className="wrap catalog">
            <button className="link" onClick={() => go()}>
              <ArrowLeft /> Inicio
            </button>
            <h2>
              {category === "Buscar"
                ? "Resultados para «" + term + "»"
                : category === "Marca"
                  ? term
                  : genders.includes(route)
                    ? "Perfumes de " + route.toLowerCase()
                    : route}
            </h2>
            <div className="row toolbar">
              <button className="link" onClick={() => expand(!expanded)}>
                <SlidersHorizontal /> Filtros{" "}
                {Object.values(filters).filter(Boolean).length || ""}
              </button>
              <span>{showing.length} perfumes</span>
              <select
                aria-label="Ordenar por"
                value={sort}
                onChange={(e) => sortBy(e.target.value)}
              >
                <option value="">Ordenar por</option>
                <option value="asc">Menor precio</option>
                <option value="desc">Mayor precio</option>
                <option value="name">Nombre A-Z</option>
              </select>
            </div>
            {expanded && (
              <section className="filters">
                {[
                  [
                    genders.includes(category) ? null : "gender",
                    "Género",
                    genders,
                  ],
                  [category === "Marca" ? null : "brand", "Marca", brands],
                  ["family", "Familia olfativa", families],
                  ["max", "Precio máximo", [7500, 10000, 15000]],
                ].map(
                  ([key, text, opts]) =>
                    key && (
                      <select
                        aria-label={text}
                        key={key}
                        value={filters[key] || ""}
                        onChange={(e) =>
                          filter({ ...filters, [key]: e.target.value })
                        }
                      >
                        <option value="">{text}</option>
                        {opts.map((o) => (
                          <option key={o} value={o}>
                            {key === "max" ? "Hasta " + money(o) : o}
                          </option>
                        ))}
                      </select>
                    ),
                )}
                <button onClick={reset}>Limpiar filtros</button>
              </section>
            )}
            {grid(showing)}
          </section>
        )}
      </main>
      <section className="benefits">
        {[
          [Truck, "Envío gratis", "Desde 80 € en la península"],
          [RotateCcw, "Devoluciones", "Dispones de 14 días"],
          [Wallet, "Pago contra reembolso", "Paga al recibir tu pedido"],
        ].map(([I, t, d]) => (
          <div key={t}>
            <I />
            <div>
              <b>{t}</b>
              <p>{d}</p>
            </div>
          </div>
        ))}
      </section>
      <footer>
        <div className="foot">
          <div>
            <button className="logo" onClick={() => go()}>
              AURÉA
            </button>
            <p>Perfumería selectiva</p>
          </div>
          <div>
            <b>Colección</b>
            {["Perfumes", ...genders, "Novedades", "Ofertas"].map((g) => (
              <button key={g} onClick={() => go(g)}>
                {g}
              </button>
            ))}
          </div>
          <div>
            <b>Mi espacio</b>
            <button onClick={account}>Mi cuenta</button>
            <button onClick={myOrders}>Mis pedidos</button>
            <button onClick={() => go("Favoritos")}>Favoritos</button>
          </div>
          <div>
            <b>Ayuda</b>
            {Object.keys(info).map((t) => (
              <button key={t} onClick={() => open(t)}>
                {t}
              </button>
            ))}
          </div>
        </div>
        <div className="bottom">
          © 2026 AURÉA {demo && " · Tienda de demostración"}
          <span>España · EUR €</span>
        </div>
      </footer>
      {modal && (
        <Modal key={modal} kind={kind} title={modal} close={() => open("")}>
          {error && (
            <p role="alert" className="error">
              {error}
            </p>
          )}
          {modal === "Menú" && (
            <div className="menuLinks">
              {["Perfumes", ...genders, "Novedades", "Ofertas"].map((t) => (
                <button key={t} onClick={() => go(t)}>
                  {t}
                  <ChevronRight />
                </button>
              ))}
              <details>
                <summary>Marcas</summary>
                {brands.map((b) => (
                  <button key={b} onClick={() => go("Marca/" + b)}>
                    {b}
                  </button>
                ))}
              </details>
              <button onClick={account}>
                Mi cuenta <UserRound />
              </button>
              <button onClick={myOrders}>
                Mis pedidos <Package />
              </button>
            </div>
          )}
          {modal === "Buscar" && (
            <div className="stack">
              <form
                className="search"
                onSubmit={(e) => {
                  e.preventDefault();
                  go(query.trim() ? "Buscar/" + query.trim() : "Perfumes");
                }}
              >
                <input
                  aria-label="Buscar perfume"
                  placeholder="Perfume, marca o nota olfativa"
                  autoFocus
                  value={query}
                  onChange={(e) => search(e.target.value)}
                />
                <Icon
                  icon={Search}
                  label="Ver resultados"
                  onClick={() =>
                    go(query.trim() ? "Buscar/" + query.trim() : "Perfumes")
                  }
                />
              </form>
              <b>{query ? "Resultados" : "Los más buscados"}</b>
              {results.map((p) => (
                <button
                  className="listItem"
                  key={p.id}
                  onClick={() => detail(p.id)}
                >
                  <ProductImage id={p.id} />
                  <div>
                    {p.brand}
                    <h3>{p.name}</h3>
                  </div>
                  <ChevronRight />
                </button>
              ))}
              {!results.length ? (
                <p>Sin resultados. Prueba con otra marca o fragancia.</p>
              ) : (
                <button
                  className="outline"
                  onClick={() =>
                    go(query.trim() ? "Buscar/" + query.trim() : "Perfumes")
                  }
                >
                  Ver todos <ArrowRight />
                </button>
              )}
            </div>
          )}
          {modal === "Detalle" && (
            <div className="product">
              <div className="visual">
                <ProductImage id={p.id} />
                {fav(p)}
              </div>
              <div className="details stack">
                <div>
                  <div className="brand">{p.brand}</div>
                  <h2>{p.name}</h2>
                  <p>
                    {p.type} · {p.gender}
                  </p>
                </div>
                <Price size={s} />
                <div className="sizes">
                  {p.sizes.map((v, i) => (
                    <button
                      key={i}
                      aria-pressed={size === i}
                      onClick={() => {
                        setSize(i);
                        setQty(1);
                      }}
                    >
                      {v.ml} ml
                    </button>
                  ))}
                </div>
                <p>{p.description}</p>
                <div>
                  <b>Familia {p.family.toLowerCase()}</b>
                  <p>{p.notes}</p>
                </div>
                <div className="buy">
                  <Quantity qty={qty} set={setQty} max={remaining} />
                  <button
                    className="solid"
                    disabled={!remaining}
                    onClick={() => {
                      changeCart(s.sku, (cart[s.sku] || 0) + qty);
                      open("Mi bolsa");
                    }}
                  >
                    <ShoppingBag />
                    {remaining
                      ? "Añadir a la bolsa"
                      : !ready
                        ? "Sin conexión"
                        : stock[s.sku]
                          ? "Máximo en bolsa"
                          : "Agotado"}
                  </button>
                </div>
                <small className="link">
                  <Truck />
                  {s.price >= 8000
                    ? "Envío gratis"
                    : "Envío gratis desde 80 €"}{" "}
                  · 2 a 4 días laborables
                </small>
              </div>
            </div>
          )}
          {isCart &&
            (!count ? (
              <Empty
                icon={ShoppingBag}
                text="Tu bolsa está vacía"
                label="Explorar perfumes"
                action={() => go("Perfumes")}
              />
            ) : (
              <div className="stack cart">
                <div className="progress">
                  <span>
                    <Truck />
                    {fee
                      ? "Te faltan " +
                        money(8000 - sum) +
                        " para el envío gratis."
                      : "Tu pedido tiene envío gratis."}
                  </span>
                  <progress max="8000" value={sum} />
                </div>
                {items.map((l) => (
                  <div className="listItem" key={l.sku}>
                    <ProductImage id={l.id} />
                    <div>
                      <b>{products.find((p) => p.id === l.id).brand}</b>
                      <h3>{products.find((p) => p.id === l.id).name}</h3>
                      <p>
                        {l.ml} ml · {money(l.price * l.qty)}
                      </p>
                      <Quantity
                        qty={l.qty}
                        set={(n) => changeCart(l.sku, n)}
                        max={Math.min(stock[l.sku], 10)}
                      />
                      {l.qty > stock[l.sku] && (
                        <p>Disponibles: {stock[l.sku]}</p>
                      )}
                    </div>
                    <Icon
                      icon={Trash2}
                      label="Eliminar"
                      onClick={() => changeCart(l.sku, 0)}
                    />
                  </div>
                ))}
                {summary}
                <button
                  className="solid"
                  disabled={!available}
                  onClick={() => open("Finalizar compra")}
                >
                  Finalizar compra <ArrowRight />
                </button>
                <button onClick={() => open("")}>Seguir comprando</button>
              </div>
            ))}
          {checkout && (
            <form
              className="checkoutForm"
              onSubmit={submit(async (customer) => {
                const r = await api("orders", {
                  items: items.map(({ sku, qty }) => ({ sku, qty })),
                  customer,
                  total,
                  request,
                });
                confirm(r);
                inventory(r.stock);
                changeCartAll();
                open("Pedido confirmado");
              })}
            >
              <section className="stack">
                {demo && (
                  <div className="notice">
                    {showcase
                      ? "Compra simulada con datos ficticios. No se realizarán cobros ni envíos."
                      : "Modo de prueba. Usa datos ficticios. No se realizarán cobros ni envíos."}
                  </div>
                )}
                <b>Datos de entrega</b>
                {showcase ? (
                  <div className="notice">
                    <b>{sampleCustomer.name}</b>
                    <p>
                      {sampleCustomer.email} · {sampleCustomer.phone}
                    </p>
                    <p>
                      {sampleCustomer.street}, {sampleCustomer.zip}{" "}
                      {sampleCustomer.city}
                    </p>
                  </div>
                ) : (
                  <>
                    <Field
                      label="Nombre y apellidos"
                      name="name"
                      autoComplete="name"
                      minLength={2}
                      defaultValue={user?.name}
                    />
                    <Field
                      label="Correo electrónico"
                      name="email"
                      type="email"
                      autoComplete="email"
                      defaultValue={user?.email}
                    />
                    <Field
                      label="Teléfono"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      placeholder="600 000 000"
                    />
                    <Field
                      label="Dirección"
                      name="street"
                      autoComplete="street-address"
                      placeholder="Calle, número y piso"
                      minLength={2}
                    />
                    <div className="split">
                      <Field
                        label="Código postal"
                        name="zip"
                        inputMode="numeric"
                        pattern="[0-9]{5}"
                        autoComplete="postal-code"
                      />
                      <Field
                        label="Localidad"
                        name="city"
                        autoComplete="address-level2"
                        minLength={2}
                      />
                    </div>
                  </>
                )}
                <small>
                  España peninsular · Entrega en 2 a 4 días laborables
                </small>
              </section>
              <section className="stack">
                <b>Resumen del pedido</b>
                {items.map((l) => (
                  <div className="row" key={l.sku}>
                    <span>
                      {l.qty} × {l.name} ({l.ml} ml)
                    </span>
                    <b>{money(l.price * l.qty)}</b>
                  </div>
                ))}
                {summary}
                <div className="notice">
                  <b>Pago contra reembolso</b>
                  <p>Paga al recibir el pedido.</p>
                </div>
                <button className="solid" disabled={busy || !available}>
                  {busy ? "Procesando…" : "Confirmar pedido"}
                </button>
                <button type="button" onClick={() => open("Mi bolsa")}>
                  Volver a la bolsa
                </button>
              </section>
            </form>
          )}
          {modal === "Pedido confirmado" && (
            <div className="stack success">
              <CheckCircle2 size={46} />
              <h3>Gracias por tu compra</h3>
              <p>Referencia del pedido</p>
              <strong>{receipt.ref}</strong>
              <p>
                {showcase
                  ? "Puedes consultar el pedido en Mi cuenta durante esta sesión."
                  : "Guarda esta referencia y tu correo de compra para consultar el estado en Mis pedidos."}
              </p>
              <b>Total · {money(receipt.total)}</b>
              {demo && <p>Pedido de prueba sin cobro ni envío.</p>}
              <button className="solid" onClick={() => go()}>
                Volver al inicio
              </button>
            </div>
          )}
          {(modal === "Iniciar sesión" || register) && (
            <form
              className="stack"
              onSubmit={submit(async (data) => {
                login(await api("auth", { ...data, register }));
                open("Mi cuenta");
              })}
            >
              {register && <Field label="Nombre" name="name" minLength={2} />}
              <Field
                label="Correo electrónico"
                type="email"
                name="email"
                autoComplete="email"
              />
              <Field
                label="Contraseña"
                name="password"
                type="password"
                autoComplete={register ? "new-password" : "current-password"}
                minLength={8}
                maxLength={128}
                placeholder="Mínimo 8 caracteres"
              />
              <button className="solid" disabled={busy}>
                {register ? "Crear cuenta" : "Entrar"}
              </button>
              <button
                type="button"
                onClick={() =>
                  open(register ? "Iniciar sesión" : "Crear cuenta")
                }
              >
                {register ? "Ya tengo una cuenta" : "Crear cuenta"}
              </button>
              {!register && (
                <button className="outline" type="button" onClick={myOrders}>
                  Consultar pedido como invitado
                </button>
              )}
            </form>
          )}
          {modal === "Mi cuenta" && user && (
            <div className="stack">
              <h3>Hola, {user.name}</h3>
              <p>{user.email}</p>
              <button className="solid" onClick={myOrders}>
                Mis pedidos
              </button>
              <button onClick={() => go("Favoritos")}>Mis favoritos</button>
              <button
                onClick={() =>
                  perform(async () => {
                    if (showcase) {
                      await api("reset", {});
                      setCart({});
                      save([]);
                      refresh();
                      open("");
                      return;
                    }
                    await api("logout", {});
                    login(null);
                    open("");
                  })
                }
              >
                {showcase ? "Reiniciar demo" : "Cerrar sesión"}
              </button>
            </div>
          )}
          {modal === "Mis pedidos" && (
            <div className="stack">
              {(user || orders.length > 0) && <Orders orders={orders} />}
              {showcase ? (
                <p>
                  Los pedidos de prueba solo se guardan en esta pestaña. Puedes
                  borrarlos en Mi cuenta.
                </p>
              ) : (
                <form
                  className="stack"
                  onSubmit={submit(async (data) =>
                    history([await api("track", data)]),
                  )}
                >
                  <b>Localizar un pedido</b>
                  <Field label="Referencia" name="ref" placeholder="AU-…" />
                  <Field
                    label="Correo de compra"
                    type="email"
                    name="email"
                    defaultValue={user?.email}
                  />
                  <button className="solid" disabled={busy}>
                    Consultar estado
                  </button>
                </form>
              )}
            </div>
          )}
          {Object.hasOwn(info, modal) && (
            <div className="stack">
              <p>
                {showcase && modal === "Privacidad"
                  ? "Esta demo utiliza datos ficticios. La bolsa y los favoritos se guardan en este navegador. Los pedidos de prueba se borran al cerrar la pestaña."
                  : showcase && modal === "Envíos y entregas"
                    ? "El envío simulado cuesta 4,95 € y es gratis desde 80 €. Consulta tus pedidos en Mi cuenta."
                    : info[modal]}
              </p>
              {demo && (
                <small>
                  Condiciones de ejemplo para esta tienda de demostración.
                </small>
              )}
              <button className="outline" onClick={myOrders}>
                Mis pedidos
              </button>
            </div>
          )}
        </Modal>
      )}
    </>
  );
  function changeCartAll() {
    setCart({});
    setRequest(newRequest());
  }
}
function Empty({ icon: I, text, action, label }) {
  return (
    <div className="empty">
      <I />
      <h3>{text}</h3>
      <button className="solid" onClick={action}>
        {label}
        <ArrowRight />
      </button>
    </div>
  );
}
createRoot(document.getElementById("root")).render(<App />);
