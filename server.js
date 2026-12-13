import express from "express";
import { DatabaseSync } from "node:sqlite";
import { randomBytes, scrypt, timingSafeEqual, createHash } from "node:crypto";
import { promisify } from "node:util";
import { variants, shipping, statuses } from "./catalog.js";
const derive = promisify(scrypt);
const db = new DatabaseSync(process.env.DATABASE || "store.db");
db.exec(`PRAGMA journal_mode=WAL;
CREATE TABLE IF NOT EXISTS users(email TEXT PRIMARY KEY, name TEXT, salt TEXT, hash BLOB);
CREATE TABLE IF NOT EXISTS sessions(token TEXT PRIMARY KEY, email TEXT, expiry INTEGER);
CREATE TABLE IF NOT EXISTS stock(sku TEXT PRIMARY KEY, qty INTEGER CHECK(qty>=0));
CREATE TABLE IF NOT EXISTS orders(ref TEXT PRIMARY KEY, owner TEXT, created INTEGER, status TEXT, info TEXT, request TEXT UNIQUE);`);
const run = (sql, ...args) => db.prepare(sql).run(...args);
const get = (sql, ...args) => db.prepare(sql).get(...args);
const all = (sql, ...args) => db.prepare(sql).all(...args);
for (const sku in variants)
  run("INSERT OR IGNORE INTO stock VALUES(?,20)", sku);
const inventory = () =>
  Object.fromEntries(all("SELECT * FROM stock").map((s) => [s.sku, s.qty]));
const token = () => randomBytes(32).toString("hex");
const hash = (value) => createHash("sha256").update(value).digest();
const emailValid = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
function check(ok, message, status = 400) {
  if (!ok) throw Object.assign(new Error(message), { status });
}
function transaction(fn) {
  db.exec("BEGIN IMMEDIATE");
  try {
    const result = fn();
    db.exec("COMMIT");
    return result;
  } catch (e) {
    db.exec("ROLLBACK");
    throw e;
  }
}
const app = express();
app.disable("x-powered-by");
app.use((req, res, next) => {
  res.set({
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "same-origin",
  });
  next();
});
app.use(express.json({ limit: "16kb" }));
app.use("/api", (req, res, next) => {
  res.set("Cache-Control", "no-store");
  if (req.method !== "GET")
    check(
      req.body &&
        req.is("application/json") &&
        req.get("Sec-Fetch-Site") !== "cross-site",
      "Solicitud no válida",
      403,
    );
  const sid = req.get("cookie")?.match(/(?:^|; )aurea=([a-f0-9]{64})/)?.[1];
  req.sid = sid ? hash(sid).toString("hex") : "";
  req.email = get(
    "SELECT email FROM sessions WHERE token=? AND expiry>?",
    req.sid,
    Date.now(),
  )?.email;
  next();
});
const profile = (req) =>
  req.email
    ? get("SELECT email,name FROM users WHERE email=?", req.email)
    : null;
