import { chromium } from "playwright-core";
import { spawn } from "node:child_process";
import { once } from "node:events";
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
const key = randomUUID();
const server = spawn(process.execPath, ["server.js"], {
  env: {
    ...process.env,
    DATABASE: ":memory:",
    PORT: 3982,
    ADMIN_KEY: key,
    LIVE: "no",
  },
  stdio: ["ignore", "pipe", "inherit"],
});
const url = "http://127.0.0.1:3982/";
let browser;
try {
  await once(server.stdout, "data");
  async function call(route, data, status = 200, admin = false) {
    const r = await fetch(url + "api/" + route, {
      method: data ? "POST" : "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: admin ? "Bearer " + key : "",
      },
      body: data ? JSON.stringify(data) : null,
    });
    const d = await r.json();
    assert.equal(r.status, status, JSON.stringify(d));
    return d;
  }
  const customer = {
    email: "demo@example.com",
    name: "Cliente Demo",
    phone: "600000000",
    street: "Calle Prueba 1",
    city: "Madrid",
    zip: "28001",
  };
  const sku = "184-30";
  const sample = {
    request: randomUUID(),
    customer,
    items: [{ sku, qty: 1 }],
    total: 5295,
  };
  await call("admin", null, 403);
  await call("orders", { ...sample, total: 100 }, 409);
  await call("orders", { ...sample, items: [{ sku, qty: -1 }] }, 400);
  const { ref } = await call("orders", sample);
  assert.equal((await call("orders", sample)).ref, ref);
  await call("track", { ref, email: "wrong@example.com" }, 404);
  assert.equal(
    (await call("track", { ref, email: customer.email })).status,
    "Recibido",
  );
  assert.equal((await call("store")).stock[sku], 19);
  await call("admin", { ref, status: "Cancelado" }, 200, true);
  assert.equal((await call("store")).stock[sku], 20);
  await call("admin", { sku, qty: 0 }, 200, true);
  await call("orders", { ...sample, request: randomUUID() }, 409);
  console.log("API verificada");
  browser = await chromium.launch({
    executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
    args: ["--no-sandbox"],
  });
  for (const width of [1440, 390]) {
    const p = await browser.newPage({ viewport: { width, height: 844 } });
    const errors = [];
    p.on("pageerror", (e) => errors.push(e));
    p.setDefaultTimeout(4000);
    await p.goto(url);
    const click = async (name) =>
      p.getByRole("button", { name, exact: true }).first().click();
    const fill = async (obj) => {
      for (const [name, value] of Object.entries(obj))
        await p.locator("dialog input[name=" + name + "]").fill(value);
    };
    await click("Siguiente");
    await click("Anterior");
    await click("Explorar colección");
    await p.locator(".toolbar").waitFor();
    assert.equal(await p.locator("article").count(), 16);
    await p.getByText("Filtros", { exact: true }).click();
    await p.getByLabel("Familia olfativa").selectOption("Floral");
    await click("Guardar en favoritos Libre");
    await p.reload();
    await click("Favoritos");
    await p.locator("h2").getByText("Favoritos", { exact: true }).waitFor();
    assert.equal(await p.locator("article").count(), 1);
    await click("Buscar");
    await p.getByPlaceholder("Perfume, marca o nota olfativa").fill("sauvage");
    await p.locator("dialog .listItem").first().click();
    await click("100 ml");
    await click("Sumar unidad");
    await click("Añadir a la bolsa");
    await p.locator(".cart").waitFor();
    await p.reload();
    await click("Mi bolsa");
    await click("Restar unidad");
    await click("Finalizar compra");
    await fill(customer);
    await click("Confirmar pedido");
    await p.locator(".success").waitFor();
    const ref = await p.locator(".success strong").innerText();
    assert.equal(
      (await call("track", { ref, email: customer.email })).total,
      12900,
    );
    await click("Volver al inicio");
    if (width < 600) {
      await click("Menú");
      await p.locator("dialog").getByText("Mi cuenta").click();
    } else await click("Mi cuenta");
    await click("Crear cuenta");
    await fill({
      email: width + "@example.com",
      name: "Usuario",
      password: randomUUID(),
    });
    await click("Crear cuenta");
    await p.getByText("Hola, Usuario").waitFor();
    await click("Cerrar sesión");
    await p.locator("dialog").waitFor({ state: "detached" });
    await p.goto(url + "#admin");
    await p.getByLabel("Clave de administración").fill(key);
    await click("Entrar");
    await p.getByText(ref, { exact: true }).waitFor();
    assert.deepEqual(errors, []);
    console.log(
      "Compra, registro y administración verificados a " + width + " px",
    );
    await p.close();
  }
} finally {
  await browser?.close();
  server.kill();
}
