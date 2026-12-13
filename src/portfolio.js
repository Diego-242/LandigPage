// La demo pública es estática. Nunca transmite datos de compra ni solicita credenciales.
import { variants, shipping } from "../catalog.js";
export const sampleCustomer = {
  name: "Cliente Demo",
  email: "demo@example.com",
  phone: "600 000 000",
  street: "Calle de Ejemplo, 1",
  city: "Madrid",
  zip: "28001",
};
const key = "aurea-demo-v1";
export function portfolioApi(path, data) {
  const saved = sessionStorage.getItem(key);
  const db = saved
    ? JSON.parse(saved)
    : {
        orders: [],
        stock: Object.fromEntries(Object.keys(variants).map((s) => [s, 20])),
      };
  if (path === "store")
    return { user: sampleCustomer, stock: db.stock, demo: true };
  if (path === "orders" && !data) return db.orders;
  if (path === "reset") {
    sessionStorage.removeItem(key);
    return {};
  }
  if (path !== "orders")
    throw Error("Función disponible en la versión con servidor.");
  const old = db.orders.find((x) => x.request === data.request);
  if (old) return { ...old, stock: db.stock };
  const lines = data.items.map(({ sku, qty }) => {
    if (
      !Object.hasOwn(variants, sku) ||
      !Number.isInteger(qty) ||
      qty < 1 ||
      qty > 10 ||
      db.stock[sku] < qty
    )
      throw Error("Revisa la cantidad en tu bolsa.");
    db.stock[sku] -= qty;
    return { ...variants[sku], qty };
  });
  const subtotal = lines.reduce((sum, l) => sum + l.price * l.qty, 0);
  const fee = shipping(subtotal);
  if (!lines.length || subtotal + fee !== data.total)
    throw Error("Revisa tu bolsa.");
  const order = {
    lines,
    ref: "AU-" + data.request.slice(0, 12).toUpperCase(),
    request: data.request,
    status: "Recibido",
    created: Date.now(),
    total: subtotal + fee,
    shipping: fee,
    demo: true,
  };
  db.orders.unshift(order);
  sessionStorage.setItem(key, JSON.stringify(db));
  return { ...order, stock: db.stock };
}