app.get("/api/store", (req, res) =>
  res.json({
    stock: inventory(),
    user: profile(req),
    demo: process.env.LIVE !== "yes",
  }),
);
const attempts = new Map();
function throttle(req) {
  const key = req.ip;
  const t = Date.now();
  const recent = (attempts.get(key) || []).filter((time) => t - time < 60000);
  check(
    recent.length < 35,
    "Espera un minuto antes de volver a intentarlo.",
    429,
  );
  attempts.set(key, [...recent, t]);
}
app.post("/api/auth", async (req, res) => {
  throttle(req);
  const { password, register } = req.body || {};
  const email = String(req.body.email || "")
    .trim()
    .toLowerCase();
  const name = String(req.body.name || "").trim();
  check(
    emailValid(email) &&
      email.length <= 200 &&
      typeof password === "string" &&
      password.length >= 8 &&
      password.length <= 128,
    "Revisa tu correo y contraseña (8 a 128 caracteres).",
  );
  const user = get("SELECT * FROM users WHERE email=?", email);
  const salt = user?.salt || token();
  const key = await derive(password, salt, 64);
  if (register) {
    check(name.length >= 2 && name.length <= 100, "Introduce tu nombre.");
    check(
      run(
        "INSERT OR IGNORE INTO users VALUES (?,?,?,?)",
        email,
        name,
        salt,
        key,
      ).changes,
      "Ya existe una cuenta con este correo.",
    );
  } else
    check(
      user && timingSafeEqual(user.hash, key),
      "Correo o contraseña incorrectos.",
      401,
    );
  const sid = token();
  run("DELETE FROM sessions WHERE token=? OR expiry<=?", req.sid, Date.now());
  run(
    "INSERT INTO sessions VALUES(?,?,?)",
    hash(sid).toString("hex"),
    email,
    Date.now() + 604800000,
  );
  res.cookie("aurea", sid, {
    httpOnly: true,
    secure: req.secure || req.get("x-forwarded-proto") === "https",
    sameSite: "lax",
    maxAge: 604800000,
  });
  res.json({ email, name: user?.name || name });
});
app.post("/api/logout", (req, res) => {
  run("DELETE FROM sessions WHERE token=?", req.sid);
  res.clearCookie("aurea").json({});
});
const unpack = ({ ref, created, status, info }) => ({
  ref,
  created,
  status,
  ...JSON.parse(info),
});
app.get("/api/orders", (req, res) => {
  check(req.email, "Inicia sesión.", 401);
  res.json(
    all(
      "SELECT * FROM orders WHERE owner=? ORDER BY created DESC",
      req.email,
    ).map(unpack),
  );
});
app.post("/api/track", (req, res) => {
  throttle(req);
  const order = get(
    "SELECT * FROM orders WHERE ref=?",
    String(req.body.ref).trim().toUpperCase(),
  );
  check(
    order &&
      unpack(order).customer.email ===
        String(req.body.email).trim().toLowerCase(),
    "Revisa la referencia y el correo.",
    404,
  );
  const { customer, ...summary } = unpack(order);
  res.json(summary);
});
app.post("/api/orders", (req, res) => {
  throttle(req);
  const { items, customer, request } = req.body;
  check(
    typeof request === "string" && /^[a-z0-9-]{32,64}$/.test(request),
    "Solicitud inválida.",
  );
  check(
    Array.isArray(items) && items.length && items.length <= 32 && customer,
    "Revisa tu bolsa.",
  );
  const contact = {};
  for (const field of ["name", "email", "phone", "street", "city", "zip"]) {
    const val = customer[field];
    check(
      typeof val === "string" && val.trim().length >= 2 && val.length <= 200,
      "Completa los datos de envío.",
    );
    contact[field] = val.trim();
  }
  contact.email = contact.email.toLowerCase();
  check(
    emailValid(contact.email) &&
      /^(?:\+34)?[6789]\d{8}$/.test(contact.phone.replaceAll(" ", "")),
    "Revisa tu correo y tu teléfono español.",
  );
  check(
    /^(0[1-6]|0[89]|[12]\d|3[0-4]|3[6-7]|39|4\d|50)\d{3}$/.test(contact.zip),
    "Solo enviamos a España peninsular. Revisa tu código postal.",
  );
  const seen = new Set();
  const lines = items.map((item) => {
    const { sku, qty } = item || {};
    check(
      typeof sku === "string" &&
        Object.hasOwn(variants, sku) &&
        Number.isInteger(qty) &&
        qty > 0 &&
        qty <= 10 &&
        !seen.has(sku),
      "Revisa las cantidades de tu bolsa.",
    );
    seen.add(sku);
    return { ...variants[sku], qty };
  });
  const subtotal = lines.reduce((n, l) => n + l.price * l.qty, 0);
  const total = subtotal + shipping(subtotal);
  check(
    req.body.total === total,
    "El precio ha cambiado. Actualiza la página.",
    409,
  );
  const ref = transaction(() => {
    const previous = get("SELECT ref FROM orders WHERE request=?", request);
    if (previous) return previous.ref;
    for (const l of lines)
      check(
        run(
          "UPDATE stock SET qty=qty-? WHERE sku=? AND qty>=?",
          l.qty,
          l.sku,
          l.qty,
        ).changes,
        "Stock insuficiente para " + l.name + ". Revisa tu bolsa.",
        409,
      );
    const ref = "AU-" + randomBytes(6).toString("hex").toUpperCase();
    run(
      "INSERT INTO orders VALUES(?,?,?,?,?,?)",
      ref,
      req.email || null,
      Date.now(),
      statuses[0],
      JSON.stringify({
        customer: contact,
        lines,
        total,
        shipping: shipping(subtotal),
        demo: process.env.LIVE !== "yes",
      }),
      request,
    );
    return ref;
  });
  res.json({ ref, total, stock: inventory() });
});
app.use("/api/admin", (req, res, next) => {
  throttle(req);
  const secret = process.env.ADMIN_KEY;
  check(
    secret &&
      timingSafeEqual(
        hash(req.get("authorization") || ""),
        hash("Bearer " + secret),
      ),
    "Acceso restringido.",
    403,
  );
  next();
});
app.get("/api/admin", (req, res) =>
  res.json({
    stock: inventory(),
    orders: all("SELECT * FROM orders ORDER BY created DESC").map(unpack),
  }),
);
app.post("/api/admin", (req, res) => {
  const { sku, qty, ref, status } = req.body;
  if (sku) {
    check(
      Object.hasOwn(variants, sku) &&
        Number.isInteger(qty) &&
        qty >= 0 &&
        qty <= 9999,
      "Cantidad no válida.",
    );
    run("UPDATE stock SET qty=? WHERE sku=?", qty, sku);
  } else
    transaction(() => {
      const order = get("SELECT * FROM orders WHERE ref=?", String(ref));
      check(
        order &&
          statuses.includes(status) &&
          !statuses.slice(3).includes(order.status),
        "Pedido cerrado o estado no válido.",
      );
      if (status === "Cancelado")
        for (const l of unpack(order).lines)
          run("UPDATE stock SET qty=qty+? WHERE sku=?", l.qty, l.sku);
      run("UPDATE orders SET status=? WHERE ref=?", status, ref);
    });
  res.json({});
});
app.use((error, req, res, next) => {
  if (!error.status) console.error(error);
  res
    .status(error.status || 500)
    .json({
      error:
        error.status && !error.type
          ? error.message
          : "No se pudo procesar la solicitud.",
    });
});
app.use(express.static("dist"));
app.listen(Number(process.env.PORT || 3000), "0.0.0.0", () =>
  console.log("AURÉA en marcha"),
);
